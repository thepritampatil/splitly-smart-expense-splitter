import { BADGE_CONFIG } from '../lib/badgeConfig';

/** Merge earned badges with full catalog for showcase (no API changes) */
export function buildAchievementShowcase(earnedBadges = []) {
  const earnedMap = new Map(
    (earnedBadges || []).map((b) => [b.badgeType, b])
  );

  return Object.keys(BADGE_CONFIG).map((badgeType) => ({
    badgeType,
    unlocked: earnedMap.has(badgeType),
    earnedAt: earnedMap.get(badgeType)?.earnedAt ?? null,
    tier: earnedMap.get(badgeType)?.tier ?? null,
  }));
}
