import { motion } from 'framer-motion';
import { getBadgeMeta } from '../../lib/badgeConfig';
import { Lock } from 'lucide-react';

export default function BadgeCard({ badge, compact = false, unlocked = true }) {
  const meta = getBadgeMeta(badge.badgeType);
  const earned = badge.earnedAt
    ? new Date(badge.earnedAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
    : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={unlocked ? { y: -2 } : undefined}
      className={`relative overflow-hidden rounded-xl border bg-gradient-to-br shadow-sm transition-shadow
        ${meta.gradient} ${compact ? 'p-3' : 'p-4'}
        ${unlocked ? 'border-line hover:shadow-card-hover' : 'border-line opacity-60 grayscale'}`}
    >
      {!unlocked && (
        <div className="absolute right-2 top-2 text-ink-muted">
          <Lock size={12} />
        </div>
      )}
      <div className="flex items-start gap-3">
        <span className={compact ? 'text-2xl' : 'text-3xl'}>{meta.emoji}</span>
        <div className="min-w-0 flex-1">
          <p className={`font-semibold text-ink ${compact ? 'text-xs' : 'text-sm'}`}>{meta.label}</p>
          {unlocked && earned && (
            <p className="mt-0.5 text-[10px] text-ink-muted">Earned {earned}</p>
          )}
          {!unlocked && (
            <p className="mt-0.5 text-[10px] text-ink-muted">Locked</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
