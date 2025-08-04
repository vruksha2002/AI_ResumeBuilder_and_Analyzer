from xhtml2pdf import pisa
import os
from jinja2 import Template
import json

class PDFGenerator:
    def __init__(self):
        self.templates_dir = 'templates/resume_templates'
        os.makedirs(self.templates_dir, exist_ok=True)
        os.makedirs('generated_resumes', exist_ok=True)
        
        # Create template files
        self.create_template_files()
    
    def create_template_files(self):
        """Create HTML templates for different resume styles"""
        
        # Modern template
        modern_template = """
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>{{ personal_info.fullName }} - Resume</title>
            <style>
                @page {
                    size: A4;
                    margin: 0.5in;
                }
                body {
                    font-family: 'Arial', sans-serif;
                    line-height: 1.4;
                    color: #333;
                    margin: 0;
                    padding: 0;
                }
                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 30px;
                    text-align: center;
                    margin-bottom: 30px;
                }
                .header h1 {
                    margin: 0;
                    font-size: 32px;
                    font-weight: bold;
                }
                .header .contact {
                    margin-top: 15px;
                    font-size: 14px;
                }
                .section {
                    margin-bottom: 25px;
                }
                .section-title {
                    font-size: 18px;
                    font-weight: bold;
                    color: #667eea;
                    border-bottom: 2px solid #667eea;
                    padding-bottom: 5px;
                    margin-bottom: 15px;
                }
                .experience-item, .education-item, .project-item {
                    margin-bottom: 20px;
                    padding-left: 20px;
                    border-left: 3px solid #e0e0e0;
                }
                .item-title {
                    font-weight: bold;
                    font-size: 16px;
                    color: #333;
                }
                .item-subtitle {
                    color: #666;
                    font-style: italic;
                    margin-bottom: 8px;
                }
                .item-description {
                    margin-top: 8px;
                    text-align: justify;
                }
                .skills-grid {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                }
                .skill-tag {
                    background: #f0f0f0;
                    padding: 5px 12px;
                    border-radius: 15px;
                    font-size: 12px;
                    color: #333;
                }
                .summary {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 8px;
                    margin-bottom: 25px;
                    text-align: justify;
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>{{ personal_info.fullName }}</h1>
                <div class="contact">
                    {% if personal_info.email %}{{ personal_info.email }}{% endif %}
                    {% if personal_info.phone %} | {{ personal_info.phone }}{% endif %}
                    {% if personal_info.location %} | {{ personal_info.location }}{% endif %}
                    {% if personal_info.linkedin %}<br>LinkedIn: {{ personal_info.linkedin }}{% endif %}
                    {% if personal_info.portfolio %} | Portfolio: {{ personal_info.portfolio }}{% endif %}
                </div>
            </div>
            
            {% if personal_info.summary %}
            <div class="summary">
                {{ personal_info.summary }}
            </div>
            {% endif %}
            
            {% if skills %}
            <div class="section">
                <div class="section-title">SKILLS</div>
                <div class="skills-grid">
                    {% for skill in skills %}
                    <span class="skill-tag">{{ skill }}</span>
                    {% endfor %}
                </div>
            </div>
            {% endif %}
            
            {% if experience %}
            <div class="section">
                <div class="section-title">PROFESSIONAL EXPERIENCE</div>
                {% for exp in experience %}
                <div class="experience-item">
                    <div class="item-title">{{ exp.position }}</div>
                    <div class="item-subtitle">{{ exp.company }} | {{ exp.startDate }} - {{ exp.endDate if not exp.current else 'Present' }}</div>
                    {% if exp.description %}
                    <div class="item-description">{{ exp.description }}</div>
                    {% endif %}
                </div>
                {% endfor %}
            </div>
            {% endif %}
            
            {% if projects %}
            <div class="section">
                <div class="section-title">PROJECTS</div>
                {% for project in projects %}
                <div class="project-item">
                    <div class="item-title">{{ project.title }}</div>
                    {% if project.technologies %}
                    <div class="item-subtitle">Technologies: {{ project.technologies }}</div>
                    {% endif %}
                    {% if project.description %}
                    <div class="item-description">{{ project.description }}</div>
                    {% endif %}
                    {% if project.link %}
                    <div style="margin-top: 5px; color: #667eea;">{{ project.link }}</div>
                    {% endif %}
                </div>
                {% endfor %}
            </div>
            {% endif %}
            
            {% if education %}
            <div class="section">
                <div class="section-title">EDUCATION</div>
                {% for edu in education %}
                <div class="education-item">
                    <div class="item-title">{{ edu.degree }}{% if edu.field %} in {{ edu.field }}{% endif %}</div>
                    <div class="item-subtitle">{{ edu.institution }}{% if edu.graduationYear %} | {{ edu.graduationYear }}{% endif %}</div>
                    {% if edu.gpa %}
                    <div style="margin-top: 5px;">GPA: {{ edu.gpa }}</div>
                    {% endif %}
                </div>
                {% endfor %}
            </div>
            {% endif %}
        </body>
        </html>
        """
        
        # Professional template
        professional_template = """
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>{{ personal_info.fullName }} - Resume</title>
            <style>
                @page {
                    size: A4;
                    margin: 0.75in;
                }
                body {
                    font-family: 'Times New Roman', serif;
                    line-height: 1.5;
                    color: #000;
                    margin: 0;
                    padding: 0;
                }
                .header {
                    text-align: center;
                    border-bottom: 2px solid #000;
                    padding-bottom: 20px;
                    margin-bottom: 30px;
                }
                .header h1 {
                    margin: 0;
                    font-size: 28px;
                    font-weight: bold;
                    text-transform: uppercase;
                }
                .header .contact {
                    margin-top: 10px;
                    font-size: 12px;
                }
                .section {
                    margin-bottom: 25px;
                }
                .section-title {
                    font-size: 16px;
                    font-weight: bold;
                    text-transform: uppercase;
                    border-bottom: 1px solid #000;
                    padding-bottom: 3px;
                    margin-bottom: 15px;
                }
                .experience-item, .education-item, .project-item {
                    margin-bottom: 15px;
                }
                .item-title {
                    font-weight: bold;
                    font-size: 14px;
                }
                .item-subtitle {
                    font-style: italic;
                    margin-bottom: 5px;
                    font-size: 12px;
                }
                .item-description {
                    margin-top: 5px;
                    text-align: justify;
                    font-size: 12px;
                }
                .skills-list {
                    font-size: 12px;
                    line-height: 1.6;
                }
                .summary {
                    text-align: justify;
                    margin-bottom: 25px;
                    font-size: 12px;
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>{{ personal_info.fullName }}</h1>
                <div class="contact">
                    {% if personal_info.email %}{{ personal_info.email }}{% endif %}
                    {% if personal_info.phone %} • {{ personal_info.phone }}{% endif %}
                    {% if personal_info.location %} • {{ personal_info.location }}{% endif %}
                    {% if personal_info.linkedin %}<br>{{ personal_info.linkedin }}{% endif %}
                    {% if personal_info.portfolio %} • {{ personal_info.portfolio }}{% endif %}
                </div>
            </div>
            
            {% if personal_info.summary %}
            <div class="section">
                <div class="section-title">Professional Summary</div>
                <div class="summary">{{ personal_info.summary }}</div>
            </div>
            {% endif %}
            
            {% if experience %}
            <div class="section">
                <div class="section-title">Professional Experience</div>
                {% for exp in experience %}
                <div class="experience-item">
                    <div class="item-title">{{ exp.position }}, {{ exp.company }}</div>
                    <div class="item-subtitle">{{ exp.startDate }} - {{ exp.endDate if not exp.current else 'Present' }}</div>
                    {% if exp.description %}
                    <div class="item-description">{{ exp.description }}</div>
                    {% endif %}
                </div>
                {% endfor %}
            </div>
            {% endif %}
            
            {% if education %}
            <div class="section">
                <div class="section-title">Education</div>
                {% for edu in education %}
                <div class="education-item">
                    <div class="item-title">{{ edu.degree }}{% if edu.field %} in {{ edu.field }}{% endif %}</div>
                    <div class="item-subtitle">{{ edu.institution }}{% if edu.graduationYear %}, {{ edu.graduationYear }}{% endif %}{% if edu.gpa %} | GPA: {{ edu.gpa }}{% endif %}</div>
                </div>
                {% endfor %}
            </div>
            {% endif %}
            
            {% if projects %}
            <div class="section">
                <div class="section-title">Projects</div>
                {% for project in projects %}
                <div class="project-item">
                    <div class="item-title">{{ project.title }}</div>
                    {% if project.technologies %}
                    <div class="item-subtitle">{{ project.technologies }}</div>
                    {% endif %}
                    {% if project.description %}
                    <div class="item-description">{{ project.description }}</div>
                    {% endif %}
                    {% if project.link %}
                    <div class="item-description">{{ project.link }}</div>
                    {% endif %}
                </div>
                {% endfor %}
            </div>
            {% endif %}
            
            {% if skills %}
            <div class="section">
                <div class="section-title">Skills</div>
                <div class="skills-list">
                    {{ skills | join(', ') }}
                </div>
            </div>
            {% endif %}
        </body>
        </html>
        """
        
        # Save templates
        with open(f'{self.templates_dir}/modern.html', 'w', encoding='utf-8') as f:
            f.write(modern_template)
        
        with open(f'{self.templates_dir}/professional.html', 'w', encoding='utf-8') as f:
            f.write(professional_template)
        
        # Create minimal and creative templates (simplified versions)
        with open(f'{self.templates_dir}/minimal.html', 'w', encoding='utf-8') as f:
            f.write(professional_template.replace('Times New Roman', 'Arial').replace('serif', 'sans-serif'))
        
        with open(f'{self.templates_dir}/creative.html', 'w', encoding='utf-8') as f:
            f.write(modern_template.replace('#667eea', '#e74c3c').replace('#764ba2', '#f39c12'))
    
    def generate_pdf(self, resume_data, resume_id):
        """Generate PDF from resume data"""
        try:
            template_id = resume_data.get('template', 'modern')
            template_path = f'{self.templates_dir}/{template_id}.html'
            
            # Load template
            if not os.path.exists(template_path):
                template_path = f'{self.templates_dir}/modern.html'  # Fallback
            
            with open(template_path, 'r', encoding='utf-8') as f:
                template_content = f.read()
            
            # Render template with data
            template = Template(template_content)
            html_content = template.render(
                personal_info=resume_data.get('personalInfo', {}),
                education=resume_data.get('education', []),
                experience=resume_data.get('experience', []),
                projects=resume_data.get('projects', []),
                skills=resume_data.get('skills', [])
            )
            
            # Generate PDF
            pdf_path = f'generated_resumes/resume_{resume_id}.pdf'
            
            with open(pdf_path, 'wb') as pdf_file:
                pisa_status = pisa.CreatePDF(html_content, dest=pdf_file)
            
            if pisa_status.err:
                raise Exception(f"PDF generation failed: {pisa_status.err}")
            
            return pdf_path
            
        except Exception as e:
            raise Exception(f"Error generating PDF: {str(e)}")