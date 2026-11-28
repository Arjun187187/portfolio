import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, BookOpen, CheckCircle, Calendar, MapPin } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export const Education: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="education" className="py-24 bg-[#0B0F13] relative border-b border-[#202C3A]/60 overflow-hidden">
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
            <GraduationCap className="w-4 h-4" />
            Academic Education
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Education
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Undergraduate computer science education establishing core fundamentals in networking, operating systems, algorithms, and secure systems architecture.
          </p>
        </motion.div>

        {/* Academic Card */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="rounded-xl bg-[#11171E] border border-[#202C3A] hover:border-slate-700 transition-all duration-300 p-6 sm:p-8 space-y-6 shadow-xl shadow-black/40"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#202C3A]">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#161E27] border border-[#202C3A] flex items-center justify-center text-cyan-400">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 font-medium">
                  {EDUCATION_DATA.institution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#161E27] border border-[#202C3A] text-xs font-mono text-slate-300">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                {EDUCATION_DATA.period}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#161E27] border border-[#202C3A] text-xs font-mono text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                Chennai, Tamil Nadu
              </span>
            </div>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed max-w-4xl">
            {EDUCATION_DATA.description}
          </p>

          {/* Core Areas */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Core Technical Subjects
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {EDUCATION_DATA.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="p-3 rounded-lg bg-[#0B0F13] border border-[#202C3A] hover:border-slate-700 transition-colors flex items-center gap-2.5 text-xs text-slate-200 font-mono"
                >
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
