import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeading } from './SectionHeading';

function StatusBadge({ status, type }) {
  const styles = {
    completed:
      'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    progress:
      'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30',
    research:
      'bg-blue-500/12 text-blue-700 dark:text-blue-300 border-blue-500/30',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono border ${
        styles[type] || styles.research
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          type === 'completed'
            ? 'bg-emerald-500'
            : type === 'progress'
            ? 'bg-amber-500'
            : 'bg-blue-500'
        }`}
      />
      {status}
    </span>
  );
}

export function ProjectsSection() {
  const [selected, setSelected] = useState(null);

  const featured = portfolioData.projects.find((p) => p.featured);
  const others = portfolioData.projects.filter((p) => !p.featured);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected Development"
          highlight="Work"
          subtitle="Practical software, web, and technology-driven projects reflecting my hands-on learning and problem-solving approach."
        />

        {/* Featured Project Card */}
        {featured ? (
          <motion.article
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="group glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-8 hover:-translate-y-1"
          >
            <div className="lg:col-span-6 min-h-[270px] sm:min-h-[320px] lg:min-h-[360px] border-b lg:border-b-0 lg:border-r border-slate-900/10 dark:border-white/10">
              <ProjectVisual
                type={featured.visualType}
                screenshot={featured.screenshot}
                title={featured.title}
                large
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-cyan-400">
                    ★ Featured Project · {featured.category}
                  </span>
                  <StatusBadge status={featured.status} type={featured.statusType} />
                </div>

                <h3
                  className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {featured.title}
                </h3>

                <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                  {featured.summary}
                </p>

                <ul className="mt-5 space-y-2">
                  {featured.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-cyan-400/10 text-slate-700 dark:text-cyan-200 border border-slate-900/10 dark:border-cyan-400/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {featured.github ? (
                  <a
                    href={featured.github}
                    target="_blank"
                    rel="noreferrer"
                    className="neon-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={() => setSelected(featured)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-900/15 dark:border-white/15 text-slate-800 dark:text-slate-200 hover:border-sky-500/50 dark:hover:border-cyan-400/50 hover:bg-sky-500/5 dark:hover:bg-cyan-400/10 transition-all cursor-pointer"
                >
                  Project Details
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.article>
        ) : null}

        {/* Secondary Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {others.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group glass-card rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1"
            >
              <div className="h-56 sm:h-60 border-b border-slate-900/10 dark:border-white/10">
                <ProjectVisual
                  type={project.visualType}
                  screenshot={project.screenshot}
                  title={project.title}
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {project.category}
                    </span>
                    <StatusBadge status={project.status} type={project.statusType} />
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[0.95rem] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-blue-400/10 text-slate-700 dark:text-blue-200 border border-slate-900/10 dark:border-blue-400/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-900/10 dark:border-white/10 flex flex-wrap items-center gap-3">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-cyan-300 hover:underline underline-offset-4"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    Learn More
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#071326] border border-slate-900/15 dark:border-cyan-400/30 shadow-2xl"
            >
              <div className="relative h-56 sm:h-64 border-b border-slate-900/10 dark:border-white/10">
                <ProjectVisual
                  type={selected.visualType}
                  screenshot={selected.screenshot}
                  title={selected.title}
                  large
                />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/70 border border-white/20 text-white flex items-center justify-center hover:bg-slate-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-cyan-400">
                    {selected.category}
                  </span>
                  <StatusBadge status={selected.status} type={selected.statusType} />
                </div>

                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {selected.title}
                </h3>

                <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
                  {selected.details}
                </p>

                <h4 className="mt-6 text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2">
                  {selected.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900/5 dark:bg-cyan-400/10 text-slate-700 dark:text-cyan-200 border border-slate-900/10 dark:border-cyan-400/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  {selected.github ? (
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noreferrer"
                      className="neon-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                    >
                      <Github className="w-4 h-4" />
                      Open Repository
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-900/15 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:bg-slate-900/5 dark:hover:bg-white/5 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
