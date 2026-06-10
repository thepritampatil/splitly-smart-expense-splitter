import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, TrendingDown } from 'lucide-react';
import AnimatedNumber from '../motion/AnimatedNumber';
import { ProgressBar } from '../ui';

export default function OptimizationCompareCard({ summary, loading }) {
  if (loading) {
    return <div className="skeleton mb-6 h-40 rounded-2xl" />;
  }

  if (!summary || summary.allSettled) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 overflow-hidden rounded-2xl border border-success/30 bg-gradient-to-br from-success-light to-surface p-6 shadow-card"
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden>✅</span>
          <div>
            <p className="font-display text-lg font-semibold text-ink">All settled up</p>
            <p className="text-sm text-ink-secondary">No optimized payments needed in this group</p>
          </div>
        </div>
      </motion.div>
    );
  }

  const {
    naiveTransactionCount,
    optimizedTransactionCount,
    reductionPercent,
  } = summary;

  if (optimizedTransactionCount === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 overflow-hidden rounded-2xl border border-brand-200 bg-gradient-to-br from-brand-50 via-surface to-accent-light/30 shadow-card"
    >
      <div className="border-b border-brand-100/80 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100">
            <Sparkles size={18} className="text-brand-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Smart debt optimization</p>
            <p className="text-xs text-ink-secondary">Fewer transactions to settle everyone</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:px-6 sm:pb-6">
        <div className="rounded-xl border border-line bg-surface/80 p-4 text-center shadow-sm">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Before</p>
          <p className="mt-2 font-display text-3xl font-bold text-ink-secondary">
            <AnimatedNumber value={naiveTransactionCount} format={(n) => String(Math.round(n))} />
          </p>
          <p className="mt-1 text-xs text-ink-muted">possible payments</p>
        </div>

        <div className="flex flex-col items-center gap-1 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-white shadow-md">
            <ArrowRight size={18} />
          </div>
          <p className="text-center text-xs font-bold text-brand-600">
            <AnimatedNumber value={reductionPercent} format={(n) => `−${Math.round(n)}%`} />
          </p>
          <p className="text-[10px] text-ink-muted">reduction</p>
        </div>

        <div className="rounded-xl border border-brand-200 bg-brand-50 p-4 text-center shadow-sm">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-600">After</p>
          <p className="mt-2 font-display text-3xl font-bold text-brand-700">
            <AnimatedNumber value={optimizedTransactionCount} format={(n) => String(Math.round(n))} />
          </p>
          <p className="mt-1 text-xs text-brand-600/80">optimized payments</p>
        </div>
      </div>

      <div className="border-t border-brand-100/80 px-5 py-4 sm:px-6">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="flex items-center gap-1 text-ink-secondary">
            <TrendingDown size={12} className="text-success" />
            Transaction efficiency
          </span>
          <span className="font-semibold text-success">{Math.round(reductionPercent)}% simpler</span>
        </div>
        <ProgressBar value={reductionPercent} max={100} color="accent" />
      </div>
    </motion.div>
  );
}
