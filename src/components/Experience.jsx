'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      company: "MATRIX COMSEC",
      duration: "15 Days",
      role: "Product Testing & Support",
      details: "Hands-on experience with CCTV cameras, DVR systems, and surveillance equipment"
    },
    {
      company: "DIGIBREAD",
      duration: "Ongoing",
      role: "Web Development",
      details: "Learning and implementing web development skills, contributing to various projects"
    }
  ];

  const responsibilities = [
    "Product Testing & Assembling",
    "Product Repairing & Maintenance",
    "CCTV Camera Configuration",
    "DVR System Setup & Troubleshooting",
    "Web Development (HTML, CSS, JavaScript)",
    "Full Stack Development (Laravel, React)",
    "Database Design & Management",
    "Frontend & Backend Integration"
  ];

  return (
    <section id="experience" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />
      
      <div className="container mx-auto max-w-6xl relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          {experiences.map((exp, expIndex) => (
            <div key={expIndex} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              
              <div className="relative p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 group-hover:border-purple-500/50 transition-all duration-300">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg">
                    <Briefcase className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                      <span className="px-4 py-1 bg-purple-600/20 backdrop-blur-sm rounded-full text-purple-300 text-sm font-medium w-fit">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-xl text-purple-400 font-medium mb-1">{exp.company}</p>
                    <p className="text-slate-400">{exp.details}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto mt-16"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Core Competencies</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {responsibilities.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                className="flex items-start gap-3 p-4 bg-slate-800/30 rounded-lg border border-slate-700/30 hover:border-purple-500/30 transition-all"
              >
                <CheckCircle2 className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                <span className="text-slate-300">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;