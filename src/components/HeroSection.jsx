import { motion } from 'framer-motion';
import { ArrowDownRight, Download, MapPin, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function HeroSection({ onResumeClick }) {
  const { personal } = portfolioData;

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Intro & Actions */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 dark:bg-cyan-500/10 border border-sky-500/30 dark:border-cyan-400/30 text-xs sm:text-sm font-mono text-sky-700 dark:text-cyan-300 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {personal.availabilityLabel}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="text-sm sm:text-base font-mono text-slate-600 dark:text-slate-400 mb-2"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="gradient-text">{personal.name}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-4 text-base sm:text-lg lg:text-xl font-medium text-slate-700 dark:text-slate-200 max-w-2xl mx-auto lg:mx-0"
            >
              {personal.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              {personal.shortBio}
            </motion.p>

            {/* Exactly Two Primary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#projects"
                className="neon-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white text-sm sm:text-base"
              >
                View My Projects
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onResumeClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base border border-sky-600/35 dark:border-cyan-400/40 text-sky-700 dark:text-cyan-300 bg-white/75 dark:bg-cyan-500/5 hover:bg-sky-500/10 dark:hover:bg-cyan-500/15 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </motion.div>

            {/* Subtle location & current role line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.48 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                {personal.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                Intern @ Wama Technology
              </span>
            </motion.div>
          </div>

          {/* Right: Futuristic Profile Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] flex items-center justify-center">
              {/* Rotating dashed cyber ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-sky-500/35 dark:border-cyan-400/30 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-cyan-400/20 via-blue-600/15 to-transparent blur-2xl" />

              {/* Main Portrait Card */}
              <div className="relative w-60 h-60 sm:w-68 sm:h-68 lg:w-[296px] lg:h-[296px] rounded-[2rem] p-[2px] bg-gradient-to-br from-cyan-400 via-blue-600 to-cyan-500/30 shadow-[0_25px_70px_-20px_rgba(0,229,255,0.45)]">
                <div className="w-full h-full rounded-[calc(2rem-2px)] overflow-hidden bg-[#071120] relative flex items-center justify-center">
                  {personal.profilePhoto ? (
                    <img
                      src={personal.profilePhoto}
                      alt={personal.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(circle_at_50%_30%,rgba(0,229,255,0.2),rgba(7,17,32,0.96)_68%)]">
                      {/* Cyber grid inside placeholder */}
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            'linear-gradient(rgba(0,229,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.2) 1px, transparent 1px)',
                          backgroundSize: '24px 24px',
                        }}
                      />
                      <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/30 border border-cyan-400/45 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(0,229,255,0.3)]">
                        <span
                          className="text-4xl font-bold tracking-wider gradient-text"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {personal.initials}
                        </span>
                      </div>
                      <p className="relative text-xs font-mono uppercase tracking-[0.2em] text-cyan-300">
                        Photo Coming Soon
                      </p>
                      <p className="relative text-[11px] text-slate-400 mt-1">
                        Add <code className="text-cyan-300/90">public/profile.jpg</code>
                      </p>
                    </div>
                  )}
                </div>

                {/* Corner cyber ticks */}
                <span className="absolute -top-1.5 -left-1.5 w-5 h-5 border-t-2 border-l-2 border-cyan-400 rounded-tl-md" />
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 border-t-2 border-r-2 border-cyan-400 rounded-tr-md" />
                <span className="absolute -bottom-1.5 -left-1.5 w-5 h-5 border-b-2 border-l-2 border-blue-500 rounded-bl-md" />
                <span className="absolute -bottom-1.5 -right-1.5 w-5 h-5 border-b-2 border-r-2 border-blue-500 rounded-br-md" />
              </div>

              {/* Floating chips */}
              <div className="animate-float-y absolute -top-1 right-2 sm:right-0 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#09162B]/95 border border-sky-500/30 dark:border-cyan-400/35 shadow-lg backdrop-blur-md">
                <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Focus
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  Web &amp; Mobile Apps
                </div>
              </div>

              <div className="animate-float-y-delayed absolute bottom-2 left-0 sm:-left-3 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#09162B]/95 border border-blue-500/30 dark:border-blue-400/35 shadow-lg backdrop-blur-md">
                <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Education
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  BSCCS · 7.75 SGPA
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
