import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiArrowDown, HiDownload, HiMail } from 'react-icons/hi';
import { personalInfo, typingTexts } from '../constants/data';

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [display, setDisplay] = useState('');

  useEffect(() => {
    const current = typingTexts[textIndex];
    let timeout;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setDisplay(current.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 80);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplay(current.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 40);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setTextIndex((textIndex + 1) % typingTexts.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, textIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center section-padding pt-20"
    >
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.175, 0.885, 0.32, 1.275] }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-purple-400 font-medium text-sm sm:text-base tracking-widest uppercase mb-4"
          >
            {personalInfo.location}
          </motion.p>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.05] tracking-tight mb-6">
            <span className="text-white">Hi, I'm </span>
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl sm:text-2xl md:text-3xl font-light text-gray-400 mb-3 h-10"
          >
            <span>{personalInfo.title}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg sm:text-xl md:text-2xl font-light text-gray-500 mb-8 h-10"
          >
            <span className="text-purple-300 font-medium typing-cursor">{display}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#projects"
              className="group relative px-8 py-3.5 bg-gradient-to-r from-purple-600 to-purple-500 rounded-full text-white font-medium text-sm transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25 hover:scale-105"
            >
              View Projects
              <HiArrowDown className="inline ml-2 -rotate-90 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={personalInfo.resumeUrl}
              download
              className="group px-8 py-3.5 rounded-full text-gray-300 font-medium text-sm border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300 hover:bg-purple-500/10 hover:shadow-lg hover:shadow-purple-500/10"
            >
              <HiDownload className="inline mr-2 group-hover:translate-y-0.5 transition-transform" />
              Download Resume
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="group px-8 py-3.5 rounded-full text-gray-300 font-medium text-sm border border-emerald-500/30 hover:border-emerald-500/60 transition-all duration-300 hover:bg-emerald-500/10 hover:shadow-lg hover:shadow-emerald-500/10"
            >
              <HiMail className="inline mr-2" />
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-600"
          >
            <HiArrowDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
