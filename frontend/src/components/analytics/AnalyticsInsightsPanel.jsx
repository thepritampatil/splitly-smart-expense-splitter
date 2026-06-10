import { motion } from 'framer-motion';
import { Users, Sparkles, CheckCircle2 } from 'lucide-react';
import { Avatar, Card, SectionHeader } from '../ui';

export function TopSpendersCard({ spenders = [], loading }) {
  if (loading) {
    return <Card><div className="skeleton h-32 rounded-xl" /></Card>;
  }

  return (
    <Card>
      <SectionHeader title="Top spenders" subtitle="Who paid the most in this group" />
      {spenders.length === 0 ? (
        <p className="py-6 text-center text-xs text-ink-muted">No expense data yet</p>
      ) : (
        <ul className="space-y-2">
          {spenders.slice(0, 5).map((s, i) => (
            <motion.li
              key={s.userId}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-3 rounded-xl border border-line/60 bg-canvas/40 px-3 py-2"
            >
              <span className={`w-5 text-center text-xs font-bold ${i < 3 ? 'text-brand-600' : 'text-ink-muted'}`}>
                #{i + 1}
              </span>
              <Avatar src={s.avatar} name={s.fullName} size="sm" />
              <span className="min-w-0 flex-1 truncate text-sm text-ink">{s.fullName}</span>
              <span className="text-sm font-semibold text-ink">₹{s.total.toLocaleString('en-IN')}</span>
            </motion.li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function SettlementEfficiencyCard({ summary, settlements = [], loading, overall = false }) {
  if (loading) {
    return <Card><div className="skeleton h-28 rounded-xl" /></Card>;
  }

  const completed = settlements.filter((s) => s.status === 'COMPLETED').length;
  const total = settlements.length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
  const showOptimization = !overall && summary;

  return (
    <Card>
      <SectionHeader
        title="Settlement efficiency"
        subtitle={overall ? 'Across all groups' : 'Optimization & completion'}
      />
      <div className={`grid gap-3 ${showOptimization ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {showOptimization && (
          <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-3 dark:border-brand-500/20 dark:bg-brand-500/10">
            <div className="flex items-center gap-1.5 text-xs text-brand-600 dark:text-brand-400">
              <Sparkles size={14} /> Optimization
            </div>
            <p className="mt-1 font-display text-2xl font-bold text-brand-700 dark:text-brand-300">
              {summary?.allSettled ? '100' : Math.round(summary?.reductionPercent || 0)}%
            </p>
            <p className="text-[10px] text-ink-muted">txn reduction</p>
          </div>
        )}
        <div className="rounded-xl border border-success/30 bg-success-light/50 p-3 dark:bg-success-light/10">
          <div className="flex items-center gap-1.5 text-xs text-success">
            <CheckCircle2 size={14} /> Completed
          </div>
          <p className="mt-1 font-display text-2xl font-bold text-ink">{rate}%</p>
          <p className="text-[10px] text-ink-muted">{completed}/{total} settlements</p>
        </div>
      </div>
    </Card>
  );
}

export function GamificationAnalyticsCard({ insights, leaderboard = [], loading, globalStats }) {
  if (loading) {
    return <Card><div className="skeleton h-28 rounded-xl" /></Card>;
  }

  if (globalStats) {
    return (
      <Card>
        <SectionHeader title="Your progress" subtitle="Global gamification" />
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="rounded-xl border border-line bg-canvas/50 p-3">
            <p className="text-[10px] font-medium uppercase text-ink-muted">Trust</p>
            <p className="font-display text-2xl font-bold text-brand-600 dark:text-brand-400">
              {Math.round(Number(globalStats.trustScore || 0))}
            </p>
          </div>
          <div className="rounded-xl border border-line bg-canvas/50 p-3">
            <p className="text-[10px] font-medium uppercase text-ink-muted">Streak</p>
            <p className="font-display text-2xl font-bold text-ink">{globalStats.streakCount ?? 0}</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-ink-secondary">
          {globalStats.settlementSuccessRate != null
            ? `${Math.round(Number(globalStats.settlementSuccessRate) * 100)}% settlement success rate`
            : 'Keep settling to grow your score'}
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <SectionHeader title="Gamification analytics" subtitle="Group engagement" />
      {insights?.headline ? (
        <p className="mb-3 text-sm text-ink">{insights.headline}</p>
      ) : (
        <p className="mb-3 text-xs text-ink-muted">Activity data builds as members engage</p>
      )}
      <div className="mb-3 flex gap-4 text-xs text-ink-secondary">
        <span>{insights?.weeklyExpenses ?? 0} expenses this week</span>
        <span>{insights?.weeklySettlements ?? 0} settlements</span>
      </div>
      {leaderboard.length > 0 && (
        <div>
          <p className="mb-2 flex items-center gap-1 text-[10px] font-semibold uppercase text-ink-muted">
            <Users size={11} /> Top contributors
          </p>
          <ul className="space-y-1.5">
            {leaderboard.slice(0, 3).map((e) => (
              <li key={e.userId} className="flex items-center gap-2 text-sm">
                <span className="text-xs font-bold text-brand-600">#{e.rank}</span>
                <Avatar src={e.avatar} name={e.fullName} size="xs" />
                <span className="flex-1 truncate text-ink-secondary">{e.fullName}</span>
                <span className="text-xs font-medium text-success">{Math.round(Number(e.score))}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
