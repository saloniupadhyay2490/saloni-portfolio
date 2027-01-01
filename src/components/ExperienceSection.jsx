import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function ExperienceSection() {
  const { internship, previousExperience } = portfolioData;

  return (
    <section
      id="experience"
      className="py-20 md:py-28 relative bg-slate-900/[0.02] dark:bg-[#050C1B]/50 border-y border-slate-900/5 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Internship & Experience"
          title="Industry Exposure &"
          highlight="Work Experience"
          subtitle="Combining my ongoing Web Development Internship with previous workplace experience in operations and data management."
        />

        {/* Featured Current Internship Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative rounded-3xl p-[1px] bg-gradient-to-br from-cyan-400/55 via-blue-500/35 to-transparent mb-12 shadow-[0_24px_60px_-24px_rgba(0,229,255,0.28)]"
        >
          <div className="rounded-[calc(1.5rem-1px)] bg-white/95 dark:bg-[#071326]/95 backdrop-blur-xl p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-slate-900/10 dark:border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/25 border border-sky-500/35 dark:border-cyan-400/40 flex items-center justify-center shrink-0">
                  <Briefcase className="w-6 h-6 text-sky-600 dark:text-cyan-400" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-cyan-400 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Current Internship
                  </div>
                  <h3
                    className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {internship.role}
                  </h3>
                  <p className="text-base sm:text-lg font-medium text-blue-600 dark:text-cyan-300 mt-0.5">
                    {internship.company}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  {internship.status}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-slate-900/5 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-900/10 dark:border-white/10">
                  <Calendar className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                  {internship.duration}
                </span>
              </div>
            </div>

            <p className="mt-6 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
              {internship.summary}
            </p>

            <h4 className="mt-6 text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Responsibilities &amp; Learning
            </h4>
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {internship.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 rounded-xl bg-slate-900/[0.025] dark:bg-white/[0.03] border border-slate-900/5 dark:border-white/5 px-4 py-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Previous Work Experience Timeline */}
        <div>
          <h3 className="text-sm font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-6">
            Previous Work Experience
          </h3>

          <div className="relative pl-6 sm:pl-8 space-y-6 border-l border-sky-500/30 dark:border-cyan-400/25">
            {previousExperience.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline node */}
                <span className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-sky-500 dark:bg-cyan-400 ring-4 ring-[#F4F8FC] dark:ring-[#050C1B] shadow-[0_0_12px_rgba(0,229,255,0.6)]" />

                <div className="glass-card rounded-2xl p-6 hover:-translate-y-0.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h4
                        className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {exp.role}
                      </h4>
                      <p className="text-sm font-medium text-sky-700 dark:text-cyan-300">
                        {exp.company}
                      </p>
                    </div>
                    <span className="self-start sm:self-center text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-900/5 dark:bg-white/5 text-slate-600 dark:text-slate-400 border border-slate-900/10 dark:border-white/10">
                      {exp.type}
                    </span>
                  </div>

                  <ul className="space-y-2 mt-4">
                    {exp.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-cyan-400 mt-2 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
