/**
 * Client-side XP / level display derived from existing stats (no API changes).
 */

const XP_PER_LEVEL = 100;

export function computeGamificationProgress(stats) {
  if (!stats) {
    return { level: 1, xp: 0, xpInLevel: 0, xpToNext: XP_PER_LEVEL, progressPct: 0 };
  }

  const trust = Number(stats.trustScore || 0);
  const settlements = Number(stats.totalSettlements || 0);
  const contribution = Number(stats.contributionScore || 0);
  const streak = Number(stats.streakCount || 0);

  const xp = Math.round(trust * 2 + settlements * 15 + contribution * 0.5 + streak * 10);
  const level = Math.max(1, Math.floor(xp / XP_PER_LEVEL) + 1);
  const xpInLevel = xp % XP_PER_LEVEL;
  const progressPct = (xpInLevel / XP_PER_LEVEL) * 100;

  return {
    level,
    xp,
    xpInLevel,
    xpToNext: XP_PER_LEVEL - xpInLevel,
    progressPct,
  };
}

export function getTrustTier(score = 0) {
  const s = Number(score);
  if (s >= 80) return { label: 'Excellent', className: 'text-success bg-success-light border-success/30' };
  if (s >= 60) return { label: 'Trusted', className: 'text-brand-700 bg-brand-50 border-brand-200' };
  if (s >= 40) return { label: 'Building', className: 'text-amber-700 bg-warning-light border-warning/30' };
  return { label: 'New', className: 'text-ink-secondary bg-canvas border-line' };
}
