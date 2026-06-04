import React from 'react';
import { ExternalLink, Shield, Code, Sparkles } from 'lucide-react';
import GithubIcon from './GithubIcon';
import { motion } from 'framer-motion';

interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  highlights: string[];
  icon: React.ReactNode;
}

export const Projects: React.FC = () => {
  const projectsList: Project[] = [
    {
      title: 'Pothole Detection System',
      category: 'Computer Vision & Full Stack',
      description: 'An end-to-end intelligent road maintenance platform detecting pavement defects in real-time. Combines computer vision with a high-performance backend architecture.',
      tech: ['YOLOv8', 'React', 'Spring Boot', 'FastAPI', 'Python', 'OpenCV'],
      github: 'https://github.com',
      live: 'https://github.com',
      highlights: [
        'Integrated YOLOv8 model on FastAPI to process video feeds at 30+ FPS.',
        'Developed full stack analytics dashboard using React to report defect coordinates.',
        'Engineered enterprise Spring Boot services to manage relational reports and user sessions.',
      ],
      icon: <Shield className="w-6 h-6 text-accent-blue" />,
    },
    {
      title: 'Agri Chatbot RAG System',
      category: 'LLMs & RAG Pipelines',
      description: 'A context-aware intelligent virtual assistant providing localized farming, crop health, and fertilization consultation. Employs semantic vector retrieval to limit LLM hallucinations.',
      tech: ['Python', 'Streamlit', 'LangChain', 'FAISS', 'OpenAI API', 'Pandas'],
      github: 'https://github.com',
      live: 'https://github.com',
      highlights: [
        'Configured document ingest pipelines with semantic text splitting for vector embedding.',
        'Created a light vector indexing database in FAISS for fast context searches (< 100ms latency).',
        'Built a clean interactive web app in Streamlit to preview chat histories and retrieved context chunks.',
      ],
      icon: <Sparkles className="w-6 h-6 text-accent-teal" />,
    },
    {
      title: 'AI File Organizer Agent',
      category: 'AI Agents & Automation',
      description: 'An autonomous folder classification command-line tool. Connects file system tooling to Large Language Models via Model Context Protocol (MCP) to tag and sort messy folders.',
      tech: ['Python', 'Claude API', 'Model Context Protocol (MCP)', 'OS APIs', 'JSON Schema'],
      github: 'https://github.com',
      live: 'https://github.com',
      highlights: [
        'Designed custom MCP tool bindings allowing Claude models to inspect and write local directories.',
        'Utilized JSON schemas to force structured LLM outputs, matching file types to targets.',
        'Implemented safety constraints preventing agentic execution on critical OS system folders.',
      ],
      icon: <Code className="w-6 h-6 text-indigo-500" />,
    },
  ];

  return (
    <section id="projects" className="py-24 bg-lightBg-primary dark:bg-darkBg-primary border-t border-slate-200/50 dark:border-slate-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-accent-teal mb-3">Portfolio Showroom</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
            Featured Intelligent Applications
          </h3>
          <div className="w-12 h-1 bg-accent-teal mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projectsList.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-darkBg-secondary hover:bg-slate-50/50 dark:hover:bg-darkBg-secondary/80 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden text-left relative border-gradient-hover"
            >
              {/* Header Details */}
              <div className="p-6 sm:p-8 flex-1">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-accent-teal px-2.5 py-1 rounded-full bg-accent-teal/5 border border-accent-teal/10">
                    {project.category}
                  </span>
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/50 text-slate-800 dark:text-slate-300">
                    {project.icon}
                  </div>
                </div>

                <h4 className="text-xl font-bold text-navy-950 dark:text-white mb-3 group-hover:text-accent-teal transition-colors">
                  {project.title}
                </h4>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Highlights List */}
                <div className="mb-6">
                  <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                    Project Highlights
                  </h5>
                  <ul className="space-y-2.5">
                    {project.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-normal flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-teal shrink-0 mr-2 mt-1.5"></span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Tech Badges & Actions */}
              <div className="p-6 sm:px-8 border-t border-slate-200/50 dark:border-slate-800/30 bg-slate-50/40 dark:bg-slate-950/20">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center space-x-1.5 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-sm transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Code</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center space-x-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-navy-800 to-navy-950 dark:from-accent-teal dark:to-accent-tealHover text-white dark:text-navy-950 text-xs font-semibold hover:shadow-lg transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
