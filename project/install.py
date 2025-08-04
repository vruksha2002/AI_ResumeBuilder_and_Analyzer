#!/usr/bin/env python3
"""
Installation script for AI Resume Builder & Analyzer
This script will set up the complete environment
"""

import os
import sys
import subprocess
import platform

def run_command(command, description):
    """Run a command and handle errors"""
    print(f"📦 {description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ {description} completed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ {description} failed: {e}")
        print(f"Error output: {e.stderr}")
        return False

def check_python_version():
    """Check if Python version is compatible"""
    version = sys.version_info
    if version.major < 3 or (version.major == 3 and version.minor < 8):
        print("❌ Python 3.8 or higher is required")
        print(f"Current version: {version.major}.{version.minor}.{version.micro}")
        return False
    
    print(f"✅ Python version {version.major}.{version.minor}.{version.micro} is compatible")
    return True

def check_mysql():
    """Check if MySQL is available"""
    try:
        result = subprocess.run("mysql --version", shell=True, capture_output=True, text=True)
        if result.returncode == 0:
            print("✅ MySQL is available")
            return True
    except:
        pass
    
    print("⚠️  MySQL not found. Please install MySQL before proceeding.")
    print("Visit: https://dev.mysql.com/downloads/mysql/")
    return False

def install_python_packages():
    """Install Python packages"""
    packages = [
        "Flask==2.3.3",
        "Flask-CORS==4.0.0",
        "Flask-SQLAlchemy==3.0.5",
        "PyMySQL==1.1.0",
        "nltk==3.8.1",
        "scikit-learn==1.3.0",
        "pandas==2.0.3",
        "numpy==1.24.3",
        "spacy==3.6.1",
        "textblob==0.17.1",
        "xhtml2pdf==0.2.11",
        "PyPDF2==3.0.1",
        "python-docx==0.8.11",
        "requests==2.31.0",
        "python-dotenv==1.0.0",
        "Werkzeug==2.3.7",
        "pyresparser==1.0.6",
        "pdfplumber==0.9.0"
    ]
    
    print("📦 Installing Python packages...")
    for package in packages:
        if not run_command(f"pip install {package}", f"Installing {package.split('==')[0]}"):
            return False
    
    return True

def download_nlp_models():
    """Download required NLP models"""
    commands = [
        ("python -m spacy download en_core_web_sm", "Downloading spaCy English model"),
        ("python -c \"import nltk; nltk.download('punkt'); nltk.download('stopwords')\"", "Downloading NLTK data")
    ]
    
    for command, description in commands:
        if not run_command(command, description):
            print(f"⚠️  {description} failed, but continuing...")
    
    return True

def create_directories():
    """Create necessary directories"""
    directories = [
        'generated_resumes',
        'uploaded_resumes',
        'static/images',
        'templates/resume_templates',
        'logs'
    ]
    
    print("📁 Creating directories...")
    for directory in directories:
        os.makedirs(directory, exist_ok=True)
        print(f"✅ Created directory: {directory}")
    
    return True

def create_env_file():
    """Create .env file if it doesn't exist"""
    if os.path.exists('.env'):
        print("✅ .env file already exists")
        return True
    
    env_content = """# Database Configuration
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password_here
MYSQL_DB=resume_builder

# Flask Configuration
SECRET_KEY=your-secret-key-here-change-this-in-production

# Optional: YouTube API Key for enhanced course recommendations
YOUTUBE_API_KEY=your-youtube-api-key-here

# Optional: OpenAI API Key for enhanced NLP features
OPENAI_API_KEY=your-openai-api-key-here
"""
    
    try:
        with open('.env', 'w') as f:
            f.write(env_content)
        print("✅ Created .env file")
        print("⚠️  Please edit .env file with your database credentials")
        return True
    except Exception as e:
        print(f"❌ Failed to create .env file: {e}")
        return False

def setup_database():
    """Setup database"""
    print("🗄️  Setting up database...")
    print("Please ensure MySQL is running and you have created the database.")
    print("Run the following SQL command in MySQL:")
    print("CREATE DATABASE resume_builder;")
    
    response = input("Have you created the database? (y/n): ").lower()
    if response != 'y':
        print("Please create the database and run the installation again.")
        return False
    
    return True

def main():
    """Main installation function"""
    print("🚀 AI Resume Builder & Analyzer Installation")
    print("=" * 60)
    print("This script will install all dependencies and set up the environment.")
    print("=" * 60)
    
    # Check Python version
    if not check_python_version():
        sys.exit(1)
    
    # Check MySQL
    if not check_mysql():
        response = input("Continue without MySQL check? (y/n): ").lower()
        if response != 'y':
            sys.exit(1)
    
    # Install Python packages
    if not install_python_packages():
        print("❌ Failed to install Python packages")
        sys.exit(1)
    
    # Download NLP models
    download_nlp_models()
    
    # Create directories
    create_directories()
    
    # Create .env file
    create_env_file()
    
    # Setup database
    setup_database()
    
    print("=" * 60)
    print("🎉 Installation completed successfully!")
    print("=" * 60)
    print("Next steps:")
    print("1. Edit .env file with your database credentials")
    print("2. Run: python run.py")
    print("3. Open http://localhost:5000 in your browser")
    print("=" * 60)
    print("📚 Documentation: README.md")
    print("🐛 Issues: https://github.com/yourusername/ai-resume-builder/issues")
    print("=" * 60)

if __name__ == '__main__':
    main()