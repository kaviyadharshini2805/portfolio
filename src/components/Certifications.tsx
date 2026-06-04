import React from 'react';
import { Award, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  link: string;
  skills: string[];
  colorClass: string;
}

export const Certifications: React.FC = () => {
  const certsList: Certification[] = [
    {
      title: 'AWS Foundations of Machine Learning',
      issuer: 'Amazon Web Services (AWS)',
      date: 'Dec 2024',
      credentialId: 'AWS-ML-FOUNDATIONS',
      link: 'https://aws.amazon.com',
      skills: ['SageMaker', 'Machine Learning Pipelines', 'Deep Learning Basics', 'AWS Cloud Solutions'],
      colorClass: 'text-amber-500 border-amber-500/20 bg-amber-500/5',
    },
    {
      title: 'Python for Data Science',
      issuer: 'IBM',
      date: 'Nov 2024',
      credentialId: 'IBM-PY-DS-2024',
      link: 'https://www.coursera.org',
      skills: ['Python core', 'Pandas', 'NumPy', 'Data cleaning', 'Web Scraping APIs'],
      colorClass: 'text-blue-500 border-blue-500/20 bg-blue-500/5',
    },
    {
      title: 'Data Visualization and Dashboards with Excel and Cognos',
      issuer: 'Coursera (IBM Partner)',
      date: 'Oct 2024',
      credentialId: 'COURSERA-IBM-DASH',
      link: 'https://www.coursera.org',
      skills: ['IBM Cognos Analytics', 'Excel Spreadsheets', 'Analytical Dashboards', 'Data Storytelling'],
      colorClass: 'text-indigo-500 border-indigo-500/20 bg-indigo-500/5',
    },
  ];

  return (
    <section id="certifications" className="py-24 bg-lightBg-primary dark:bg-darkBg-primary border-t border-slate-200/50 dark:border-slate-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-accent-teal mb-3">Verified Accreditations</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
            Academic & Industry Certifications
          </h3>
          <div className="w-12 h-1 bg-accent-teal mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {certsList.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-darkBg-secondary hover:bg-slate-50 dark:hover:bg-darkBg-secondary/80 shadow-lg hover:shadow-2xl transition-all duration-300 relative border-gradient-hover text-left"
            >
              <div>
                {/* Upper Badge Info */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`p-3 rounded-xl border ${cert.colorClass}`}>
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500 font-mono">
                    {cert.date}
                  </span>
                </div>

                {/* Title and Issuer */}
                <h4 className="text-lg font-bold text-navy-950 dark:text-white leading-snug mb-1 group-hover:text-accent-teal transition-colors">
                  {cert.title}
                </h4>
                <p className="text-sm font-semibold text-accent-teal mb-5">
                  {cert.issuer}
                </p>

                {/* Skill Badges */}
                <div className="mb-6">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-2.5">
                    Skills Verified
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-medium text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-md bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Verify Action Button */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/40 flex items-center justify-between mt-auto">
                {cert.credentialId && (
                  <div className="flex items-center space-x-1 text-[10px] text-slate-450 dark:text-slate-500 font-mono">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    <span>ID: {cert.credentialId}</span>
                  </div>
                )}
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-bold text-accent-blue hover:text-accent-blueHover dark:text-accent-teal dark:hover:text-accent-teal/80 transition-colors"
                >
                  <span>Verify Credential</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
