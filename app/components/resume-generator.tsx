"use client";
import React from 'react';
import { Download, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

const resumeData = {
  personalInfo: {
    name: "Evan Choudhury",
    title: "AI/ML Engineer & Full-Stack Developer",
    email: "evan@evanchoudhury.dev",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "https://evanchoudhury.dev",
    linkedin: "linkedin.com/in/evanchoudhury",
    github: "github.com/evanchoudhury"
  },
  summary: "Passionate AI/ML Engineer and Full-Stack Developer with 5+ years of experience building intelligent systems and scalable applications. Expertise in machine learning, deep learning, computer vision, and cloud computing. Proven track record of delivering high-impact solutions that drive business value.",
  experience: [
    {
      company: "Codec Technologies India",
      position: "Python Developer (Internship)",
      duration: "Aug 2025 - Present",
      location: "Hybrid",
      achievements: [
        "Developing Python applications and scripts",
        "Learning industry-standard development practices",
        "Collaborating with senior developers on real projects",
        "Gaining experience in professional software development"
      ]
    },
    {
      company: "NVIDIA",
      position: "Developer Program Member",
      duration: "Apr 2025 - Present",
      location: "West Bengal, India",
      achievements: [
        "Learning CUDA programming and GPU acceleration",
        "Working with AI and machine learning frameworks",
        "Participating in NVIDIA developer community events",
        "Gaining expertise in parallel computing"
      ]
    },
    {
      company: "Samsung Electronics",
      position: "Remote Test Developer",
      duration: "Apr 2025 - Present",
      location: "West Bengal, India",
      achievements: [
        "Developing and executing test cases for Samsung products",
        "Remote collaboration with international teams",
        "Quality assurance and testing methodologies",
        "Contributing to product reliability and performance"
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Science in Computer Engineering",
      school: "SMIT (Sikkim Manipal Institute of Technology)",
      duration: "2024 - 2028",
      gpa: "Current Student",
      specialization: "Artificial Intelligence and Machine Learning"
    },
    {
      degree: "Higher Secondary Education (High School Diploma)",
      school: "Raiganj Coronation High School",
      duration: "2017 - 2022",
      gpa: "89%",
      specialization: "Biology and Science"
    }
  ],
  skills: {
    "AI/ML": ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "OpenCV"],
    "Frontend": ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    "Backend": ["Node.js", "Django", "FastAPI", "PostgreSQL", "MongoDB"],
    "Cloud": ["AWS", "Docker", "Kubernetes", "Terraform"]
  },
  certifications: [
    "Practical Machine Learning on H2O (H2O.ai, 2025)",
    "Python Programming Fundamentals (Microsoft, 2025)",
    "Excel and Copilot Fundamentals (Microsoft, 2025)",
    "Prompt Engineering for ChatGPT (Vanderbilt University, 2025)",
    "Software Developer Career Guide and Interview Preparation (IBM, 2025)",
    "Build a Full Website using WordPress (Coursera, 2025)"
  ]
};

export const ResumeGenerator: React.FC = () => {
  const generatePDF = () => {
    // This would integrate with a PDF generation library like jsPDF
    // For now, we'll create a downloadable HTML version
    const htmlContent = generateHTMLResume();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'evan-choudhury-resume.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const generateHTMLResume = () => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${resumeData.personalInfo.name} - Resume</title>
    <style>
        body { font-family: 'Segoe UI', system-ui, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; border-bottom: 3px solid #2563eb; padding-bottom: 20px; margin-bottom: 30px; }
        .name { font-size: 2.5em; font-weight: bold; color: #1e40af; margin-bottom: 5px; }
        .title { font-size: 1.3em; color: #6b7280; margin-bottom: 15px; }
        .contact { display: flex; justify-content: center; gap: 20px; font-size: 0.9em; }
        .section { margin-bottom: 30px; }
        .section-title { font-size: 1.4em; font-weight: bold; color: #1e40af; border-bottom: 2px solid #e5e7eb; padding-bottom: 5px; margin-bottom: 15px; }
        .job, .education-item { margin-bottom: 20px; }
        .job-header, .education-header { display: flex; justify-content: between; align-items: center; margin-bottom: 5px; }
        .company, .school { font-weight: bold; font-size: 1.1em; }
        .position, .degree { font-style: italic; color: #6b7280; }
        .duration, .gpa { color: #6b7280; font-size: 0.9em; }
        .achievement { margin-left: 20px; margin-bottom: 5px; }
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; }
        .skill-category { background: #f3f4f6; padding: 15px; border-radius: 5px; }
        .skill-category-title { font-weight: bold; margin-bottom: 10px; color: #1e40af; }
        .certifications { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px; }
        @media print { body { padding: 0; } }
    </style>
</head>
<body>
    <div class="header">
        <div class="name">${resumeData.personalInfo.name}</div>
        <div class="title">${resumeData.personalInfo.title}</div>
        <div class="contact">
            <span>${resumeData.personalInfo.email}</span>
            <span>${resumeData.personalInfo.phone}</span>
            <span>${resumeData.personalInfo.location}</span>
            <span>${resumeData.personalInfo.website}</span>
        </div>
    </div>

    <div class="section">
        <div class="section-title">Professional Summary</div>
        <p>${resumeData.summary}</p>
    </div>

    <div class="section">
        <div class="section-title">Professional Experience</div>
        ${resumeData.experience.map(job => `
            <div class="job">
                <div class="job-header">
                    <div>
                        <div class="company">${job.company}</div>
                        <div class="position">${job.position}</div>
                    </div>
                    <div style="text-align: right;">
                        <div class="duration">${job.duration}</div>
                        <div class="duration">${job.location}</div>
                    </div>
                </div>
                ${job.achievements.map(achievement => `<div class="achievement">• ${achievement}</div>`).join('')}
            </div>
        `).join('')}
    </div>

    <div class="section">
        <div class="section-title">Education</div>
        ${resumeData.education.map(edu => `
            <div class="education-item">
                <div class="education-header">
                    <div>
                        <div class="school">${edu.school}</div>
                        <div class="degree">${edu.degree}</div>
                        ${edu.specialization ? `<div class="degree">Specialization: ${edu.specialization}</div>` : ''}
                    </div>
                    <div style="text-align: right;">
                        <div class="duration">${edu.duration}</div>
                        <div class="gpa">GPA: ${edu.gpa}</div>
                    </div>
                </div>
            </div>
        `).join('')}
    </div>

    <div class="section">
        <div class="section-title">Technical Skills</div>
        <div class="skills-grid">
            ${Object.entries(resumeData.skills).map(([category, skills]) => `
                <div class="skill-category">
                    <div class="skill-category-title">${category}</div>
                    <div>${skills.join(', ')}</div>
                </div>
            `).join('')}
        </div>
    </div>

    <div class="section">
        <div class="section-title">Certifications</div>
        <div class="certifications">
            ${resumeData.certifications.map(cert => `<div>• ${cert}</div>`).join('')}
        </div>
    </div>
</body>
</html>
    `.trim();
  };

  return (
    <motion.button
      onClick={generatePDF}
      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-300 transform hover:scale-105"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Download className="w-4 h-4" />
      Download Resume
    </motion.button>
  );
};
