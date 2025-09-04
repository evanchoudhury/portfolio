import Link from "next/link";
import React from "react";
import Particles from "./components/particles";

const navigation = [
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "Contact", href: "/contact" },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center w-screen h-screen overflow-hidden bg-gradient-to-tl from-black via-zinc-600/20 to-black">
      <nav className="my-16 animate-fade-in">
        <ul className="flex items-center justify-center gap-4">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm duration-500 text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </ul>
      </nav>
      <div className="hidden w-screen h-px animate-glow md:block animate-fade-left bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0" />
      <Particles
        className="absolute inset-0 -z-10 animate-fade-in"
        quantity={100}
      />
      <h1 className="py-3.5 px-0.5 z-10 text-4xl text-transparent duration-1000 bg-white cursor-default text-edge-outline animate-title font-display sm:text-6xl md:text-9xl whitespace-nowrap bg-clip-text ">
        Evan Choudhury
      </h1>

      <div className="hidden w-screen h-px animate-glow md:block animate-fade-right bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0" />
      <div className="my-16 text-center animate-fade-in">
        <h2 className="text-xl text-zinc-300 font-medium mb-4">
          AI/ML Engineer & Full-Stack Developer
        </h2>
        <p className="text-sm text-zinc-500 max-w-2xl mx-auto px-4">
          Transforming ideas into intelligent solutions through{" "}
          <Link
            target="_blank"
            href="/projects"
            className="underline duration-500 hover:text-zinc-300"
          >
            machine learning
          </Link>, {" "}
          <Link
            target="_blank" 
            href="/skills"
            className="underline duration-500 hover:text-zinc-300"
          >
            cloud computing
          </Link>, and scalable applications.
        </p>
        <div className="flex items-center justify-center gap-4 mt-8">
          <Link
            href="/projects"
            className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 text-sm font-medium text-zinc-300 border border-zinc-600 rounded-full hover:border-zinc-400 hover:text-white transition-all duration-300"
          >
            Get in Touch
          </Link>
        </div>
        
        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto px-4 animate-fade-in">
          {[
            { label: "Projects Completed", value: "25+" },
            { label: "Technologies Mastered", value: "30+" },
            { label: "Years of Experience", value: "5+" }
          ].map((stat, index) => (
            <div key={index} className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-xl p-6 text-center hover:bg-zinc-800/50 transition-colors duration-300">
              <div className="text-3xl font-bold text-blue-400 mb-2">{stat.value}</div>
              <div className="text-zinc-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
