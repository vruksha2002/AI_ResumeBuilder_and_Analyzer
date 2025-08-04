// Resume Analyzer JavaScript

let analysisData = null;
let scoreChart = null;

// Initialize analyzer
document.addEventListener('DOMContentLoaded', function() {
    setupFileUpload();
    
    // Check if there's a resume to analyze from the builder
    const lastResumeId = loadFromLocalStorage('lastResumeId');
    if (lastResumeId) {
        analyzeResumeById(lastResumeId);
    }
});

// Setup file upload functionality
function setupFileUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('resumeFile');
    
    if (!uploadArea || !fileInput) return;
    
    // Drag and drop functionality
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    });
    
    // File input change
    fileInput.addEventListener('change', function(e) {
        if (e.target.files.length > 0) {
            handleFileUpload(e.target.files[0]);
        }
    });
    
    // Click to upload
    uploadArea.addEventListener('click', function() {
        fileInput.click();
    });
}

// Handle file upload
function handleFileUpload(file) {
    // Validate file
    if (!validateFile(file)) return;
    
    // Show file info
    showFileInfo(file);
    
    // Upload and analyze
    uploadAndAnalyze(file);
}

// Validate uploaded file
function validateFile(file) {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    const maxSize = 16 * 1024 * 1024; // 16MB
    
    if (!allowedTypes.includes(file.type)) {
        showNotification('Please upload a PDF, DOC, DOCX, or TXT file', 'danger');
        return false;
    }
    
    if (file.size > maxSize) {
        showNotification('File size must be less than 16MB', 'danger');
        return false;
    }
    
    return true;
}

// Show file information
function showFileInfo(file) {
    const uploadArea = document.getElementById('uploadArea');
    uploadArea.innerHTML = `
        <div class="text-center py-4">
            <i class="fas fa-file-alt display-4 text-primary mb-3"></i>
            <h6>${file.name}</h6>
            <p class="text-muted mb-0">${(file.size / 1024 / 1024).toFixed(2)} MB</p>
            <div class="mt-3">
                <button class="btn btn-outline-secondary btn-sm" onclick="resetUpload()">
                    <i class="fas fa-times me-2"></i>Remove
                </button>
            </div>
        </div>
    `;
}

// Reset upload area
function resetUpload() {
    const uploadArea = document.getElementById('uploadArea');
    uploadArea.innerHTML = `
        <div class="text-center py-5">
            <i class="fas fa-cloud-upload-alt display-1 text-muted mb-3"></i>
            <h5>Drag & Drop Your Resume Here</h5>
            <p class="text-muted">or click to browse files</p>
            <input type="file" id="resumeFile" accept=".pdf,.doc,.docx,.txt" style="display: none;">
            <button type="button" class="btn btn-primary" onclick="document.getElementById('resumeFile').click()">
                <i class="fas fa-folder-open me-2"></i>Choose File
            </button>
        </div>
    `;
    
    // Re-setup file upload
    setupFileUpload();
    
    // Hide results
    document.getElementById('analysisResults').style.display = 'none';
}

// Upload and analyze file
async function uploadAndAnalyze(file) {
    try {
        // Show loading modal
        const modal = new bootstrap.Modal(document.getElementById('analysisModal'));
        modal.show();
        
        // Simulate progress
        simulateProgress();
        
        // Upload file
        const formData = new FormData();
        formData.append('file', file);
        
        const uploadResponse = await fetch('/api/upload-resume', {
            method: 'POST',
            body: formData
        });
        
        const uploadResult = await uploadResponse.json();
        
        if (!uploadResult.success) {
            throw new Error(uploadResult.error);
        }
        
        // Analyze the parsed data
        const analysisResponse = await makeAPICall('/api/analyze-resume', 'POST', {
            resume_data: uploadResult.parsed_data
        });
        
        if (analysisResponse.success) {
            analysisData = analysisResponse.analysis;
            displayAnalysisResults(analysisData);
            modal.hide();
        } else {
            throw new Error(analysisResponse.error);
        }
        
    } catch (error) {
        console.error('Error analyzing resume:', error);
        showNotification('Error analyzing resume: ' + error.message, 'danger');
        
        // Hide modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('analysisModal'));
        if (modal) modal.hide();
    }
}

