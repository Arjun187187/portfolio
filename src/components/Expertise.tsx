import React, { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, 
  Network, 
  Smartphone, 
  Wrench, 
  ShieldCheck, 
  FileCheck, 
  Terminal, 
  Layers,
  Search
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICONS: Record<string, React.ReactNode> = {
  ShieldAlert: <ShieldAlert className="w-5 h-5 text-cyan-400" />,
  Network: <Network className="w-5 h-5 text-cyan-400" />,
  Smartphone: <Smartphone className="w-5 h-5 text-cyan-400" />,
  Wrench: <Wrench className="w-5 h-5 text-cyan-400" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-cyan-400" />,
  FileCheck: <FileCheck className="w-5 h-5 text-cyan-400" />,
  Terminal: <Terminal className="w-5 h-5 text-cyan-400" />,
};

export const Expertise: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const shouldReduceMotion = useReducedMotion();

  const filteredCategories = SKILL_CATEGORIES.filter((cat) => {
    if (selectedCategory !== 'all' && cat.id !== selectedCategory) {
      return false;
    }
    if (searchQuery.trim() === '') return true;
    const query = searchQuery.toLowerCase();
    const matchesTitle = cat.title.toLowerCase().includes(query);
    const matchesSkills = cat.skills.some((s) => s.toLowerCase().includes(query));
    return matchesTitle || matchesSkills;
  });

  return (
    <section id="expertise" className="py-24 bg-[#0B0F13] relative border-b border-[#202C3A]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
              <Layers className="w-4 h-4" />
              Technical Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Security Expertise
            </h2>
            <p className="text-slate-400 max-w-2xl text-base mt-2">
              Categorized offensive security, active directory, defensive analysis, and tooling capabilities developed through structured training and laboratory practice.
            </p>
          </div>

          {/* Quick Filter Search */}
          <div className="w-full md:w-72">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search skills (e.g. Burp, AD, Nmap)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#11171E] border border-[#202C3A] text-xs font-mono text-slate-200 placeholder-slate-400 focus:outline-none focus:border-cyan-500/60 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10 pb-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`relative px-3.5 py-1.5 rounded-md text-xs font-mono transition-all duration-200 ${
              selectedCategory === 'all'
                ? 'bg-cyan-400 text-slate-950 font-bold shadow-sm'
                : 'bg-[#11171E] text-slate-400 border border-[#202C3A] hover:text-white hover:border-slate-500'
            }`}
          >
            All Categories ({SKILL_CATEGORIES.reduce((acc, c) => acc + c.skills.length, 0)})
          </button>

          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`relative px-3.5 py-1.5 rounded-md text-xs font-mono transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-cyan-400 text-slate-950 font-bold shadow-sm'
                  : 'bg-[#11171E] text-slate-400 border border-[#202C3A] hover:text-white hover:border-slate-500'
              }`}
            >
              {cat.title} ({cat.skills.length})
            </button>
          ))}
        </div>

        {/* Capability Cards Grid with Staggered Entrance */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredCategories.map((category) => (
              <motion.div
                layout
                key={category.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="rounded-xl bg-[#11171E] border border-[#202C3A] hover:border-cyan-500/40 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-black/50 hover:-translate-y-0.5 group"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-lg bg-[#161E27] border border-[#202C3A] group-hover:border-cyan-500/30 transition-colors duration-200">
                      {ICONS[category.iconName] || <Layers className="w-5 h-5 text-cyan-400" />}
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-white group-hover:text-cyan-300 transition-colors duration-200">
                        {category.title}
                      </h3>
                      <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                        {category.skills.length} Capabilities
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {category.description}
                  </p>

                  {/* Capability Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => {
                      const isMatched =
                        searchQuery.trim() !== '' &&
                        skill.toLowerCase().includes(searchQuery.toLowerCase());

                      return (
                        <span
                          key={skill}
                          className={`tech-tag transition-all duration-150 ${
                            isMatched
                              ? 'border-cyan-400 text-cyan-300 bg-cyan-950/40'
                              : 'hover:border-cyan-500/30 hover:text-cyan-300'
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="mt-6 pt-3 border-t border-[#202C3A]/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Laboratory Verified</span>
                  <span className="text-cyan-400 font-medium">Applied Skills</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
