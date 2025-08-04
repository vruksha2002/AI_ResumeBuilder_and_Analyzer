from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import json

db = SQLAlchemy()

class Resume(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, nullable=True)  # Optional user association
    template_id = db.Column(db.Integer, default=0)
    
    # Personal Information
    full_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    phone = db.Column(db.String(20))
    location = db.Column(db.String(100))
    linkedin = db.Column(db.String(200))
    website = db.Column(db.String(200))
    summary = db.Column(db.Text)
    
    # JSON fields for complex data
    experience = db.Column(db.Text)  # JSON string
    education = db.Column(db.Text)   # JSON string
    skills = db.Column(db.Text)      # JSON string
    certifications = db.Column(db.Text)  # JSON string
    projects = db.Column(db.Text)    # JSON string
    
    # Metadata
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def __repr__(self):
        return f'<Resume {self.full_name}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'template_id': self.template_id,
            'personal': {
                'full_name': self.full_name,
                'email': self.email,
                'phone': self.phone,
                'location': self.location,
                'linkedin': self.linkedin,
                'website': self.website,
                'summary': self.summary
            },
            'experience': json.loads(self.experience) if self.experience else [],
            'education': json.loads(self.education) if self.education else [],
            'skills': json.loads(self.skills) if self.skills else [],
            'certifications': json.loads(self.certifications) if self.certifications else [],
            'projects': json.loads(self.projects) if self.projects else [],
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }

class ATSAnalysis(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    resume_id = db.Column(db.Integer, db.ForeignKey('resume.id'), nullable=True)
    
    # Analysis Results
    overall_score = db.Column(db.Integer, default=0)
    formatting_score = db.Column(db.Integer, default=0)
    keywords_score = db.Column(db.Integer, default=0)
    experience_score = db.Column(db.Integer, default=0)
    education_score = db.Column(db.Integer, default=0)
    skills_score = db.Column(db.Integer, default=0)
    contact_score = db.Column(db.Integer, default=0)
    
    # Analysis Details
    issues = db.Column(db.Text)  # JSON string
    keywords_found = db.Column(db.Text)  # JSON string
    keywords_missing = db.Column(db.Text)  # JSON string
    recommendations = db.Column(db.Text)  # JSON string
    
    # Job Description (if provided)
    job_description = db.Column(db.Text)
    
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        return f'<ATSAnalysis {self.id}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'resume_id': self.resume_id,
            'overall_score': self.overall_score,
            'scores': {
                'formatting': self.formatting_score,
                'keywords': self.keywords_score,
                'experience': self.experience_score,
                'education': self.education_score,
                'skills': self.skills_score,
                'contact': self.contact_score
            },
            'issues': json.loads(self.issues) if self.issues else [],
            'keywords': {
                'found': json.loads(self.keywords_found) if self.keywords_found else [],
                'missing': json.loads(self.keywords_missing) if self.keywords_missing else []
            },
            'recommendations': json.loads(self.recommendations) if self.recommendations else [],
            'job_description': self.job_description,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class SkillAnalysis(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    target_role = db.Column(db.String(100), nullable=False)
    
    # Current Skills
    current_skills = db.Column(db.Text)  # JSON string
    missing_skills = db.Column(db.Text)  # JSON string
    
    # Learning Recommendations
    recommendations = db.Column(db.Text)  # JSON string
    learning_path = db.Column(db.Text)   # JSON string
    
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        return f'<SkillAnalysis {self.target_role}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'target_role': self.target_role,
            'current_skills': json.loads(self.current_skills) if self.current_skills else [],
            'missing_skills': json.loads(self.missing_skills) if self.missing_skills else [],
            'recommendations': json.loads(self.recommendations) if self.recommendations else [],
            'learning_path': json.loads(self.learning_path) if self.learning_path else [],
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

