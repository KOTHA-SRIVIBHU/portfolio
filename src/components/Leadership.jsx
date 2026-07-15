import { motion } from 'framer-motion';
import { HiUserGroup } from 'react-icons/hi';
import { useScrollReveal, fadeInUp, staggerContainer } from '../hooks/useScrollReveal';
import { leadership, openSource } from '../constants/data';

export default function Leadership() {
  const { ref, controls } = useScrollReveal(0.1);

  return (
    <section id="leadership" className="relative section-padding py-16 sm:py-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm tracking-widest uppercase font-medium">Involvement</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-white">
            Leadership & <span className="gradient-text">Open Source</span>
          </h2>
        </motion.div>

        <motion.div
          animate={controls}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-8"
        >
          <motion.div variants={fadeInUp} className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center">
                <HiUserGroup className="text-purple-400 text-lg" />
              </div>
              <h3 className="text-lg font-semibold text-white">Leadership</h3>
            </div>
            {leadership.map((item, idx) => (
              <div key={idx}>
                <h4 className="text-white font-medium">{item.role}</h4>
                <p className="text-purple-300/60 text-sm mb-2">{item.event}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeInUp} className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                <svg className="text-emerald-400 text-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} width="20" height="20">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.5 1.5 0 00-.881 1.053l-.222.89c-.21.842-1.333.975-1.747.325l-.607-.947a1.5 1.5 0 00-1.301-.651h-.37a1.5 1.5 0 00-1.042.426l-.396.385a1.5 1.5 0 00-.389.51l-.272.646a1.5 1.5 0 01-.567.788l-.472.335a1.5 1.5 0 00-.413.61l-.191.573a1.5 1.5 0 00.087 1.054l.285.542a1.5 1.5 0 01.022 1.318l-.346.865a1.5 1.5 0 01-.572.749l-.386.27a1.5 1.5 0 00-.558.874l-.125.542a1.5 1.5 0 01-.578.889l-.686.534a1.5 1.5 0 01-.847.299l-.53-.015a1.5 1.5 0 00-.835.16l-.535.267a1.5 1.5 0 00-.606.735l-.193.479a1.5 1.5 0 01-.903.887l-.483.174a1.5 1.5 0 01-.907.01l-.47-.14a1.5 1.5 0 01-.76-.64l-.33-.523a1.5 1.5 0 00-.951-.608l-.636-.106a1.5 1.5 0 01-.888-.66l-.33-.523a1.5 1.5 0 00-.939-.638l-.586-.112a1.5 1.5 0 01-.766-.418l-.396-.385a1.5 1.5 0 00-.555-.347l-.573-.198a1.5 1.5 0 01-.766-.766l-.198-.573a1.5 1.5 0 00-.347-.555l-.385-.396a1.5 1.5 0 01-.418-.766l-.112-.586a1.5 1.5 0 00-.638-.939l-.523-.33a1.5 1.5 0 01-.66-.888l-.106-.636a1.5 1.5 0 00-.608-.951l-.523-.33a1.5 1.5 0 01-.64-.76l-.14-.47a1.5 1.5 0 01.01-.907" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white">Open Source</h3>
            </div>
            <div className="space-y-5">
              {openSource.map((item, idx) => (
                <div key={idx}>
                  <h4 className="text-white font-medium text-sm mb-2">{item.project}</h4>
                  <ul className="space-y-2">
                    {item.contributions.map((contribution, cIdx) => (
                      <li key={cIdx} className="flex gap-3 text-sm text-gray-500">
                        <span className="text-emerald-500 mt-1 shrink-0">&#8227;</span>
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
