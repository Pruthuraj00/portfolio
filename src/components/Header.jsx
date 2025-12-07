import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Download } from 'lucide-react';

const Header = () => {
  return (
    <header className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-2xl opacity-50"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <img
                src="/photo.jpg"
                alt="Pruthuraj Rathod - IT Engineer"
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-purple-500/50 shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Profile Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center md:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className="inline-block px-4 py-2 bg-purple-600/20 backdrop-blur-sm rounded-full text-purple-300 text-sm font-medium mb-4">
                IT Engineer
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-5xl md:text-6xl font-bold text-white mb-4"
            >
              Pruthuraj
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
                Rathod
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg text-slate-300 mb-8 max-w-lg mx-auto md:mx-0"
            >
              Passionate IT Engineer specializing in web development, IoT solutions, and innovative product design. Transforming ideas into impactful digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col gap-3 mb-8"
            >
              <a href="tel:+919054512266" className="flex items-center gap-3 text-slate-300 hover:text-purple-400 transition-colors group">
                <div className="p-2 bg-slate-800/50 rounded-lg group-hover:bg-purple-600/20 transition-colors">
                  <Phone size={18} />
                </div>
                <span>+91 9054512266</span>
              </a>
              <a href="mailto:pruthurajr@gmail.com" className="flex items-center gap-3 text-slate-300 hover:text-purple-400 transition-colors group">
                <div className="p-2 bg-slate-800/50 rounded-lg group-hover:bg-purple-600/20 transition-colors">
                  <Mail size={18} />
                </div>
                <span>pruthurajr@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="p-2 bg-slate-800/50 rounded-lg">
                  <MapPin size={18} />
                </div>
                <span>Vadodara</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start flex-wrap"
            >
              <a
                href="#contact"
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
              >
                Get In Touch
              </a>
              <a
                href="#projects"
                className="px-8 py-3 bg-slate-800/50 backdrop-blur-sm rounded-lg font-medium text-white border border-slate-700 hover:border-purple-500 transition-all duration-300 hover:scale-105"
              >
                View Projects
              </a>
              <a
                href="/cv.pdf"
                download
                className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 hover:scale-105"
              >
                <Download size={18} />
                Download CV
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;