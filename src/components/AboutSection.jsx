import { motion } from 'framer-motion';
import { Code2, GraduationCap, MapPin, Rocket } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  const { personal, education, internship } = portfolioData;

  const quickFacts = [
    {
      icon: GraduationCap,
      label: 'Degree',
      value: 'BSCCS (2027)',
    },
    {
      icon: Code2,
      label: 'Core Focus',
      value: 'Web & Mobile Development',
    },
    {
      icon: Rocket,
      label: 'Current Role',
      value: `${internship.role}`,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Maharashtra, India',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building Practical Solutions &"
          highlight="Growing Every Day"
          subtitle="A quick introduction to my journey as a Computer Science student and aspiring Software Developer."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-5"
          >
            {personal.aboutParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-base sm:text-[1.05rem] text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                {para}
              </p>
            ))}

            {/* Quick Facts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="glass-card rounded-2xl p-4 flex items-start gap-3.5 hover:-translate-y-0.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-500/12 dark:bg-cyan-400/12 border border-sky-500/25 dark:border-cyan-400/25 flex items-center justify-center shrink-0">
                    <fact.icon className="w-5 h-5 text-sky-600 dark:text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {fact.label}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                      {fact.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Terminal Developer Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl overflow-hidden border border-slate-900/12 dark:border-cyan-400/25 bg-[#060E1D] shadow-2xl">
              {/* Window chrome */}
              <div className="px-4 py-3 bg-[#0B172E] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <span className="text-xs font-mono text-slate-400">
                  saloni.profile.json
                </span>
                <span className="w-8" />
              </div>

              <pre className="p-5 sm:p-6 text-xs sm:text-[13px] leading-relaxed font-mono overflow-x-auto text-slate-300">
                <code>
                  <span className="text-slate-500">{'{'}</span>
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;name&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{personal.name}&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;role&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;Aspiring Software Developer&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;education&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;BSCCS · Sem 6&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;college&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{education.college}&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;latestSGPA&quot;</span>:{' '}
                  <span className="text-amber-300">{education.sgpa}</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;internship&quot;</span>:{' '}
                  <span className="text-emerald-300">&quot;{internship.company}&quot;</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;interests&quot;</span>:{' '}
                  <span className="text-slate-500">[</span>
                  {'\n'}
                  {'    '}
                  <span className="text-blue-300">&quot;Software Development&quot;</span>,
                  {'\n'}
                  {'    '}
                  <span className="text-blue-300">&quot;Web &amp; Mobile Apps&quot;</span>,
                  {'\n'}
                  {'    '}
                  <span className="text-blue-300">&quot;Problem Solving&quot;</span>
                  {'\n'}
                  {'  '}
                  <span className="text-slate-500">]</span>,
                  {'\n'}
                  {'  '}
                  <span className="text-cyan-300">&quot;openToWork&quot;</span>:{' '}
                  <span className="text-sky-300">true</span>
                  {'\n'}
                  <span className="text-slate-500">{'}'}</span>
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
