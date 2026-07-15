import { motion } from 'framer-motion';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
import { useScrollReveal, fadeInUp } from '../hooks/useScrollReveal';
import { personalInfo } from '../constants/data';

const links = [
  { icon: HiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: HiPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
  { icon: HiLocationMarker, label: 'Location', value: personalInfo.location, href: null },
];

const socials = [
  { icon: SiGithub, label: 'GitHub', href: personalInfo.github },
  { icon: FaLinkedin, label: 'LinkedIn', href: personalInfo.linkedin },
];

export default function Contact() {
  const { ref, controls } = useScrollReveal();

  return (
    <section id="contact" className="relative section-padding py-16 sm:py-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="text-purple-400 text-sm tracking-widest uppercase font-medium">Get in Touch</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 text-white">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            I'm always open to discussing new projects, internships, or opportunities.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          <div className="glass rounded-2xl p-6 sm:p-10">
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              {links.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mx-auto mb-3">
                    <Icon className="text-purple-400 text-xl" />
                  </div>
                  <p className="text-gray-400 text-xs mb-1">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-white text-sm font-medium hover:text-purple-400 transition-colors break-all"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-white text-sm font-medium">{value}</span>
                  )}
                </div>
              ))}
            </div>

            <a
              href={`mailto:${personalInfo.email}`}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-purple-600 to-purple-500 rounded-xl text-white text-sm font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 flex items-center justify-center gap-2 group mb-8"
            >
              Send me an Email
              <HiMail className="group-hover:scale-110 transition-transform" />
            </a>

            <div className="flex items-center justify-center gap-4 pt-6 border-t border-purple-900/20">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 hover:bg-purple-500/20 hover:text-purple-300 transition-all duration-300 hover:scale-110"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
