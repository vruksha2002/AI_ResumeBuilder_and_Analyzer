from flask import Blueprint, jsonify, request
from flask_cors import cross_origin
from src.models.resume import Resume, ATSAnalysis, SkillAnalysis, db
import json
import random

resume_bp = Blueprint('resume', __name__)

# Resume CRUD Operations
@resume_bp.route('/resumes', methods=['GET'])
@cross_origin()
def get_resumes():
    """Get all resumes"""
    resumes = Resume.query.all()
    return jsonify([resume.to_dict() for resume in resumes])

@resume_bp.route('/resumes', methods=['POST'])
@cross_origin()
def create_resume():
    """Create a new resume"""
    data = request.json
    
    resume = Resume(
        user_id=data.get('user_id'),
        template_id=data.get('template_id', 0),
        full_name=data.get('personal', {}).get('full_name', ''),
        email=data.get('personal', {}).get('email', ''),
        phone=data.get('personal', {}).get('phone', ''),
        location=data.get('personal', {}).get('location', ''),
        linkedin=data.get('personal', {}).get('linkedin', ''),
        website=data.get('personal', {}).get('website', ''),
        summary=data.get('personal', {}).get('summary', ''),
        experience=json.dumps(data.get('experience', [])),
        education=json.dumps(data.get('education', [])),
        skills=json.dumps(data.get('skills', [])),
        certifications=json.dumps(data.get('certifications', [])),
        projects=json.dumps(data.get('projects', []))
    )
    
    db.session.add(resume)
    db.session.commit()
    return jsonify(resume.to_dict()), 201

@resume_bp.route('/resumes/<int:resume_id>', methods=['GET'])
@cross_origin()
def get_resume(resume_id):
    """Get a specific resume"""
    resume = Resume.query.get_or_404(resume_id)
    return jsonify(resume.to_dict())

@resume_bp.route('/resumes/<int:resume_id>', methods=['PUT'])
@cross_origin()
def update_resume(resume_id):
    """Update a resume"""
    resume = Resume.query.get_or_404(resume_id)
    data = request.json
    
    # Update personal information
    personal = data.get('personal', {})
    resume.full_name = personal.get('full_name', resume.full_name)
    resume.email = personal.get('email', resume.email)
    resume.phone = personal.get('phone', resume.phone)
    resume.location = personal.get('location', resume.location)
    resume.linkedin = personal.get('linkedin', resume.linkedin)
    resume.website = personal.get('website', resume.website)
    resume.summary = personal.get('summary', resume.summary)
    
    # Update other sections
    resume.template_id = data.get('template_id', resume.template_id)
    resume.experience = json.dumps(data.get('experience', json.loads(resume.experience or '[]')))
    resume.education = json.dumps(data.get('education', json.loads(resume.education or '[]')))
    resume.skills = json.dumps(data.get('skills', json.loads(resume.skills or '[]')))
    resume.certifications = json.dumps(data.get('certifications', json.loads(resume.certifications or '[]')))
    resume.projects = json.dumps(data.get('projects', json.loads(resume.projects or '[]')))
    
    db.session.commit()
    return jsonify(resume.to_dict())

@resume_bp.route('/resumes/<int:resume_id>', methods=['DELETE'])
@cross_origin()
def delete_resume(resume_id):
    """Delete a resume"""
    resume = Resume.query.get_or_404(resume_id)
    db.session.delete(resume)
    db.session.commit()
    return '', 204

# AI Content Generation
@resume_bp.route('/ai/generate-content', methods=['POST'])
@cross_origin()
def generate_ai_content():
    """Generate AI content for resume sections"""
    data = request.json
    content_type = data.get('type')  # 'summary', 'experience', 'skills'
    context = data.get('context', {})
    
    # Mock AI content generation
    suggestions = {
        'summary': [
            "Dynamic and results-oriented professional with expertise in driving business growth and leading cross-functional teams.",
            "Innovative problem-solver with a proven track record of delivering high-impact solutions and exceeding performance targets.",
            "Strategic thinker with strong analytical skills and experience in optimizing processes for maximum efficiency."
        ],
        'experience': [
            "• Led cross-functional team of 12 members to deliver project 2 weeks ahead of schedule",
            "• Increased operational efficiency by 25% through process optimization initiatives", 
            "• Managed budget of $500K+ while maintaining 98% accuracy in financial reporting",
            "• Implemented new systems that reduced processing time by 40%",
            "• Collaborated with stakeholders to define requirements and deliver solutions"
        ],
        'skills': [
            "Project Management", "Data Analysis", "Strategic Planning", "Team Leadership",
            "Process Optimization", "Budget Management", "Stakeholder Communication"
        ]
    }
    
    if content_type in suggestions:
        if content_type == 'summary':
            content = random.choice(suggestions[content_type])
        else:
            content = '\n'.join(random.sample(suggestions[content_type], min(3, len(suggestions[content_type]))))
    else:
        content = "AI-generated content will appear here..."
    
    return jsonify({'content': content})

