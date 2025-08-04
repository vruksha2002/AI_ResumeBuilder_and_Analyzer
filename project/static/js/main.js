// Main JavaScript file for AI Resume Builder

// Global variables
let currentStep = 1;
let totalSteps = 6;
let selectedTemplate = 'modern';
let resumeData = {};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('AI Resume Builder initialized');
    
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Utility functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/[\s\-\(\)]/g, ''));
}

function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long' 
    });
}

// API helper functions
async function makeAPICall(endpoint, method = 'GET', data = null) {
    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };
        
        if (data) {
            options.body = JSON.stringify(data);
        }
        
        const response = await fetch(endpoint, options);
        const result = await response.json();
        
        if (!response.ok) {
            throw new Error(result.error || 'API request failed');
        }
        
        return result;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Local storage helpers
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

function loadFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return null;
    }
}

// Form validation helpers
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
            
            // Additional validation for specific field types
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

// Progress tracking
function updateProgress() {
    const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        progressBar.style.width = `${progressPercentage}%`;
    }
}

// Auto-save functionality
function autoSave() {
    const formData = collectFormData();
    saveToLocalStorage('resumeData', formData);
}

function collectFormData() {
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
        const element = document.querySelector(`[name="${field}"]`);
        if (element) {
            data.personalInfo[field] = element.value;
        }
    });
    
    return data;
}

// Load saved data
function loadSavedData() {
    const savedData = loadFromLocalStorage('resumeData');
    if (savedData) {
        resumeData = savedData;
        populateForm(savedData);
    }
}

function populateForm(data) {
    // Populate personal info
    if (data.personalInfo) {
        Object.keys(data.personalInfo).forEach(key => {
            const element = document.querySelector(`[name="${key}"]`);
            if (element) {
                element.value = data.personalInfo[key] || '';
            }
        });
    }
    
    // Set selected template
    if (data.template) {
        selectedTemplate = data.template;
    }
}

// Export functions for global use
window.showNotification = showNotification;
window.validateEmail = validateEmail;
window.validatePhone = validatePhone;
window.makeAPICall = makeAPICall;
window.saveToLocalStorage = saveToLocalStorage;
window.loadFromLocalStorage = loadFromLocalStorage;
window.autoSave = autoSave;
window.loadSavedData = loadSavedData;