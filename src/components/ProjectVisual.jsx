import {
  Accessibility,
  Activity,
  CheckCircle2,
  Eye,
  HardHat,
  KeyRound,
  Keyboard,
  Lock,
  Radio,
  ShieldCheck,
  Wifi,
} from 'lucide-react';

/**
 * Custom UI preview mockups for each project card.
 * If a real screenshot path is set in `src/data/portfolio.js`, it renders that image instead.
 */
export function ProjectVisual({ type, screenshot, title, large = false }) {
  if (screenshot) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-slate-950">
        <img
          src={screenshot}
          alt={`${title} screenshot`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  if (type === 'securevault') {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#040B18] flex items-center justify-center p-5 sm:p-7 select-none">
        {/* Background glow */}
        <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute -bottom-16 -left-10 w-56 h-56 rounded-full bg-blue-600/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,229,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.18) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />

        {/* Stylized Mobile App Mockup */}
        <div className={`relative flex items-center gap-4 sm:gap-6 ${large ? 'scale-100' : 'scale-90'}`}>
          <div className="w-[172px] sm:w-[192px] rounded-[26px] border border-cyan-400/40 bg-[#071326]/95 p-3 shadow-[0_24px_60px_-15px_rgba(0,229,255,0.35)]">
            <div className="w-12 h-1.5 rounded-full bg-slate-700 mx-auto mb-3" />
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-6 h-6 rounded-lg bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                </span>
                <span className="text-[11px] font-mono font-semibold text-white tracking-tight">
                  SecureVault
                </span>
              </div>
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
            </div>

            <div className="rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-600/15 border border-cyan-400/25 p-2.5 mb-2.5">
              <div className="text-[9px] font-mono text-cyan-300 uppercase tracking-wider">
                Vault Status
              </div>
              <div className="text-xs font-semibold text-white mt-0.5 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Encrypted &amp; Local
              </div>
              <div className="text-[9px] font-mono text-slate-400 mt-1">
                SHA-256 · SQLite
              </div>
            </div>

            <div className="space-y-1.5">
              {[
                { label: 'GitHub', sub: '•••••••••••' },
                { label: 'Email Account', sub: '•••••••••' },
                { label: 'College Portal', sub: '••••••••••••' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg bg-slate-900/90 border border-white/5 px-2.5 py-1.5"
                >
                  <div>
                    <div className="text-[10px] text-slate-200 font-medium leading-tight">
                      {row.label}
                    </div>
                    <div className="text-[8px] font-mono text-slate-500">{row.sub}</div>
                  </div>
                  <KeyRound className="w-3 h-3 text-cyan-400/80" />
                </div>
              ))}
            </div>
          </div>

          {/* Floating security readout */}
          <div className="hidden sm:flex flex-col gap-2.5">
            <div className="rounded-xl border border-cyan-400/30 bg-[#07152B]/90 backdrop-blur px-3.5 py-2.5 shadow-lg">
              <div className="text-[9px] font-mono uppercase tracking-wider text-cyan-300">
                Verification
              </div>
              <div className="text-xs font-semibold text-white mt-0.5">2-Step OTP Flow</div>
            </div>
            <div className="rounded-xl border border-blue-400/30 bg-[#07152B]/90 backdrop-blur px-3.5 py-2.5 shadow-lg">
              <div className="text-[9px] font-mono uppercase tracking-wider text-blue-300">
                Hashing
              </div>
              <div className="text-xs font-mono font-semibold text-white mt-0.5">SHA-256</div>
            </div>
            <div className="rounded-xl border border-emerald-400/30 bg-[#07152B]/90 backdrop-blur px-3.5 py-2.5 shadow-lg">
              <div className="text-[9px] font-mono uppercase tracking-wider text-emerald-300">
                Storage
              </div>
              <div className="text-xs font-semibold text-white mt-0.5">Offline SQLite</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'helmet') {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#040D1A] flex items-center justify-center p-6 select-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(0,229,255,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_80%,rgba(37,99,235,0.22),transparent_50%)]" />

        <div className="relative flex flex-col items-center gap-4 w-full max-w-[260px]">
          <div className="relative flex items-center justify-center">
            <span className="absolute w-28 h-28 rounded-full border border-cyan-400/25 animate-ping" style={{ animationDuration: '3.2s' }} />
            <span className="absolute w-24 h-24 rounded-full border border-blue-400/35" />
            <div className="relative w-18 h-18 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/25 border border-cyan-400/45 flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.28)]">
              <HardHat className="w-9 h-9 text-cyan-300" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 w-full">
            {[
              { icon: Activity, label: 'Sensors', value: 'Active' },
              { icon: Wifi, label: 'IoT Node', value: 'Linked' },
              { icon: Radio, label: 'Safety', value: 'Monitor' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg bg-[#08162C]/90 border border-cyan-400/20 px-2 py-2 text-center"
              >
                <item.icon className="w-3.5 h-3.5 text-cyan-400 mx-auto mb-1" />
                <div className="text-[9px] font-mono text-slate-400">{item.label}</div>
                <div className="text-[10px] font-semibold text-slate-100">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Accessibility evaluation mockup
  return (
    <div className="relative w-full h-full overflow-hidden bg-[#040D1A] flex items-center justify-center p-5 select-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(59,130,246,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(0,229,255,0.16),transparent_50%)]" />

      <div className="relative w-full max-w-[270px] rounded-xl border border-blue-400/30 bg-[#07152B]/95 p-3.5 shadow-[0_20px_50px_-20px_rgba(37,99,235,0.45)]">
        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[9px] font-mono text-cyan-300 flex items-center gap-1">
            <Accessibility className="w-3 h-3" /> a11y-evaluator
          </span>
        </div>

        <div className="space-y-2">
          {[
            { icon: Eye, label: 'Screen Reader Check', tag: 'ARIA' },
            { icon: Keyboard, label: 'Keyboard Navigation', tag: 'Focus' },
            { icon: CheckCircle2, label: 'Cross-Device Usability', tag: 'UX' },
          ].map((check) => (
            <div
              key={check.label}
              className="flex items-center justify-between rounded-lg bg-slate-900/90 border border-white/5 px-2.5 py-2"
            >
              <div className="flex items-center gap-2">
                <check.icon className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-[11px] text-slate-200 font-medium">{check.label}</span>
              </div>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-400/25">
                {check.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
