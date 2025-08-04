import { ResumeData, AnalysisResult, CourseRecommendation } from '../types/resume';

// Common tech skills and their related keywords
const techKeywords = {
  'JavaScript': ['javascript', 'js', 'node.js', 'nodejs', 'react', 'angular', 'vue'],
  'Python': ['python', 'django', 'flask', 'pandas', 'numpy', 'machine learning', 'data science'],
  'Java': ['java', 'spring', 'hibernate', 'maven', 'gradle'],
  'React': ['react', 'reactjs', 'jsx', 'redux', 'next.js'],
  'Node.js': ['node.js', 'nodejs', 'express', 'npm', 'yarn'],
  'Database Management': ['sql', 'mysql', 'postgresql', 'mongodb', 'database'],
  'Cloud Computing': ['aws', 'azure', 'gcp', 'docker', 'kubernetes'],
  'Version Control': ['git', 'github', 'gitlab', 'bitbucket'],
  'Agile Methodology': ['agile', 'scrum', 'kanban', 'jira'],
  'DevOps': ['devops', 'ci/cd', 'jenkins', 'docker', 'kubernetes']
};

// Course recommendations for missing skills
const courseRecommendations: CourseRecommendation[] = [
  {
    skill: 'JavaScript',
    title: 'JavaScript Full Course for Beginners',
    url: 'https://www.youtube.com/results?search_query=javascript+full+course+beginners',
    description: 'Complete JavaScript tutorial covering basics to advanced concepts'
  },
  {
    skill: 'Python',
    title: 'Python for Everybody - Full Course',
    url: 'https://www.youtube.com/results?search_query=python+for+everybody+full+course',
    description: 'Comprehensive Python programming course for beginners'
  },
  {
    skill: 'React',
    title: 'React JS Full Course 2024',
    url: 'https://www.youtube.com/results?search_query=react+js+full+course+2024',
    description: 'Modern React development with hooks and latest features'
  },
  {
    skill: 'Node.js',
    title: 'Node.js and Express.js Full Course',
    url: 'https://www.youtube.com/results?search_query=nodejs+express+full+course',
    description: 'Backend development with Node.js and Express framework'
  },
  {
    skill: 'Database Management',
    title: 'SQL Database Design and Programming',
    url: 'https://www.youtube.com/results?search_query=sql+database+design+programming',
    description: 'Database fundamentals and SQL query optimization'
  },
  {
    skill: 'Cloud Computing',
    title: 'AWS Cloud Practitioner Course',
    url: 'https://www.youtube.com/results?search_query=aws+cloud+practitioner+course',
    description: 'Introduction to Amazon Web Services and cloud computing'
  },
  {
    skill: 'Version Control',
    title: 'Git and GitHub Complete Course',
    url: 'https://www.youtube.com/results?search_query=git+github+complete+course',
    description: 'Version control with Git and collaboration using GitHub'
  },
  {
    skill: 'Agile Methodology',
    title: 'Agile and Scrum Master Course',
    url: 'https://www.youtube.com/results?search_query=agile+scrum+master+course',
    description: 'Project management with Agile and Scrum methodologies'
  },
  {
    skill: 'DevOps',
    title: 'DevOps Complete Course',
    url: 'https://www.youtube.com/results?search_query=devops+complete+course+2024',
    description: 'CI/CD, containerization, and infrastructure automation'
  },
  {
    skill: 'Data Science',
    title: 'Data Science with Python Full Course',
    url: 'https://www.youtube.com/results?search_query=data+science+python+full+course',
    description: 'Data analysis, visualization, and machine learning with Python'
  }
];

