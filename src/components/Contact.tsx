import React, { useState } from 'react';
import { Mail, FileText, Send, MapPin, CheckCircle } from 'lucide-react';
import GithubIcon from './GithubIcon';
import LinkedinIcon from './LinkedinIcon';
import { motion, AnimatePresence } from 'framer-motion';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactLinks = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Email Address',
      value: 'kaviyadharshini.m@email.com',
      href: 'mailto:kaviyadharshini.m@email.com',
    },
    {
      icon: <LinkedinIcon className="w-5 h-5" />,
      label: 'LinkedIn Profile',
      value: 'linkedin.com/in/kaviyadharshini-m',
      href: 'https://linkedin.com',
    },
    {
      icon: <GithubIcon className="w-5 h-5" />,
      label: 'GitHub Profile',
      value: 'github.com/kaviyadharshini-m',
      href: 'https://github.com',
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: 'Current Location',
      value: 'Tamil Nadu, India',
      href: '#',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-lightBg-primary dark:bg-darkBg-primary border-t border-slate-200/50 dark:border-slate-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-accent-teal mb-3">Get In Touch</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
            Connect & Collaborate
          </h3>
          <div className="w-12 h-1 bg-accent-teal mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Side: Detail Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="text-left space-y-4">
              <h4 className="text-xl font-bold text-navy-950 dark:text-white">Let's talk about AI & Data Science!</h4>
              <p className="text-sm text-slate-650 dark:text-slate-400 leading-relaxed font-normal">
                I am actively seeking internship opportunities and entry-level positions in Applied AI, LLM Application development, Machine Learning, and Data Science. If you have an opening or want to collaborate on a system, send a message!
              </p>
            </div>

            {/* Icons Grid */}
            <div className="space-y-4 pt-4 flex-1">
              {contactLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  target={link.href !== '#' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-xl border border-slate-200/50 dark:border-slate-800/40 bg-white/70 dark:bg-darkBg-secondary/50 glass hover:bg-slate-50 dark:hover:bg-darkBg-secondary shadow-sm transition-colors border-gradient-hover text-left"
                >
                  <div className="p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-accent-teal rounded-xl">
                    {link.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                      {link.label}
                    </span>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-accent-teal transition-colors">
                      {link.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Quick Resume download wrapper */}
            <div className="pt-6 text-left">
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl text-sm font-bold bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-200/50 dark:hover:bg-slate-800/80 hover:shadow-md transition-all duration-300"
              >
                <FileText className="w-4 h-4 text-accent-teal" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white/70 dark:bg-darkBg-secondary/50 glass shadow-2xl relative overflow-hidden text-left">
            <h4 className="text-lg font-bold text-navy-950 dark:text-white mb-6">Send an Instant Message</h4>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-4 py-3 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  placeholder="john.doe@organization.com"
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-4 py-3 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Tell me about your role opening, projects, or schedule a chat..."
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-4 py-3 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-blue/30 resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl font-bold bg-gradient-to-r from-navy-800 to-navy-950 dark:from-accent-teal dark:to-accent-tealHover text-white dark:text-navy-950 hover:shadow-xl dark:hover:shadow-glow-teal/20 transition-all duration-350 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 rounded-full border-2 border-white/30 dark:border-navy-950/30 border-t-white dark:border-t-navy-950 animate-spin"></span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Success Overlay Modal banner */}
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute inset-0 bg-white/95 dark:bg-darkBg-secondary/95 z-20 flex flex-col items-center justify-center px-6 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                  <h4 className="text-xl font-bold text-navy-950 dark:text-white mb-2">Message Received!</h4>
                  <p className="text-sm text-slate-550 dark:text-slate-400 max-w-sm leading-relaxed">
                    Thank you! Your simulated message went through successfully. Kaviyadharshini will check it out and get back to you shortly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
