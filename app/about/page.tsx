"use client";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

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

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-tl from-zinc-900 via-zinc-400/10 to-zinc-900">
      <Navigation />
      <div className="px-6 pt-20 mx-auto max-w-7xl lg:px-8 md:pt-24 lg:pt-32 pb-16">
        <motion.div 
          className="max-w-2xl mx-auto lg:mx-0 mb-12"
          initial="initial"
          animate="animate"
          variants={fadeInUp}
        >
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
            About Me
          </h1>
          <p className="mt-4 text-xl text-zinc-400">
            Passionate about building the future through AI and intelligent systems
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* Profile Section */}
          <motion.div variants={fadeInUp}>
            <Card>
              <div className="p-8">
                <div className="flex flex-col items-center text-center">
                  <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden bg-gradient-to-r from-blue-500 to-purple-600">
                    <Image
                      src="/profile.jpg.png"
                      alt="Evan Choudhury"
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                      priority
                    />
                  </div>
                  <h2 className="text-2xl font-bold text-zinc-100 mb-2">Evan Choudhury</h2>
                  <p className="text-zinc-400 mb-4">AI/ML Engineer & Full-Stack Developer</p>
                  <div className="flex gap-4">
                    <Link href="https://linkedin.com/in/evanchoudhury" target="_blank" className="text-zinc-400 hover:text-blue-400 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </Link>
                    <Link href="https://github.com/evanchoudhury" target="_blank" className="text-zinc-400 hover:text-zinc-100 transition-colors">
                      <Github className="w-5 h-5" />
                    </Link>
                    <Link href="mailto:evanchoudhury22@gmail.com" className="text-zinc-400 hover:text-green-400 transition-colors">
                      <Mail className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Bio Section */}
          <motion.div variants={fadeInUp}>
            <Card>
              <div className="p-8 h-full">
                <h3 className="text-xl font-semibold text-zinc-100 mb-6">My Journey</h3>
                <div className="space-y-4 text-zinc-300 leading-relaxed text-sm">
                  <p>
                    I'm a passionate AI/ML Engineer and Full-Stack Developer with expertise in building intelligent systems that solve real-world problems. My journey in technology began with a fascination for how machines can learn and adapt, leading me to specialize in machine learning, deep learning, and scalable application development.
                  </p>
                  <p>
                    With a strong foundation in both theoretical computer science and practical software engineering, I bridge the gap between cutting-edge AI research and production-ready applications. I've worked on projects ranging from computer vision systems to natural language processing applications, always with a focus on creating meaningful impact.
                  </p>
                  <p>
                    When I'm not coding, you'll find me exploring the latest research papers, contributing to open-source projects, or sharing knowledge with the tech community through writing and mentoring.
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {[
            { label: "Projects Completed", value: "25+" },
            { label: "Technologies Mastered", value: "30+" },
            { label: "Years of Experience", value: "5+" }
          ].map((stat, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <Card>
                <div className="p-6 text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">{stat.value}</div>
                  <div className="text-zinc-400">{stat.label}</div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Values & Interests */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={fadeInUp}>
            <Card>
              <div className="p-8">
                <h3 className="text-xl font-semibold text-zinc-100 mb-4">Core Values</h3>
                <ul className="space-y-3 text-zinc-300">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Innovation:</strong> Always seeking creative solutions to complex problems</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Quality:</strong> Committed to writing clean, maintainable, and efficient code</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span><strong>Collaboration:</strong> Believing in the power of diverse teams and knowledge sharing</span>
                  </li>
                </ul>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card>
              <div className="p-8">
                <h3 className="text-xl font-semibold text-zinc-100 mb-4">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Machine Learning", "Deep Learning", "Computer Vision", "NLP",
                    "Cloud Computing", "DevOps", "Open Source", "AI Ethics",
                    "Quantum Computing", "Blockchain", "IoT", "Robotics"
                  ].map((interest, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-zinc-800 text-zinc-300 rounded-full text-sm hover:bg-zinc-700 transition-colors"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
