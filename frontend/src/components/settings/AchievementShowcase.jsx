import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { Card } from '../ui';
import BadgeCard from '../gamification/BadgeCard';
import { StaggerGrid } from '../motion';
import { fadeUpItem } from '../../lib/motion';
import { buildAchievementShowcase } from '../../lib/achievementShowcase';

export default function AchievementShowcase({ badges = [], loading }) {
  const showcase = buildAchievementShowcase(badges);
  const unlockedCount = showcase.filter((b) => b.unlocked).length;

  return (
    <Card>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Award size={16} className="text-brand-600" /> Achievement showcase
          </h2>
          <p className="mt-0.5 text-xs text-ink-secondary">
            {unlockedCount} of {showcase.length} badges unlocked
          </p>
        </div>
        <span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
          {Math.round((unlockedCount / Math.max(showcase.length, 1)) * 100)}%
        </span>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="skeleton h-20 rounded-xl" />
          ))}
        </div>
      ) : (
        <StaggerGrid className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {showcase.map((item) => (
            <motion.div key={item.badgeType} variants={fadeUpItem}>
              <BadgeCard
                badge={item}
                compact
                unlocked={item.unlocked}
              />
            </motion.div>
          ))}
        </StaggerGrid>
      )}
    </Card>
  );
}
