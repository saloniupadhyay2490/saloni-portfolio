import { AnimatePresence, motion } from 'framer-motion';
import { FileText, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { portfolioData } from './data/portfolio';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('saloni-portfolio-theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [resumeNotice, setResumeNotice] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('saloni-portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const handleResumeClick = () => {
    const { resumeUrl, name } = portfolioData.personal;
    if (resumeUrl) {
      const a = document.createElement('a');
      a.href = resumeUrl;
      a.download = `${name.replace(/\s+/g, '_')}_Resume.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    setResumeNotice(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Fixed ambient cyber background */}
      <div className="fixed inset-0 cyber-grid pointer-events-none -z-20" />
      <div
        className="fixed -top-40 left-1/2 -translate-x-1/2 w-[760px] h-[520px] rounded-full blur-[120px] pointer-events-none -z-10 opacity-70 dark:opacity-100"
        style={{
          background:
            'radial-gradient(circle, var(--glow-cyan) 0%, var(--glow-blue) 45%, transparent 72%)',
        }}
      />
      <div
        className="fixed bottom-0 -right-32 w-[520px] h-[520px] rounded-full blur-[130px] pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(circle, var(--glow-blue) 0%, transparent 70%)',
        }}
      />

      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      {/* Section Order: Home -> About -> Skills -> Projects -> Experience -> Education -> Contact */}
      <main>
        <HeroSection onResumeClick={handleResumeClick} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <ContactSection onResumeClick={handleResumeClick} />
      </main>

      <Footer />

      {/* Friendly modal when Resume PDF hasn't been added yet */}
      <AnimatePresence>
        {resumeNotice ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeNotice(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#071326] border border-slate-900/15 dark:border-cyan-400/35 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 rounded-2xl bg-sky-500/12 dark:bg-cyan-400/15 border border-sky-500/30 dark:border-cyan-400/35 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-sky-600 dark:text-cyan-400" />
                </div>
                <button
                  type="button"
                  onClick={() => setResumeNotice(false)}
                  aria-label="Close resume dialog"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-900/5 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h3
                id="resume-modal-title"
                className="mt-4 text-xl font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Resume Coming Soon
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                My updated resume PDF will be uploaded here shortly. To activate
                this button, place your PDF inside{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-900/5 dark:bg-white/10 font-mono text-xs text-sky-700 dark:text-cyan-300">
                  public/Saloni_Upadhyay_Resume.pdf
                </code>{' '}
                and set{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-900/5 dark:bg-white/10 font-mono text-xs text-sky-700 dark:text-cyan-300">
                  resumeUrl
                </code>{' '}
                in{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-900/5 dark:bg-white/10 font-mono text-xs text-sky-700 dark:text-cyan-300">
                  src/data/portfolio.js
                </code>
                .
              </p>
              <button
                type="button"
                onClick={() => setResumeNotice(false)}
                className="neon-btn mt-6 w-full py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
              >
                Got It
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
