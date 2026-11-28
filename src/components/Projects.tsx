import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  ArrowUpRight, 
  Github, 
  ShieldAlert, 
  Cpu, 
  Layers, 
  Lock, 
  CheckCircle2, 
  Database,
  ExternalLink
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const threatnex = PROJECTS[0];
  const netsecure = PROJECTS[1];

  return (
    <section id="projects" className="py-24 bg-[#0B0F13] relative border-b border-[#202C3A]/60 overflow-hidden">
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
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            Project Case Studies
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Featured Projects
          </h2>
          <p className="text-slate-400 max-w-2xl text-base">
            Independent cybersecurity platforms developed to address challenges in cyber threat intelligence, automated IOC enrichment, network reconnaissance, and security reporting.
          </p>
        </motion.div>

        {/* ============================================================== */}
        {/* CASE STUDY 01: THREATNEX */}
        {/* ============================================================== */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="mb-20 rounded-2xl bg-[#11171E] border border-[#202C3A] hover:border-cyan-500/40 transition-all duration-300 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-black/60 group/card"
        >
          {/* Top Bar / Metadata */}
          <div className="px-6 py-4 bg-[#161E27]/90 border-b border-[#202C3A] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 px-2.5 py-1 rounded font-bold">
                PROJECT {threatnex.number}
              </span>
              <span className="text-xs font-mono text-slate-400">
                AI THREAT INTELLIGENCE & INVESTIGATION
              </span>
            </div>

            <a
              href={threatnex.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#0B0F13] border border-[#202C3A] hover:border-cyan-500/50 text-slate-200 hover:text-cyan-400 font-mono text-xs transition-all duration-200 group/link"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 space-y-9">
            
            {/* Title & Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-3">
                <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  {threatnex.title}
                </h3>
                <p className="font-mono text-sm sm:text-base text-cyan-400 font-medium">
                  {threatnex.tagline}
                </p>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed pt-2">
                  {threatnex.summary}
                </p>
              </div>

              {/* Technologies Box */}
              <div className="lg:col-span-4 p-5 rounded-xl bg-[#0B0F13] border border-[#202C3A] space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  Technologies & APIs
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {threatnex.technologies.map((tech) => (
                    <span key={tech} className="tech-tag hover:border-cyan-500/40 hover:text-cyan-300 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Architecture Pipeline Flow */}
            <div className="space-y-4">
              <h4 className="font-heading text-base font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Architecture & Investigation Pipeline</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {threatnex.architectureSteps.map((step) => (
                  <div
                    key={step.step}
                    className="p-4 rounded-xl bg-[#0B0F13] border border-[#202C3A] hover:border-slate-700 transition-colors duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono text-xs text-cyan-400 font-bold mb-2 block">
                        STAGE {step.step}
                      </span>
                      <h5 className="font-heading text-sm font-bold text-white mb-1.5">
                        {step.label}
                      </h5>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Capabilities */}
            <div className="space-y-3">
              <h4 className="font-heading text-base font-bold text-white">
                Key Platform Capabilities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono text-slate-300">
                {threatnex.keyCapabilities.map((cap) => (
                  <div key={cap} className="flex items-start gap-2.5 bg-[#0B0F13] p-3 rounded-lg border border-[#202C3A]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Architecture */}
            <div className="space-y-3 pt-2">
              <h4 className="font-heading text-base font-bold text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-cyan-400" />
                <span>Security Architecture & Access Control</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {threatnex.securityHighlights.map((sec) => (
                  <div
                    key={sec.title}
                    className="p-4 rounded-xl bg-[#0B0F13] border border-[#202C3A] space-y-2"
                  >
                    <div className="font-heading text-xs font-bold text-white flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{sec.title}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {sec.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="pt-2 flex justify-start">
              <a
                href={threatnex.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-xs transition-all duration-200 group/btn"
              >
                <span>View THREATNEX on GitHub</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </div>

          </div>
        </motion.div>

        {/* ============================================================== */}
        {/* CASE STUDY 02: NETSECURE */}
        {/* ============================================================== */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="rounded-2xl bg-[#11171E] border border-[#202C3A] hover:border-cyan-500/40 transition-all duration-300 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-black/60 group/card"
        >
          {/* Top Bar / Metadata */}
          <div className="px-6 py-4 bg-[#161E27]/90 border-b border-[#202C3A] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-cyan-400 bg-cyan-950/80 border border-cyan-800/60 px-2.5 py-1 rounded font-bold">
                PROJECT {netsecure.number}
              </span>
              <span className="text-xs font-mono text-slate-400">
                NETWORK SECURITY ASSESSMENT & REPORTING
              </span>
            </div>

            <a
              href={netsecure.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#0B0F13] border border-[#202C3A] hover:border-cyan-500/50 text-slate-200 hover:text-cyan-400 font-mono text-xs transition-all duration-200 group/link"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 space-y-9">
            
            {/* Title & Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-3">
                <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  {netsecure.title}
                </h3>
                <p className="font-mono text-sm sm:text-base text-cyan-400 font-medium">
                  {netsecure.tagline}
                </p>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed pt-2">
                  {netsecure.summary}
                </p>
              </div>

              {/* Technologies Box */}
              <div className="lg:col-span-4 p-5 rounded-xl bg-[#0B0F13] border border-[#202C3A] space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Database className="w-3.5 h-3.5 text-cyan-400" />
                  Technologies
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {netsecure.technologies.map((tech) => (
                    <span key={tech} className="tech-tag hover:border-cyan-500/40 hover:text-cyan-300 transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Assessment Pipeline */}
            <div className="space-y-4">
              <h4 className="font-heading text-base font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Assessment Workflow</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {netsecure.architectureSteps.map((step) => (
                  <div
                    key={step.step}
                    className="p-4 rounded-xl bg-[#0B0F13] border border-[#202C3A] hover:border-slate-700 transition-colors duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono text-xs text-cyan-400 font-bold mb-2 block">
                        STAGE {step.step}
                      </span>
                      <h5 className="font-heading text-sm font-bold text-white mb-1.5">
                        {step.label}
                      </h5>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Capabilities */}
            <div className="space-y-3">
              <h4 className="font-heading text-base font-bold text-white">
                Key Platform Capabilities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono text-slate-300">
                {netsecure.keyCapabilities.map((cap) => (
                  <div key={cap} className="flex items-start gap-2.5 bg-[#0B0F13] p-3 rounded-lg border border-[#202C3A]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Highlights & Safeguards */}
            <div className="space-y-3 pt-2">
              <h4 className="font-heading text-base font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-cyan-400" />
                <span>Security Safeguards & Reporting Design</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {netsecure.securityHighlights.map((sec) => (
                  <div
                    key={sec.title}
                    className="p-4 rounded-xl bg-[#0B0F13] border border-[#202C3A] space-y-2"
                  >
                    <div className="font-heading text-xs font-bold text-white flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{sec.title}</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {sec.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="pt-2 flex justify-start">
              <a
                href={netsecure.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-xs transition-all duration-200 group/btn"
              >
                <span>View NetSecure on GitHub</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
