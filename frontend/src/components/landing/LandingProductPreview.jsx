import { motion } from 'framer-motion';
import { IndianRupee, Zap, Flame, TrendingUp, CheckCircle2 } from 'lucide-react';
import { fadeUpItem } from '../../lib/motion';

export default function LandingProductPreview() {
  return (
    <motion.div
      variants={fadeUpItem}
      initial="initial"
      animate="animate"
      transition={{ delay: 0.25 }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand-500/15 via-transparent to-accent/10 blur-2xl" />

      <motion.div
        whileHover={{ scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="relative overflow-hidden rounded-3xl border border-line/80 bg-surface shadow-glass-lg"
      >
        <div className="flex items-center gap-2 border-b border-line bg-canvas/60 px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-xs font-medium text-ink-muted">SplitNest — Live preview</span>
        </div>

        <div className="space-y-3 p-5">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-between rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-surface p-4 shadow-sm"
          >
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-brand-600">Goa Trip 2025</p>
              <p className="font-display text-2xl font-bold text-ink">₹12,450</p>
              <p className="text-xs text-ink-secondary">Total group spend</p>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 shadow-inner">
              <IndianRupee size={24} className="text-brand-600" />
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card-premium p-3.5"
            >
              <Zap size={14} className="mb-1 text-amber-500" />
              <p className="font-display text-xl font-bold text-ink">3 → 1</p>
              <p className="text-[10px] text-ink-muted">AI optimized</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="card-premium p-3.5"
            >
              <Flame size={14} className="mb-1 text-amber-500" />
              <p className="font-display text-xl font-bold text-ink">12 days</p>
              <p className="text-[10px] text-ink-muted">Lv 4 · 680 XP</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="rounded-2xl border border-line bg-canvas/50 p-3.5"
          >
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 font-medium text-ink-secondary">
                <TrendingUp size={12} className="text-success" /> Monthly trend
              </span>
              <span className="font-semibold text-success">+18%</span>
            </div>
            <div className="flex h-12 items-end gap-1">
              {[35, 50, 40, 65, 48, 80, 62].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 0.7 + i * 0.05, duration: 0.4 }}
                  className="flex-1 rounded-md bg-gradient-to-t from-brand-600 to-brand-400"
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.85 }}
            className="flex items-center gap-2 rounded-xl border border-success/25 bg-success-light/60 px-3 py-2.5"
          >
            <CheckCircle2 size={16} className="text-success" />
            <p className="text-xs font-medium text-emerald-800">Settlement confirmed · ₹2,400</p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
        className="absolute -left-4 top-1/4 hidden rounded-xl border border-line bg-surface px-3 py-2 shadow-card lg:block"
      >
        <p className="text-[10px] text-ink-muted">Pritam paid</p>
        <p className="text-sm font-bold text-ink">₹1,200</p>
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity }}
        className="absolute -right-2 top-1/3 hidden rounded-xl border border-brand-200 bg-brand-50 px-3 py-2 shadow-card lg:block"
      >
        <p className="text-[10px] font-semibold text-brand-700">Optimized</p>
        <p className="text-sm font-bold text-brand-800">2 payments</p>
      </motion.div>
    </motion.div>
  );
}
