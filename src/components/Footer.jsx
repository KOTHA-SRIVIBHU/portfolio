import { personalInfo } from '../constants/data';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative section-padding py-8 border-t border-purple-900/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-600 text-xs">
          &copy; {year} {personalInfo.name}. Built with React, Tailwind & Framer Motion.
        </p>
        <a
          href="#hero"
          className="text-gray-600 text-xs hover:text-purple-400 transition-colors"
        >
          Back to top &uarr;
        </a>
      </div>
    </footer>
  );
}