// Analyze resume by ID (from builder)
async function analyzeResumeById(resumeId) {
    try {
        // Show loading modal
        const modal = new bootstrap.Modal(document.getElementById('analysisModal'));
        modal.show();
        
        simulateProgress();
        
        const response = await makeAPICall('/api/analyze-resume', 'POST', {
            resume_id: resumeId
        });
        
        if (response.success) {
            analysisData = response.analysis;
            displayAnalysisResults(analysisData);
            modal.hide();
            
            // Hide upload section
            document.getElementById('uploadSection').style.display = 'none';
        } else {
            throw new Error(response.error);
        }
        
    } catch (error) {
        console.error('Error analyzing resume:', error);
        showNotification('Error analyzing resume: ' + error.message, 'danger');
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('analysisModal'));
        if (modal) modal.hide();
    }
}

// Simulate progress for better UX
function simulateProgress() {
    const progressBar = document.getElementById('analysisProgress');
    let progress = 0;
    
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 90) progress = 90;
        
        progressBar.style.width = progress + '%';
        
        if (progress >= 90) {
            clearInterval(interval);
        }
    }, 200);
}

// Display analysis results
function displayAnalysisResults(data) {
    // Show results section
    document.getElementById('analysisResults').style.display = 'block';
    
    // Display ATS score
    displayATSScore(data.ats_score);
    
    // Display strengths
    displayStrengths(data.strengths);
    
    // Display improvements
    displayImprovements(data.improvements);
    
    // Display missing skills
    displayMissingSkills(data.missing_skills);
    
    // Display course recommendations
    displayCourseRecommendations(data.recommendations);
    
    // Display sentiment analysis
    displaySentimentAnalysis(data.sentiment_score);
    
    // Display keyword analysis
    displayKeywordAnalysis(data.keyword_analysis);
    
    // Scroll to results
    document.getElementById('analysisResults').scrollIntoView({ behavior: 'smooth' });
}

// Display ATS score with animated chart
function displayATSScore(score) {
    const scoreElement = document.getElementById('atsScore');
    const descriptionElement = document.getElementById('scoreDescription');
    
    // Animate score counting
    let currentScore = 0;
    const increment = score / 50;
    
    const countInterval = setInterval(() => {
        currentScore += increment;
        if (currentScore >= score) {
            currentScore = score;
            clearInterval(countInterval);
        }
        scoreElement.textContent = Math.round(currentScore);
    }, 50);
    
    // Update description based on score
    let description = '';
    let color = '';
    
    if (score >= 80) {
        description = 'Excellent! Your resume is highly optimized for ATS systems.';
        color = '#28a745';
    } else if (score >= 60) {
        description = 'Good! Your resume has solid ATS compatibility with room for improvement.';
        color = '#ffc107';
    } else {
        description = 'Needs improvement. Consider optimizing your resume for better ATS compatibility.';
        color = '#dc3545';
    }
    
    descriptionElement.textContent = description;
    
    // Create animated chart
    createScoreChart(score, color);
}

// Create animated score chart
function createScoreChart(score, color) {
    const canvas = document.getElementById('scoreChart');
    const ctx = canvas.getContext('2d');
    
    // Destroy existing chart
    if (scoreChart) {
        scoreChart.destroy();
    }
    
    scoreChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [score, 100 - score],
                backgroundColor: [color, '#e9ecef'],
                borderWidth: 0,
                cutout: '70%'
            }]
        },
        options: {
            responsive: false,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: false
                }
            },
            animation: {
                animateRotate: true,
                duration: 2000
            }
        }
    });
}

// Display strengths
function displayStrengths(strengths) {
    const container = document.getElementById('strengthsList');
    
    if (strengths && strengths.length > 0) {
        container.innerHTML = strengths.map(strength => `
            <div class="d-flex align-items-start mb-3">
                <i class="fas fa-check-circle text-success me-3 mt-1"></i>
                <span>${strength}</span>
            </div>
        `).join('');
    } else {
        container.innerHTML = '<p class="text-muted">No specific strengths identified.</p>';
    }
}

// Display improvements
function displayImprovements(improvements) {
    const container = document.getElementById('improvementsList');
    
    if (improvements && improvements.length > 0) {
        container.innerHTML = improvements.map(improvement => `
            <div class="d-flex align-items-start mb-3">
                <i class="fas fa-exclamation-circle text-warning me-3 mt-1"></i>
                <span>${improvement}</span>
            </div>
        `).join('');
    } else {
        container.innerHTML = '<p class="text-muted">No specific improvements needed.</p>';
    }
}

