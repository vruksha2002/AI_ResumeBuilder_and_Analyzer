import os
import urllib.parse
from dotenv import load_dotenv

load_dotenv()

class Config:
    # Database Configuration
    MYSQL_HOST = os.environ.get('MYSQL_HOST', 'localhost')
    MYSQL_USER = os.environ.get('MYSQL_USER', 'root')

    raw_password = os.environ.get('MYSQL_PASSWORD', 'password')
    MYSQL_PASSWORD = urllib.parse.quote(raw_password)

    MYSQL_DB = os.environ.get('MYSQL_DB', 'resume_builder')
    
    SQLALCHEMY_DATABASE_URI = f"mysql+pymysql://{MYSQL_USER}:{MYSQL_PASSWORD}@{MYSQL_HOST}/{MYSQL_DB}"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # Secret Key for Flask
    SECRET_KEY = os.environ.get('SECRET_KEY', 'your-secret-key-here')
    
    # File Upload Configuration
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size
    UPLOAD_FOLDER = 'uploaded_resumes'
    
    # AI/ML Configuration
    SPACY_MODEL = 'en_core_web_sm'
    
    # YouTube API (Optional)
    YOUTUBE_API_KEY = os.environ.get('YOUTUBE_API_KEY', '')