'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Palette, TrendingUp, Wrench, Cpu } from 'lucide-react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    {
      category: "Web Designing",
      icon: Code,
      items: ["Full Stack"],
      color: "from-purple-600 to-purple-400"
    },
    {
      category: "Graphic Designing",
      icon: Palette,
      items: ["UI/UX Design"],
      color: "from-blue-600 to-blue-400"
    },
    {
      category: "SEO",
      icon: TrendingUp,
      items: ["Optimization"],
      color: "from-pink-600 to-pink-400"
    },
    {
      category: "Coding",
      icon: Wrench,
      items: ["DSA (Python, Java)"],
      color: "from-green-600 to-green-400"
    },
    {
      category: "IoT",
      icon: Cpu,
      items: ["Arduino & ESP32"],
      color: "from-orange-600 to-orange-400"
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent" />
      
      <div className="container mx-auto max-w-6xl relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${skill.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-300`} />
              
              <div className="relative p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 group-hover:border-purple-500/50 transition-all duration-300 h-full">
                <div className={`p-3 bg-gradient-to-br ${skill.color} bg-opacity-20 rounded-lg w-fit mb-4`}>
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">{skill.category}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-slate-700/50 rounded-full text-sm text-slate-300 border border-slate-600/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-slate-400 max-w-2xl mx-auto">
            Constantly learning and expanding my skill set to stay ahead in the ever-evolving tech landscape. 
            Passionate about combining creativity with technical expertise to deliver exceptional results.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;