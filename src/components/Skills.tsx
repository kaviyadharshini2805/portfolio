import React, { useState } from 'react';
import { Database, BrainCircuit, Terminal, Cpu, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  colorClass: string;
  description: string;
  skills: string[];
}

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const categories: SkillCategory[] = [
    {
      title: 'Artificial Intelligence',
      icon: <BrainCircuit className="w-5 h-5" />,
      colorClass: 'text-accent-teal border-accent-teal/30 dark:border-accent-teal/10',
      description: 'Engineering intelligent capabilities into standard software systems using foundational models, custom prompt contexts, and semantic vector indexes.',
      skills: [
        'Large Language Models (LLMs)',
        'LangChain Framework',
        'Retrieval-Augmented Generation (RAG)',
        'Agentic AI Architectures',
        'Prompt Engineering',
        'Context Engineering',
        'FAISS Vector Databases',
      ],
    },
    {
      title: 'Data Science & ML',
      icon: <Database className="w-5 h-5" />,
      colorClass: 'text-accent-blue border-accent-blue/30 dark:border-accent-blue/10',
      description: 'Uncovering business value, preparing analytics dashboards, and training ML systems from raw structured and unstructured data.',
      skills: [
        'Python Ecosystem',
        'Pandas Dataframes',
        'NumPy Computing',
        'Scikit-learn Models',
        'Exploratory Data Analysis (EDA)',
        'Feature Engineering',
        'Data Visualization',
      ],
    },
    {
      title: 'Development & Core',
      icon: <Terminal className="w-5 h-5" />,
      colorClass: 'text-indigo-500 border-indigo-500/30 dark:border-indigo-500/10',
      description: 'Writing compiled and scripted backend code backed by optimized relational database systems and complete version controls.',
      skills: [
        'Java Engineering',
        'Python Backend',
        'C Language Core',
        'PostgreSQL DB',
        'MySQL Database',
        'Git Version Control',
        'GitHub Collaboration',
      ],
    },
    {
      title: 'AI Automation & Ops',
      icon: <Cpu className="w-5 h-5" />,
      colorClass: 'text-emerald-500 border-emerald-500/30 dark:border-emerald-500/10',
      description: 'Accelerating processes, building workflow integrations, and extending developer capabilities with automated agents.',
      skills: [
        'Claude API Integration',
        'Model Context Protocol (MCP)',
        'n8n Workflow Engine',
        'AI Workflow Automation',
        'Web Scraping Scripts',
        'API Orchestration',
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-lightBg-primary dark:bg-darkBg-primary border-t border-slate-200/50 dark:border-slate-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-accent-teal mb-3">Skills Inventory</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
            Technical Arsenal & Capabilities
          </h3>
          <div className="w-12 h-1 bg-accent-teal mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Tab Layout & Accordion for Desktop / Tablet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Tab selectors */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-3 scrollbar-none w-full">
            {categories.map((cat, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center space-x-3 px-5 py-4 rounded-xl border text-left whitespace-nowrap lg:whitespace-normal transition-all duration-300 w-full focus:outline-none ${
                    isActive
                      ? 'bg-white dark:bg-darkBg-secondary border-slate-200 dark:border-slate-800 shadow-lg text-navy-950 dark:text-white translate-x-1'
                      : 'bg-white/50 dark:bg-slate-900/10 border-slate-200/50 dark:border-slate-800/20 text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-900/40 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <div
                    className={`p-2 rounded-lg ${
                      isActive
                        ? 'bg-gradient-to-br from-navy-800 to-navy-900 dark:from-accent-teal/10 dark:to-accent-blue/10 text-accent-teal'
                        : 'bg-slate-100 dark:bg-slate-900/50 text-slate-400'
                    }`}
                  >
                    {cat.icon}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold block">{cat.title}</div>
                    <span className="text-[10px] text-slate-400 font-medium hidden lg:inline-flex items-center mt-0.5">
                      Explore category <ChevronRight className="w-3 h-3 ml-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tab panels (Displaying active category content) */}
          <div className="lg:col-span-8 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white/70 dark:bg-darkBg-secondary/50 glass shadow-2xl text-left"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-900/50 text-accent-teal rounded-xl">
                    {categories[activeTab].icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-navy-950 dark:text-white">
                      {categories[activeTab].title}
                    </h4>
                    <span className="text-xs text-slate-400 font-medium">Detailed Focus</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-normal">
                  {categories[activeTab].description}
                </p>

                <div className="h-px bg-slate-200/60 dark:bg-slate-800/40 w-full mb-6"></div>

                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
                  Technologies, Tools & Concepts
                </h5>

                {/* Skill Badge Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {categories[activeTab].skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skillIdx}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: skillIdx * 0.05 }}
                      className="flex items-center space-x-3 p-3 rounded-xl border border-slate-200/50 dark:border-slate-800/30 bg-white dark:bg-slate-950/40 hover:bg-slate-50 dark:hover:bg-slate-950 hover:-translate-y-0.5 transition-all shadow-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-teal"></span>
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
