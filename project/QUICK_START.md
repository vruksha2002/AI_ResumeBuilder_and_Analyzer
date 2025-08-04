# 🚀 Quick Start Guide - AI Resume Builder

## ⚡ Fast Setup (5 Minutes)

### 1. Prerequisites Check
```bash
# Check Python version (should be 3.8+)
python --version

# Check MySQL (should be running)
mysql --version
```

### 2. Extract & Open Project
1. Extract downloaded zip file
2. Open folder in VS Code
3. Open terminal in VS Code (`Ctrl + backtick`)

### 3. Setup Virtual Environment
```bash
# Create and activate virtual environment
python -m venv venv

# Windows:
venv\Scripts\activate

# macOS/Linux:
source venv/bin/activate
```

### 4. Install Dependencies
```bash
# Install all packages at once
pip install Flask==2.3.3 Flask-CORS==4.0.0 Flask-SQLAlchemy==3.0.5 PyMySQL==1.1.0 nltk==3.8.1 scikit-learn==1.3.0 pandas==2.0.3 numpy==1.24.3 spacy==3.6.1 textblob==0.17.1 xhtml2pdf==0.2.11 PyPDF2==3.0.1 python-docx==0.8.11 requests==2.31.0 python-dotenv==1.0.0 Werkzeug==2.3.7 pyresparser==1.0.6 pdfplumber==0.9.0

# Download NLP models
python -m spacy download en_core_web_sm
```

### 5. Configure Database
Create `.env` file in project root:
```env
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_mysql_password
MYSQL_DB=resume_builder
SECRET_KEY=your-secret-key-here
```

Create database in MySQL:
```sql
CREATE DATABASE resume_builder;
```

### 6. Initialize & Run
```bash
# Initialize database
python -c "from app import app, db; app.app_context().push(); db.create_all()"

# Run application
python app.py
```

### 7. Access Application
Open browser: `http://localhost:5000`

---

## 🔧 Common Issues & Quick Fixes

### Template Selection Not Working
- Clear browser cache
- Check browser console (F12) for errors
- Ensure JavaScript is enabled

### YouTube Links Not Clickable
- Disable popup blocker
- Try right-click → "Open in new tab"
- Check if links are properly formatted

### MySQL Connection Error
- Verify MySQL service is running
- Check password in `.env` file
- Ensure database exists

### spaCy Model Error
```bash
python -m spacy download en_core_web_sm
```

---

## 📊 Test the Application

### Test Resume Builder:
1. Go to `http://localhost:5000`
2. Click "Create Resume"
3. Select template → Fill info → Generate PDF

### Test Analyzer:
1. Go to `http://localhost:5000/analyzer`
2. Upload resume file
3. View AI analysis results

---

## 🎯 Key Features Working

✅ **AI/ML Components:**
- NLP Analysis (spaCy, NLTK)
- Machine Learning (scikit-learn)
- ATS Scoring Algorithm
- Sentiment Analysis
- Skills Gap Analysis

✅ **Resume Builder:**
- Template Selection
- Step-by-step Form
- PDF Generation
- Auto-save Feature

✅ **Resume Analyzer:**
- File Upload & Parsing
- AI-powered Analysis
- Course Recommendations
- Performance Metrics

---

**Need Help?** Check the detailed `PROJECT_SETUP_GUIDE.md` for comprehensive instructions.