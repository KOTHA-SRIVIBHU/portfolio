import { motion } from 'framer-motion';
import { HiExternalLink } from 'react-icons/hi';
import { SiGithub } from 'react-icons/si';
import { useScrollReveal, staggerContainer, scaleIn } from '../hooks/useScrollReveal';
import { projects } from '../constants/data';

export default function Projects() {
  const { ref, controls } = useScrollReveal(0.1);

  return (
    <section id="projects" className="relative section-padding py-16 sm:py-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm tracking-widest uppercase font-medium">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Real-world applications built with modern tech stacks and AI integrations.
          </p>
        </motion.div>

        <motion.div
          animate={controls}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={scaleIn}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:gradient-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <div className="flex gap-2 shrink-0 ml-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-full bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 hover:text-purple-300 transition-all duration-300"
                        aria-label="View on GitHub"
                      >
                        <SiGithub size={16} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-full bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300 transition-all duration-300"
                        aria-label="Live Demo"
                      >
                        <HiExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-purple-500/8 border border-purple-500/15 rounded-full text-xs text-purple-300/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-gray-500">
                      <span className="text-purple-500 mt-1 shrink-0">&#8227;</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
