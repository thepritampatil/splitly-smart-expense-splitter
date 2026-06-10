import { motion } from 'framer-motion';
import ProgressRing from './ProgressRing';
import { getTrustTier } from '../../lib/gamificationLevel';

export default function TrustScoreCard({ stats, loading }) {
  if (loading) {
    return <div className="glass-card p-5"><div className="skeleton h-24 rounded-lg" /></div>;
  }
  if (!stats) return null;

  const trust = Number(stats.trustScore || 0);
  const tier = getTrustTier(trust);

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">Trust score</p>
        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${tier.className}`}>
          {tier.label}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <ProgressRing value={trust} max={100} label="Trust" />
        <div className="flex-1 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-ink-secondary">Streak</span>
            <span className="font-medium text-ink">{stats.streakCount} days</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink-secondary">Settlements</span>
            <span className="font-medium text-ink">{stats.totalSettlements}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink-secondary">Success rate</span>
            <span className="font-medium text-success">{Number(stats.settlementSuccessRate || 0).toFixed(0)}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
