import React from 'react';
import { Cpu, Database, Award, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const cards = [
    {
      icon: <Cpu className="w-5 h-5 text-accent-teal" />,
      title: 'Applied AI & LLMs',
      desc: 'Building production-grade RAG systems, context engineering pipelines, and LLM-backed agentic assistants.',
    },
    {
      icon: <Database className="w-5 h-5 text-accent-blue" />,
      title: 'Data Science & ML',
      desc: 'Developing predictive models, conducting EDA, feature engineering, and data visualizations.',
    },
    {
      icon: <Code2 className="w-5 h-5 text-indigo-500" />,
      title: 'Software Development',
      desc: 'Writing clean, structured backend logic in Python, Java, and C with robust relational database design.',
    },
    {
      icon: <Award className="w-5 h-5 text-amber-500" />,
      title: 'Workflow Automation',
      desc: 'Automating business ops and processes using Claude API, n8n, Model Context Protocol (MCP), and web scraping.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-lightBg-secondary dark:bg-darkBg-secondary border-t border-slate-200/50 dark:border-slate-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-accent-teal mb-3">Professional Summary</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
            Specializing in AI Orchestration & Data Systems
          </h3>
          <div className="w-12 h-1 bg-accent-teal mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* About Graphic / Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800/50 bg-gradient-to-br from-white to-slate-50 dark:from-darkBg-tertiary dark:to-darkBg-primary shadow-2xl overflow-hidden glass text-left">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-teal/10 rounded-bl-full pointer-events-none"></div>
              
              <h4 className="text-lg font-bold text-navy-950 dark:text-white mb-4">Core Philosophy</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-medium">
                "AI systems are only as powerful as the context and data architectures that feed them. My mission is to bridge raw data and state-of-the-art LLMs, creating applications that are reliable, context-aware, and highly automated."
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/40">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Current</span>
                  <span className="text-sm font-semibold text-navy-950 dark:text-white">CSE Student (Specializing in Applied AI)</span>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/40">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Focus</span>
                  <span className="text-sm font-semibold text-navy-950 dark:text-white">RAG Systems & Data pipelines</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* About Text / Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start space-y-6 text-left"
          >
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              I am a dedicated Computer Science Engineering student with a deep passion for building cutting-edge artificial intelligence systems, data pipelines, and software. Rather than focusing solely on theoretical models, my work centers on **applied AI**—harnessing Large Language Models (LLMs) to create real-world impact.
            </p>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              My expertise covers the design of robust **Retrieval-Augmented Generation (RAG)** systems using tools like **LangChain** and **FAISS** index vectors. By structuring complex data architectures and automating workflows with tools like **n8n** and **Model Context Protocol (MCP)**, I build agentic applications that operate autonomously and securely.
            </p>

            {/* Core Capabilities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-4">
              {cards.map((card, idx) => (
                <div
                  key={idx}
                  className="flex space-x-3 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-white/50 dark:bg-slate-900/20 hover:bg-slate-100/40 dark:hover:bg-slate-900/60 transition-colors border-gradient-hover"
                >
                  <div className="mt-1">{card.icon}</div>
                  <div>
                    <h5 className="text-sm font-bold text-navy-950 dark:text-white">{card.title}</h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
