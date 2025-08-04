# AI Resume Builder & Analyzer - Complete Setup Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Project Download & Setup](#project-download--setup)
3. [Environment Configuration](#environment-configuration)
4. [Database Setup](#database-setup)
5. [Dependencies Installation](#dependencies-installation)
6. [Running the Project](#running-the-project)
7. [Troubleshooting](#troubleshooting)
8. [Project Features](#project-features)
9. [AI/ML Components](#aiml-components)

---

## 🔧 Prerequisites

Before starting, ensure you have the following installed on your system:

### Required Software:
1. **Python 3.8 or higher**
   - Download from: https://www.python.org/downloads/
   - During installation, check "Add Python to PATH"

2. **MySQL Server**
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Remember your root password during installation

3. **Visual Studio Code**
   - Download from: https://code.visualstudio.com/

4. **Git** (Optional but recommended)
   - Download from: https://git-scm.com/downloads

### VS Code Extensions (Recommended):
- Python
- MySQL
- HTML CSS Support
- JavaScript (ES6) code snippets

---

## 📁 Project Download & Setup

### Step 1: Download and Extract
1. Download the project zip file from the export option
2. Extract the zip file to your desired location (e.g., `C:\Projects\ai-resume-builder`)
3. Open VS Code
4. Go to `File > Open Folder` and select the extracted project folder

### Step 2: Open Terminal in VS Code
1. In VS Code, press `Ctrl + `` (backtick) to open the integrated terminal
2. Ensure you're in the project root directory

---

## 🔐 Environment Configuration

### Step 1: Create Virtual Environment
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

### Step 2: Create .env File
Create a `.env` file in the project root with the following content:

```env
# Database Configuration
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_mysql_password_here
MYSQL_DB=resume_builder

# Flask Configuration
SECRET_KEY=your-secret-key-change-this-in-production

# Optional: YouTube API Key for enhanced course recommendations
YOUTUBE_API_KEY=your-youtube-api-key-here

# Optional: OpenAI API Key for enhanced NLP features
OPENAI_API_KEY=your-openai-api-key-here
```

**Important:** Replace `your_mysql_password_here` with your actual MySQL root password.

---

## 🗄️ Database Setup

### Step 1: Start MySQL Service
- **Windows:** Open Services and start "MySQL80" service
- **macOS:** `sudo /usr/local/mysql/support-files/mysql.server start`
- **Linux:** `sudo systemctl start mysql`

### Step 2: Create Database
Open MySQL Command Line Client or MySQL Workbench and run:

```sql
CREATE DATABASE resume_builder;
USE resume_builder;
```

### Step 3: Verify Database Connection
Test your database connection:
```bash
mysql -u root -p
# Enter your password
SHOW DATABASES;
# You should see 'resume_builder' in the list
EXIT;
```

---

## 📦 Dependencies Installation

### Step 1: Install Python Packages
```bash
# Ensure virtual environment is activated
pip install --upgrade pip

# Install all required packages
pip install Flask==2.3.3
pip install Flask-CORS==4.0.0
pip install Flask-SQLAlchemy==3.0.5
pip install PyMySQL==1.1.0
pip install nltk==3.8.1
pip install scikit-learn==1.3.0
pip install pandas==2.0.3
pip install numpy==1.24.3
pip install spacy==3.6.1
pip install textblob==0.17.1
pip install xhtml2pdf==0.2.11
pip install PyPDF2==3.0.1
pip install python-docx==0.8.11
pip install requests==2.31.0
pip install python-dotenv==1.0.0
pip install Werkzeug==2.3.7
pip install pyresparser==1.0.6
pip install pdfplumber==0.9.0
```

### Step 2: Download NLP Models
```bash
# Download spaCy English model
python -m spacy download en_core_web_sm

# Download NLTK data
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords')"
```

### Step 3: Verify Installation
```bash
python -c "import flask, sklearn, pandas, numpy, spacy, nltk; print('All packages installed successfully!')"
```

---

## 🚀 Running the Project

### Step 1: Initialize Database Tables
```bash
python -c "from app import app, db; app.app_context().push(); db.create_all(); print('Database tables created successfully!')"
```

### Step 2: Start the Application
```bash
# Method 1: Using app.py
python app.py

# Method 2: Using run.py (recommended)
python run.py

# Method 3: Using Flask command
flask run
```

### Step 3: Access the Application
1. Open your web browser
2. Navigate to: `http://localhost:5000`
3. You should see the AI Resume Builder homepage

---

## 🔧 Troubleshooting

### Common Issues and Solutions:

#### 1. **MySQL Connection Error**
```
Error: (2003, "Can't connect to MySQL server")
```
**Solution:**
- Ensure MySQL service is running
- Check your MySQL password in `.env` file
- Verify database name exists

#### 2. **spaCy Model Not Found**
```
OSError: [E050] Can't find model 'en_core_web_sm'
```
**Solution:**
```bash
python -m spacy download en_core_web_sm
```

#### 3. **Port Already in Use**
```
OSError: [Errno 48] Address already in use
```
**Solution:**
- Kill the process using port 5000:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

#### 4. **Template Selection Not Working**
**Solution:**
- Check if templates are loading by opening browser developer tools (F12)
- Ensure JavaScript files are loading correctly
- Clear browser cache

#### 5. **YouTube Links Not Clickable**
**Solution:**
- The links should open in new tabs
- Check if popup blocker is enabled
- Ensure JavaScript is enabled in browser

#### 6. **PDF Generation Fails**
**Solution:**
- Ensure all required directories exist:
```bash
mkdir generated_resumes
mkdir uploaded_resumes
mkdir static/images
```

---

## 🎯 Project Features

### 1. **Resume Builder**
- **Template Selection:** 4 professional templates
- **Step-by-step Form:** Guided resume creation
- **Auto-save:** Prevents data loss
- **PDF Generation:** High-quality output
- **File Upload:** Parse existing resumes

### 2. **AI Resume Analyzer**
- **ATS Scoring:** 0-100 compatibility score
- **NLP Analysis:** Advanced text processing
- **Skills Gap Analysis:** Identify missing skills
- **Sentiment Analysis:** Tone evaluation
- **Course Recommendations:** YouTube learning resources

### 3. **Machine Learning Features**
- **Keyword Optimization:** TF-IDF vectorization
- **Job Role Prediction:** Content-based classification
- **Skill Classification:** Logistic regression
- **Market Analysis:** Industry benchmarking

---

## 🤖 AI/ML Components

### 1. **Natural Language Processing (NLP)**
- **Library:** spaCy, NLTK, TextBlob
- **Features:**
  - Named Entity Recognition (NER)
  - Sentiment Analysis
  - Text Preprocessing
  - Keyword Extraction

### 2. **Machine Learning Algorithms**
- **Logistic Regression:** Skill classification
- **TF-IDF Vectorization:** Keyword analysis
- **Cosine Similarity:** Job matching
- **Feature Extraction:** Resume parsing

### 3. **Data Processing**
- **Libraries:** pandas, numpy
- **Features:**
  - Data cleaning and preprocessing
  - Statistical analysis
  - Feature engineering
  - Performance metrics

### 4. **Resume Parsing**
- **Libraries:** pyresparser, pdfplumber, python-docx
- **Supported Formats:** PDF, DOC, DOCX, TXT
- **Features:**
  - Text extraction
  - Structure recognition
  - Information categorization

---

## 📊 Testing the Application

### 1. **Test Resume Builder**
1. Go to `http://localhost:5000`
2. Click "Create Resume"
3. Select a template
4. Fill in personal information
5. Add experience, education, skills
6. Generate PDF

### 2. **Test Resume Analyzer**
1. Go to `http://localhost:5000/analyzer`
2. Upload a sample resume file
3. Wait for AI analysis
4. Review ATS score and recommendations

### 3. **Test Database**
```bash
# Check if data is being saved
python -c "from app import app, db; from database import Resume; app.app_context().push(); print(f'Total resumes: {Resume.query.count()}')"
```

---

## 🔄 Development Workflow

### 1. **Making Changes**
1. Edit files in VS Code
2. Save changes (Ctrl+S)
3. Refresh browser to see updates
4. Check terminal for any errors

### 2. **Adding New Features**
1. Create new Python files in project root
2. Import in `app.py`
3. Add new routes and templates
4. Test functionality

### 3. **Debugging**
1. Check VS Code terminal for Python errors
2. Open browser developer tools (F12) for JavaScript errors
3. Check MySQL logs for database issues
4. Use `print()` statements for debugging

---

## 📈 Performance Optimization

### 1. **Database Optimization**
- Add indexes for frequently queried columns
- Use connection pooling
- Optimize SQL queries

### 2. **ML Model Optimization**
- Cache trained models
- Use batch processing
- Implement lazy loading

### 3. **Frontend Optimization**
- Minify CSS/JavaScript
- Optimize images
- Use CDN for libraries

---

## 🔒 Security Considerations

### 1. **Environment Variables**
- Never commit `.env` file to version control
- Use strong secret keys
- Rotate API keys regularly

### 2. **File Upload Security**
- Validate file types and sizes
- Scan for malicious content
- Store uploads outside web root

### 3. **Database Security**
- Use parameterized queries
- Implement proper authentication
- Regular security updates

---

## 📝 Additional Notes

### 1. **File Structure**
```
ai-resume-builder/
├── app.py                 # Main Flask application
├── config.py             # Configuration settings
├── database.py           # Database models
├── ml_analyzer.py        # AI/ML analysis engine
├── pdf_generator.py      # PDF generation
├── requirements.txt      # Dependencies
├── .env                 # Environment variables
├── templates/           # HTML templates
├── static/             # CSS, JS, images
├── generated_resumes/  # Output PDFs
└── uploaded_resumes/   # Uploaded files
```

### 2. **Key Technologies**
- **Backend:** Python Flask
- **Database:** MySQL
- **ML/AI:** scikit-learn, spaCy, NLTK
- **Frontend:** HTML5, CSS3, JavaScript, Bootstrap
- **PDF:** xhtml2pdf

### 3. **Production Deployment**
For production deployment, consider:
- Use Gunicorn or uWSGI
- Set up reverse proxy (Nginx)
- Use environment-specific configurations
- Implement logging and monitoring
- Set up SSL certificates

---

## 🆘 Support

If you encounter any issues:

1. **Check the terminal output** for error messages
2. **Verify all prerequisites** are installed correctly
3. **Ensure database is running** and accessible
4. **Check file permissions** for upload directories
5. **Clear browser cache** if frontend issues occur

For additional help, check the project's README.md file or create an issue in the project repository.

---

**Happy Coding! 🚀**

*This AI Resume Builder uses advanced Machine Learning and Natural Language Processing to help create professional resumes and provide intelligent analysis.*