export const analyzeResume = (resumeData: ResumeData): AnalysisResult => {
  let score = 0;
  const strengths: string[] = [];
  const improvements: string[] = [];
  const missingSkills: string[] = [];
  
  // Convert all text to lowercase for analysis
  const allText = [
    resumeData.personalInfo.summary,
    ...resumeData.skills,
    ...resumeData.experience.map(exp => `${exp.position} ${exp.company} ${exp.description}`),
    ...resumeData.projects.map(proj => `${proj.title} ${proj.description} ${proj.technologies}`),
    ...resumeData.education.map(edu => `${edu.degree} ${edu.field} ${edu.institution}`)
  ].join(' ').toLowerCase();

  // Check basic information completeness
  if (resumeData.personalInfo.fullName && resumeData.personalInfo.email && resumeData.personalInfo.phone) {
    score += 10;
    strengths.push('Complete contact information provided');
  } else {
    improvements.push('Ensure all basic contact information is included');
  }

  // Check professional summary
  if (resumeData.personalInfo.summary && resumeData.personalInfo.summary.length > 50) {
    score += 15;
    strengths.push('Professional summary is well-detailed and informative');
  } else {
    improvements.push('Add a comprehensive professional summary (2-3 sentences)');
  }

  // Check work experience
  if (resumeData.experience.length > 0) {
    score += 15;
    const hasDetailedDescriptions = resumeData.experience.some(exp => exp.description && exp.description.length > 100);
    if (hasDetailedDescriptions) {
      score += 10;
      strengths.push('Work experience includes detailed descriptions of responsibilities');
    } else {
      improvements.push('Add more detailed descriptions to work experience entries');
    }
  } else {
    improvements.push('Include relevant work experience or internships');
  }

  // Check projects
  if (resumeData.projects.length > 0) {
    score += 10;
    const hasProjectDetails = resumeData.projects.some(proj => proj.technologies && proj.description);
    if (hasProjectDetails) {
      score += 5;
      strengths.push('Projects section includes technical details and descriptions');
    } else {
      improvements.push('Add technologies used and detailed descriptions to projects');
    }
  } else {
    improvements.push('Include relevant projects to showcase your skills');
  }

  // Check education
  if (resumeData.education.length > 0) {
    score += 10;
    strengths.push('Education background is properly documented');
  }

  // Check skills section
  if (resumeData.skills.length >= 5) {
    score += 10;
    strengths.push('Comprehensive skills list provided');
  } else if (resumeData.skills.length > 0) {
    score += 5;
    improvements.push('Consider adding more relevant skills to strengthen your profile');
  } else {
    improvements.push('Add a skills section with relevant technical and soft skills');
  }

  // Analyze for common tech keywords
  const foundSkills: string[] = [];
  Object.entries(techKeywords).forEach(([skill, keywords]) => {
    const hasSkill = keywords.some(keyword => allText.includes(keyword));
    if (hasSkill) {
      foundSkills.push(skill);
      score += 2; // Bonus for relevant keywords
    } else {
      missingSkills.push(skill);
    }
  });

  // Additional scoring based on formatting and structure
  if (resumeData.personalInfo.linkedin) {
    score += 5;
    strengths.push('LinkedIn profile link included');
  } else {
    improvements.push('Add LinkedIn profile link for better networking');
  }

  if (resumeData.personalInfo.portfolio) {
    score += 5;
    strengths.push('Portfolio/personal website included');
  }

  // Check for action verbs in experience descriptions
  const actionVerbs = ['developed', 'implemented', 'managed', 'led', 'created', 'improved', 'optimized', 'designed'];
  const hasActionVerbs = resumeData.experience.some(exp => 
    actionVerbs.some(verb => exp.description?.toLowerCase().includes(verb))
  );
  
  if (hasActionVerbs) {
    score += 5;
    strengths.push('Uses strong action verbs in experience descriptions');
  } else {
    improvements.push('Use action verbs (developed, implemented, managed) to start experience bullet points');
  }

  // Ensure score doesn't exceed 100
  score = Math.min(score, 100);

  // Generate recommendations based on missing skills
  const recommendations = courseRecommendations.filter(course => 
    missingSkills.includes(course.skill)
  ).slice(0, 6); // Limit to 6 recommendations

  // Add some general recommendations if none found
  if (recommendations.length === 0) {
    recommendations.push(
      courseRecommendations.find(c => c.skill === 'JavaScript') || courseRecommendations[0],
      courseRecommendations.find(c => c.skill === 'Python') || courseRecommendations[1],
      courseRecommendations.find(c => c.skill === 'Cloud Computing') || courseRecommendations[2]
    );
  }

  return {
    atsScore: score,
    strengths,
    improvements,
    missingSkills: missingSkills.slice(0, 8), // Limit to 8 missing skills
    recommendations
  };
};