import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Shield, Award, TrendingUp } from 'lucide-react';
import { fadeUpItem } from '../../lib/motion';

const HIGHLIGHTS = [
  { icon: Zap, label: 'Smart debt optimization', desc: 'Fewer payments to settle up' },
  { icon: Shield, label: 'Two-step settlements', desc: 'Transparent payer → receiver flow' },
  { icon: Award, label: 'XP, badges & streaks', desc: 'Stay motivated as you split fairly' },
  { icon: TrendingUp, label: 'Spending analytics', desc: 'Trends and category insights' },
];

export default function AuthBrandPanel() {
  return (
    <div className="relative hidden overflow-hidden border-r border-line bg-surface lg:flex lg:flex-col lg:justify-between">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 0% 0%, rgba(124, 92, 255, 0.14), transparent 55%),
            radial-gradient(ellipse 60% 50% at 100% 100%, rgba(20, 184, 166, 0.1), transparent 50%)
          `,
        }}
      />

      <div className="relative flex flex-1 flex-col justify-center px-10 py-12 xl:px-14">
        <Link to="/" className="mb-10 inline-flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-sm font-bold text-white shadow-sm">
            S
          </div>
          <span className="font-display text-xl font-bold text-ink">Splitly</span>
        </Link>

        <motion.div variants={fadeUpItem} initial="initial" animate="animate">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
            Collaborative finance
          </p>
          <h1 className="font-display max-w-md text-3xl font-bold leading-tight tracking-tight xl:text-4xl">
            Split expenses,
            <span className="text-gradient"> not friendships</span>
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-secondary">
            Track group spending, optimize settlements, and earn trust — built for hostel mates,
            trips, flatmates, and teams.
          </p>
        </motion.div>

        <ul className="relative mt-10 space-y-4">
          {HIGHLIGHTS.map((item, i) => (
            <motion.li
              key={item.label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.08 }}
              className="flex items-start gap-3"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-brand-100 bg-brand-50">
                <item.icon size={15} className="text-brand-600" />
              </span>
              <span>
                <p className="text-sm font-medium text-ink">{item.label}</p>
                <p className="text-xs text-ink-secondary">{item.desc}</p>
              </span>
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-10 max-w-xs rounded-2xl border border-line bg-surface/80 p-4 shadow-card backdrop-blur-sm"
        >
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-ink-secondary">Level 4 · 680 XP</span>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
              🔥 12-day streak
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-canvas">
            <div className="h-full w-[68%] rounded-full bg-gradient-primary" />
          </div>
          <p className="mt-2 text-[10px] text-ink-muted">Trusted Payer badge unlocked</p>
        </motion.div>
      </div>

      <p className="relative px-10 py-6 text-xs text-ink-muted xl:px-14">
        © 2025 Splitly — Free collaborative expense platform
      </p>
    </div>
  );
}
