import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function ContactSection({ onResumeClick }) {
  const { personal } = portfolioData;
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }

    if (personal.email) {
      const subject = encodeURIComponent(
        form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
      );
      const body = encodeURIComponent(
        `Hi Saloni,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
      );
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'success',
        text: 'Your email client has been opened with your message ready to send!',
      });
    } else {
      setStatus({
        type: 'info',
        text: 'Message drafted! Add your email address in src/data/portfolio.js to connect this form to your inbox, or reach out via GitHub in the meantime.',
      });
    }

    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 relative bg-slate-900/[0.02] dark:bg-[#050C1B]/55 border-t border-slate-900/5 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Connect &"
          highlight="Work Together"
          subtitle="Open to Software Developer and Web Developer internships, entry-level opportunities, and collaborative projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-7 space-y-5">
              <h3
                className="text-xl font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Direct Contact
              </h3>

              {/* Email */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/12 dark:bg-cyan-400/12 border border-sky-500/25 dark:border-cyan-400/25 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email
                  </div>
                  {personal.email ? (
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-sm font-medium text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-cyan-300 break-all"
                    >
                      {personal.email}
                    </a>
                  ) : (
                    <p className="text-sm text-slate-500 dark:text-slate-400 italic">
                      Add professional email in <code className="not-italic text-sky-700 dark:text-cyan-300">portfolio.js</code>
                    </p>
                  )}
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/12 dark:bg-cyan-400/12 border border-sky-500/25 dark:border-cyan-400/25 flex items-center justify-center shrink-0">
                  <Github className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    GitHub
                  </div>
                  <a
                    href={personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-cyan-300 break-all"
                  >
                    github.com/saloniupadhyay2490
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-500/12 border border-blue-500/25 flex items-center justify-center shrink-0">
                  <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    LinkedIn
                  </div>
                  {personal.linkedin ? (
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-cyan-300 break-all"
                    >
                      {personal.linkedin.replace(/^https?:\/\//, '')}
                    </a>
                  ) : (
                    <p className="text-sm text-slate-500 dark:text-slate-400 italic">
                      Add LinkedIn URL in <code className="not-italic text-sky-700 dark:text-cyan-300">portfolio.js</code>
                    </p>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/12 dark:bg-cyan-400/12 border border-sky-500/25 dark:border-cyan-400/25 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {personal.location}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-900/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={onResumeClick}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border border-sky-600/35 dark:border-cyan-400/40 text-sky-700 dark:text-cyan-300 bg-sky-500/5 dark:bg-cyan-500/10 hover:bg-sky-500/12 dark:hover:bg-cyan-500/20 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </button>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <h3
                className="text-xl font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Send a Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-[#060F20] border border-slate-900/12 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 dark:focus:border-cyan-400 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                  >
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-[#060F20] border border-slate-900/12 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 dark:focus:border-cyan-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship / Developer Opportunity"
                  className="w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-[#060F20] border border-slate-900/12 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 dark:focus:border-cyan-400 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Hi Saloni, I'd love to discuss an opportunity..."
                  className="w-full px-4 py-3 rounded-xl text-sm bg-white/90 dark:bg-[#060F20] border border-slate-900/12 dark:border-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-sky-500 dark:focus:border-cyan-400 transition-colors resize-y"
                />
              </div>

              {error ? (
                <p className="text-sm text-rose-600 dark:text-rose-400 bg-rose-500/10 border border-rose-500/25 rounded-xl px-4 py-2.5">
                  {error}
                </p>
              ) : null}

              {status ? (
                <p className="flex items-start gap-2 text-sm text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-4 py-3">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{status.text}</span>
                </p>
              ) : null}

              <button
                type="submit"
                className="neon-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
