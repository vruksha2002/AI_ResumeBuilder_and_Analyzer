from flask import Flask, render_template, request, jsonify, send_file
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import os
import json
from datetime import datetime
import io
from xhtml2pdf import pisa
import tempfile
from ml_analyzer import ResumeAnalyzer
from pdf_generator import PDFGenerator
from database import db, Resume, User
from config import Config

app = Flask(__name__)
app.config.from_object(Config)

# Initialize extensions
db.init_app(app)
CORS(app)

# Initialize ML components
resume_analyzer = ResumeAnalyzer()
pdf_generator = PDFGenerator()

@app.route('/')
def home():
    """Home page with options to create or analyze resume"""
    return render_template('home.html')

@app.route('/builder')
def builder():
    """Resume builder page"""
    return render_template('builder.html')

@app.route('/analyzer')
def analyzer():
    """Resume analyzer page"""
    return render_template('analyzer.html')

@app.route('/api/templates', methods=['GET'])
def get_templates():
    """Get available resume templates"""
    templates = [
        {
            'id': 'modern',
            'name': 'Modern Professional',
            'description': 'Clean and contemporary design with subtle colors',
            'preview_url': '/static/images/template_modern.png'
        },
        {
            'id': 'professional',
            'name': 'Corporate Professional',
            'description': 'Traditional corporate style with emphasis on readability',
            'preview_url': '/static/images/template_professional.png'
        },
        {
            'id': 'creative',
            'name': 'Creative Designer',
            'description': 'Eye-catching design perfect for creative industries',
            'preview_url': '/static/images/template_creative.png'
        },
        {
            'id': 'minimal',
            'name': 'Minimal Clean',
            'description': 'Simple and elegant design focusing on content',
            'preview_url': '/static/images/template_minimal.png'
        }
    ]
    return jsonify(templates)

@app.route('/api/generate-resume', methods=['POST'])
def generate_resume():
    """Generate PDF resume from form data"""
    try:
        data = request.json
        
        # Save resume data to database
        resume = Resume(
            user_id=data.get('user_id', 1),  # Default user for demo
            template_id=data.get('template', 'modern'),
            personal_info=json.dumps(data.get('personalInfo', {})),
            education=json.dumps(data.get('education', [])),
            experience=json.dumps(data.get('experience', [])),
            projects=json.dumps(data.get('projects', [])),
            skills=json.dumps(data.get('skills', [])),
            created_at=datetime.utcnow()
        )
        
        db.session.add(resume)
        db.session.commit()
        
        # Generate PDF
        pdf_path = pdf_generator.generate_pdf(data, resume.id)
        
        return jsonify({
            'success': True,
            'resume_id': resume.id,
            'pdf_url': f'/api/download-resume/{resume.id}',
            'message': 'Resume generated successfully!'
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/download-resume/<int:resume_id>')
def download_resume(resume_id):
    """Download generated resume PDF"""
    try:
        resume = Resume.query.get_or_404(resume_id)
        pdf_path = f'generated_resumes/resume_{resume_id}.pdf'
        
        if os.path.exists(pdf_path):
            return send_file(pdf_path, as_attachment=True, 
                           download_name=f'resume_{resume_id}.pdf')
        else:
            return jsonify({'error': 'Resume file not found'}), 404
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/analyze-resume', methods=['POST'])
def analyze_resume():
    """Analyze resume using AI/ML techniques"""
    try:
        data = request.json
        resume_id = data.get('resume_id')
        
        if resume_id:
            # Analyze existing resume from database
            resume = Resume.query.get_or_404(resume_id)
            resume_data = {
                'personalInfo': json.loads(resume.personal_info),
                'education': json.loads(resume.education),
                'experience': json.loads(resume.experience),
                'projects': json.loads(resume.projects),
                'skills': json.loads(resume.skills)
            }
        else:
            # Analyze resume data directly
            resume_data = data.get('resume_data', {})
        
        # Perform AI/ML analysis
        analysis_result = resume_analyzer.analyze_resume(resume_data)
        
        return jsonify({
            'success': True,
            'analysis': analysis_result
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/upload-resume', methods=['POST'])
def upload_resume():
    """Upload and parse existing resume file"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file uploaded'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        # Parse uploaded resume
        parsed_data = resume_analyzer.parse_uploaded_resume(file)
        
        return jsonify({
            'success': True,
            'parsed_data': parsed_data
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/skill-recommendations/<skill>')
def get_skill_recommendations(skill):
    """Get YouTube course recommendations for specific skill"""
    try:
        recommendations = resume_analyzer.get_course_recommendations(skill)
        return jsonify({
            'success': True,
            'recommendations': recommendations
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.before_first_request
def create_tables():
    """Create database tables"""
    db.create_all()
    
    # Create default user if not exists
    if not User.query.first():
        default_user = User(
            username='demo_user',
            email='demo@example.com',
            created_at=datetime.utcnow()
        )
        db.session.add(default_user)
        db.session.commit()

if __name__ == '__main__':
    # Ensure required directories exist
    os.makedirs('generated_resumes', exist_ok=True)
    os.makedirs('uploaded_resumes', exist_ok=True)
    os.makedirs('static/images', exist_ok=True)
    
    app.run(debug=True, host='0.0.0.0', port=5000)