import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  ArrowUpRight, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  GraduationCap
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1] as const,
      },
    },
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#0B0F13] border-b border-[#202C3A]/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Personal Editorial Identity & Intro (7 cols on desktop) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6"
          >
            
            {/* 1. Small Introductory Label */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="font-mono text-xs font-semibold text-cyan-400 tracking-wider uppercase">
                {PERSONAL_INFO.introLabel}
              </span>
            </motion.div>

            {/* 2. Main Heading: ARJUN C S */}
            <motion.div variants={itemVariants} className="space-y-2">
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.05]">
                {PERSONAL_INFO.name}
              </h1>

              {/* 3. Professional Title */}
              <div className="text-xl sm:text-2xl md:text-3xl font-heading font-semibold text-slate-200">
                {PERSONAL_INFO.primaryTitle}
              </div>

              {/* 4. Specialization */}
              <div className="font-mono text-xs sm:text-sm text-cyan-400/90 font-medium tracking-wide">
                {PERSONAL_INFO.specialization}
              </div>
            </motion.div>

            {/* 5. Introduction */}
            <motion.div variants={itemVariants} className="space-y-3 max-w-2xl">
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
                I'm a B.Sc. Computer Science graduate with practical cybersecurity training and hands-on exposure to web application security testing, vulnerability assessment, network security and security monitoring.
              </p>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-normal">
                I enjoy exploring security vulnerabilities, understanding attack techniques and developing practical cybersecurity solutions through authorized labs, CTF challenges and independent projects.
              </p>
            </motion.div>

            {/* 6. Location and Education Meta */}
            <motion.div
              variants={itemVariants}
              className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs font-mono text-slate-400 border-t border-[#202C3A]/60 pt-5"
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="hidden sm:block text-slate-600">•</div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{PERSONAL_INFO.educationShort}</span>
              </div>
            </motion.div>

            {/* 7 & 8. CTA Buttons & Social Links */}
            <motion.div variants={itemVariants} className="pt-3 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-sm transition-all duration-200 shadow-md shadow-cyan-950/40 hover:shadow-cyan-500/20 active:scale-95"
              >
                <span>View My Projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Arjun_C_S_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#161E27] hover:bg-[#1E293B] border border-[#202C3A] hover:border-slate-500 text-slate-200 text-sm font-medium transition-all duration-200 active:scale-95"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>

              {/* Social Profiles */}
              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-md bg-[#11171E] border border-[#202C3A] hover:border-cyan-500/50 hover:text-cyan-400 text-slate-300 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-md bg-[#11171E] border border-[#202C3A] hover:border-cyan-500/50 hover:text-cyan-400 text-slate-300 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="w-10 h-10 rounded-md bg-[#11171E] border border-[#202C3A] hover:border-cyan-500/50 hover:text-cyan-400 text-slate-300 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                  aria-label="Email"
                  title="Send Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Prominent Professional Portrait with Framer Motion Entrance */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] as const }}
              className="w-full max-w-md group"
            >
              {/* Refined rectangular image frame with subtle hover transition */}
              <div className="relative rounded-xl overflow-hidden bg-[#11171E] border border-[#202C3A] group-hover:border-slate-600 shadow-2xl shadow-black/70 transition-all duration-300">
                
                {/* Genuine Photograph with subtle hover zoom */}
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#161E27]">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt="Arjun C S - Aspiring Cybersecurity Professional"
                    className="w-full h-full object-cover object-top select-none transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    loading="eager"
                  />
                </div>

                {/* Understated bottom caption */}
                <div className="p-4 bg-[#11171E] border-t border-[#202C3A]/80 flex items-center justify-between">
                  <div>
                    <div className="font-heading text-sm font-bold text-white">
                      Arjun C S
                    </div>
                    <div className="font-mono text-xs text-slate-400">
                      Aspiring Cybersecurity Professional
                    </div>
                  </div>

                  <span className="font-mono text-[11px] text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2.5 py-1 rounded">
                    Kollam, Kerala
                  </span>
                </div>

              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