# ATS Analysis
@resume_bp.route('/ats/analyze', methods=['POST'])
@cross_origin()
def analyze_ats():
    """Analyze resume for ATS compatibility"""
    data = request.json
    resume_data = data.get('resume_data', {})
    job_description = data.get('job_description', '')
    
    # Mock ATS analysis
    analysis = ATSAnalysis(
        overall_score=random.randint(70, 95),
        formatting_score=random.randint(80, 95),
        keywords_score=random.randint(60, 85),
        experience_score=random.randint(75, 90),
        education_score=random.randint(85, 95),
        skills_score=random.randint(65, 80),
        contact_score=random.randint(90, 100),
        issues=json.dumps([
            {
                'type': 'critical',
                'category': 'Formatting',
                'title': 'Tables detected',
                'description': 'Your resume contains tables which may not be parsed correctly by ATS systems.',
                'suggestion': 'Replace tables with simple text formatting using bullet points and clear section headers.'
            },
            {
                'type': 'warning',
                'category': 'Keywords',
                'title': 'Missing key skills',
                'description': 'Your resume is missing important keywords from the job description.',
                'suggestion': 'Add relevant skills and keywords naturally throughout your resume.'
            }
        ]),
        keywords_found=json.dumps(['JavaScript', 'React', 'Node.js', 'SQL', 'Git']),
        keywords_missing=json.dumps(['Python', 'Machine Learning', 'Data Analysis']),
        recommendations=json.dumps([
            'Add missing keywords naturally throughout your resume',
            'Remove tables and use simple formatting',
            'Include more quantified achievements',
            'Optimize your professional summary with relevant keywords'
        ]),
        job_description=job_description
    )
    
    db.session.add(analysis)
    db.session.commit()
    return jsonify(analysis.to_dict()), 201

@resume_bp.route('/ats/analyses', methods=['GET'])
@cross_origin()
def get_ats_analyses():
    """Get all ATS analyses"""
    analyses = ATSAnalysis.query.all()
    return jsonify([analysis.to_dict() for analysis in analyses])

@resume_bp.route('/ats/analyses/<int:analysis_id>', methods=['GET'])
@cross_origin()
def get_ats_analysis(analysis_id):
    """Get a specific ATS analysis"""
    analysis = ATSAnalysis.query.get_or_404(analysis_id)
    return jsonify(analysis.to_dict())

