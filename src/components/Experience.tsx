import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-24 bg-[#0B0F13] relative border-b border-[#202C3A]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="space-y-3 mb-16"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400 tracking-widest uppercase">
            <Briefcase className="w-4 h-4" />
            Training & Practical Exposure
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Experience & Training
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Structured hands-on laboratory training, offensive security methodology, vulnerability reporting, and software development internship.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative border-l border-[#202C3A] ml-4 sm:ml-8 space-y-12">
          {EXPERIENCE_ITEMS.map((item, index) => (
            <motion.div
              key={`${item.organization}-${index}`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] as const }}
              className="relative pl-6 sm:pl-10"
            >
              
              {/* Timeline Pin with subtle glow */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#11171E] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_8px_rgba(0,229,255,0.4)]">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-xl bg-[#11171E] border border-[#202C3A] hover:border-cyan-500/40 transition-all duration-300 space-y-5 shadow-lg shadow-black/30">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#202C3A]">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs text-cyan-400 bg-cyan-950/70 border border-cyan-800/60 px-2 py-0.5 rounded uppercase font-semibold">
                        {item.type}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-slate-300">
                      {item.organization}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs text-slate-400 bg-[#161E27] px-3 py-1.5 rounded-md border border-[#202C3A] self-start sm:self-center">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-3">
                  {item.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-300 text-xs sm:text-sm leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400/80 mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="pt-2 border-t border-[#202C3A]/60 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tech-tag hover:border-cyan-500/30 hover:text-cyan-300 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
