import React from 'react';
import { ArrowRight, MessageSquare, Terminal, GitBranch, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 },
    },
  };

  const codeString = `class RAGSystem:
    def __init__(self, llm="claude-3-5", vector_db="FAISS"):
        self.llm = llm
        self.vector_db = vector_db
        self.context_window = []

    def retrieve_context(self, query: str):
        # Semantic search using context embeddings
        print(f"🔍 Searching {self.vector_db} index...")
        return "Kaviyadharshini: Applied AI & DS expert."

    def generate_response(self, query: str):
        context = self.retrieve_context(query)
        prompt = f"Context: {context}\\nQuery: {query}"
        return self.llm.complete(prompt)

# Initializing Kaviyadharshini's AI Persona
agent = RAGSystem()
response = agent.generate_response("Hire Kaviyadharshini?")
print(f"🤖 Agent Response: {response}")`;

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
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
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-16 overflow-hidden dot-grid"
    >
      {/* Background Decorative Glows */}
      <div className="glowing-bg"></div>
      <div className="glowing-bg-alt"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start space-y-6 text-left"
          >
            {/* Tagline Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-slate-200/60 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 shadow-sm"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-teal"></span>
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                AI Engineer Portfolio
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-navy-950 dark:text-white leading-[1.1] sm:leading-[1.1]"
            >
              Building{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-navy-700 via-navy-800 to-accent-blue dark:from-accent-teal dark:to-accent-blue font-extrabold">
                Intelligent Systems
              </span>{' '}
              with AI, Data Science & Software
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-xl font-normal leading-relaxed"
            >
              Computer Science Engineering Student specializing in Applied AI, LLM Applications, Machine Learning, and Data-Driven Solutions.
            </motion.p>

            {/* Action CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => handleScrollTo('projects')}
                className="group flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-navy-800 to-navy-950 dark:from-accent-teal dark:to-accent-tealHover text-white dark:text-navy-950 hover:shadow-xl dark:hover:shadow-glow-teal/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  const chatBtn = document.getElementById('chat-toggle-btn');
                  if (chatBtn) chatBtn.click();
                }}
                className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl font-semibold border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50 shadow-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat with my AI</span>
              </button>
            </motion.div>

            {/* Stats Overview */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200/60 dark:border-slate-800/40 w-full"
            >
              <div>
                <h4 className="text-2xl font-bold text-navy-950 dark:text-white">3+</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider mt-1">
                  Core AI Apps
                </p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-navy-950 dark:text-white">2</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider mt-1">
                  Internships Completed
                </p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-navy-950 dark:text-white">3+</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider mt-1">
                  Certifications
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Right Code Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.4 }}
            className="lg:col-span-5 relative w-full"
          >
            {/* Simulated Desktop window */}
            <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800/60 bg-white/70 dark:bg-slate-950/80 shadow-2xl overflow-hidden glass">
              {/* Terminal header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-100/50 dark:bg-slate-900/50 border-b border-slate-200/80 dark:border-slate-800/50">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium font-mono">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>rag_agent.py</span>
                </div>
                <div className="flex items-center space-x-1">
                  <GitBranch className="w-3 h-3 text-slate-400" />
                  <span className="text-[10px] font-mono text-slate-400">main</span>
                </div>
              </div>

              {/* Terminal code workspace */}
              <div className="p-5 overflow-x-auto text-left font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300 min-h-[300px]">
                <pre>
                  {codeString.split('\n').map((line, idx) => {
                    // Quick coloring
                    let coloredLine: React.ReactNode = line;
                    if (line.includes('class ') || line.includes('def ')) {
                      coloredLine = (
                        <span>
                          <span className="text-violet-600 dark:text-pink-400 font-semibold">
                            {line.split(' ')[0]}
                          </span>{' '}
                          {line.substring(line.indexOf(' ') + 1)}
                        </span>
                      );
                    } else if (line.includes('import ') || line.includes('from ')) {
                      coloredLine = <span className="text-indigo-600 dark:text-purple-400">{line}</span>;
                    } else if (line.includes('print') || line.includes('__init__')) {
                      coloredLine = <span className="text-blue-600 dark:text-sky-400">{line}</span>;
                    } else if (line.includes('#')) {
                      coloredLine = <span className="text-emerald-600 dark:text-emerald-500 italic">{line}</span>;
                    }
                    return (
                      <div key={idx} className="flex">
                        <span className="w-6 text-slate-400 select-none text-[10px] pr-2 text-right">
                          {idx + 1}
                        </span>
                        <code className="text-left select-text whitespace-pre bg-transparent p-0 text-slate-700 dark:text-slate-300">
                          {coloredLine}
                        </code>
                      </div>
                    );
                  })}
                </pre>
              </div>

              {/* Floating micro indicators */}
              <div className="absolute bottom-3 right-4 flex items-center space-x-2 text-[10px] font-mono text-slate-400">
                <ShieldCheck className="w-3 h-3 text-accent-teal" />
                <span>RAG Verified</span>
              </div>
            </div>

            {/* Overlapping small accent card */}
            <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center space-x-3 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl z-20">
              <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-500/10 dark:bg-accent-teal/10 text-emerald-600 dark:text-accent-teal">
                <Terminal className="w-5 h-5" />
              </span>
              <div className="text-left">
                <h5 className="text-xs font-bold text-slate-800 dark:text-white">Active Developer</h5>
                <p className="text-[10px] text-slate-400">Python • LangChain • FastAPI</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
