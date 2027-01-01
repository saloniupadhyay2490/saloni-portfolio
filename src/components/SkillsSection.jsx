import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { TechIcon } from './TechIcon';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 md:py-28 relative bg-slate-900/[0.02] dark:bg-[#050C1B]/50 border-y border-slate-900/5 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Technologies"
          title="Tools, Languages &"
          highlight="Core Strengths"
          subtitle="A transparent overview of the languages, frameworks, tools, and professional skills I work with."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {portfolioData.skillCategories.map((category, idx) => {
            const isCyan = category.accent === 'cyan';
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card rounded-3xl p-6 sm:p-7 hover:-translate-y-1 flex flex-col"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                      isCyan
                        ? 'bg-sky-500/12 dark:bg-cyan-400/12 border-sky-500/25 dark:border-cyan-400/30 text-sky-600 dark:text-cyan-400'
                        : 'bg-blue-500/12 border-blue-500/25 dark:border-blue-400/30 text-blue-600 dark:text-blue-400'
                    }`}
                  >
                    <TechIcon name={category.icon} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3
                      className="text-xl font-bold text-slate-900 dark:text-white"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {category.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {category.items.map((item) => (
                    <div
                      key={`${category.id}-${item.name}`}
                      className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 dark:bg-[#071326]/90 border border-slate-900/10 dark:border-white/10 hover:border-sky-500/45 dark:hover:border-cyan-400/50 hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <TechIcon
                        name={item.icon}
                        className="w-4 h-4 shrink-0 text-slate-700 dark:text-slate-200 transition-transform duration-200 group-hover:scale-110"
                      />
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        {item.name}
                      </span>
                      {item.note ? (
                        <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-sky-500/12 dark:bg-cyan-400/15 text-sky-700 dark:text-cyan-300 border border-sky-500/20 dark:border-cyan-400/25">
                          {item.note}
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