# Skill Development
@resume_bp.route('/skills/analyze', methods=['POST'])
@cross_origin()
def analyze_skills():
    """Analyze skills and provide development recommendations"""
    data = request.json
    target_role = data.get('target_role', '')
    
    # Mock skill analysis
    skill_analysis = SkillAnalysis(
        target_role=target_role,
        current_skills=json.dumps([
            {'name': 'JavaScript', 'level': 85, 'category': 'Programming'},
            {'name': 'React', 'level': 80, 'category': 'Frontend'},
            {'name': 'HTML/CSS', 'level': 90, 'category': 'Frontend'},
            {'name': 'Git', 'level': 75, 'category': 'Tools'},
            {'name': 'SQL', 'level': 60, 'category': 'Database'}
        ]),
        missing_skills=json.dumps([
            {'name': 'Python', 'importance': 'High', 'category': 'Programming', 'demand': 95},
            {'name': 'Machine Learning', 'importance': 'High', 'category': 'AI/ML', 'demand': 88},
            {'name': 'Docker', 'importance': 'Medium', 'category': 'DevOps', 'demand': 82},
            {'name': 'AWS', 'importance': 'High', 'category': 'Cloud', 'demand': 90}
        ]),
        recommendations=json.dumps([
            {
                'id': 1,
                'skill': 'Python',
                'type': 'course',
                'title': 'Machine Learning Specialization',
                'provider': 'Coursera (Andrew Ng)',
                'rating': 4.9,
                'students': '4,700,000',
                'duration': '3 months',
                'price': '$49/month',
                'link': 'https://www.coursera.org/specializations/machine-learning-introduction',
                'description': 'Master fundamental AI concepts and develop practical machine learning skills in the beginner-friendly, 3-course program by AI visionary Andrew Ng.'
            },
            {
                'id': 2,
                'skill': 'Python',
                'type': 'youtube',
                'title': 'Python Full Course for Beginners [2025]',
                'provider': 'Programming with Mosh',
                'rating': 4.8,
                'views': '44M views',
                'duration': '1 hour 48 minutes',
                'price': 'Free',
                'link': 'https://www.youtube.com/watch?v=K5KVEU3aaeQ',
                'description': 'Python tutorial for beginners - Learn Python programming in this complete course. Perfect for absolute beginners.'
            },
            {
                'id': 3,
                'skill': 'Machine Learning',
                'type': 'course',
                'title': 'Supervised Machine Learning: Regression and Classification',
                'provider': 'Coursera (Stanford)',
                'rating': 4.9,
                'students': '2,800,000',
                'duration': '33 hours',
                'price': '$49/month',
                'link': 'https://www.coursera.org/learn/machine-learning',
                'description': 'Learn the fundamentals of machine learning and how to use these techniques to build real-world AI applications.'
            },
            {
                'id': 4,
                'skill': 'AWS',
                'type': 'certification',
                'title': 'AWS Certified Solutions Architect - Associate',
                'provider': 'Amazon Web Services',
                'rating': 4.7,
                'students': '500,000',
                'duration': '3-6 months',
                'price': '$150',
                'link': 'https://aws.amazon.com/certification/certified-solutions-architect-associate/',
                'description': 'Validate technical skills and cloud expertise to grow your career and business with AWS certification.'
            },
            {
                'id': 5,
                'skill': 'Docker',
                'type': 'youtube',
                'title': 'Docker Tutorial for Beginners',
                'provider': 'TechWorld with Nana',
                'rating': 4.9,
                'views': '2.5M views',
                'duration': '3 hours 10 minutes',
                'price': 'Free',
                'link': 'https://www.youtube.com/watch?v=3c-iBn73dDE',
                'description': 'Complete Docker tutorial covering all the concepts you need to know as a beginner to get started with Docker.'
            },
            {
                'id': 6,
                'skill': 'Python',
                'type': 'course',
                'title': 'Python for Data Science, AI & Development',
                'provider': 'Coursera (IBM)',
                'rating': 4.6,
                'students': '400,000',
                'duration': '25 hours',
                'price': '$39/month',
                'link': 'https://www.coursera.org/learn/python-for-applied-data-science-ai',
                'description': 'Learn Python programming for data science, AI development, and software engineering applications.'
            }
        ]),
        learning_path=json.dumps([
            {'step': 1, 'skill': 'Python Fundamentals', 'duration': '4-6 weeks', 'priority': 'High'},
            {'step': 2, 'skill': 'Data Structures & Algorithms', 'duration': '6-8 weeks', 'priority': 'High'},
            {'step': 3, 'skill': 'Machine Learning Basics', 'duration': '8-10 weeks', 'priority': 'High'},
            {'step': 4, 'skill': 'Cloud Platforms (AWS)', 'duration': '4-6 weeks', 'priority': 'Medium'}
        ])
    )
    
    db.session.add(skill_analysis)
    db.session.commit()
    return jsonify(skill_analysis.to_dict()), 201

@resume_bp.route('/skills/analyses', methods=['GET'])
@cross_origin()
def get_skill_analyses():
    """Get all skill analyses"""
    analyses = SkillAnalysis.query.all()
    return jsonify([analysis.to_dict() for analysis in analyses])

@resume_bp.route('/skills/analyses/<int:analysis_id>', methods=['GET'])
@cross_origin()
def get_skill_analysis(analysis_id):
    """Get a specific skill analysis"""
    analysis = SkillAnalysis.query.get_or_404(analysis_id)
    return jsonify(analysis.to_dict())

# Templates
@resume_bp.route('/templates', methods=['GET'])
@cross_origin()
def get_templates():
    """Get available resume templates"""
    templates = [
        {'id': 0, 'name': 'Professional', 'ats_score': 95, 'category': 'business'},
        {'id': 1, 'name': 'Modern', 'ats_score': 92, 'category': 'tech'},
        {'id': 2, 'name': 'Creative', 'ats_score': 88, 'category': 'design'},
        {'id': 3, 'name': 'Executive', 'ats_score': 96, 'category': 'leadership'}
    ]
    return jsonify(templates)

# Health check
@resume_bp.route('/health', methods=['GET'])
@cross_origin()
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'message': 'AI Resume Builder API is running'})

