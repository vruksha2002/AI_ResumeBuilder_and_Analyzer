document.addEventListener('DOMContentLoaded', function() {
    // Resume Builder Form Handling
    const resumeBuilderForm = document.getElementById('resumeBuilderForm');
    resumeBuilderForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate form data
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const education = getEducationData();
        const experience = getExperienceData();
        const skills = document.getElementById('skills').value.split(',').map(skill => skill.trim());
        const projects = document.getElementById('projects').value.split('\n').map(project => project.trim());
        const template = document.getElementById('template').value;

        // Show loading state
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.disabled = true;
        submitButton.innerHTML = 'Generating...';

        try {
            const formData = {
                name: name,
                email: email,
                phone: phone,
                education: education,
                experience: experience,
                skills: skills,
                projects: projects,
                template: template
            };

            const response = await fetch('/build-resume', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Failed to generate resume');
            }

            if (data.filename) {
                alert('Resume generated successfully!');
                window.location.href = `/download/${data.filename}`;
            }
        } catch (error) {
            console.error('Error:', error);
            alert(`Error generating resume: ${error.message}`);
        } finally {
            // Reset button state
            submitButton.disabled = false;
            submitButton.innerHTML = originalText;
        }
    });

    // Resume Analyzer Form Handling
    const resumeAnalyzerForm = document.getElementById('resumeAnalyzerForm');
    resumeAnalyzerForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const fileInput = document.getElementById('resumeFile');
        if (!fileInput.files.length) {
            alert('Please select a resume file to upload');
            return;
        }

        const file = fileInput.files[0];
        const formData = new FormData();
        formData.append('resume', file);

        // Show loading state
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.disabled = true;
        submitButton.innerHTML = 'Analyzing...';

        try {
            const response = await fetch('/analyze-resume', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Failed to analyze resume');
            }

            displayAnalysisResults(data);
        } catch (error) {
            console.error('Error:', error);
            alert(`Error analyzing resume: ${error.message}`);
        } finally {
            // Reset button state
            submitButton.disabled = false;
            submitButton.innerHTML = originalText;
        }
    });
});

// Helper functions
function addEducation() {
    const container = document.getElementById('educationContainer');
    const newItem = document.createElement('div');
    newItem.className = 'education-item';
    newItem.innerHTML = `
        <input type="text" class="form-control mb-2" placeholder="Degree">
        <input type="text" class="form-control mb-2" placeholder="Institution">
        <input type="text" class="form-control" placeholder="Year">
        <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(newItem);
}

function addExperience() {
    const container = document.getElementById('experienceContainer');
    const newItem = document.createElement('div');
    newItem.className = 'experience-item';
    newItem.innerHTML = `
        <input type="text" class="form-control mb-2" placeholder="Position">
        <input type="text" class="form-control mb-2" placeholder="Company">
        <input type="text" class="form-control" placeholder="Duration">
        <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()">Remove</button>
    `;
    container.appendChild(newItem);
}

function getEducationData() {
    const items = document.querySelectorAll('.education-item');
    return Array.from(items).map(item => {
        const inputs = item.querySelectorAll('input');
        return {
            degree: inputs[0].value,
            institution: inputs[1].value,
            year: inputs[2].value
        };
    });
}

function getExperienceData() {
    const items = document.querySelectorAll('.experience-item');
    return Array.from(items).map(item => {
        const inputs = item.querySelectorAll('input');
        return {
            position: inputs[0].value,
            company: inputs[1].value,
            duration: inputs[2].value
        };
    });
}

function displayAnalysisResults(data) {
    const analysisResults = document.getElementById('analysisResults');
    const scoreBar = document.getElementById('scoreBar');
    const scoreText = document.getElementById('scoreText');
    const missingSkillsList = document.getElementById('missingSkillsList');
    const learningResources = document.getElementById('learningResources');

    analysisResults.style.display = 'block';
    scoreBar.style.width = `${data.score}%`;
    scoreText.textContent = `Score: ${data.score}%`;

    // Clear existing items
    missingSkillsList.innerHTML = '';
    learningResources.innerHTML = '';

    // Add missing skills
    data.missing_skills.forEach(skill => {
        const li = document.createElement('li');
        li.textContent = skill;
        missingSkillsList.appendChild(li);
    });

    // Add learning resources (YouTube links)
    if (data.missing_skills.length > 0) {
        learningResources.innerHTML = `
            <h5>Recommended Learning Resources:</h5>
            <div class="youtube-links">
                ${data.missing_skills.map(skill => `
                    <a href="https://www.youtube.com/results?search_query=learn+${encodeURIComponent(skill)}" target="_blank">
                        Learn ${skill} on YouTube
                    </a>
                `).join('<br>')}
            </div>
        `;
    }
}
