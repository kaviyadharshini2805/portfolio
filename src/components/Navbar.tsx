import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'github', label: 'Stats' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-80px 0px -60% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    // Also observe hero section if we give it id="home"
    const homeElement = document.getElementById('home');
    if (homeElement) observer.observe(homeElement);

    return () => {
      NAV_ITEMS.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) observer.unobserve(element);
      });
      if (homeElement) observer.unobserve(homeElement);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass py-3 shadow-md shadow-slate-900/5 dark:shadow-black/20 border-b border-slate-200/50 dark:border-slate-800/30'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-2 group focus:outline-none"
          >
            <span className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-navy-800 to-navy-950 dark:from-darkBg-tertiary dark:to-darkBg-primary border border-slate-200/20 shadow-lg text-white font-bold text-lg tracking-wider group-hover:scale-105 transition-transform">
              KM
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-accent-teal rounded-full border-2 border-white dark:border-darkBg-primary"></span>
            </span>
            <span className="font-semibold text-lg text-navy-950 dark:text-white group-hover:text-accent-teal dark:group-hover:text-accent-teal transition-colors">
              Kaviyadharshini M.
            </span>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none ${
                  activeSection === item.id
                    ? 'text-accent-teal dark:text-accent-teal font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-navy-950 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-slate-800/30'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0.5 left-4 right-4 h-0.5 bg-accent-teal rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* CTAs and Toggle */}
          <div className="hidden lg:flex items-center space-x-4">
            <ThemeToggle />
            <a
              href="/resume.pdf"
              download
              className="flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-navy-800 to-navy-900 hover:from-navy-700 hover:to-navy-800 dark:from-accent-teal dark:to-accent-tealHover text-white dark:text-navy-950 hover:shadow-lg dark:hover:shadow-glow-teal/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex items-center lg:hidden space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-blue"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-slate-800 dark:text-white" />
              ) : (
                <Menu className="w-5 h-5 text-slate-800 dark:text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden w-full glass border-b border-slate-200/50 dark:border-slate-800/30 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-navy-50/70 dark:bg-slate-800/40 text-accent-teal font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-navy-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/20'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/30 flex justify-center">
                <a
                  href="/resume.pdf"
                  download
                  className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl text-base font-medium bg-gradient-to-r from-navy-800 to-navy-900 dark:from-accent-teal dark:to-accent-tealHover text-white dark:text-navy-950 hover:shadow-lg transition-all"
                >
                  <FileText className="w-5 h-5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
