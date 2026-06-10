import { motion } from 'framer-motion';

export default function ActivityHeatWidget({ heatmap = [], loading }) {
  if (loading) {
    return <div className="glass-card p-4"><div className="skeleton h-16 rounded-lg" /></div>;
  }

  const maxScore = Math.max(1, ...heatmap.map((p) => Number(p.activityScore || 0)));

  return (
    <div className="glass-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">7-day activity</p>
        {heatmap.length > 0 && (
          <p className="text-[10px] text-ink-muted">
            {heatmap.reduce((s, p) => s + (p.expenseCount || 0), 0)} expenses
          </p>
        )}
      </div>
      <div className="flex items-end justify-between gap-1.5">
        {heatmap.length === 0 ? (
          <p className="w-full py-4 text-center text-xs text-ink-muted">No activity data yet</p>
        ) : (
          heatmap.map((point) => {
            const score = Number(point.activityScore || 0);
            const h = Math.max(8, (score / maxScore) * 52);
            const isPeak = score === maxScore && score > 0;
            const day = point.day
              ? new Date(point.day).toLocaleDateString('en-IN', { weekday: 'short' }).slice(0, 2)
              : '';
            return (
              <div key={point.day} className="flex flex-1 flex-col items-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: h }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full max-w-[28px] rounded-t-md bg-gradient-to-t from-brand-600 to-brand-400
                    ${isPeak ? 'shadow-glow-brand ring-1 ring-brand-300/50' : ''}`}
                  title={`${point.expenseCount} expenses, ${point.settlementCount} settlements`}
                />
                <span className="text-[9px] font-medium text-ink-muted">{day}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
