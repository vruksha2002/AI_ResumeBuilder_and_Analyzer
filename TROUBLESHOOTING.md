# 🔧 Troubleshooting Guide - AI Resume Builder

## 🚨 Common Issues & Solutions

### 1. Template Selection Issues

#### Problem: Templates not showing or not selectable
**Symptoms:**
- Empty template grid
- Templates visible but not clickable
- "Next" button disabled

**Solutions:**
```bash
# Check if templates API is working
curl http://localhost:5000/api/templates

# If API fails, check Flask logs in terminal
# Ensure JavaScript files are loading
```

**Browser Fix:**
1. Open Developer Tools (F12)
2. Go to Console tab
3. Look for JavaScript errors
4. Clear browser cache (Ctrl+Shift+Delete)
5. Disable browser extensions temporarily

#### Problem: JavaScript errors preventing template selection
**Solution:**
```javascript
// Check if these functions exist in browser console
typeof selectTemplate
typeof loadTemplates

// If undefined, check if builder.js is loading
```

### 2. YouTube Links Not Working

#### Problem: Course recommendation links not clickable
**Symptoms:**
- Links appear as plain text
- No redirect to YouTube
- Links don't open in new tab

**Root Cause:** Links are search URLs, not direct video links

**Solution - Update ml_analyzer.py:**
```python
# Replace the course_database URLs with direct YouTube links
course_database = {
    'python': {
        'title': 'Python for Everybody - Complete Course',
        'url': 'https://www.youtube.com/watch?v=8DvywoWv6fI',  # Direct video link
        'description': 'Comprehensive Python programming course',
        'duration': '40+ hours',
        'level': 'Beginner to Advanced'
    },
    # Add more direct links...
}
```

**Quick Fix for Current Links:**
1. Right-click on link text
2. Copy link address
3. Open in new tab manually

### 3. Database Connection Issues

#### Problem: MySQL connection errors
**Error Messages:**
```
(2003, "Can't connect to MySQL server")
(1045, "Access denied for user 'root'")
(1049, "Unknown database 'resume_builder'")
```

**Solutions:**

**For Connection Error (2003):**
```bash
# Windows - Start MySQL service
net start mysql80

# Check if MySQL is running
netstat -an | findstr 3306

# macOS/Linux
sudo systemctl start mysql
sudo systemctl status mysql
```

**For Access Denied (1045):**
```bash
# Reset MySQL password
mysql -u root -p
# Enter current password

# Or reset root password
mysqladmin -u root -p password newpassword
```

**For Unknown Database (1049):**
```sql
-- Connect to MySQL and create database
mysql -u root -p
CREATE DATABASE resume_builder;
SHOW DATABASES;
```

### 4. Python Package Issues

#### Problem: Import errors or missing packages
**Common Errors:**
```
ModuleNotFoundError: No module named 'flask'
ModuleNotFoundError: No module named 'spacy'
```

**Solutions:**
```bash
# Ensure virtual environment is activated
# Windows:
venv\Scripts\activate

# macOS/Linux:
source venv/bin/activate

# Reinstall packages
pip install --upgrade pip
pip install -r requirements.txt

# For spaCy model issues
python -m spacy download en_core_web_sm
```

### 5. PDF Generation Issues

#### Problem: PDF not generating or downloading
**Symptoms:**
- "Generate PDF" button not working
- Error in browser console
- Empty PDF file

**Solutions:**
```bash
# Create required directories
mkdir generated_resumes
mkdir uploaded_resumes
mkdir static/images

# Check file permissions
ls -la generated_resumes/

# Test PDF generation manually
python -c "from pdf_generator import PDFGenerator; print('PDF generator working')"
```

### 6. File Upload Issues

#### Problem: Resume file upload not working
**Symptoms:**
- Drag & drop not responding
- File selection not working
- Upload progress stuck

