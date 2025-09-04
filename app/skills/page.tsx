"use client";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { motion } from "framer-motion";
import { 
  Code, 
  Database, 
  Cloud, 
  Cpu, 
  Smartphone, 
  Globe, 
  Brain,
  BarChart3,
  Server,
  Shield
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

const skillCategories = [
  {
    icon: <Brain className="w-6 h-6" />,
    title: "AI/ML & Data Science",
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "Python", level: 95 },
      { name: "TensorFlow", level: 90 },
      { name: "PyTorch", level: 85 },
      { name: "Scikit-learn", level: 90 },
      { name: "Pandas", level: 95 },
      { name: "NumPy", level: 95 },
      { name: "Computer Vision", level: 85 },
      { name: "NLP", level: 80 },
    ]
  },
  {
    icon: <Code className="w-6 h-6" />,
    title: "Frontend Development",
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React", level: 92 },
      { name: "Next.js", level: 88 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML/CSS", level: 95 },
      { name: "Vue.js", level: 75 },
      { name: "Framer Motion", level: 80 },
    ]
  },
  {
    icon: <Server className="w-6 h-6" />,
    title: "Backend Development",
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 85 },
      { name: "Django", level: 82 },
      { name: "FastAPI", level: 85 },
      { name: "GraphQL", level: 78 },
      { name: "REST APIs", level: 90 },
      { name: "Flask", level: 80 },
      { name: "Spring Boot", level: 70 },
    ]
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Databases",
    color: "from-orange-500 to-red-500",
    skills: [
      { name: "PostgreSQL", level: 88 },
      { name: "MongoDB", level: 85 },
      { name: "Redis", level: 80 },
      { name: "MySQL", level: 85 },
      { name: "Elasticsearch", level: 75 },
      { name: "Vector DBs", level: 78 },
      { name: "Neo4j", level: 70 },
      { name: "InfluxDB", level: 65 },
    ]
  },
  {
    icon: <Cloud className="w-6 h-6" />,
    title: "Cloud & DevOps",
    color: "from-indigo-500 to-purple-500",
    skills: [
      { name: "AWS", level: 85 },
      { name: "Docker", level: 90 },
      { name: "Kubernetes", level: 80 },
      { name: "Google Cloud", level: 78 },
      { name: "Azure", level: 75 },
      { name: "Terraform", level: 75 },
      { name: "CI/CD", level: 85 },
      { name: "Monitoring", level: 80 },
    ]
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Tools & Technologies",
    color: "from-teal-500 to-blue-500",
    skills: [
      { name: "Git", level: 95 },
      { name: "Linux", level: 88 },
      { name: "Jupyter", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 85 },
      { name: "Figma", level: 75 },
      { name: "Jira", level: 80 },
      { name: "Slack", level: 90 },
    ]
  }
];

const SkillBar = ({ name, level }: { name: string; level: number }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1">
      <span className="text-zinc-300 text-sm">{name}</span>
      <span className="text-zinc-400 text-xs">{level}%</span>
    </div>
    <div className="w-full bg-zinc-700 rounded-full h-2">
      <motion.div
        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${level}%` }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />
    </div>
  </div>
);

export default function SkillsPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-tl from-zinc-900 via-zinc-400/10 to-zinc-900">
      <Navigation />
      <div className="px-6 pt-20 mx-auto max-w-7xl lg:px-8 md:pt-24 lg:pt-32">
        <motion.div 
          className="max-w-2xl mx-auto lg:mx-0 mb-16"
          initial="initial"
          animate="animate"
          variants={fadeInUp}
        >
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
            Skills & Expertise
          </h1>
          <p className="mt-4 text-xl text-zinc-400">
            A comprehensive overview of my technical skills and proficiency levels
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color}`}>
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-zinc-100">
                      {category.title}
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillBar key={skillIndex} name={skill.name} level={skill.level} />
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications Section */}
        <motion.div 
          className="mt-16"
          variants={fadeInUp}
          initial="initial"
          animate="animate"
        >
          <h2 className="text-3xl font-bold text-zinc-100 mb-8">Certifications & Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Practical Machine Learning on H2O",
                issuer: "H2O.ai",
                year: "2025",
                color: "from-yellow-500 to-orange-500",
                link: "https://www.coursera.org/account/accomplishments/verify/ST8EAV30NUYM"
              },
              {
                title: "Python Programming Fundamentals",
                issuer: "Microsoft",
                year: "2025",
                color: "from-blue-500 to-indigo-500",
                link: "https://www.coursera.org/account/accomplishments/verify/AM1LZ53FEETX"
              },
              {
                title: "Excel and Copilot Fundamentals",
                issuer: "Microsoft",
                year: "2025",
                color: "from-green-500 to-blue-500",
                link: "https://www.coursera.org/account/accomplishments/verify/G9WYKYWI1Z11"
              },
              {
                title: "Prompt Engineering for ChatGPT",
                issuer: "Vanderbilt University",
                year: "2025",
                color: "from-purple-500 to-pink-500",
                link: "https://www.coursera.org/account/accomplishments/verify/RYKZWFR1BPPM"
              },
              {
                title: "Software Developer Career Guide and Interview Preparation",
                issuer: "IBM",
                year: "2025",
                color: "from-indigo-500 to-purple-500",
                link: "https://www.coursera.org/account/accomplishments/verify/ZH4MYLYUTMT7"
              },
              {
                title: "Build a Full Website using WordPress",
                issuer: "Coursera",
                year: "2025",
                color: "from-cyan-500 to-blue-500",
                link: "https://www.coursera.org/account/accomplishments/verify/3UMU9IMUDW5D"
              }
            ].map((cert, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block cursor-pointer"
                >
                  <Card>
                    <div className="p-6 hover:bg-zinc-800/20 transition-colors">
                      <div className={`w-full h-2 bg-gradient-to-r ${cert.color} rounded-full mb-4`} />
                      <h4 className="text-lg font-semibold text-zinc-100 mb-2">
                        {cert.title}
                      </h4>
                      <p className="text-zinc-400 text-sm mb-1">{cert.issuer}</p>
                      <div className="flex justify-between items-center">
                        <p className="text-zinc-500 text-xs">{cert.year}</p>
                        <span className="text-blue-400 text-xs">View Certificate →</span>
                      </div>
                    </div>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
