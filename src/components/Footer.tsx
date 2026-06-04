import React from 'react';
import { ArrowUp } from 'lucide-react';
import GithubIcon from './GithubIcon';
import LinkedinIcon from './LinkedinIcon';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="py-12 bg-lightBg-primary dark:bg-darkBg-primary border-t border-slate-200/50 dark:border-slate-800/30 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Info */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <span className="font-bold text-navy-950 dark:text-white text-lg tracking-wider">
                KM
              </span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Applied AI Developer
              </span>
            </div>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-2 font-normal">
              © {currentYear} Kaviyadharshini M. All rights reserved. Designed for recruiters.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-slate-200/50 dark:border-slate-800/30 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-navy-950 dark:hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-slate-200/50 dark:border-slate-800/30 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-navy-950 dark:hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <button
              onClick={handleScrollToTop}
              className="p-2 rounded-lg border border-slate-200/50 dark:border-slate-800/30 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-navy-950 dark:hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
