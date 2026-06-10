import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function GroupActivityBanner({ insights, loading }) {
  if (loading) return <div className="skeleton mb-4 h-14 rounded-xl" />;
  if (!insights?.headline) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 flex items-center gap-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3"
    >
      <Sparkles size={18} className="shrink-0 text-brand-600" />
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{insights.headline}</p>
        <p className="text-xs text-ink-secondary">
          {insights.weeklyExpenses} expenses · {insights.weeklySettlements} settlements this week
        </p>
      </div>
    </motion.div>
  );
}
