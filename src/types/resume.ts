export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  summary: string;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  graduationYear: string;
  gpa?: string;
}

export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Project {
  title: string;
  description: string;
  technologies: string;
  link?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: string[];
  template: string;
}

export interface AnalysisResult {
  atsScore: number;
  strengths: string[];
  improvements: string[];
  missingSkills: string[];
  recommendations: CourseRecommendation[];
}

export interface CourseRecommendation {
  skill: string;
  title: string;
  url: string;
  description: string;
}