// Display missing skills
function displayMissingSkills(missingSkills) {
    const container = document.getElementById('missingSkills');
    
    if (missingSkills && missingSkills.length > 0) {
        container.innerHTML = missingSkills.map(skill => `
            <span class="badge bg-light text-dark border me-2 mb-2">${skill}</span>
        `).join('');
    } else {
        container.innerHTML = '<p class="text-muted">No major skill gaps identified.</p>';
    }
}

// Display course recommendations
function displayCourseRecommendations(recommendations) {
    const container = document.getElementById('courseRecommendations');
    
    if (recommendations && recommendations.length > 0) {
        container.innerHTML = recommendations.map(course => `
            <div class="col-md-6 col-lg-4">
                <div class="course-card">
                    <div class="d-flex align-items-center mb-3">
                        <div class="course-platform me-2">YouTube</div>
                        <small class="text-muted">${course.skill}</small>
                    </div>
                    <h6 class="card-title">${course.title}</h6>
                    <p class="card-text small text-muted mb-3">${course.description}</p>
                    ${course.duration ? `<small class="text-muted d-block mb-2">Duration: ${course.duration}</small>` : ''}
                    ${course.level ? `<small class="text-muted d-block mb-3">Level: ${course.level}</small>` : ''}
                    <a href="${course.url}" target="_blank" class="btn btn-outline-primary btn-sm">
                        <i class="fas fa-external-link-alt me-2"></i>Watch Course
                    </a>
                </div>
            </div>
        `).join('');
    } else {
        container.innerHTML = '<div class="col-12"><p class="text-muted">No course recommendations available.</p></div>';
    }
}

// Display sentiment analysis
function displaySentimentAnalysis(sentimentData) {
    const container = document.getElementById('sentimentAnalysis');
    
    if (sentimentData) {
        const polarity = sentimentData.polarity || 0;
        const interpretation = sentimentData.interpretation || 'Neutral tone detected';
        
        let sentimentColor = '#6c757d';
        let sentimentIcon = 'fas fa-meh';
        
        if (polarity > 0.1) {
            sentimentColor = '#28a745';
            sentimentIcon = 'fas fa-smile';
        } else if (polarity < -0.1) {
            sentimentColor = '#dc3545';
            sentimentIcon = 'fas fa-frown';
        }
        
        container.innerHTML = `
            <div class="row align-items-center">
                <div class="col-md-3 text-center">
                    <i class="${sentimentIcon} display-4" style="color: ${sentimentColor}"></i>
                </div>
                <div class="col-md-9">
                    <h6>Sentiment Score: <span style="color: ${sentimentColor}">${polarity.toFixed(2)}</span></h6>
                    <p class="mb-0">${interpretation}</p>
                    <small class="text-muted">
                        Positive sentiment indicates confident and engaging language in your resume.
                    </small>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = '<p class="text-muted">Sentiment analysis not available.</p>';
    }
}

// Display keyword analysis
function displayKeywordAnalysis(keywordData) {
    const container = document.getElementById('keywordAnalysis');
    
    if (keywordData && Object.keys(keywordData).length > 0) {
        const keywordHTML = Object.entries(keywordData).map(([keyword, data]) => `
            <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="small">${keyword}</span>
                <div class="d-flex align-items-center">
                    <span class="badge bg-secondary me-2">${data.count}</span>
                    <span class="small text-muted">${data.density}%</span>
                </div>
            </div>
        `).join('');
        
        container.innerHTML = keywordHTML;
    } else {
        container.innerHTML = '<p class="text-muted">Keyword analysis not available.</p>';
    }
}

// Export analysis results
function exportAnalysis() {
    if (!analysisData) {
        showNotification('No analysis data to export', 'warning');
        return;
    }
    
    const exportData = {
        timestamp: new Date().toISOString(),
        ats_score: analysisData.ats_score,
        strengths: analysisData.strengths,
        improvements: analysisData.improvements,
        missing_skills: analysisData.missing_skills,
        recommendations: analysisData.recommendations
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume_analysis_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    URL.revokeObjectURL(url);
    
    showNotification('Analysis exported successfully!', 'success');
}

// Print analysis results
function printAnalysis() {
    window.print();
}