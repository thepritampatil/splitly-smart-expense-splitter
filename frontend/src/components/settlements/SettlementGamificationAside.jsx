import { TrustScoreCard, StreakBanner, BadgeGrid } from '../gamification';
import { Card, SectionHeader, ProgressBar } from '../ui';
import { computeGamificationProgress } from '../../lib/gamificationLevel';

export default function SettlementGamificationAside({ summary, loading }) {
  const stats = summary?.stats;
  const progress = computeGamificationProgress(stats);

  return (
    <div className="space-y-4">
      <StreakBanner
        streakCount={stats?.streakCount}
        longestStreak={stats?.longestStreak}
      />

      <TrustScoreCard stats={stats} loading={loading} />

      <Card>
        <SectionHeader title="XP progress" subtitle={`Level ${progress.level}`} />
        <div className="mb-2 flex justify-between text-xs text-ink-secondary">
          <span>{progress.xpInLevel} XP</span>
          <span>{progress.xpToNext} to next level</span>
        </div>
        <ProgressBar value={progress.xpInLevel} max={100} />
      </Card>

      <Card>
        <SectionHeader title="Badge progress" actionTo="/settings" actionLabel="Profile" />
        <BadgeGrid
          badges={summary?.recentBadges || []}
          emptyMessage="Settle on time to unlock badges"
        />
      </Card>
    </div>
  );
}
