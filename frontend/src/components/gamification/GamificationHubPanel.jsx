import { motion } from 'framer-motion';
import { Flame, Zap, Shield } from 'lucide-react';
import ProgressRing from './ProgressRing';
import LevelBadge from './LevelBadge';
import GamificationStatPill from './GamificationStatPill';
import { computeGamificationProgress, getTrustTier } from '../../lib/gamificationLevel';
import { getBadgeMeta } from '../../lib/badgeConfig';
import { Card, SectionHeader, ProgressBar } from '../ui';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function GamificationHubPanel({ stats, recentBadges = [], loading, compact = false }) {
  if (loading) {
    return (
      <Card className="mb-6">
        <div className="skeleton mb-3 h-4 w-32 rounded" />
        <div className="skeleton h-24 rounded-xl" />
      </Card>
    );
  }

  if (!stats) return null;

  const { level, xp, xpInLevel, xpToNext } = computeGamificationProgress(stats);
  const trust = Number(stats.trustScore || 0);
  const tier = getTrustTier(trust);
  const latestBadge = recentBadges[0];
  const badgeMeta = latestBadge ? getBadgeMeta(latestBadge.badgeType) : null;

  return (
    <Card className="mb-6 overflow-hidden" padding>
      <SectionHeader
        title="Your progress"
        subtitle={`Level ${level} · ${xp} XP total`}
        actionTo="/settings"
        actionLabel="Achievements"
      />

      <div className={`grid gap-4 ${compact ? '' : 'lg:grid-cols-[auto_1fr]'}`}>
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <ProgressRing value={trust} max={100} label="Trust" size={88} />
            <LevelBadge level={level} size="lg" className="absolute -bottom-1 -right-1" />
          </div>

          <div className="min-w-0 flex-1">
            <span className={`mb-2 inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${tier.className}`}>
              {tier.label} trust
            </span>
            <div className="mb-2 flex items-center gap-2">
              <Zap size={14} className="text-brand-500" />
              <span className="text-xs font-medium text-ink-secondary">{xpToNext} XP to level {level + 1}</span>
            </div>
            <ProgressBar value={xpInLevel} max={100} color="brand" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          <GamificationStatPill
            icon={Flame}
            label="Streak"
            value={`${stats.streakCount ?? 0} days`}
            accent="amber"
          />
          <GamificationStatPill
            icon={Shield}
            label="Settlements"
            value={`${Number(stats.settlementSuccessRate || 0).toFixed(0)}% success`}
            accent="emerald"
          />
          <GamificationStatPill
            icon={Zap}
            label="Best streak"
            value={`${stats.longestStreak ?? 0} days`}
            accent="slate"
          />
        </div>
      </div>

      {badgeMeta && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center gap-3 rounded-xl border border-brand-100 bg-gradient-to-r from-brand-50/80 to-accent-light/30 px-4 py-3"
        >
          <span className="text-2xl">{badgeMeta.emoji}</span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-brand-600">Latest achievement</p>
            <p className="truncate text-sm font-semibold text-ink">{badgeMeta.label}</p>
          </div>
          <Link to="/settings" className="flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700">
            View all <ArrowRight size={14} />
          </Link>
        </motion.div>
      )}
    </Card>
  );
}
