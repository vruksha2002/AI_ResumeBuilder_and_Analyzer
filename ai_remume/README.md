# AI Resume Builder and Analyzer

A full-stack web application that helps users create professional resumes and analyze them against job descriptions using AI and NLP.

## Features

- Resume Builder:
  - Create professional resumes with pre-designed templates
  - Input personal details, education, work experience, skills, and projects
  - Download generated PDF resumes

- Resume Analyzer:
  - Upload existing resumes in PDF or DOCX format
  - Get AI-powered analysis of resume content
  - Score resumes against job descriptions
  - Identify missing or weak skills
  - Get learning resources for missing skills

## Setup Instructions

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Run the Flask application:
```bash
python app.py
```

3. Open your web browser and navigate to `http://localhost:5000`

## Project Structure

- `/app.py` - Main Flask application
- `/templates/` - HTML templates
- `/static/` - Static files (CSS, JavaScript)
- `/uploads/` - Directory for uploaded resumes
- `/static/resumes/` - Directory for generated resumes

## Technologies Used

- Frontend: HTML5, CSS3, JavaScript (AJAX), Bootstrap 5
- Backend: Python Flask
- AI/NLP: SpaCy, NLTK
- Machine Learning: Scikit-learn
- PDF Generation: ReportLab

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
