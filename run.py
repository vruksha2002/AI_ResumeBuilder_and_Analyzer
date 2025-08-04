#!/usr/bin/env python3
"""
AI Resume Builder & Analyzer
Run script for the application
"""

import os
import sys
from app import app, db

def create_directories():
    """Create necessary directories if they don't exist"""
    directories = [
        'generated_resumes',
        'uploaded_resumes',
        'static/images',
        'templates/resume_templates'
    ]
    
    for directory in directories:
        os.makedirs(directory, exist_ok=True)
        print(f"✓ Directory created/verified: {directory}")

def check_dependencies():
    """Check if all required dependencies are installed"""
    try:
        import nltk
        import spacy
        import sklearn
        import flask
        import pandas
        import numpy
        print("✓ All core dependencies are installed")
        return True
    except ImportError as e:
        print(f"✗ Missing dependency: {e}")
        print("Please run: pip install -r requirements.txt")
        return False

def download_nltk_data():
    """Download required NLTK data"""
    try:
        import nltk
        print("Downloading NLTK data...")
        nltk.download('punkt', quiet=True)
        nltk.download('stopwords', quiet=True)
        print("✓ NLTK data downloaded")
    except Exception as e:
        print(f"Warning: Could not download NLTK data: {e}")

def check_spacy_model():
    """Check if spaCy English model is installed"""
    try:
        import spacy
        nlp = spacy.load('en_core_web_sm')
        print("✓ spaCy English model is available")
        return True
    except OSError:
        print("✗ spaCy English model not found")
        print("Please run: python -m spacy download en_core_web_sm")
        return False

def initialize_database():
    """Initialize the database"""
    try:
        with app.app_context():
            db.create_all()
            print("✓ Database initialized successfully")
            
            # Create default user if not exists
            from database import User
            if not User.query.first():
                default_user = User(
                    username='demo_user',
                    email='demo@example.com'
                )
                db.session.add(default_user)
                db.session.commit()
                print("✓ Default user created")
                
    except Exception as e:
        print(f"✗ Database initialization failed: {e}")
        print("Please check your database configuration in .env file")
        return False
    
    return True

def main():
    """Main function to run the application"""
    print("🚀 Starting AI Resume Builder & Analyzer")
    print("=" * 50)
    
    # Check dependencies
    if not check_dependencies():
        sys.exit(1)
    
    # Create directories
    create_directories()
    
    # Download NLTK data
    download_nltk_data()
    
    # Check spaCy model
    if not check_spacy_model():
        print("Warning: Some NLP features may not work properly")
    
    # Initialize database
    if not initialize_database():
        print("Warning: Database initialization failed")
    
    print("=" * 50)
    print("✅ Application setup complete!")
    print(f"🌐 Starting server on http://localhost:5000")
    print("📊 Features available:")
    print("   • AI-powered resume builder")
    print("   • Machine learning analysis")
    print("   • ATS compatibility scoring")
    print("   • Skills gap analysis")
    print("   • Course recommendations")
    print("=" * 50)
    
    # Run the application
    try:
        app.run(
            debug=True,
            host='0.0.0.0',
            port=5000,
            threaded=True
        )
    except KeyboardInterrupt:
        print("\n👋 Application stopped by user")
    except Exception as e:
        print(f"❌ Application error: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()