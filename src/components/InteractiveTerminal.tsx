import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, CERTIFICATIONS, SKILL_CATEGORIES } from '../data/portfolioData';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'system-init',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-cyan-400 font-bold">ARJUN_SEC_CLI v1.2.0 [Production Mode]</p>
          <p className="text-xs text-slate-400">Type <span className="text-cyan-300 font-bold">help</span> to view available security commands.</p>
        </div>
      )
    }
  ]);
  const [isExpanded, setIsExpanded] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let response: React.ReactNode = null;

    switch (trimmed) {
      case 'help':
        response = (
          <div className="space-y-1.5 text-xs">
            <p className="text-cyan-400 font-semibold">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-slate-300">
              <div><span className="text-cyan-300 font-mono font-bold">whoami</span> — Identity & headline</div>
              <div><span className="text-cyan-300 font-mono font-bold">skills</span> — Overview of security capabilities</div>
              <div><span className="text-cyan-300 font-mono font-bold">threatnex</span> — Deep dive on THREATNEX platform</div>
              <div><span className="text-cyan-300 font-mono font-bold">netsecure</span> — Deep dive on NetSecure platform</div>
              <div><span className="text-cyan-300 font-mono font-bold">certs</span> — Certifications & validations</div>
              <div><span className="text-cyan-300 font-mono font-bold">contact</span> — Email, phone, GitHub, LinkedIn</div>
              <div><span className="text-cyan-300 font-mono font-bold">clear</span> — Reset terminal console</div>
              <div><span className="text-cyan-300 font-mono font-bold">exit</span> — Close terminal drawer</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
        response = (
          <div className="space-y-1 text-xs text-slate-300">
            <p className="text-white font-bold">{PERSONAL_INFO.name}</p>
            <p className="text-cyan-400">{PERSONAL_INFO.primaryTitle} | {PERSONAL_INFO.specialization}</p>
            <p className="text-slate-400">Location: {PERSONAL_INFO.location}</p>
            <p className="text-slate-400">Education: B.Sc. Computer Science, Madras Christian College (2023–2026)</p>
            <p className="text-slate-400">Training: Offenso Hackers Academy (Offensive & Defensive Security)</p>
          </div>
        );
        break;

      case 'skills':
        response = (
          <div className="space-y-2 text-xs text-slate-300">
            <p className="text-cyan-400 font-semibold">Security Competency Domains:</p>
            {SKILL_CATEGORIES.map((c) => (
              <div key={c.id} className="pl-2 border-l border-cyan-500/30">
                <span className="text-white font-bold">{c.title}:</span>{' '}
                <span className="text-slate-400">{c.skills.slice(0, 5).join(', ')}...</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'threatnex':
        response = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-white font-bold">{PROJECTS[0].title} — {PROJECTS[0].tagline}</p>
            <p className="text-slate-400">{PROJECTS[0].summary}</p>
            <p className="text-cyan-300">Repository: {PROJECTS[0].githubUrl}</p>
            <p className="text-slate-400">Stack: {PROJECTS[0].technologies.join(', ')}</p>
          </div>
        );
        break;

      case 'netsecure':
        response = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-white font-bold">{PROJECTS[1].title} — {PROJECTS[1].tagline}</p>
            <p className="text-slate-400">{PROJECTS[1].summary}</p>
            <p className="text-cyan-300">Repository: {PROJECTS[1].githubUrl}</p>
            <p className="text-slate-400">Stack: {PROJECTS[1].technologies.join(', ')}</p>
          </div>
        );
        break;

      case 'certs':
        response = (
          <div className="space-y-1 text-xs text-slate-300">
            <p className="text-cyan-400 font-semibold">Active Credentials & Training:</p>
            {CERTIFICATIONS.map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <span>{c.name} ({c.issuer})</span>
                <span className={c.status === 'In Progress' ? 'text-amber-400' : 'text-emerald-400'}>
                  [{c.status}]
                </span>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        response = (
          <div className="space-y-1 text-xs text-slate-300">
            <p><span className="text-cyan-400 font-bold">Email:</span> {PERSONAL_INFO.email}</p>
            <p><span className="text-cyan-400 font-bold">Phone:</span> {PERSONAL_INFO.phone}</p>
            <p><span className="text-cyan-400 font-bold">LinkedIn:</span> {PERSONAL_INFO.linkedin}</p>
            <p><span className="text-cyan-400 font-bold">GitHub:</span> {PERSONAL_INFO.github}</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        return;

      case 'exit':
      case 'quit':
        onClose();
        return;

      case '':
        return;

      default:
        response = (
          <div className="text-xs text-rose-400">
            Command not recognized: <span className="font-bold">"{cmd}"</span>. Type <span className="text-cyan-300 font-bold">help</span> for available options.
          </div>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: cmd, output: response }]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className={`w-full bg-[#070A0E] border border-cyan-500/40 rounded-t-2xl sm:rounded-xl shadow-2xl flex flex-col font-mono transition-all duration-300 ${
          isExpanded ? 'h-[92vh] max-w-5xl' : 'h-[500px] max-w-3xl'
        }`}
      >
        {/* Terminal Header */}
        <div className="px-4 py-3 bg-[#0E141D] border-b border-[#202C3A] flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer" onClick={onClose} />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <div className="flex items-center gap-2 pl-3 text-xs text-slate-300 font-semibold">
              <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
              <span>arjun@sec-terminal:~</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-slate-400 hover:text-white p-1 rounded"
              title={isExpanded ? 'Minimize' : 'Maximize'}
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-rose-400 p-1 rounded"
              title="Close terminal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs text-slate-200">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center gap-2 text-cyan-400">
                <span className="text-slate-500">$</span>
                <span className="text-white font-bold">{item.command}</span>
              </div>
              <div className="pl-4">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Terminal Input Bar */}
        <form onSubmit={onSubmit} className="p-3 bg-[#0B0F15] border-t border-[#202C3A] flex items-center gap-2">
          <span className="text-cyan-400 font-bold">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command ('help', 'whoami', 'skills', 'threatnex')..."
            className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none font-mono"
          />
          <button
            type="submit"
            className="p-1.5 rounded bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 text-xs flex items-center"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
