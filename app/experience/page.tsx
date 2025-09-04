"use client";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { motion } from "framer-motion";
import { 
  Briefcase, 
  GraduationCap, 
  Award,
  Calendar,
  MapPin,
  ExternalLink
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const experiences = [
  {
    type: "work",
    company: "Codec Technologies India",
    position: "Python Developer (Internship)",
    location: "Hybrid",
    duration: "Aug 2025 - Present",
    description: "Working as a Python Developer intern, gaining hands-on experience in software development and programming best practices.",
    achievements: [
      "Developing Python applications and scripts",
      "Learning industry-standard development practices",
      "Collaborating with senior developers on real projects",
      "Gaining experience in professional software development"
    ],
    technologies: ["Python", "Software Development", "Version Control"]
  },
  {
    type: "work",
    company: "NVIDIA",
    position: "Developer Program Member",
    location: "West Bengal, India",
    duration: "Apr 2025 - Present",
    description: "Active member of NVIDIA Developer Program focusing on AI, CUDA programming, and GPU computing technologies.",
    achievements: [
      "Learning CUDA programming and GPU acceleration",
      "Working with AI and machine learning frameworks",
      "Participating in NVIDIA developer community events",
      "Gaining expertise in parallel computing"
    ],
    technologies: ["CUDA", "AI/ML", "GPU Computing", "Parallel Programming"]
  },
  {
    type: "work",
    company: "Samsung Electronics",
    position: "Remote Test Developer",
    location: "West Bengal, India (Hybrid)",
    duration: "Apr 2025 - Present",
    description: "Working as a Remote Test Developer, contributing to Samsung's testing and quality assurance processes.",
    achievements: [
      "Developing and executing test cases for Samsung products",
      "Remote collaboration with international teams",
      "Quality assurance and testing methodologies",
      "Contributing to product reliability and performance"
    ],
    technologies: ["Testing Frameworks", "Quality Assurance", "Remote Development"]
  },
  {
    type: "work",
    company: "GDG (Google Developer Groups) - Multiple Chapters",
    position: "Active Member",
    location: "Kolkata & Siliguri, West Bengal, India",
    duration: "Apr 2025 - Present",
    description: "Active member of Google Developer Groups in Kolkata and Siliguri, participating in tech community events and learning initiatives.",
    achievements: [
      "Participating in Google technology workshops and events",
      "Networking with fellow developers and tech enthusiasts",
      "Learning Google Cloud Platform and development tools",
      "Contributing to local tech community growth"
    ],
    technologies: ["Google Cloud", "Android Development", "Web Technologies"]
  },
  {
    type: "work",
    company: "The Crew SMIT",
    position: "Member",
    location: "Sikkim, India (On-site)",
    duration: "Aug 2024 - Present",
    description: "Active member of The Crew SMIT, the technical and cultural society of Sikkim Manipal Institute of Technology.",
    achievements: [
      "Participating in college technical events and competitions",
      "Official photographer for college events and cultural programs",
      "Organizing workshops and tech talks for students",
      "Photography coverage for college festivals and ceremonies",
      "Contributing to college community and peer learning",
      "Managing visual documentation of college activities",
      "Developing leadership and teamwork skills"
    ],
    technologies: ["Event Management", "Technical Workshops", "Team Collaboration"]
  }
];

const education = [
  {
    degree: "Bachelor of Science in Computer Engineering",
    school: "SMIT (Sikkim Manipal Institute of Technology)",
    location: "Sikkim, India",
    duration: "2024 - 2028",
    gpa: "Current Student",
    specialization: "Artificial Intelligence and Machine Learning",
    description: "Currently pursuing Bachelor's degree with specialization in AI and ML. Focusing on cutting-edge technologies in artificial intelligence, machine learning algorithms, and computer engineering fundamentals.",
    courses: ["Artificial Intelligence", "Machine Learning", "Data Structures", "Computer Architecture", "Python Programming"]
  },
  {
    degree: "Higher Secondary Education (High School Diploma)",
    school: "Raiganj Coronation High School",
    location: "Raiganj, WB, India",
    duration: "2017 - 2022",
    gpa: "89%",
    specialization: "Biology and Science",
    description: "Completed higher secondary education with excellent performance in Biology and Science stream. Strong foundation in mathematics, physics, chemistry, and biology.",
    courses: ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science"]
  }
];

const TimelineItem = ({ item, isWork = true }: { item: any; isWork?: boolean }) => (
  <motion.div
    variants={fadeInUp}
    className="relative pl-8 pb-12 border-l border-zinc-700 last:pb-0"
  >
    <div className="absolute w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full -left-2 top-0" />
    <Card>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-zinc-100 mb-1">
              {isWork ? item.position : item.degree}
            </h3>
            <h4 className="text-lg text-blue-400 mb-2">
              {isWork ? item.company : item.school}
            </h4>
            <div className="flex items-center gap-4 text-sm text-zinc-400">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {item.duration}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {item.location}
              </div>
              {!isWork && item.gpa && (
                <div className="text-green-400">GPA: {item.gpa}</div>
              )}
            </div>
          </div>
          <div className="text-zinc-600">
            {isWork ? <Briefcase className="w-6 h-6" /> : <GraduationCap className="w-6 h-6" />}
          </div>
        </div>

        <p className="text-zinc-300 mb-4">{item.description}</p>

        {isWork ? (
          <div className="mb-4">
            <h5 className="text-sm font-semibold text-zinc-200 mb-2">Key Achievements:</h5>
            <ul className="space-y-1">
              {item.achievements.map((achievement: string, index: number) => (
                <li key={index} className="text-sm text-zinc-400 flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            {item.specialization && (
              <p className="text-sm text-purple-400 mb-2">
                <strong>Specialization:</strong> {item.specialization}
              </p>
            )}
            <div className="mb-4">
              <h5 className="text-sm font-semibold text-zinc-200 mb-2">Relevant Coursework:</h5>
              <div className="flex flex-wrap gap-2">
                {item.courses.map((course: string, index: number) => (
                  <span key={index} className="px-2 py-1 bg-zinc-800 text-zinc-300 rounded text-xs">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {isWork && (
          <div>
            <h5 className="text-sm font-semibold text-zinc-200 mb-2">Technologies:</h5>
            <div className="flex flex-wrap gap-2">
              {item.technologies.map((tech: string, index: number) => (
                <span key={index} className="px-2 py-1 bg-zinc-800 text-zinc-300 rounded text-xs">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  </motion.div>
);

export default function ExperiencePage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-tl from-zinc-900 via-zinc-400/10 to-zinc-900">
      <Navigation />
      <div className="px-6 pt-20 mx-auto max-w-4xl lg:px-8 md:pt-24 lg:pt-32">
        <motion.div 
          className="max-w-2xl mx-auto lg:mx-0 mb-16"
          initial="initial"
          animate="animate"
          variants={fadeInUp}
        >
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
            Experience & Education
          </h1>
          <p className="mt-4 text-xl text-zinc-400">
            My professional journey and academic background in technology and AI
          </p>
        </motion.div>

        {/* Work Experience */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate" 
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-6 h-6 text-blue-500" />
            <h2 className="text-2xl font-bold text-zinc-100">Work Experience</h2>
          </div>
          <div className="ml-4">
            {experiences.map((exp, index) => (
              <TimelineItem key={index} item={exp} isWork={true} />
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-6 h-6 text-purple-500" />
            <h2 className="text-2xl font-bold text-zinc-100">Education</h2>
          </div>
          <div className="ml-4">
            {education.map((edu, index) => (
              <TimelineItem key={index} item={edu} isWork={false} />
            ))}
          </div>
        </motion.div>

        {/* Achievements & Awards */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-6 h-6 text-yellow-500" />
            <h2 className="text-2xl font-bold text-zinc-100">Achievements & Awards</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Academic Excellence Award",
                organization: "SMIT (Sikkim Manipal Institute of Technology)",
                description: "Recognized for outstanding academic performance in Computer Engineering"
              },
              {
                title: "High School Merit Certificate",
                organization: "Raiganj Coronation High School",
                description: "Achieved 89% in Higher Secondary Education with Biology and Science stream"
              },
              {
                title: "Programming Competition Participant",
                organization: "College Technical Fest",
                description: "Active participant in coding competitions and technical events"
              },
              {
                title: "AI/ML Project Showcase",
                organization: "SMIT College Projects",
                description: "Developed innovative machine learning projects as part of coursework"
              }
            ].map((award, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card>
                  <div className="p-6">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <h4 className="text-lg font-semibold text-zinc-100 mb-1">
                          {award.title}
                        </h4>
                        <p className="text-yellow-400 text-sm mb-2">{award.organization}</p>
                        <p className="text-zinc-400 text-sm">{award.description}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
