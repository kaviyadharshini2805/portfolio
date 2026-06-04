import React, { useState } from 'react';
import { Star, BookOpen, Flame, Activity } from 'lucide-react';
import GithubIcon from './GithubIcon';
import { motion } from 'framer-motion';

export const GithubDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'languages'>('overview');

  // Stats summary
  const stats = [
    { label: 'Total Contributions', value: '742', icon: <Flame className="w-4 h-4 text-orange-500" /> },
    { label: 'Repositories', value: '18', icon: <BookOpen className="w-4 h-4 text-accent-blue" /> },
    { label: 'Stars Earned', value: '43', icon: <Star className="w-4 h-4 text-amber-500" /> },
    { label: 'Contribution Rate', value: '98%', icon: <Activity className="w-4 h-4 text-accent-teal" /> },
  ];

  // Languages data
  const languages = [
    { name: 'Python', percent: 48, color: 'bg-emerald-500' },
    { name: 'Java', percent: 22, color: 'bg-amber-600' },
    { name: 'TypeScript / JS', percent: 18, color: 'bg-accent-blue' },
    { name: 'C Language', percent: 8, color: 'bg-slate-400' },
    { name: 'Other (Postgres/HTML)', percent: 4, color: 'bg-violet-500' },
  ];

  // Contribution grid simulation
  // We'll generate a grid representing 52 weeks of 7 days
  const gridCells = Array.from({ length: 364 }, (_, i) => {
    // Generate semi-random commits to look realistic
    // Certain days have higher, some have zero.
    const rand = Math.random();
    let level = 0; // 0: none, 1: low, 2: mid, 3: high, 4: max
    if (rand > 0.8) level = 4;
    else if (rand > 0.6) level = 3;
    else if (rand > 0.4) level = 2;
    else if (rand > 0.15) level = 1;
    
    // Create weekend/weekday skew
    const dayOfWeek = i % 7;
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      // lower commits on weekends
      level = Math.max(0, level - 2);
    }
    
    return level;
  });

  const getLevelColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-emerald-900/40 dark:bg-emerald-950/70 border border-emerald-900/10';
      case 2: return 'bg-emerald-700/60 dark:bg-emerald-800/60';
      case 3: return 'bg-emerald-500/80 dark:bg-emerald-600/80';
      case 4: return 'bg-emerald-400 dark:bg-accent-teal';
      default: return 'bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/30';
    }
  };

  return (
    <section id="github" className="py-24 bg-lightBg-secondary dark:bg-darkBg-secondary border-t border-slate-200/50 dark:border-slate-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-accent-teal mb-3">Open Source Contribution</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-navy-950 dark:text-white tracking-tight">
            GitHub Developer Metrics
          </h3>
          <div className="w-12 h-1 bg-accent-teal mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left panel - stats + layout */}
          <div className="lg:col-span-8 flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800/50 bg-white/70 dark:bg-darkBg-tertiary/40 glass shadow-2xl">
            <div>
              {/* Header Toggles */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-200/50 dark:border-slate-800/35 mb-6">
                <div className="flex items-center space-x-2.5">
                  <GithubIcon className="w-5 h-5 text-navy-950 dark:text-white" />
                  <span className="text-sm font-bold text-navy-950 dark:text-white">@kaviyadharshini-m</span>
                </div>
                <div className="flex bg-slate-100 dark:bg-slate-900/80 p-1 rounded-xl">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === 'overview'
                        ? 'bg-white dark:bg-slate-800 text-navy-950 dark:text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-850 dark:hover:text-slate-355'
                    }`}
                  >
                    Heatmap
                  </button>
                  <button
                    onClick={() => setActiveTab('languages')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      activeTab === 'languages'
                        ? 'bg-white dark:bg-slate-800 text-navy-950 dark:text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-850 dark:hover:text-slate-355'
                    }`}
                  >
                    Tech Split
                  </button>
                </div>
              </div>

              {/* Tab 1 - Heatmap Grid */}
              {activeTab === 'overview' && (
                <div>
                  <h4 className="text-sm font-bold text-left text-navy-950 dark:text-white mb-4">
                    Contributions in the last 12 months
                  </h4>

                  {/* Heatmap calendar container */}
                  <div className="relative overflow-x-auto pb-4">
                    <div className="min-w-[620px] flex flex-col items-start">
                      <div className="grid grid-flow-col grid-rows-7 gap-1 ml-6">
                        {gridCells.map((level, idx) => (
                          <div
                            key={idx}
                            className={`w-2.5 h-2.5 rounded-[2px] transition-colors hover:scale-125 duration-100 ${getLevelColor(
                              level
                            )}`}
                          ></div>
                        ))}
                      </div>

                      {/* Calendar Months Indicator */}
                      <div className="flex justify-between w-full text-[9px] font-mono text-slate-400 mt-2 px-6">
                        <span>Jun</span>
                        <span>Jul</span>
                        <span>Aug</span>
                        <span>Sep</span>
                        <span>Oct</span>
                        <span>Nov</span>
                        <span>Dec</span>
                        <span>Jan</span>
                        <span>Feb</span>
                        <span>Mar</span>
                        <span>Apr</span>
                        <span>May</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium mt-3 border-t border-slate-200/50 dark:border-slate-800/35 pt-4">
                    <div className="flex items-center space-x-1">
                      <span>Commit rate:</span>
                      <span className="font-semibold text-emerald-500 dark:text-accent-teal">Highly Active</span>
                    </div>
                    <div className="flex items-center space-x-1 font-mono">
                      <span>Less</span>
                      <span className="w-2.5 h-2.5 rounded-[2px] bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-850"></span>
                      <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-900/40 dark:bg-emerald-950/70"></span>
                      <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-700/60 dark:bg-emerald-800/60"></span>
                      <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500/80 dark:bg-emerald-600/80"></span>
                      <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400 dark:bg-accent-teal"></span>
                      <span>More</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2 - Language Breakdown */}
              {activeTab === 'languages' && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-left text-navy-950 dark:text-white mb-2">
                    Usage distribution across public repos
                  </h4>
                  <div className="space-y-3.5">
                    {languages.map((lang, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-xs font-semibold mb-1">
                          <span className="text-slate-700 dark:text-slate-350">{lang.name}</span>
                          <span className="text-slate-500 dark:text-slate-400">{lang.percent}%</span>
                        </div>
                        {/* Progress Bar Container */}
                        <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${lang.percent}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className={`h-full rounded-full ${lang.color}`}
                          ></motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Custom footer link */}
            <div className="mt-8 pt-4 border-t border-slate-200/50 dark:border-slate-800/35 text-left">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-bold text-accent-blue hover:text-accent-blueHover dark:text-accent-teal dark:hover:text-accent-teal/80 transition-colors"
              >
                <span>Navigate to my live GitHub profile</span>
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right panel - stats counters */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4 items-stretch">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-slate-850 bg-white dark:bg-darkBg-secondary hover:bg-slate-50 dark:hover:bg-darkBg-tertiary/20 shadow-lg text-left flex flex-col justify-between border-gradient-hover"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {stat.label}
                  </span>
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
                    {stat.icon}
                  </div>
                </div>
                <h4 className="text-3xl font-extrabold text-navy-950 dark:text-white mt-2">
                  {stat.value}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GithubDashboard;
