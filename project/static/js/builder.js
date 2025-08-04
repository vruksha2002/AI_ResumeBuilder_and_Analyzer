// Resume Builder JavaScript

let currentStep = 1;
let totalSteps = 6;
let selectedTemplate = 'modern';
let experienceCount = 0;
let educationCount = 0;
let projectCount = 0;
let skillCount = 0;

// Initialize builder
document.addEventListener('DOMContentLoaded', function() {
    loadTemplates();
    addExperience(); // Add initial experience form
    addEducation(); // Add initial education form
    addProject(); // Add initial project form
    addSkill(); // Add initial skill input
    
    // Load saved data if exists
    loadSavedData();
    
    // Auto-save on form changes
    document.addEventListener('input', autoSave);
    
    // File upload handling
    const resumeFile = document.getElementById('resumeFile');
    if (resumeFile) {
        resumeFile.addEventListener('change', handleFileUpload);
    }
});

// Load available templates
async function loadTemplates() {
    try {
        const templates = await makeAPICall('/api/templates');
        const templateGrid = document.getElementById('templateGrid');
        
        if (templateGrid) {
            templateGrid.innerHTML = templates.map(template => `
                <div class="col-md-6 col-lg-3">
                    <div class="template-card ${template.id === selectedTemplate ? 'selected' : ''}" 
                         onclick="selectTemplate('${template.id}')">
                        <div class="template-preview">
                            <i class="fas fa-file-alt"></i>
                        </div>
                        <div class="card-body">
                            <h6 class="card-title">${template.name}</h6>
                            <p class="card-text small text-muted">${template.description}</p>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading templates:', error);
        showNotification('Error loading templates', 'danger');
    }
}

// Template selection
function selectTemplate(templateId) {
    selectedTemplate = templateId;
    
    // Update UI
    document.querySelectorAll('.template-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    event.target.closest('.template-card').classList.add('selected');
    
    showNotification(`Template "${templateId}" selected`, 'success');
    autoSave();
}

// Step navigation
function changeStep(direction) {
    const newStep = currentStep + direction;
    
    if (newStep < 1 || newStep > totalSteps) return;
    
    // Validate current step before moving forward
    if (direction > 0 && !validateStep(currentStep)) {
        showNotification('Please fill in all required fields', 'warning');
        return;
    }
    
    // Hide current step
    document.getElementById(`step-${currentStep}`).classList.remove('active');
    document.querySelector(`[data-step="${currentStep}"]`).classList.remove('active');
    
    // Show new step
    currentStep = newStep;
    document.getElementById(`step-${currentStep}`).classList.add('active');
    document.querySelector(`[data-step="${currentStep}"]`).classList.add('active');
    
    // Update navigation buttons
    updateNavigationButtons();
    
    // Mark previous steps as completed
    for (let i = 1; i < currentStep; i++) {
        document.querySelector(`[data-step="${i}"]`).classList.add('completed');
    }
    
    autoSave();
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.style.display = currentStep === 1 ? 'none' : 'block';
    }
    
    if (nextBtn) {
        if (currentStep === totalSteps) {
            nextBtn.style.display = 'none';
        } else {
            nextBtn.style.display = 'block';
            nextBtn.textContent = currentStep === totalSteps - 1 ? 'Review' : 'Next';
        }
    }
}

// Experience management
function addExperience() {
    experienceCount++;
    const container = document.getElementById('experienceContainer');
    
    const experienceHTML = `
        <div class="item-card" id="experience-${experienceCount}">
            <button type="button" class="remove-item" onclick="removeExperience(${experienceCount})">
                <i class="fas fa-times"></i>
            </button>
            <div class="row g-3">
                <div class="col-md-6">
                    <label class="form-label">Job Title *</label>
                    <input type="text" class="form-control" name="experience[${experienceCount}][position]" required>
                </div>
                <div class="col-md-6">
                    <label class="form-label">Company *</label>
                    <input type="text" class="form-control" name="experience[${experienceCount}][company]" required>
                </div>
                <div class="col-md-4">
                    <label class="form-label">Start Date</label>
                    <input type="month" class="form-control" name="experience[${experienceCount}][startDate]">
                </div>
                <div class="col-md-4">
                    <label class="form-label">End Date</label>
                    <input type="month" class="form-control" name="experience[${experienceCount}][endDate]" 
                           id="endDate-${experienceCount}">
                </div>
                <div class="col-md-4">
                    <div class="form-check mt-4">
                        <input class="form-check-input" type="checkbox" 
                               id="current-${experienceCount}" 
                               onchange="toggleCurrentJob(${experienceCount})">
                        <label class="form-check-label" for="current-${experienceCount}">
                            Currently working here
                        </label>
                    </div>
                </div>
                <div class="col-12">
                    <label class="form-label">Job Description</label>
                    <textarea class="form-control" name="experience[${experienceCount}][description]" 
                              rows="4" placeholder="Describe your responsibilities and achievements..."></textarea>
                    <div class="form-text">
                        <i class="fas fa-lightbulb text-warning"></i>
                        AI Tip: Use action verbs and quantify your achievements (e.g., "Increased sales by 25%")
                    </div>
                </div>
            </div>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', experienceHTML);
}

function removeExperience(id) {
    const element = document.getElementById(`experience-${id}`);
    if (element) {
        element.remove();
        autoSave();
    }
}

function toggleCurrentJob(id) {
    const checkbox = document.getElementById(`current-${id}`);
    const endDateInput = document.getElementById(`endDate-${id}`);
    
    if (checkbox.checked) {
        endDateInput.disabled = true;
        endDateInput.value = '';
    } else {
        endDateInput.disabled = false;
    }
}

// Education management
function addEducation() {
    educationCount++;
    const container = document.getElementById('educationContainer');
    
    const educationHTML = `
        <div class="item-card" id="education-${educationCount}">
            <button type="button" class="remove-item" onclick="removeEducation(${educationCount})">
                <i class="fas fa-times"></i>
            </button>
            <div class="row g-3">
                <div class="col-md-6">
                    <label class="form-label">Institution *</label>
                    <input type="text" class="form-control" name="education[${educationCount}][institution]" required>
                </div>
                <div class="col-md-6">
                    <label class="form-label">Degree *</label>
                    <input type="text" class="form-control" name="education[${educationCount}][degree]" required>
                </div>
                <div class="col-md-6">
                    <label class="form-label">Field of Study</label>
                    <input type="text" class="form-control" name="education[${educationCount}][field]">
                </div>
                <div class="col-md-3">
                    <label class="form-label">Graduation Year</label>
                    <input type="number" class="form-control" name="education[${educationCount}][graduationYear]" 
                           min="1950" max="2030">
                </div>
                <div class="col-md-3">
                    <label class="form-label">GPA (Optional)</label>
                    <input type="text" class="form-control" name="education[${educationCount}][gpa]" 
                           placeholder="3.8/4.0">
                </div>
            </div>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', educationHTML);
}

function removeEducation(id) {
    const element = document.getElementById(`education-${id}`);
    if (element) {
        element.remove();
        autoSave();
    }
}

// Project management
function addProject() {
    projectCount++;
    const container = document.getElementById('projectsContainer');
    
    const projectHTML = `
        <div class="item-card" id="project-${projectCount}">
            <button type="button" class="remove-item" onclick="removeProject(${projectCount})">
                <i class="fas fa-times"></i>
            </button>
            <div class="row g-3">
                <div class="col-12">
                    <label class="form-label">Project Title *</label>
                    <input type="text" class="form-control" name="projects[${projectCount}][title]" required>
                </div>
                <div class="col-12">
                    <label class="form-label">Technologies Used</label>
                    <input type="text" class="form-control" name="projects[${projectCount}][technologies]" 
                           placeholder="React, Node.js, MongoDB">
                </div>
                <div class="col-12">
                    <label class="form-label">Project Link (Optional)</label>
                    <input type="url" class="form-control" name="projects[${projectCount}][link]" 
                           placeholder="https://github.com/username/project">
                </div>
                <div class="col-12">
                    <label class="form-label">Description</label>
                    <textarea class="form-control" name="projects[${projectCount}][description]" 
                              rows="3" placeholder="Describe the project and your role..."></textarea>
                </div>
            </div>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', projectHTML);
}

function removeProject(id) {
    const element = document.getElementById(`project-${id}`);
    if (element) {
        element.remove();
        autoSave();
    }
}

// Skills management
function addSkill() {
    skillCount++;
    const container = document.getElementById('skillsContainer');
    
    const skillHTML = `
        <div class="input-group mb-2" id="skill-${skillCount}">
            <input type="text" class="form-control" name="skills[${skillCount}]" 
                   placeholder="e.g., JavaScript, Python, Project Management">
            <button class="btn btn-outline-danger" type="button" onclick="removeSkill(${skillCount})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', skillHTML);
}

function removeSkill(id) {
    const element = document.getElementById(`skill-${id}`);
    if (element) {
        element.remove();
        autoSave();
    }
}

// Form data collection
function collectFormData() {
    const formData = new FormData(document.getElementById('resumeForm'));
    const data = {
        template: selectedTemplate,
        personalInfo: {},
        experience: [],
        education: [],
        projects: [],
        skills: []
    };
    
    // Collect personal info
    const personalFields = ['fullName', 'email', 'phone', 'location', 'linkedin', 'portfolio', 'summary'];
    personalFields.forEach(field => {
        data.personalInfo[field] = formData.get(field) || '';
    });
    
    // Collect experience
    for (let i = 1; i <= experienceCount; i++) {
        const position = formData.get(`experience[${i}][position]`);
        const company = formData.get(`experience[${i}][company]`);
        
        if (position || company) {
            data.experience.push({
                position: position || '',
                company: company || '',
                startDate: formData.get(`experience[${i}][startDate]`) || '',
                endDate: formData.get(`experience[${i}][endDate]`) || '',
                current: document.getElementById(`current-${i}`)?.checked || false,
                description: formData.get(`experience[${i}][description]`) || ''
            });
        }
    }
    
    // Collect education
    for (let i = 1; i <= educationCount; i++) {
        const institution = formData.get(`education[${i}][institution]`);
        const degree = formData.get(`education[${i}][degree]`);
        
        if (institution || degree) {
            data.education.push({
                institution: institution || '',
                degree: degree || '',
                field: formData.get(`education[${i}][field]`) || '',
                graduationYear: formData.get(`education[${i}][graduationYear]`) || '',
                gpa: formData.get(`education[${i}][gpa]`) || ''
            });
        }
    }
    
    // Collect projects
    for (let i = 1; i <= projectCount; i++) {
        const title = formData.get(`projects[${i}][title]`);
        
        if (title) {
            data.projects.push({
                title: title,
                technologies: formData.get(`projects[${i}][technologies]`) || '',
                link: formData.get(`projects[${i}][link]`) || '',
                description: formData.get(`projects[${i}][description]`) || ''
            });
        }
    }
    
    // Collect skills
    for (let i = 1; i <= skillCount; i++) {
        const skill = formData.get(`skills[${i}]`);
        if (skill && skill.trim()) {
            data.skills.push(skill.trim());
        }
    }
    
    return data;
}

// Resume generation
async function generateResume() {
    try {
        // Validate all steps
        for (let i = 1; i <= totalSteps - 1; i++) {
            if (!validateStep(i)) {
                showNotification(`Please complete step ${i} before generating`, 'warning');
                changeStep(i - currentStep);
                return;
            }
        }
        
        const resumeData = collectFormData();
        
        // Show loading modal
        const loadingModal = new bootstrap.Modal(document.getElementById('loadingModal'));
        loadingModal.show();
        
        // Generate resume
        const result = await makeAPICall('/api/generate-resume', 'POST', resumeData);
        
        if (result.success) {
            // Hide loading modal
            loadingModal.hide();
            
            // Download the PDF
            window.open(result.pdf_url, '_blank');
            
            showNotification('Resume generated successfully!', 'success');
            
            // Save resume ID for analysis
            saveToLocalStorage('lastResumeId', result.resume_id);
            
            // Offer to analyze
            setTimeout(() => {
                if (confirm('Would you like to analyze your resume for ATS compatibility?')) {
                    window.location.href = '/analyzer';
                }
            }, 2000);
        } else {
            loadingModal.hide();
            showNotification('Error generating resume: ' + result.error, 'danger');
        }
        
    } catch (error) {
        console.error('Error generating resume:', error);
        showNotification('Error generating resume. Please try again.', 'danger');
        
        // Hide loading modal
        const loadingModal = bootstrap.Modal.getInstance(document.getElementById('loadingModal'));
        if (loadingModal) {
            loadingModal.hide();
        }
    }
}

// Preview resume
function previewResume() {
    const resumeData = collectFormData();
    
    // Open preview in new window
    const previewWindow = window.open('', '_blank', 'width=800,height=600');
    previewWindow.document.write(`
        <html>
            <head>
                <title>Resume Preview</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .section { margin-bottom: 20px; }
                    .section-title { font-weight: bold; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>${resumeData.personalInfo.fullName}</h1>
                    <p>${resumeData.personalInfo.email} | ${resumeData.personalInfo.phone}</p>
                </div>
                <div class="section">
                    <div class="section-title">Summary</div>
                    <p>${resumeData.personalInfo.summary}</p>
                </div>
                <div class="section">
                    <div class="section-title">Skills</div>
                    <p>${resumeData.skills.join(', ')}</p>
                </div>
                <!-- Add more sections as needed -->
            </body>
        </html>
    `);
}

// File upload handling
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    if (!allowedTypes.includes(file.type)) {
        showNotification('Please upload a PDF, DOC, DOCX, or TXT file', 'danger');
        return;
    }
    
    // Validate file size (16MB max)
    if (file.size > 16 * 1024 * 1024) {
        showNotification('File size must be less than 16MB', 'danger');
        return;
    }
    
    
    // Upload and parse file
    uploadAndParseResume(file);
}

async function uploadAndParseResume(file) {
    try {
        const formData = new FormData();
        formData.append('file', file);
        
        showNotification('Parsing resume...', 'info');
        
        const response = await fetch('/api/upload-resume', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Populate form with parsed data
            populateFormWithParsedData(result.parsed_data);
            showNotification('Resume parsed successfully!', 'success');
        } else {
            showNotification('Error parsing resume: ' + result.error, 'danger');
        }
        
    } catch (error) {
        console.error('Error uploading resume:', error);
        showNotification('Error uploading resume. Please try again.', 'danger');
    }
}

function populateFormWithParsedData(data) {
    // Populate personal info
    if (data.personalInfo) {
        Object.keys(data.personalInfo).forEach(key => {
            const element = document.querySelector(`[name="${key}"]`);
            if (element && data.personalInfo[key]) {
                element.value = data.personalInfo[key];
            }
        });
    }
    
    // Populate skills
    if (data.skills && data.skills.length > 0) {
        // Clear existing skills
        document.getElementById('skillsContainer').innerHTML = '';
        skillCount = 0;
        
        data.skills.forEach(skill => {
            addSkill();
            document.querySelector(`[name="skills[${skillCount}]"]`).value = skill;
        });
    }
    
    autoSave();
}

// Auto-save functionality
function autoSave() {
    const data = collectFormData();
    saveToLocalStorage('resumeBuilderData', data);
}

// Load saved data
function loadSavedData() {
    const savedData = loadFromLocalStorage('resumeBuilderData');
    if (savedData) {
        populateFormWithParsedData(savedData);
        selectedTemplate = savedData.template || 'modern';
    }
}

// Step validation
function validateStep(stepNumber) {
    const stepElement = document.getElementById(`step-${stepNumber}`);
    if (!stepElement) return true;
    
    const requiredFields = stepElement.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('is-invalid');
            isValid = false;
        } else {
            field.classList.remove('is-invalid');
            
            // Additional validation
            if (field.type === 'email' && !validateEmail(field.value)) {
                field.classList.add('is-invalid');
                isValid = false;
            } else if (field.type === 'tel' && !validatePhone(field.value)) {
                field.classList.add('is-invalid');
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// Initialize navigation
updateNavigationButtons();