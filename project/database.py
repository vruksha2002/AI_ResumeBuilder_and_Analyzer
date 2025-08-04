from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationship with resumes
    resumes = db.relationship('Resume', backref='user', lazy=True)
    
    def __repr__(self):
        return f'<User {self.username}>'

class Resume(db.Model):
    __tablename__ = 'resumes'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    template_id = db.Column(db.String(50), nullable=False)
    
    # Resume sections stored as JSON
    personal_info = db.Column(db.Text, nullable=False)
    education = db.Column(db.Text)
    experience = db.Column(db.Text)
    projects = db.Column(db.Text)
    skills = db.Column(db.Text)
    
    # Metadata
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Analysis results
    ats_score = db.Column(db.Float)
    analysis_data = db.Column(db.Text)  # JSON stored analysis results
    
    def __repr__(self):
        return f'<Resume {self.id}>'

class AnalysisHistory(db.Model):
    __tablename__ = 'analysis_history'
    
    id = db.Column(db.Integer, primary_key=True)
    resume_id = db.Column(db.Integer, db.ForeignKey('resumes.id'), nullable=False)
    ats_score = db.Column(db.Float, nullable=False)
    strengths = db.Column(db.Text)  # JSON array
    improvements = db.Column(db.Text)  # JSON array
    missing_skills = db.Column(db.Text)  # JSON array
    recommendations = db.Column(db.Text)  # JSON array
    analyzed_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        return f'<Analysis {self.id}>'