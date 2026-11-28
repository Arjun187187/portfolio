import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  GraduationCap, 
  Target, 
  Compass, 
  Search,
  CheckCircle2,
  Briefcase
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-24 bg-[#0B0F13] relative border-b border-[#202C3A]/60 overflow-hidden">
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
            Background & Foundation
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            ABOUT ME
          </h2>
          <p className="text-slate-400 text-lg font-medium">
            My journey into cybersecurity.
          </p>
        </motion.div>

        {/* Editorial Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Narrative (7 cols) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] as const }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="p-6 sm:p-8 rounded-xl bg-[#11171E] border border-[#202C3A] hover:border-slate-700 transition-colors duration-300 space-y-5">
              <h3 className="font-heading text-xl font-bold text-white flex items-center gap-2.5">
                <Compass className="w-5 h-5 text-cyan-400" />
                <span>Personal & Technical Profile</span>
              </h3>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I'm a B.Sc. Computer Science graduate from Madras Christian College with a strong interest in cybersecurity.
                </p>
                <p>
                  Through my training at Offenso Hackers Academy, I have developed practical exposure to offensive and defensive security methodologies, including web application penetration testing, vulnerability assessment, network security and security monitoring.
                </p>
                <p>
                  Alongside my training, I have independently developed cybersecurity projects including THREATNEX, an AI-powered threat intelligence platform, and NetSecure, a network security assessment and reporting platform.
                </p>
                <p>
                  I continuously work on improving my technical knowledge through hands-on labs, CTF challenges and security research.
                </p>
              </div>

              {/* Target Career Roles / Aspirations */}
              <div className="pt-4 border-t border-[#202C3A]/60">
                <div className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Target Roles & Career Interests</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {PERSONAL_INFO.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="px-3 py-1.5 rounded-md bg-[#161E27] border border-[#202C3A] text-xs font-mono text-cyan-300 hover:border-cyan-500/40 transition-colors"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Interests Strip */}
              <div className="pt-2">
                <div className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3">
                  Core Technical Focus Areas
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-200">
                  <div className="flex items-center gap-2 p-2.5 rounded bg-[#161E27] border border-[#202C3A]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Web Application VAPT & OWASP</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded bg-[#161E27] border border-[#202C3A]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Active Directory Enumeration</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded bg-[#161E27] border border-[#202C3A]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Network Protocol & Traffic Analysis</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded bg-[#161E27] border border-[#202C3A]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>SIEM Log Analysis (Splunk & Wazuh)</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Academic Foundation, Training, and Direction (5 cols) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] as const }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* Academic Card */}
            <div className="p-6 rounded-xl bg-[#11171E] border border-[#202C3A] hover:border-slate-700 transition-colors duration-300 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#161E27] border border-[#202C3A] flex items-center justify-center text-cyan-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-white">
                    Madras Christian College, Chennai
                  </h4>
                  <p className="text-xs font-mono text-cyan-400">B.Sc. Computer Science • 2023 – 2026</p>
                </div>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Foundational computer science education covering operating systems, computer networking, algorithms, databases, and systems programming.
              </p>
            </div>

            {/* Training Card */}
            <div className="p-6 rounded-xl bg-[#11171E] border border-[#202C3A] hover:border-slate-700 transition-colors duration-300 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#161E27] border border-[#202C3A] flex items-center justify-center text-cyan-400">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-white">
                    Offenso Hackers Academy
                  </h4>
                  <p className="text-xs font-mono text-cyan-400">Student Trainee • 2026 – Present</p>
                </div>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Hands-on practical training covering web application penetration testing, vulnerability discovery, evidence collection, Burp Suite, Wireshark, Splunk, Wazuh, and CTF challenges.
              </p>
            </div>

            {/* Career Direction Card */}
            <div className="p-6 rounded-xl bg-[#11171E] border border-[#202C3A] hover:border-slate-700 transition-colors duration-300 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#161E27] border border-[#202C3A] flex items-center justify-center text-cyan-400">
                  <Search className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-white">
                    Career Objective
                  </h4>
                  <p className="text-xs font-mono text-slate-400">Entry-Level & Junior Roles</p>
                </div>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Seeking entry opportunities as a <strong>Junior Penetration Tester</strong>, <strong>Junior SOC Analyst</strong>, or <strong>VAPT Analyst</strong> where I can apply practical vulnerability assessment and threat analysis skills.
              </p>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
