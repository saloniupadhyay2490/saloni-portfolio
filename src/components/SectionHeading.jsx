import { motion } from 'framer-motion';

export function SectionHeading({ eyebrow, title, highlight, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="max-w-2xl mb-12 md:mb-14"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest border border-sky-500/30 dark:border-cyan-400/30 bg-sky-500/10 dark:bg-cyan-500/10 text-sky-700 dark:text-cyan-300 mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-cyan-400" />
        {eyebrow}
      </div>
      <h2
        className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {title}{' '}
        {highlight ? <span className="gradient-text">{highlight}</span> : null}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