**Solutions:**
```bash
# Check upload directory permissions
mkdir uploaded_resumes
chmod 755 uploaded_resumes

# Verify file size limits in config.py
# MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB
```

**Browser Fix:**
1. Check if file meets requirements (PDF, DOC, DOCX, TXT)
2. Ensure file size < 16MB
3. Try different file format
4. Disable browser security extensions

### 7. NLP Model Issues

#### Problem: spaCy model not found
**Error:**
```
OSError: [E050] Can't find model 'en_core_web_sm'
```

**Solution:**
```bash
# Download spaCy model
python -m spacy download en_core_web_sm

# Verify installation
python -c "import spacy; nlp = spacy.load('en_core_web_sm'); print('Model loaded successfully')"

# If still fails, try alternative installation
pip install https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-3.6.0/en_core_web_sm-3.6.0.tar.gz
```

### 8. Port Already in Use

#### Problem: Flask app won't start
**Error:**
```
OSError: [Errno 48] Address already in use
```

**Solutions:**
```bash
# Find process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# macOS/Linux:
lsof -ti:5000 | xargs kill -9

# Or use different port
python app.py --port 5001
```

### 9. Static Files Not Loading

#### Problem: CSS/JS files not loading
**Symptoms:**
- Unstyled webpage
- JavaScript functions not working
- 404 errors for static files

**Solutions:**
```bash
# Check static file structure
ls -la static/
ls -la static/css/
ls -la static/js/

# Verify Flask static configuration
python -c "from app import app; print(app.static_folder)"

# Clear browser cache
# Hard refresh: Ctrl+Shift+R
```

### 10. AI Analysis Not Working

#### Problem: Resume analysis fails
**Symptoms:**
- Analysis stuck on loading
- No analysis results
- Error in analysis

**Solutions:**
```bash
# Test ML components individually
python -c "from ml_analyzer import ResumeAnalyzer; analyzer = ResumeAnalyzer(); print('Analyzer initialized')"

# Check NLTK data
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords')"

# Verify scikit-learn
python -c "import sklearn; print(sklearn.__version__)"
```

---

## 🔍 Debugging Steps

### 1. Check Application Logs
```bash
# Run with debug mode
python app.py
# Check terminal output for errors
```

### 2. Browser Developer Tools
1. Press F12 to open developer tools
2. Check Console tab for JavaScript errors
3. Check Network tab for failed requests
4. Check Application tab for localStorage issues

### 3. Database Verification
```sql
-- Check if tables exist
USE resume_builder;
SHOW TABLES;

-- Check table structure
DESCRIBE users;
DESCRIBE resumes;

-- Check data
SELECT COUNT(*) FROM resumes;
```

### 4. Python Environment Check
```bash
# Check Python version
python --version

# Check installed packages
pip list

# Check virtual environment
which python
```

---

## 🆘 Emergency Reset

If nothing works, try complete reset:

```bash
# 1. Deactivate virtual environment
deactivate

# 2. Remove virtual environment
rm -rf venv  # Linux/macOS
rmdir /s venv  # Windows

# 3. Recreate everything
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/macOS

# 4. Reinstall packages
pip install -r requirements.txt
python -m spacy download en_core_web_sm

# 5. Reset database
mysql -u root -p
DROP DATABASE resume_builder;
CREATE DATABASE resume_builder;

# 6. Reinitialize
python -c "from app import app, db; app.app_context().push(); db.create_all()"

# 7. Run application
python app.py
```

---

## 📞 Getting Help

### Before Asking for Help:
1. ✅ Check this troubleshooting guide
2. ✅ Look at terminal/console errors
3. ✅ Try the emergency reset
4. ✅ Verify all prerequisites are installed

### When Reporting Issues:
Include:
- Operating system
- Python version
- Error messages (full text)
- Steps to reproduce
- Browser and version (for frontend issues)

---

**Remember:** Most issues are related to environment setup or missing dependencies. Follow the setup guide carefully and ensure all prerequisites are met.