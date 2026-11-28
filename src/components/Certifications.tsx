import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, Clock, CheckCircle } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="certifications" className="py-24 bg-[#0B0F13] relative border-b border-[#202C3A]/60 overflow-hidden">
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
            <Award className="w-4 h-4" />
            Credentials & Training Validations
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Certifications & Training
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Formal technical certifications and training programs covering ethical hacking, cyber defense essentials, python automation, and tactical adversary labs.
          </p>
        </motion.div>

        {/* Minimal Separate Visual Elements with Staggered Motion */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((cert, idx) => {
            const isInProgress = cert.status === 'In Progress';

            return (
              <motion.div
                key={cert.name}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.25, 0.1, 0.25, 1] as const }}
                className={`rounded-xl p-5 border transition-all duration-300 hover:shadow-lg hover:shadow-black/40 ${
                  isInProgress
                    ? 'bg-[#11171E] border-cyan-500/40 hover:border-cyan-400/70 shadow-sm'
                    : 'bg-[#11171E] border-[#202C3A] hover:border-slate-500'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5 flex-1">
                    <h3 className="font-heading text-base font-bold text-white tracking-tight">
                      {cert.name}
                    </h3>
                    <p className="font-mono text-xs text-slate-400">{cert.issuer}</p>
                    <p className="text-xs text-slate-300 font-normal pt-1">
                      {cert.focus}
                    </p>
                  </div>

                  <div>
                    {isInProgress ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 text-xs font-mono font-medium">
                        <Clock className="w-3 h-3 text-cyan-400 animate-spin" />
                        In Progress
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-medium">
                        <CheckCircle className="w-3 h-3" />
                        Completed
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Note on Authenticity */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 p-4 rounded-lg bg-[#11171E] border border-[#202C3A] flex items-center gap-3 text-xs text-slate-400 font-mono"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <span>
            Note: All credentials represent authentic certifications and training programs. CompTIA Security+ is currently In Progress.
          </span>
        </motion.div>

      </div>
    </section>
  );
};
