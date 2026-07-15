import { motion } from 'framer-motion';
import { useScrollReveal, staggerContainer, scaleIn } from '../hooks/useScrollReveal';
import { skills } from '../constants/data';
import {
  SiPython,
  SiCplusplus,
  SiMysql,
  SiReact,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiMongodb,
  SiRedis,
  SiGit,
  SiGithub,
  SiVercel,
  SiPostman,
  SiSupabase,
  SiFirebase,
  SiHuggingface,
  SiGmail,
  SiGooglecloud,
} from 'react-icons/si';
import { DiDatabase, DiCloud9, DiJava } from 'react-icons/di';
import { HiOutlineCube } from 'react-icons/hi';
import { RiMentalHealthLine, RiTelegramLine } from 'react-icons/ri';
import { TbBrandTelegram } from 'react-icons/tb';

const categoryIcons = {
  Languages: <SiPython />,
  Frontend: <SiReact />,
  Backend: <SiFastapi />,
  'AI/ML': <RiMentalHealthLine />,
  Databases: <DiDatabase />,
  Cloud: <DiCloud9 />,
  Tools: <HiOutlineCube />,
};

const iconMap = {
  Python: <SiPython />,
  'C++': <SiCplusplus />,
  Java: <DiJava />,
  SQL: <SiMysql />,
  React: <SiReact />,
  'Express.js': <SiExpress />,
  FastAPI: <SiFastapi />,
  Flask: <SiFlask />,
  MongoDB: <SiMongodb />,
  Redis: <SiRedis />,
  'AWS (EC2, S3, Lambda, DynamoDB)': <DiCloud9 />,
  Vercel: <SiVercel />,
  Render: <HiOutlineCube />,
  Git: <SiGit />,
  GitHub: <SiGithub />,
  Postman: <SiPostman />,
  Supabase: <SiSupabase />,
  Firebase: <SiFirebase />,
  'Hugging Face': <SiHuggingface />,
  'Gmail API': <SiGmail />,
  'Telegram Bot': <TbBrandTelegram />,
  Gemini: <SiGooglecloud />,
};

export default function Skills() {
  const { ref, controls } = useScrollReveal(0.1);

  return (
    <section id="skills" className="relative section-padding py-16 sm:py-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={controls}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm tracking-widest uppercase font-medium">Expertise</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-white">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Technologies and tools I work with to build intelligent, scalable applications.
          </p>
        </motion.div>

        <motion.div
          animate={controls}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {Object.entries(skills).map(([category, items]) => (
            <motion.div
              key={category}
              variants={scaleIn}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-purple-400 text-xl">{categoryIcons[category] || <HiOutlineCube />}</span>
                <h3 className="text-white font-semibold text-base">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="group relative px-3.5 py-1.5 bg-purple-500/5 border border-purple-500/10 rounded-full text-xs text-gray-300 hover:bg-purple-500/15 hover:border-purple-500/30 hover:text-purple-200 transition-all duration-300 cursor-default flex items-center gap-1.5"
                  >
                    {iconMap[skill] && (
                      <span className="text-purple-400/70 group-hover:text-purple-300 transition-colors">
                        {iconMap[skill]}
                      </span>
                    )}
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
