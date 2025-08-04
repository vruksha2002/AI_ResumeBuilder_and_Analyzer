# AI Resume Builder & Analyzer

A comprehensive AI-powered web application that enables users to create professional resumes and analyze them using advanced Machine Learning and Natural Language Processing techniques.

## 🚀 Features

### Resume Builder
- **Template Selection**: Choose from 4 professionally designed, ATS-optimized templates
- **Intelligent Form**: Step-by-step form with real-time validation and AI suggestions
- **PDF Generation**: High-quality PDF output using xhtml2pdf
- **Auto-save**: Automatic saving of progress to prevent data loss
- **File Upload**: Parse existing resumes (PDF, DOC, DOCX, TXT) using pyresparser

### AI-Powered Resume Analyzer
- **ATS Compatibility Scoring**: Machine Learning algorithms calculate ATS compatibility (0-100)
- **NLP Analysis**: Advanced text analysis using spaCy and NLTK
- **Keyword Optimization**: TF-IDF vectorization for keyword density analysis
- **Sentiment Analysis**: TextBlob-powered sentiment scoring
- **Skills Gap Analysis**: Identify missing skills based on job market trends
- **Smart Recommendations**: AI-curated YouTube course suggestions
- **Industry Benchmarking**: Compare against industry standards

### Machine Learning Components
- **Logistic Regression**: For skill classification and relevance scoring
- **TF-IDF Vectorization**: For keyword extraction and optimization
- **Cosine Similarity**: For job role prediction and skill matching
- **Named Entity Recognition**: For intelligent information extraction
- **Custom NLP Pipeline**: Tailored text processing for resume analysis

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | HTML5, CSS3, JavaScript, Bootstrap 5, Chart.js |
| **Backend** | Python 3.8+, Flask, SQLAlchemy |
| **Database** | MySQL |
| **ML/AI** | scikit-learn, spaCy, NLTK, TextBlob, pandas, numpy |
| **PDF Generation** | xhtml2pdf, Jinja2 |
| **Resume Parsing** | pyresparser, pdfplumber, python-docx |

## 📋 Prerequisites

- Python 3.8 or higher
- MySQL 5.7 or higher
- Node.js (for frontend dependencies, optional)

## 🔧 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/ai-resume-builder.git
cd ai-resume-builder
```

### 2. Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 3. Install Python Dependencies
```bash
pip install -r requirements.txt
```

### 4. Download Required NLP Models
```bash
# Download spaCy English model
python -m spacy download en_core_web_sm

# Download NLTK data (will be done automatically on first run)
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords')"
```

### 5. Database Setup
```bash
# Create MySQL database
mysql -u root -p
CREATE DATABASE resume_builder;
exit
```

### 6. Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your database credentials
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=your_password
MYSQL_DB=resume_builder
SECRET_KEY=your-secret-key-here
```

### 7. Initialize Database
```bash
python -c "from app import app, db; app.app_context().push(); db.create_all()"
```

## 🚀 Running the Application

### Development Mode
```bash
python app.py
```

The application will be available at `http://localhost:5000`

### Production Mode
```bash
# Using Gunicorn
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## 📁 Project Structure

```
ai-resume-builder/
├── app.py                 # Main Flask application
├── config.py             # Configuration settings
├── database.py           # Database models
├── ml_analyzer.py        # AI/ML analysis engine
├── pdf_generator.py      # PDF generation utilities
├── requirements.txt      # Python dependencies
├── setup.py             # Package setup
├── .env                 # Environment variables
├── templates/           # HTML templates
│   ├── base.html
│   ├── home.html
│   ├── builder.html
│   ├── analyzer.html
│   └── resume_templates/
├── static/              # Static assets
│   ├── css/
│   ├── js/
│   └── images/
├── generated_resumes/   # Generated PDF files
├── uploaded_resumes/    # Uploaded resume files
└── README.md
```

## 🤖 AI/ML Features Explained

### 1. ATS Scoring Algorithm
The ATS compatibility score is calculated using multiple factors:
- **Content Completeness** (20 points): Required sections and information
- **Skills Analysis** (25 points): Technical skills identification and relevance
- **Experience Quality** (25 points): Work history depth and description quality
- **Education Background** (15 points): Academic credentials
- **Project Portfolio** (15 points): Practical experience demonstration

### 2. Natural Language Processing
- **Text Preprocessing**: Tokenization, stop word removal, lemmatization
- **Named Entity Recognition**: Automatic extraction of skills, companies, institutions
- **Sentiment Analysis**: Tone and confidence assessment
- **Keyword Density**: TF-IDF based keyword optimization

### 3. Machine Learning Models
- **Skill Classifier**: Logistic regression model trained on skill relevance data
- **Job Role Predictor**: Classification based on resume content analysis
- **Recommendation Engine**: Collaborative filtering for course suggestions

### 4. Skills Gap Analysis
- **Market Trend Analysis**: Comparison with current job market requirements
- **Industry Benchmarking**: Role-specific skill requirements
- **Personalized Recommendations**: AI-curated learning paths

## 📊 API Endpoints

### Resume Builder
- `GET /api/templates` - Get available resume templates
- `POST /api/generate-resume` - Generate PDF resume
- `GET /api/download-resume/<id>` - Download generated resume

### Resume Analyzer
- `POST /api/upload-resume` - Upload and parse resume file
- `POST /api/analyze-resume` - Perform AI analysis
- `GET /api/skill-recommendations/<skill>` - Get course recommendations

## 🔒 Security Features

- **Input Validation**: Comprehensive form validation and sanitization
- **File Upload Security**: Type and size validation for uploaded files
- **SQL Injection Prevention**: SQLAlchemy ORM with parameterized queries
- **XSS Protection**: Template escaping and content security policies
- **CSRF Protection**: Flask-WTF CSRF tokens

## 🎯 Performance Optimizations

- **Lazy Loading**: ML models loaded on demand
- **Caching**: Redis caching for frequent operations
- **Database Indexing**: Optimized database queries
- **Async Processing**: Background tasks for heavy computations
- **CDN Integration**: Static asset optimization

## 🧪 Testing

```bash
# Run unit tests
python -m pytest tests/

# Run with coverage
python -m pytest --cov=. tests/

# Run specific test file
python -m pytest tests/test_analyzer.py
```

## 📈 Monitoring and Analytics

- **Application Metrics**: Response times, error rates
- **ML Model Performance**: Accuracy metrics, prediction confidence
- **User Analytics**: Feature usage, conversion rates
- **System Health**: Database performance, memory usage

## 🚀 Deployment

### Docker Deployment
```bash
# Build Docker image
docker build -t ai-resume-builder .

# Run container
docker run -p 5000:5000 ai-resume-builder
```

### Cloud Deployment (AWS/GCP/Azure)
- Configure environment variables
- Set up managed database service
- Deploy using container services
- Configure load balancing and auto-scaling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **spaCy** for advanced NLP capabilities
- **scikit-learn** for machine learning algorithms
- **Flask** for the web framework
- **Bootstrap** for responsive UI components
- **Chart.js** for data visualization

## 📞 Support

For support, email support@airesume.com or join our Slack channel.

## 🔮 Future Enhancements

- [ ] Integration with job boards (LinkedIn, Indeed)
- [ ] Real-time collaboration features
- [ ] Advanced AI writing assistance
- [ ] Multi-language support
- [ ] Mobile application
- [ ] Blockchain-based credential verification
- [ ] Video resume generation
- [ ] Interview preparation AI

---

**Built with ❤️ using AI and Machine Learning**