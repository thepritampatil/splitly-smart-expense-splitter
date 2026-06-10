import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function OptimizationSummaryBanner({ summary }) {
  if (!summary || summary.allSettled) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 rounded-xl border border-success/30 bg-success-light p-4"
      >
        <p className="text-sm font-medium text-emerald-800">All settled up in this group</p>
        <p className="mt-0.5 text-xs text-ink-secondary">No payments needed right now</p>
      </motion.div>
    );
  }

  const { optimizedTransactionCount, naiveTransactionCount, reductionPercent } = summary;
  if (optimizedTransactionCount === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 rounded-xl border border-brand-200 bg-gradient-to-r from-brand-50 to-accent-light/40 p-4"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100 ring-1 ring-brand-200">
          <Sparkles size={18} className="text-brand-600" />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Smart settlement optimized</p>
          <p className="mt-1 text-xs text-ink-secondary">
            Reduced <span className="font-medium text-brand-700">{naiveTransactionCount}</span> possible
            payments to{' '}
            <span className="font-medium text-success">{optimizedTransactionCount}</span> —{' '}
            <span className="font-medium text-ink">{Math.round(reductionPercent)}% simpler</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
