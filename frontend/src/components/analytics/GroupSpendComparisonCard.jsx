import { motion } from 'framer-motion';
import { BarChart2 } from 'lucide-react';
import { Card, SectionHeader } from '../ui';

export default function GroupSpendComparisonCard({ breakdown = [], loading }) {
  if (loading) {
    return <Card><div className="skeleton h-36 rounded-xl" /></Card>;
  }

  const sorted = [...breakdown].sort(
    (a, b) => Number(b.mySpend || 0) - Number(a.mySpend || 0),
  );
  const max = sorted.length ? Number(sorted[0].mySpend) || 1 : 1;

  return (
    <Card>
      <SectionHeader
        title="Group comparison"
        subtitle="Your spend per group"
      />
      {sorted.length === 0 ? (
        <p className="py-6 text-center text-xs text-ink-muted">No group spend data yet</p>
      ) : (
        <ul className="space-y-3">
          {sorted.slice(0, 6).map((g, i) => {
            const amount = Number(g.mySpend || 0);
            const pct = Math.round((amount / max) * 100);
            return (
              <motion.li
                key={g.groupId}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                  <span className="truncate font-medium text-ink">{g.groupName}</span>
                  <span className="shrink-0 font-semibold text-ink">
                    ₹{amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-canvas">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.li>
            );
          })}
        </ul>
      )}
      <p className="mt-3 flex items-center gap-1 text-[10px] text-ink-muted">
        <BarChart2 size={11} /> Based on amounts you paid in each group
      </p>
    </Card>
  );
}
