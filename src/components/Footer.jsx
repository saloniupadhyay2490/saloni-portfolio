import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Footer() {
  const { personal, navLinks } = portfolioData;

  return (
    <footer className="relative border-t border-slate-900/10 dark:border-white/10 bg-white/70 dark:bg-[#02060D] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-600/25 border border-sky-500/35 dark:border-cyan-400/40 flex items-center justify-center font-mono text-xs font-bold text-sky-700 dark:text-cyan-300">
              {personal.initials}
            </span>
            <div>
              <div
                className="text-sm font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {personal.name}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Built with React.js &amp; Tailwind CSS
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {navLinks.slice(1).map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="hover:text-sky-600 dark:hover:text-cyan-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Socials + Scroll Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="w-9 h-9 rounded-xl flex items-center justify-center border border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-cyan-300 hover:border-sky-500/40 dark:hover:border-cyan-400/40 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            {personal.linkedin ? (
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-cyan-300 hover:border-sky-500/40 dark:hover:border-cyan-400/40 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            ) : null}
            {personal.email ? (
              <a
                href={`mailto:${personal.email}`}
                aria-label="Send Email"
                className="w-9 h-9 rounded-xl flex items-center justify-center border border-slate-900/10 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-cyan-300 hover:border-sky-500/40 dark:hover:border-cyan-400/40 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            ) : null}
            <a
              href="#home"
              aria-label="Back to top"
              className="w-9 h-9 rounded-xl flex items-center justify-center border border-sky-500/30 dark:border-cyan-400/35 bg-sky-500/10 dark:bg-cyan-400/10 text-sky-700 dark:text-cyan-300 hover:-translate-y-0.5 transition-all"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-900/5 dark:border-white/5 text-center text-xs text-slate-500 dark:text-slate-500 font-mono">
          © {new Date().getFullYear()} {personal.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
