'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Code2 } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "OnlyForEngineers",
      category: "Forum Website",
      description: "A comprehensive forum platform designed specifically for engineering students and professionals to share knowledge, discuss technical topics, and collaborate on projects.",
      tech: ["Html","Css","JavaScript","PHP", "MySQL" ],
      gradient: "from-purple-600 to-pink-600"
    },
    {
      title: "Vyom Lander",
      category: "Rocket Model",
      description: "An innovative IoT-based rocket model project featuring real-time telemetry, sensor integration, and remote control capabilities for space exploration simulation.",
      tech: ["Arduino", "ESP32", "IoT", "Sensors","C++"],
      gradient: "from-blue-600 to-cyan-600"
    },
    {
      title: "CRM System(Digibread)",
      category: "Workplace Database",
      description: "A robust customer relationship management system designed to streamline workplace operations, manage databases efficiently, and enhance team collaboration.",
      tech: ["Laravel", "Vue.js", "MySql", "REST API"],
      gradient: "from-green-600 to-teal-600"
    },
    {
      title: "Swayur Business",
      category: "E-Commerce Platform",
      description: "An e-commerce platform designed to connect farmers directly with consumers, featuring multi-vendor support, secure payments, and inventory management.",
      tech: ["Laravel", "Vue.js", "MySQL", "RazorPay (Payment Gateway)"],
      gradient: "from-orange-600 to-red-600"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />
      
      <div className="container mx-auto max-w-6xl relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-300`} />
              
              <div className="relative p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 group-hover:border-purple-500/50 transition-all duration-300 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 bg-gradient-to-br ${project.gradient} bg-opacity-20 rounded-lg`}>
                    <Code2 className="w-6 h-6 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-slate-700/50 rounded-full text-xs text-slate-300 border border-slate-600/50">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-slate-300 mb-6 flex-grow">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 bg-gradient-to-r ${project.gradient} bg-opacity-10 rounded-full text-sm text-white border border-slate-600/30`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-medium group/btn">
                  <span>View Details</span>
                  <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;