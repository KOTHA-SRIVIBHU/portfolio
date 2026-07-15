import { motion } from 'framer-motion';
import { useScrollReveal, fadeInLeft, fadeInRight } from '../hooks/useScrollReveal';
import { personalInfo } from '../constants/data';

export default function About() {
  const { ref, controls } = useScrollReveal();

  return (
    <section id="about" className="relative section-padding py-16 sm:py-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          variants={fadeInLeft}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm tracking-widest uppercase font-medium">About Me</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-white">
            Crafting code,{' '}
            <span className="gradient-text">building intelligence</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            animate={controls}
            variants={fadeInLeft}
            className="space-y-5"
          >
            <p className="text-gray-400 leading-relaxed text-base sm:text-lg">
              {personalInfo.summary}
            </p>
            <p className="text-gray-500 leading-relaxed">
              Currently pursuing a B.Tech in Computer Science with a focus on Data Science at VIT Chennai,
              maintaining a CGPA of 9.34/10 while building production-grade applications that bridge the gap
              between full-stack development and AI/ML engineering.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="glass-card rounded-xl px-5 py-3 text-center">
                <span className="block text-2xl font-bold gradient-text">6</span>
                <span className="text-gray-500 text-xs">Projects</span>
              </div>
              <div className="glass-card rounded-xl px-5 py-3 text-center">
                <span className="block text-2xl font-bold gradient-text">9.34</span>
                <span className="text-gray-500 text-xs">CGPA</span>
              </div>
              <div className="glass-card rounded-xl px-5 py-3 text-center">
                <span className="block text-2xl font-bold gradient-text">20+</span>
                <span className="text-gray-500 text-xs">Technologies</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={controls}
            variants={fadeInRight}
            className="relative"
          >
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl" />
              <h3 className="text-xl font-semibold text-white mb-6 relative z-10">What I Do</h3>
              <div className="space-y-5 relative z-10">
                {[
                  { title: 'Full-Stack Development', desc: 'React, Express.js, FastAPI, MongoDB — building end-to-end applications with clean architecture.' },
                  { title: 'AI/ML Engineering', desc: 'RAG pipelines, recommendation engines, vector search, and LLM integration for intelligent systems.' },
                  { title: 'System Design', desc: 'Microservices, async processing with BullMQ, RBAC, JWT security, and scalable cloud deployments.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2.5 shrink-0" />
                    <div>
                      <h4 className="text-white font-medium text-sm">{item.title}</h4>
                      <p className="text-gray-500 text-sm mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
