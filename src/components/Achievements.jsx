import { motion } from 'framer-motion';
import { HiAcademicCap, HiCode, HiServer } from 'react-icons/hi';
import { useScrollReveal, fadeInUp, staggerContainer } from '../hooks/useScrollReveal';
import { achievements } from '../constants/data';

const icons = [HiAcademicCap, HiCode, HiServer];

export default function Achievements() {
  const { ref, controls } = useScrollReveal(0.1);

  return (
    <section id="achievements" className="relative section-padding py-16 sm:py-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm tracking-widest uppercase font-medium">Milestones</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-white">
            Achievements & <span className="gradient-text">Impact</span>
          </h2>
        </motion.div>

        <motion.div
          animate={controls}
          variants={staggerContainer}
          className="grid sm:grid-cols-3 gap-6"
        >
          {achievements.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="glass-card rounded-2xl p-6 sm:p-8 text-center group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-emerald-500/10 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-purple-400 text-2xl" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold gradient-text mb-2">{item.title}</h3>
                <p className="text-purple-300/70 text-sm font-medium mb-3">{item.subtitle}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
