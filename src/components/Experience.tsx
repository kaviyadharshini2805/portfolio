import React from 'react';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  metrics?: string;
}

export const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      role: 'Data Science Intern',
      company: 'Adventure Technologies',
      period: 'Dec 2024 - Jan 2025',
      location: 'Remote',
      type: 'Internship',
      metrics: 'Improved data cleaning workflows & model accuracy outputs.',
      highlights: [
        'Collaborated on processing large-scale unstructured datasets, reducing data noise through robust exploratory data analysis (EDA) and feature engineering.',
        'Built and fine-tuned predictive machine learning models using Scikit-Learn and Python, evaluating performance metrics to maximize validation scores.',
        'Created interactive data dashboards and visualizations to translate complex statistical models into actionable business decisions for senior management.',
      ],
    },
    {
      role: 'Data Science Intern',
      company: 'Internboot',
      period: 'Oct 2024 - Nov 2024',
      location: 'Remote',
      type: 'Internship',
      metrics: 'Delivered 3 end-to-end data analytics and predictive systems.',
      highlights: [
        'Conducted feature selection and engineering on multidimensional datasets using Pandas, NumPy, and Scikit-learn.',
        'Engineered regression and classification models to solve real-world dataset scenarios, optimizing hyperparameters for better accuracy.',
        'Wrote reproducible scripting pipelines and documentation to ease model replication and collaborative deployments.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-lightBg-secondary dark:bg-darkBg-secondary border-t border-slate-200/50 dark:border-slate-800/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-accent-teal mb-3">Work History</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
            Professional Internships
          </h3>
          <div className="w-12 h-1 bg-accent-teal mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-32 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative pl-8 md:pl-12 text-left"
            >
              {/* Timeline Marker Point */}
              <span className="absolute -left-[17px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-darkBg-primary border-2 border-accent-teal shadow-lg text-accent-teal z-10">
                <Briefcase className="w-3.5 h-3.5" />
              </span>

              {/* Side Date Tag (Visible on desktop) */}
              <div className="hidden md:block absolute -left-36 top-2 text-right w-28">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {exp.period}
                </span>
                <span className="block text-[10px] font-semibold text-accent-teal mt-0.5 uppercase">
                  {exp.location}
                </span>
              </div>

              {/* Card Container */}
              <div className="p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800/40 bg-white/70 dark:bg-darkBg-tertiary/40 glass shadow-xl hover:shadow-2xl hover:bg-white dark:hover:bg-darkBg-tertiary/60 transition-all border-gradient-hover duration-300">
                {/* Title and date for mobile */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-slate-500 dark:text-slate-400 mb-2">
                      {exp.type}
                    </span>
                    <h4 className="text-xl font-bold text-navy-950 dark:text-white">
                      {exp.role}
                    </h4>
                    <p className="text-sm font-semibold text-accent-teal mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  {/* Date for Mobile */}
                  <div className="flex items-center space-x-1.5 text-xs text-slate-400 dark:text-slate-500 font-medium mt-2 sm:mt-0 md:hidden">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                    <span>•</span>
                    <span className="text-accent-teal">{exp.location}</span>
                  </div>
                </div>

                {exp.metrics && (
                  <div className="mb-5 p-3.5 rounded-xl border border-accent-blue/20 dark:border-accent-blue/10 bg-accent-blue/5 dark:bg-accent-blue/5 text-xs font-semibold text-accent-blue dark:text-slate-300">
                    📈 Key Impact: {exp.metrics}
                  </div>
                )}

                {/* Bullets */}
                <ul className="space-y-3">
                  {exp.highlights.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      <ChevronRight className="w-4 h-4 text-accent-teal mr-2 mt-0.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
