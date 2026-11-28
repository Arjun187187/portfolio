import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  Brain, 
  Lightbulb, 
  Search, 
  Eye, 
  MessageSquare, 
  Users, 
  Shuffle, 
  TrendingUp, 
  Sparkles 
} from 'lucide-react';
import { PROFESSIONAL_QUALITIES } from '../data/portfolioData';

const QUALITY_ICONS: Record<string, React.ReactNode> = {
  "Analytical Thinking": <Brain className="w-5 h-5 text-cyan-400" />,
  "Problem-Solving": <Lightbulb className="w-5 h-5 text-cyan-400" />,
  "Critical Thinking": <Search className="w-5 h-5 text-cyan-400" />,
  "Attention to Detail": <Eye className="w-5 h-5 text-cyan-400" />,
  "Communication Skills": <MessageSquare className="w-5 h-5 text-cyan-400" />,
  "Team Collaboration": <Users className="w-5 h-5 text-cyan-400" />,
  "Adaptability": <Shuffle className="w-5 h-5 text-cyan-400" />,
  "Continuous Learning": <TrendingUp className="w-5 h-5 text-cyan-400" />,
};

export const Qualities: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="qualities" className="py-24 bg-[#0B0F13] relative border-b border-[#202C3A]/60 overflow-hidden">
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
            <Sparkles className="w-4 h-4" />
            Mindset & Professional Competencies
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Professional Qualities
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Essential cognitive capabilities and collaborative traits applied across penetration testing, vulnerability assessment, and security operations.
          </p>
        </motion.div>

        {/* Qualities Grid with Staggered Motion */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROFESSIONAL_QUALITIES.map((q, idx) => (
            <motion.div
              key={q.name}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.25, 0.1, 0.25, 1] as const }}
              className="p-5 rounded-xl bg-[#11171E] border border-[#202C3A] hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#161E27] border border-[#202C3A] group-hover:border-cyan-500/30 transition-colors flex items-center justify-center">
                  {QUALITY_ICONS[q.name] || <Sparkles className="w-5 h-5 text-cyan-400" />}
                </div>
                <h3 className="font-heading text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {q.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {q.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#202C3A]/40 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>PRACTICE DOMAIN</span>
                <span className="text-cyan-400/90 font-medium">Applied</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
