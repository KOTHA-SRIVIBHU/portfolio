import { motion } from 'framer-motion';
import { HiAcademicCap } from 'react-icons/hi';
import { useScrollReveal, fadeInUp } from '../hooks/useScrollReveal';
import { education } from '../constants/data';

export default function Education() {
  const { ref, controls } = useScrollReveal();

  return (
    <section id="education" className="relative section-padding py-16 sm:py-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm tracking-widest uppercase font-medium">Education</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-white">
            Academic <span className="gradient-text">Background</span>
          </h2>
        </motion.div>

        <motion.div
          animate={controls}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          {education.map((edu) => (
            <div
              key={edu.institution}
              className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-emerald-500/10 flex items-center justify-center shrink-0">
                <HiAcademicCap className="text-purple-400 text-3xl" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-white">{edu.institution}</h3>
                  <span className="text-purple-300/60 text-sm whitespace-nowrap">{edu.period}</span>
                </div>
                <p className="text-gray-400 text-sm mb-2">{edu.degree}</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {edu.score}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
