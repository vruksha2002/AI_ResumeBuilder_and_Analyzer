from flask import Flask, render_template, request, jsonify, send_file
import os
from werkzeug.utils import secure_filename
import spacy
import nltk
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
import docx2txt
import PyPDF2
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import pandas as pd
import json
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from datetime import datetime

app = Flask(__name__)

# Configure upload folder
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'pdf', 'docx'}
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# Download NLTK data
nltk.download('punkt')
nltk.download('stopwords')

# Load SpaCy model
nlp = spacy.load('en_core_web_sm')  # Load SpaCy English model

# Sample job description for analysis
SAMPLE_JOB_DESCRIPTION = """
Senior Software Engineer

Requirements:
- 5+ years of experience in software development
- Strong knowledge of Python and JavaScript
- Experience with cloud platforms (AWS, Azure)
- Proficiency in database technologies (SQL, NoSQL)
- Knowledge of machine learning frameworks
- Excellent problem-solving skills
"""

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def extract_text_from_file(file_path):
    try:
        if file_path.endswith('.pdf'):
            with open(file_path, 'rb') as file:
                pdf_reader = PyPDF2.PdfReader(file)
                text = ""
                for page in pdf_reader.pages:
                    text += page.extract_text()
                return text
        elif file_path.endswith('.docx'):
            return docx2txt.process(file_path)
        return ""
    except Exception as e:
        print(f"Error extracting text: {str(e)}")
        return ""

def analyze_resume(resume_text, job_description=SAMPLE_JOB_DESCRIPTION):
    # Extract key sections using SpaCy
    doc = nlp(resume_text)
    
    # Extract personal info
    personal_info = {
        'name': '',
        'email': '',
        'phone': ''
    }
    
    # Extract education
    education = []
    
    # Extract work experience
    experience = []
    
    # Extract skills
    skills = []
    
    # Basic keyword matching
    job_keywords = set(word_tokenize(job_description.lower()))
    resume_keywords = set(word_tokenize(resume_text.lower()))
    
    # Calculate similarity score
    vectorizer = TfidfVectorizer(stop_words='english')
    tfidf_matrix = vectorizer.fit_transform([job_description, resume_text])
    similarity_score = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0] * 100
    
    # Get missing skills
    missing_skills = job_keywords - resume_keywords
    
    return {
        'score': round(similarity_score, 2),
        'missing_skills': list(missing_skills),
        'personal_info': personal_info,
        'education': education,
        'experience': experience,
        'skills': skills
    }

def create_pdf_resume(data, template='template1'):
    try:
        filename = f'resume_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
        filepath = os.path.join('static', 'resumes', filename)
        
        # Create directories if they don't exist
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        
        c = canvas.Canvas(filepath, pagesize=letter)
        width, height = letter
        
        # Add content based on template
        if template == 'template1':
            # Add personal info
            c.setFont("Helvetica-Bold", 24)
            c.drawString(50, height - 50, data.get('name', 'Name'))
            c.setFont("Helvetica", 12)
            c.drawString(50, height - 80, data.get('email', 'Email'))
            c.drawString(50, height - 100, data.get('phone', 'Phone'))
            
            # Add education
            c.setFont("Helvetica-Bold", 14)
            c.drawString(50, height - 150, "Education")
            y = height - 170
            for edu in data.get('education', []):
                c.setFont("Helvetica", 12)
                c.drawString(50, y, edu)
                y -= 20
            
            # Add experience
            c.setFont("Helvetica-Bold", 14)
            c.drawString(50, y - 20, "Work Experience")
            y -= 40
            for exp in data.get('experience', []):
                c.setFont("Helvetica", 12)
                c.drawString(50, y, exp)
                y -= 20
            
            # Add skills
            c.setFont("Helvetica-Bold", 14)
            c.drawString(50, y - 20, "Skills")
            y -= 40
            for skill in data.get('skills', []):
                c.setFont("Helvetica", 12)
                c.drawString(50, y, skill)
                y -= 20
            
            # Add projects
            c.setFont("Helvetica-Bold", 14)
            c.drawString(50, y - 20, "Projects")
            y -= 40
            for project in data.get('projects', []):
                c.setFont("Helvetica", 12)
                c.drawString(50, y, project)
                y -= 20
        
        c.save()
        return filename
    except Exception as e:
        print(f"Error creating PDF: {str(e)}")
        return None

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/build-resume', methods=['POST'])
def build_resume():
    data = request.json
    filename = create_pdf_resume(data)
    return jsonify({'filename': filename})

@app.route('/analyze-resume', methods=['POST'])
def analyze_resume_endpoint():
    if 'resume' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    
    file = request.files['resume']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)
        
        resume_text = extract_text_from_file(file_path)
        analysis = analyze_resume(resume_text)
        
        return jsonify(analysis)
    
    return jsonify({'error': 'Invalid file type'}), 400

@app.route('/download/<filename>')
def download_resume(filename):
    return send_file(os.path.join('static', 'resumes', filename), as_attachment=True)

if __name__ == '__main__':
    os.makedirs('uploads', exist_ok=True)
    os.makedirs(os.path.join('static', 'resumes'), exist_ok=True)
    app.run(debug=True)
