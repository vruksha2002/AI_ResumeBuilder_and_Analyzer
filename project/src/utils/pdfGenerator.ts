import jsPDF from 'jspdf';
import { ResumeData } from '../types/resume';

export const generatePDF = async (resumeData: ResumeData): Promise<void> => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  let yPosition = 20;
  
  // Helper function to add text with line wrapping
  const addText = (text: string, x: number, fontSize: number = 12, maxWidth: number = pageWidth - 40) => {
    pdf.setFontSize(fontSize);
    const splitText = pdf.splitTextToSize(text, maxWidth);
    pdf.text(splitText, x, yPosition);
    yPosition += splitText.length * (fontSize * 0.35) + 5;
  };

  // Helper function to add a section header
  const addSectionHeader = (title: string) => {
    if (yPosition > pageHeight - 30) {
      pdf.addPage();
      yPosition = 20;
    }
    pdf.setFontSize(14);
    pdf.setFont(undefined, 'bold');
    pdf.text(title, 20, yPosition);
    yPosition += 10;
    
    // Add underline
    pdf.setLineWidth(0.5);
    pdf.line(20, yPosition - 5, pageWidth - 20, yPosition - 5);
    yPosition += 5;
    pdf.setFont(undefined, 'normal');
  };

  // Title
  pdf.setFontSize(24);
  pdf.setFont(undefined, 'bold');
  pdf.text(resumeData.personalInfo.fullName, 20, yPosition);
  yPosition += 15;

  // Contact Information
  pdf.setFontSize(12);
  pdf.setFont(undefined, 'normal');
  const contactInfo = [
    resumeData.personalInfo.email,
    resumeData.personalInfo.phone,
    resumeData.personalInfo.location,
    resumeData.personalInfo.linkedin,
    resumeData.personalInfo.portfolio
  ].filter(Boolean).join(' | ');
  
  addText(contactInfo, 20, 10);
  yPosition += 10;

  // Professional Summary
  if (resumeData.personalInfo.summary) {
    addSectionHeader('PROFESSIONAL SUMMARY');
    addText(resumeData.personalInfo.summary, 20);
  }

  // Skills
  if (resumeData.skills.length > 0) {
    addSectionHeader('SKILLS');
    const skillsText = resumeData.skills.join(', ');
    addText(skillsText, 20);
  }

  // Experience
  if (resumeData.experience.length > 0) {
    addSectionHeader('PROFESSIONAL EXPERIENCE');
    resumeData.experience.forEach((exp) => {
      if (yPosition > pageHeight - 50) {
        pdf.addPage();
        yPosition = 20;
      }
      
      // Job title and company
      pdf.setFont(undefined, 'bold');
      pdf.setFontSize(12);
      pdf.text(`${exp.position} at ${exp.company}`, 20, yPosition);
      yPosition += 8;
      
      // Dates
      pdf.setFont(undefined, 'normal');
      pdf.setFontSize(10);
      const dateRange = `${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}`;
      pdf.text(dateRange, 20, yPosition);
      yPosition += 10;
      
      // Description
      if (exp.description) {
        pdf.setFontSize(11);
        addText(exp.description, 20);
      }
      yPosition += 5;
    });
  }

  // Projects
  if (resumeData.projects.length > 0) {
    addSectionHeader('PROJECTS');
    resumeData.projects.forEach((project) => {
      if (yPosition > pageHeight - 50) {
        pdf.addPage();
        yPosition = 20;
      }
      
      // Project title
      pdf.setFont(undefined, 'bold');
      pdf.setFontSize(12);
      pdf.text(project.title, 20, yPosition);
      yPosition += 8;
      
      // Technologies
      if (project.technologies) {
        pdf.setFont(undefined, 'normal');
        pdf.setFontSize(10);
        pdf.text(`Technologies: ${project.technologies}`, 20, yPosition);
        yPosition += 8;
      }
      
      // Description
      if (project.description) {
        pdf.setFontSize(11);
        addText(project.description, 20);
      }
      
      // Link
      if (project.link) {
        pdf.setFontSize(10);
        pdf.setTextColor(0, 0, 255);
        pdf.text(project.link, 20, yPosition);
        pdf.setTextColor(0, 0, 0);
        yPosition += 10;
      }
      yPosition += 5;
    });
  }

  // Education
  if (resumeData.education.length > 0) {
    addSectionHeader('EDUCATION');
    resumeData.education.forEach((edu) => {
      if (yPosition > pageHeight - 30) {
        pdf.addPage();
        yPosition = 20;
      }
      
      // Degree and field
      pdf.setFont(undefined, 'bold');
      pdf.setFontSize(12);
      const degreeText = `${edu.degree}${edu.field ? ` in ${edu.field}` : ''}`;
      pdf.text(degreeText, 20, yPosition);
      yPosition += 8;
      
      // Institution and year
      pdf.setFont(undefined, 'normal');
      pdf.setFontSize(11);
      const institutionText = `${edu.institution}${edu.graduationYear ? ` (${edu.graduationYear})` : ''}`;
      pdf.text(institutionText, 20, yPosition);
      yPosition += 8;
      
      // GPA
      if (edu.gpa) {
        pdf.setFontSize(10);
        pdf.text(`GPA: ${edu.gpa}`, 20, yPosition);
        yPosition += 8;
      }
      yPosition += 5;
    });
  }

  // Generate filename with timestamp
  const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-');
  const filename = `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume_${timestamp}.pdf`;
  
  // Save the PDF
  pdf.save(filename);
};