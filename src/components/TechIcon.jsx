import {
  Code2,
  Database,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Github,
  Globe,
  Keyboard,
  Layers,
  Lightbulb,
  MessageSquare,
  Monitor,
  Smartphone,
  Sparkles,
  Terminal,
  Users,
  Zap,
} from 'lucide-react';

/**
 * Clean, crisp SVG brand marks + Lucide fallback icons for skills.
 * Keeps bundle lightweight and works completely offline without external CDNs.
 */
export function TechIcon({ name, className = 'w-5 h-5' }) {
  switch (name) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v2.6h4v.9H6.5S4 7 4 11.2s2.2 4 2.2 4h1.3v-2s-.1-2.2 2.1-2.2h3.7s2 0 2-2V4.3S15.6 2 11.9 2Zm-2.1 1.4a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill="#38BDF8"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-2.6h-4v-.9h5.6s2.5.3 2.5-3.9-2.2-4-2.2-4h-1.3v2s.1 2.2-2.1 2.2h-3.7s-2 0-2 2v4.7s-.3 2.3 3.4 2.3Zm2.1-1.4a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill="#FACC15"
          />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9 17c-2 .5-2 1.8 3 1.8s5-1.3 3-1.8" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8 14c0 1.2 1.8 2 4 2s4-.8 4-2c0-.4-.2-.8-.6-1.1" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12.8 4c.8 1.5-1.6 2.5-.8 4.2.5 1.1 1.3 1.6 1.1 2.8" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M10.2 6.2c.5.9-1 1.5-.5 2.6" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M6.5 20.3c2.5.9 8.5.9 11 0" stroke="#60A5FA" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#FACC15" />
          <path
            d="M11.6 15.8c0 1.5-.9 2.2-2.2 2.2-.9 0-1.6-.4-2-1.1l1.2-.7c.2.4.4.6.8.6s.7-.2.7-.9v-4.7h1.5v4.6Zm3.4.5c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.2 0-1.1.8-1.9 2.1-1.9.9 0 1.6.3 2.1 1.1l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6.9.9l.4.2c1.3.5 2 1.1 2 2.3 0 1.3-1 2-2.4 2-1.4 0-2.2-.6-2.7-1.5l1.2-.6Z"
            fill="#0F172A"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3 2h18l-1.7 17.5L12 22l-7.3-2.5L3 2Z" fill="#E34F26" />
          <path d="M12 3.8v16.4l5.8-2L19.2 3.8H12Z" fill="#EF652A" />
          <path d="M7 7h10l-.3 2.5H9.6l.2 2.2h6.7l-.6 5.6L12 18.5l-3.9-1.2-.3-2.8h2.4l.2 1.3 1.6.5 1.6-.5.2-2.1H7.6L7 7Z" fill="#FFF" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M3 2h18l-1.7 17.5L12 22l-7.3-2.5L3 2Z" fill="#1572B6" />
          <path d="M12 3.8v16.4l5.8-2L19.2 3.8H12Z" fill="#33A9DC" />
          <path d="M7 7h10l-.3 2.4h-4.7l4.4 1.9-.6 5.9L12 18.5l-3.8-1.3-.3-2.6h2.4l.1 1.2 1.6.5 1.6-.5.2-2.1H8.2L8 11.4l4.1-1.9H7.2L7 7Z" fill="#FFF" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#00E5FF" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#00E5FF" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" stroke="#60A5FA" strokeWidth="1.4" />
        </svg>
      );
    case 'expo':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.2 19.2c-.6 0-.9-.5-.6-1.1l7.1-12.5c.6-1 2-1 2.6 0l7.1 12.5c.3.6 0 1.1-.6 1.1-.6 0-1.1-.4-1.5-1.1L12.5 8.9c-.2-.3-.8-.3-1 0l-5.8 9.2c-.4.7-.9 1.1-1.5 1.1Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'sql':
      return <Database className={`${className} text-sky-400`} />;
    case 'sqlite':
      return <Database className={`${className} text-cyan-400`} />;
    case 'git':
      return <GitBranch className={`${className} text-orange-400`} />;
    case 'github':
      return <Github className={className} />;
    case 'androidstudio':
      return <Smartphone className={`${className} text-emerald-400`} />;
    case 'vscode':
      return <Terminal className={`${className} text-blue-400`} />;
    case 'colab':
      return <Globe className={`${className} text-amber-400`} />;
    case 'excel':
      return <FileSpreadsheet className={`${className} text-emerald-500`} />;
    case 'word':
      return <FileText className={`${className} text-blue-500`} />;
    case 'lightbulb':
      return <Lightbulb className={`${className} text-cyan-400`} />;
    case 'zap':
      return <Zap className={`${className} text-sky-400`} />;
    case 'users':
      return <Users className={`${className} text-blue-400`} />;
    case 'messagesquare':
      return <MessageSquare className={`${className} text-cyan-300`} />;
    case 'keyboard':
      return <Keyboard className={`${className} text-blue-300`} />;
    case 'monitor':
      return <Monitor className={`${className} text-sky-400`} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Database':
      return <Database className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    default:
      return <Code2 className={className} />;
  }
}
