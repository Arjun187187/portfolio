import React, { useState, useEffect } from 'react';
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070A0E] border-t border-[#202C3A] text-slate-400 font-mono text-xs py-14 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Identity */}
          <div className="md:col-span-5 space-y-3">
            <span className="font-heading font-extrabold text-white text-lg tracking-tight">
              {PERSONAL_INFO.name}
            </span>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              {PERSONAL_INFO.primaryTitle} • {PERSONAL_INFO.specialization}
            </p>
            <div className="text-[11px] text-slate-400">
              Location: {PERSONAL_INFO.location}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 space-y-2">
            <div className="text-white font-bold text-xs uppercase tracking-wider mb-2">
              Navigation
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <a href="#home" className="hover:text-cyan-400 transition-colors">Home</a>
              <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
              <a href="#expertise" className="hover:text-cyan-400 transition-colors">Expertise</a>
              <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
              <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
              <a href="#certifications" className="hover:text-cyan-400 transition-colors">Certifications</a>
              <a href="#education" className="hover:text-cyan-400 transition-colors">Education</a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
            </div>
          </div>

          {/* Connect & Top */}
          <div className="md:col-span-3 space-y-4 md:text-right flex flex-col md:items-end">
            <div className="text-white font-bold text-xs uppercase tracking-wider">
              Connect
            </div>
            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#11171E] border border-[#202C3A] hover:border-cyan-400 hover:text-cyan-400 flex items-center justify-center text-slate-300 transition-all duration-200 hover:-translate-y-0.5"
                aria-label="GitHub"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-[#11171E] border border-[#202C3A] hover:border-cyan-400 hover:text-cyan-400 flex items-center justify-center text-slate-300 transition-all duration-200 hover:-translate-y-0.5"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-8 h-8 rounded bg-[#11171E] border border-[#202C3A] hover:border-cyan-400 hover:text-cyan-400 flex items-center justify-center text-slate-300 transition-all duration-200 hover:-translate-y-0.5"
                aria-label="Email"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                className="w-8 h-8 rounded bg-[#11171E] border border-[#202C3A] hover:border-cyan-400 hover:text-cyan-400 flex items-center justify-center text-slate-300 transition-all duration-200 hover:-translate-y-0.5"
                aria-label="Phone"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#11171E] border border-[#202C3A] hover:border-cyan-400 text-slate-300 hover:text-cyan-400 text-xs transition-all duration-200 active:scale-95"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-[#202C3A]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            © {new Date().getFullYear()} Arjun C S. Personal Cybersecurity Portfolio.
          </div>
          <div>
            Built with React, TypeScript & Framer Motion
          </div>
        </div>

      </div>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#11171E] border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 transition-all duration-200 shadow-xl shadow-black/60 active:scale-90"
          title="Back to Top"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </footer>
  );
};
