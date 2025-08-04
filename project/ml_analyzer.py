import nltk
import spacy
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics.pairwise import cosine_similarity
from textblob import TextBlob
import re
import json
from collections import Counter
import requests
from pyresparser import ResumeParser
import pdfplumber
from docx import Document
import io

# Download required NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')

class ResumeAnalyzer:
    def __init__(self):
        # Load spaCy model
        try:
            self.nlp = spacy.load('en_core_web_sm')
        except OSError:
            print("Please install spaCy English model: python -m spacy download en_core_web_sm")
            self.nlp = None
        
        # Initialize ML models
        self.tfidf_vectorizer = TfidfVectorizer(max_features=1000, stop_words='english')
        self.skill_classifier = LogisticRegression()
        
        # Load skill databases and job requirements
        self.load_skill_databases()
        self.load_job_requirements()
        
        # Train initial models
        self.train_models()
    
    def load_skill_databases(self):
        """Load comprehensive skill databases"""
        self.technical_skills = {
            'programming_languages': [
                'python', 'java', 'javascript', 'c++', 'c#', 'php', 'ruby', 'go', 'rust', 'swift',
                'kotlin', 'scala', 'r', 'matlab', 'perl', 'shell', 'bash', 'powershell'
            ],
            'web_technologies': [
                'html', 'css', 'react', 'angular', 'vue', 'node.js', 'express', 'django', 'flask',
                'spring', 'laravel', 'rails', 'asp.net', 'jquery', 'bootstrap', 'sass', 'less'
            ],
            'databases': [
                'mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'oracle', 'sqlite',
                'cassandra', 'dynamodb', 'neo4j', 'influxdb'
            ],
            'cloud_platforms': [
                'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'ansible', 'jenkins',
                'gitlab', 'github actions', 'circleci'
            ],
            'data_science': [
                'pandas', 'numpy', 'scikit-learn', 'tensorflow', 'pytorch', 'keras', 'matplotlib',
                'seaborn', 'plotly', 'jupyter', 'tableau', 'power bi', 'spark', 'hadoop'
            ],
            'mobile_development': [
                'android', 'ios', 'react native', 'flutter', 'xamarin', 'ionic', 'cordova'
            ]
        }
        
        self.soft_skills = [
            'leadership', 'communication', 'teamwork', 'problem solving', 'critical thinking',
            'creativity', 'adaptability', 'time management', 'project management', 'analytical',
            'detail oriented', 'customer service', 'presentation', 'negotiation', 'mentoring'
        ]
        
        # Flatten technical skills for easier processing
        self.all_technical_skills = []
        for category, skills in self.technical_skills.items():
            self.all_technical_skills.extend(skills)
    
    def load_job_requirements(self):
        """Load common job requirements for different roles"""
        self.job_requirements = {
            'software_engineer': {
                'required_skills': ['programming', 'algorithms', 'data structures', 'version control'],
                'preferred_skills': ['system design', 'testing', 'agile', 'ci/cd'],
                'keywords': ['software', 'development', 'coding', 'programming', 'engineer']
            },
            'data_scientist': {
                'required_skills': ['python', 'statistics', 'machine learning', 'data analysis'],
                'preferred_skills': ['deep learning', 'big data', 'visualization', 'sql'],
                'keywords': ['data', 'analytics', 'machine learning', 'statistics', 'scientist']
            },
            'web_developer': {
                'required_skills': ['html', 'css', 'javascript', 'responsive design'],
                'preferred_skills': ['react', 'node.js', 'database', 'api'],
                'keywords': ['web', 'frontend', 'backend', 'fullstack', 'developer']
            },
            'devops_engineer': {
                'required_skills': ['linux', 'docker', 'ci/cd', 'cloud'],
                'preferred_skills': ['kubernetes', 'terraform', 'monitoring', 'security'],
                'keywords': ['devops', 'infrastructure', 'deployment', 'automation']
            }
        }
    
    def train_models(self):
        """Train ML models for skill classification and ATS scoring"""
        # Create training data for skill classification
        training_texts = []
        training_labels = []
        
        # Generate synthetic training data
        for skill in self.all_technical_skills:
            # Positive examples
            training_texts.append(f"Experienced in {skill} development")
            training_texts.append(f"Proficient with {skill} programming")
            training_texts.append(f"Used {skill} for project implementation")
            training_labels.extend([1, 1, 1])
            
            # Negative examples
            training_texts.append(f"No experience with {skill}")
            training_texts.append(f"Learning {skill} basics")
            training_labels.extend([0, 0])
        
        # Train TF-IDF vectorizer and classifier
        if len(training_texts) > 0:
            X_train = self.tfidf_vectorizer.fit_transform(training_texts)
            self.skill_classifier.fit(X_train, training_labels)
    
    def extract_text_from_file(self, file):
        """Extract text from uploaded resume file"""
        filename = file.filename.lower()
        
        try:
            if filename.endswith('.pdf'):
                # Extract text from PDF
                with pdfplumber.open(io.BytesIO(file.read())) as pdf:
                    text = ""
                    for page in pdf.pages:
                        text += page.extract_text() or ""
                return text
            
            elif filename.endswith('.docx'):
                # Extract text from DOCX
                doc = Document(io.BytesIO(file.read()))
                text = ""
                for paragraph in doc.paragraphs:
                    text += paragraph.text + "\n"
                return text
            
            elif filename.endswith('.txt'):
                # Extract text from TXT
                return file.read().decode('utf-8')
            
            else:
                raise ValueError("Unsupported file format")
                
        except Exception as e:
            raise Exception(f"Error extracting text from file: {str(e)}")
    
    def parse_uploaded_resume(self, file):
        """Parse uploaded resume and extract structured data"""
        try:
            # Extract raw text
            raw_text = self.extract_text_from_file(file)
            
            # Use pyresparser for structured extraction
            temp_file_path = f"temp_{file.filename}"
            with open(temp_file_path, 'wb') as temp_file:
                file.seek(0)
                temp_file.write(file.read())
            
            try:
                parsed_data = ResumeParser(temp_file_path).get_extracted_data()
            except:
                parsed_data = {}
            
            # Clean up temp file
            import os
            if os.path.exists(temp_file_path):
                os.remove(temp_file_path)
            
            # Extract additional information using NLP
            nlp_extracted = self.extract_info_with_nlp(raw_text)
            
            # Combine results
            result = {
                'personalInfo': {
                    'fullName': parsed_data.get('name', ''),
                    'email': parsed_data.get('email', ''),
                    'phone': parsed_data.get('mobile_number', ''),
                    'summary': nlp_extracted.get('summary', '')
                },
                'skills': parsed_data.get('skills', []) + nlp_extracted.get('skills', []),
                'experience': nlp_extracted.get('experience', []),
                'education': nlp_extracted.get('education', []),
                'projects': nlp_extracted.get('projects', [])
            }
            
            return result
            
        except Exception as e:
            raise Exception(f"Error parsing resume: {str(e)}")
    
    def extract_info_with_nlp(self, text):
        """Extract information using NLP techniques"""
        if not self.nlp:
            return {'skills': [], 'experience': [], 'education': [], 'projects': []}
        
        doc = self.nlp(text)
        
        # Extract skills using pattern matching and NER
        skills = self.extract_skills_from_text(text)
        
        # Extract experience sections
        experience = self.extract_experience_from_text(text)
        
        # Extract education
        education = self.extract_education_from_text(text)
        
        # Extract projects
        projects = self.extract_projects_from_text(text)
        
        # Extract summary
        summary = self.extract_summary_from_text(text)
        
        return {
            'skills': skills,
            'experience': experience,
            'education': education,
            'projects': projects,
            'summary': summary
        }
    
    def extract_skills_from_text(self, text):
        """Extract skills from text using NLP and pattern matching"""
        text_lower = text.lower()
        found_skills = []
        
        # Check for technical skills
        for skill in self.all_technical_skills:
            if skill.lower() in text_lower:
                found_skills.append(skill)
        
        # Check for soft skills
        for skill in self.soft_skills:
            if skill.lower() in text_lower:
                found_skills.append(skill)
        
        # Use NER to find additional skills
        if self.nlp:
            doc = self.nlp(text)
            for ent in doc.ents:
                if ent.label_ in ['ORG', 'PRODUCT'] and len(ent.text) > 2:
                    # Check if it might be a technology or skill
                    if any(tech in ent.text.lower() for tech in ['tech', 'soft', 'lang', 'framework']):
                        found_skills.append(ent.text)
        
        return list(set(found_skills))
    
    def extract_experience_from_text(self, text):
        """Extract work experience from text"""
        experience_patterns = [
            r'(?i)(experience|work history|employment|professional experience)',
            r'(?i)(worked at|employed at|position at)',
            r'(?i)(\d{4}\s*-\s*\d{4}|\d{4}\s*-\s*present)'
        ]
        
        # This is a simplified extraction - in production, you'd use more sophisticated NLP
        lines = text.split('\n')
        experience_section = []
        in_experience = False
        
        for line in lines:
            if any(re.search(pattern, line) for pattern in experience_patterns):
                in_experience = True
            
            if in_experience and line.strip():
                experience_section.append(line.strip())
        
        return experience_section[:5]  # Return first 5 relevant lines
    
    def extract_education_from_text(self, text):
        """Extract education from text"""
        education_patterns = [
            r'(?i)(education|academic|degree|university|college)',
            r'(?i)(bachelor|master|phd|doctorate|diploma)',
            r'(?i)(b\.?s\.?|m\.?s\.?|b\.?a\.?|m\.?a\.?)'
        ]
        
        lines = text.split('\n')
        education_section = []
        
        for line in lines:
            if any(re.search(pattern, line) for pattern in education_patterns):
                education_section.append(line.strip())
        
        return education_section[:3]  # Return first 3 relevant lines
    
    def extract_projects_from_text(self, text):
        """Extract projects from text"""
        project_patterns = [
            r'(?i)(projects?|portfolio|github|developed|built|created)',
            r'(?i)(project title|project name)'
        ]
        
        lines = text.split('\n')
        projects_section = []
        
        for line in lines:
            if any(re.search(pattern, line) for pattern in project_patterns):
                projects_section.append(line.strip())
        
        return projects_section[:5]  # Return first 5 relevant lines
    
    def extract_summary_from_text(self, text):
        """Extract professional summary from text"""
        summary_patterns = [
            r'(?i)(summary|objective|profile|about)',
            r'(?i)(professional summary|career objective)'
        ]
        
        lines = text.split('\n')
        for i, line in enumerate(lines):
            if any(re.search(pattern, line) for pattern in summary_patterns):
                # Return next few lines as summary
                summary_lines = lines[i+1:i+4]
                return ' '.join([l.strip() for l in summary_lines if l.strip()])
        
        return ""
    
    def analyze_resume(self, resume_data):
        """Main function to analyze resume using AI/ML techniques"""
        try:
            # Combine all text for analysis
            all_text = self.combine_resume_text(resume_data)
            
            # Perform various analyses
            ats_score = self.calculate_ats_score(resume_data, all_text)
            strengths = self.identify_strengths(resume_data, all_text)
            improvements = self.identify_improvements(resume_data, all_text)
            missing_skills = self.identify_missing_skills(resume_data, all_text)
            recommendations = self.get_course_recommendations_for_skills(missing_skills)
            
            # Perform sentiment analysis
            sentiment_score = self.analyze_sentiment(all_text)
            
            # Keyword density analysis
            keyword_analysis = self.analyze_keyword_density(all_text)
            
            return {
                'ats_score': ats_score,
                'strengths': strengths,
                'improvements': improvements,
                'missing_skills': missing_skills,
                'recommendations': recommendations,
                'sentiment_score': sentiment_score,
                'keyword_analysis': keyword_analysis,
                'analysis_timestamp': pd.Timestamp.now().isoformat()
            }
            
        except Exception as e:
            raise Exception(f"Error analyzing resume: {str(e)}")
    
    def combine_resume_text(self, resume_data):
        """Combine all resume text for analysis"""
        text_parts = []
        
        # Personal info
        personal_info = resume_data.get('personalInfo', {})
        text_parts.append(personal_info.get('summary', ''))
        
        # Skills
        skills = resume_data.get('skills', [])
        text_parts.extend(skills)
        
        # Experience
        experience = resume_data.get('experience', [])
        for exp in experience:
            if isinstance(exp, dict):
                text_parts.append(exp.get('position', ''))
                text_parts.append(exp.get('company', ''))
                text_parts.append(exp.get('description', ''))
            else:
                text_parts.append(str(exp))
        
        # Projects
        projects = resume_data.get('projects', [])
        for proj in projects:
            if isinstance(proj, dict):
                text_parts.append(proj.get('title', ''))
                text_parts.append(proj.get('description', ''))
                text_parts.append(proj.get('technologies', ''))
            else:
                text_parts.append(str(proj))
        
        # Education
        education = resume_data.get('education', [])
        for edu in education:
            if isinstance(edu, dict):
                text_parts.append(edu.get('degree', ''))
                text_parts.append(edu.get('field', ''))
                text_parts.append(edu.get('institution', ''))
            else:
                text_parts.append(str(edu))
        
        return ' '.join([str(part) for part in text_parts if part])
    
    def calculate_ats_score(self, resume_data, all_text):
        """Calculate ATS compatibility score using ML techniques"""
        score = 0
        max_score = 100
        
        # Basic information completeness (20 points)
        personal_info = resume_data.get('personalInfo', {})
        if personal_info.get('fullName'): score += 5
        if personal_info.get('email'): score += 5
        if personal_info.get('phone'): score += 5
        if personal_info.get('summary'): score += 5
        
        # Skills section (25 points)
        skills = resume_data.get('skills', [])
        if len(skills) >= 5: score += 15
        elif len(skills) >= 3: score += 10
        elif len(skills) >= 1: score += 5
        
        # Technical skills bonus
        tech_skills_found = sum(1 for skill in skills if skill.lower() in [s.lower() for s in self.all_technical_skills])
        score += min(tech_skills_found * 2, 10)
        
        # Experience section (25 points)
        experience = resume_data.get('experience', [])
        if len(experience) >= 2: score += 15
        elif len(experience) >= 1: score += 10
        
        # Experience description quality
        exp_descriptions = [exp.get('description', '') if isinstance(exp, dict) else str(exp) for exp in experience]
        avg_desc_length = np.mean([len(desc.split()) for desc in exp_descriptions if desc])
        if avg_desc_length > 20: score += 10
        elif avg_desc_length > 10: score += 5
        
        # Education section (15 points)
        education = resume_data.get('education', [])
        if len(education) >= 1: score += 15
        
        # Projects section (15 points)
        projects = resume_data.get('projects', [])
        if len(projects) >= 2: score += 15
        elif len(projects) >= 1: score += 10
        
        # Keyword density analysis using TF-IDF
        if len(all_text) > 50:
            try:
                tfidf_scores = self.tfidf_vectorizer.transform([all_text])
                keyword_score = np.mean(tfidf_scores.toarray()) * 100
                score += min(keyword_score, 10)
            except:
                pass
        
        return min(score, max_score)
    
    def identify_strengths(self, resume_data, all_text):
        """Identify resume strengths using NLP analysis"""
        strengths = []
        
        # Check for comprehensive sections
        if len(resume_data.get('skills', [])) >= 8:
            strengths.append("Comprehensive skills section with diverse technical abilities")
        
        if len(resume_data.get('experience', [])) >= 3:
            strengths.append("Strong work experience with multiple positions")
        
        if len(resume_data.get('projects', [])) >= 2:
            strengths.append("Good project portfolio demonstrating practical skills")
        
        # Analyze text quality using sentiment and readability
        blob = TextBlob(all_text)
        if blob.sentiment.polarity > 0.1:
            strengths.append("Positive and confident tone throughout the resume")
        
        # Check for action verbs
        action_verbs = ['developed', 'implemented', 'managed', 'led', 'created', 'improved', 'optimized', 'designed', 'built', 'achieved']
        action_verb_count = sum(1 for verb in action_verbs if verb in all_text.lower())
        if action_verb_count >= 5:
            strengths.append("Uses strong action verbs to describe accomplishments")
        
        # Check for quantifiable achievements
        numbers_pattern = r'\d+%|\d+\+|\d+x|increased.*\d+|reduced.*\d+|improved.*\d+'
        if re.search(numbers_pattern, all_text, re.IGNORECASE):
            strengths.append("Includes quantifiable achievements and metrics")
        
        # Technical skills diversity
        tech_categories_found = 0
        for category, skills in self.technical_skills.items():
            if any(skill.lower() in all_text.lower() for skill in skills):
                tech_categories_found += 1
        
        if tech_categories_found >= 3:
            strengths.append("Demonstrates expertise across multiple technical domains")
        
        return strengths[:6]  # Return top 6 strengths
    
    def identify_improvements(self, resume_data, all_text):
        """Identify areas for improvement using ML analysis"""
        improvements = []
        
        # Check for missing sections
        if not resume_data.get('personalInfo', {}).get('summary'):
            improvements.append("Add a professional summary to highlight your key qualifications")
        
        if len(resume_data.get('skills', [])) < 5:
            improvements.append("Expand your skills section with more relevant technical and soft skills")
        
        if len(resume_data.get('projects', [])) < 2:
            improvements.append("Include more projects to demonstrate your practical experience")
        
        # Analyze text quality
        if len(all_text.split()) < 200:
            improvements.append("Provide more detailed descriptions of your experience and achievements")
        
        # Check for passive voice
        passive_indicators = ['was', 'were', 'been', 'being']
        passive_count = sum(1 for word in passive_indicators if word in all_text.lower().split())
        if passive_count > 5:
            improvements.append("Use more active voice to make your accomplishments more impactful")
        
        # Check for buzzwords overuse
        buzzwords = ['synergy', 'leverage', 'paradigm', 'disruptive', 'innovative']
        buzzword_count = sum(1 for word in buzzwords if word in all_text.lower())
        if buzzword_count > 3:
            improvements.append("Reduce use of buzzwords and focus on specific achievements")
        
        # Check for contact information
        personal_info = resume_data.get('personalInfo', {})
        if not personal_info.get('linkedin'):
            improvements.append("Add LinkedIn profile URL to improve professional networking")
        
        if not personal_info.get('portfolio') and 'developer' in all_text.lower():
            improvements.append("Include portfolio or GitHub link to showcase your work")
        
        # Check experience descriptions
        experience = resume_data.get('experience', [])
        short_descriptions = [exp for exp in experience if isinstance(exp, dict) and len(exp.get('description', '').split()) < 15]
        if len(short_descriptions) > 0:
            improvements.append("Expand work experience descriptions with specific achievements and responsibilities")
        
        return improvements[:6]  # Return top 6 improvements
    
    def identify_missing_skills(self, resume_data, all_text):
        """Identify missing skills based on job market analysis"""
        text_lower = all_text.lower()
        found_skills = set()
        missing_skills = []
        
        # Identify found skills
        for skill in self.all_technical_skills:
            if skill.lower() in text_lower:
                found_skills.add(skill.lower())
        
        # Determine likely job role
        job_role = self.predict_job_role(all_text)
        
        # Get required skills for the predicted role
        if job_role in self.job_requirements:
            required_skills = self.job_requirements[job_role]['required_skills']
            preferred_skills = self.job_requirements[job_role]['preferred_skills']
            
            # Check for missing required skills
            for skill in required_skills:
                if skill.lower() not in found_skills:
                    missing_skills.append(skill)
            
            # Check for missing preferred skills
            for skill in preferred_skills:
                if skill.lower() not in found_skills:
                    missing_skills.append(skill)
        
        # Add trending skills based on current market
        trending_skills = ['docker', 'kubernetes', 'react', 'python', 'aws', 'machine learning', 'git']
        for skill in trending_skills:
            if skill.lower() not in found_skills and skill not in missing_skills:
                missing_skills.append(skill)
        
        return missing_skills[:8]  # Return top 8 missing skills
    
    def predict_job_role(self, text):
        """Predict likely job role based on resume content"""
        text_lower = text.lower()
        role_scores = {}
        
        for role, requirements in self.job_requirements.items():
            score = 0
            keywords = requirements['keywords']
            
            for keyword in keywords:
                if keyword in text_lower:
                    score += 1
            
            role_scores[role] = score
        
        # Return role with highest score
        if role_scores:
            return max(role_scores, key=role_scores.get)
        else:
            return 'software_engineer'  # Default role
    
    def analyze_sentiment(self, text):
        """Analyze sentiment of resume text"""
        blob = TextBlob(text)
        return {
            'polarity': blob.sentiment.polarity,
            'subjectivity': blob.sentiment.subjectivity,
            'interpretation': self.interpret_sentiment(blob.sentiment.polarity)
        }
    
    def interpret_sentiment(self, polarity):
        """Interpret sentiment polarity score"""
        if polarity > 0.3:
            return "Very positive and confident tone"
        elif polarity > 0.1:
            return "Positive and professional tone"
        elif polarity > -0.1:
            return "Neutral and factual tone"
        else:
            return "Consider using more positive language"
    
    def analyze_keyword_density(self, text):
        """Analyze keyword density for ATS optimization"""
        words = text.lower().split()
        word_count = Counter(words)
        total_words = len(words)
        
        # Calculate density for important keywords
        important_keywords = ['experience', 'skills', 'project', 'development', 'management', 'team', 'technical']
        keyword_density = {}
        
        for keyword in important_keywords:
            count = word_count.get(keyword, 0)
            density = (count / total_words) * 100 if total_words > 0 else 0
            keyword_density[keyword] = {
                'count': count,
                'density': round(density, 2)
            }
        
        return keyword_density
    
    def get_course_recommendations_for_skills(self, missing_skills):
        """Get course recommendations for missing skills"""
        recommendations = []
        
        course_database = {
            'python': {
                'title': 'Python for Everybody - Complete Course',
                'url': 'https://www.youtube.com/results?search_query=python+for+everybody+complete+course',
                'description': 'Comprehensive Python programming course covering basics to advanced concepts',
                'duration': '40+ hours',
                'level': 'Beginner to Advanced'
            },
            'javascript': {
                'title': 'JavaScript Full Course 2024',
                'url': 'https://www.youtube.com/results?search_query=javascript+full+course+2024',
                'description': 'Complete JavaScript tutorial with modern ES6+ features and practical projects',
                'duration': '30+ hours',
                'level': 'Beginner to Intermediate'
            },
            'react': {
                'title': 'React JS Complete Course with Projects',
                'url': 'https://www.youtube.com/results?search_query=react+js+complete+course+projects',
                'description': 'Learn React from scratch with hooks, context, and real-world projects',
                'duration': '25+ hours',
                'level': 'Intermediate'
            },
            'docker': {
                'title': 'Docker Complete Course for Beginners',
                'url': 'https://www.youtube.com/results?search_query=docker+complete+course+beginners',
                'description': 'Master containerization with Docker from basics to advanced deployment',
                'duration': '15+ hours',
                'level': 'Beginner to Intermediate'
            },
            'aws': {
                'title': 'AWS Cloud Practitioner Complete Course',
                'url': 'https://www.youtube.com/results?search_query=aws+cloud+practitioner+complete+course',
                'description': 'Complete AWS fundamentals course for cloud computing certification',
                'duration': '20+ hours',
                'level': 'Beginner'
            },
            'machine learning': {
                'title': 'Machine Learning Course - Complete Bootcamp',
                'url': 'https://www.youtube.com/results?search_query=machine+learning+course+complete+bootcamp',
                'description': 'Comprehensive ML course with Python, scikit-learn, and real projects',
                'duration': '50+ hours',
                'level': 'Intermediate to Advanced'
            },
            'git': {
                'title': 'Git and GitHub Complete Course',
                'url': 'https://www.youtube.com/results?search_query=git+github+complete+course',
                'description': 'Master version control with Git and collaboration using GitHub',
                'duration': '8+ hours',
                'level': 'Beginner'
            },
            'kubernetes': {
                'title': 'Kubernetes Complete Course',
                'url': 'https://www.youtube.com/results?search_query=kubernetes+complete+course',
                'description': 'Learn container orchestration with Kubernetes from basics to production',
                'duration': '20+ hours',
                'level': 'Intermediate to Advanced'
            }
        }
        
        for skill in missing_skills:
            skill_lower = skill.lower()
            if skill_lower in course_database:
                course_info = course_database[skill_lower]
                recommendations.append({
                    'skill': skill,
                    'title': course_info['title'],
                    'url': course_info['url'],
                    'description': course_info['description'],
                    'duration': course_info['duration'],
                    'level': course_info['level']
                })
        
        return recommendations[:6]  # Return top 6 recommendations
    
    def get_course_recommendations(self, skill):
        """Get specific course recommendations for a skill"""
        return self.get_course_recommendations_for_skills([skill])