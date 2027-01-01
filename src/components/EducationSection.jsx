import { motion } from 'framer-motion';
import { Award, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function EducationSection() {
  const { education, highlightsAndCertifications } = portfolioData;

  return (
    <section id="education" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education & Highlights"
          title="Academic Background &"
          highlight="Practical Strengths"
          subtitle="My academic foundation in Computer Science paired with real project and workplace experience."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 lg:p-9 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/12 dark:bg-cyan-400/12 border border-sky-500/30 dark:border-cyan-400/35 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-sky-600 dark:text-cyan-400" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-cyan-400">
                    Undergraduate Degree
                  </span>
                </div>

                {/* Actual SGPA stat badge */}
                <div className="rounded-2xl bg-gradient-to-br from-cyan-500/12 to-blue-600/12 border border-sky-500/30 dark:border-cyan-400/35 px-4 py-2 text-center">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Latest SGPA
                  </div>
                  <div
                    className="text-2xl font-bold gradient-text leading-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {education.sgpa}
                  </div>
                </div>
              </div>

              <h3
                className="mt-6 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {education.degree}
              </h3>

              <p className="mt-2 text-base sm:text-lg font-medium text-sky-700 dark:text-cyan-300">
                {education.college}
              </p>

              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                <MapPin className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
                {education.campus}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-900/10 dark:border-white/10">
              <div className="rounded-xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/5 dark:border-white/5 p-3.5">
                <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                  Graduation
                </div>
                <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {education.graduationYear}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/5 dark:border-white/5 p-3.5">
                <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                  Current Status
                </div>
                <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {education.currentSemester}
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/5 dark:border-white/5 p-3.5">
                <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                  Academic Result
                </div>
                <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {education.sgpa} SGPA
                </div>
              </div>
            </div>
          </motion.div>

          {/* Practical Experience & Certifications Note */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-blue-500/12 border border-blue-500/30 flex items-center justify-center">
                  <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h3
                  className="text-xl font-bold text-slate-900 dark:text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Achievements &amp; Certifications
                </h3>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 p-3.5 rounded-xl bg-slate-900/[0.03] dark:bg-white/[0.03] border border-slate-900/5 dark:border-white/5">
                {highlightsAndCertifications.note}
              </p>

              <ul className="space-y-3">
                {highlightsAndCertifications.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
