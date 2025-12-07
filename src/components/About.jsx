'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, TrendingUp, Cpu } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Code2,
      title: "Web Development",
      description: "Full-stack development with modern frameworks"
    },
    {
      icon: Palette,
      title: "Design",
      description: "Creating stunning user experiences"
    },
    {
      icon: TrendingUp,
      title: "SEO Expert",
      description: "Optimizing for search engines"
    },
    {
      icon: Cpu,
      title: "IoT Solutions",
      description: "Building connected smart systems"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />
      
      <div className="container mx-auto max-w-6xl relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              I'm a dedicated IT Engineering student currently pursuing my degree at RMS Polytechnic with a strong academic record of 9.07 CPI. My journey in technology began at Rotary English Medium School, where I developed a solid foundation in computer science.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              With hands-on experience as an intern at Matrix Comsec, I've worked on cutting-edge projects involving product testing, assembling, and repairing. My expertise spans across web development, graphic design, SEO optimization, and IoT solutions.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm passionate about creating innovative solutions that solve real-world problems and enhance user experiences. Whether it's building responsive websites, designing intuitive interfaces, or developing IoT applications, I bring creativity and technical excellence to every project.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
              >
                <div className="p-3 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg w-fit mb-4">
                  <item.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;