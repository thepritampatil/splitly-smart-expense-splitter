import { Shield, Flame, Zap, TrendingUp } from 'lucide-react';
import { Card } from '../ui';
import ProgressRing from '../gamification/ProgressRing';
import StreakCounter from '../gamification/StreakCounter';
import { computeGamificationProgress } from '../../lib/gamificationLevel';
import AnimatedNumber from '../motion/AnimatedNumber';
import { ProgressBar } from '../ui';

export default function ProfileGamificationCard({ stats, loading }) {
  if (loading) {
    return <Card><div className="skeleton h-48 rounded-xl" /></Card>;
  }

  const progress = computeGamificationProgress(stats);
  const trust = Number(stats?.trustScore || 0);

  return (
    <Card>
      <h2 className="mb-4 text-sm font-semibold text-ink">Gamification profile</h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col items-center rounded-xl border border-brand-100 bg-brand-50/50 p-4">
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100">
            <Zap size={18} className="text-brand-600" />
          </div>
          <p className="font-display text-2xl font-bold text-brand-700">Lv {progress.level}</p>
          <p className="text-xs text-ink-secondary">{progress.xp} total XP</p>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-canvas/50 p-4">
          <ProgressRing value={trust} max={100} label="Trust" size={72} />
          <p className="mt-2 text-xs font-medium text-ink-secondary">Trust score</p>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-warning/30 bg-warning-light/50 p-4">
          <Flame size={20} className="mb-1 text-amber-600" />
          <StreakCounter
            count={stats?.streakCount ?? 0}
            label="current streak"
            subLabel={`Best: ${stats?.longestStreak ?? 0} days`}
          />
        </div>

        <div className="flex flex-col justify-center rounded-xl border border-line bg-canvas/50 p-4">
          <div className="flex items-center gap-2 text-xs text-ink-secondary">
            <TrendingUp size={14} className="text-success" />
            Settlement success
          </div>
          <p className="mt-1 font-display text-2xl font-bold text-ink">
            <AnimatedNumber
              value={Number(stats?.settlementSuccessRate || 0)}
              format={(n) => `${Math.round(n)}%`}
            />
          </p>
          <p className="text-xs text-ink-muted">{stats?.totalSettlements ?? 0} settlements</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-line bg-canvas/40 p-4">
        <div className="mb-2 flex items-center gap-2">
          <Shield size={14} className="text-brand-600" />
          <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">XP progress</span>
        </div>
        <ProgressBar value={progress.xpInLevel} max={100} color="accent" />
        <p className="mt-1.5 text-xs text-ink-secondary">
          {progress.xpInLevel} / 100 XP in level {progress.level}
        </p>
      </div>
    </Card>
  );
}
