export const BADGE_CONFIG = {
  FAST_SETTLER: {
    label: 'Fast Settler',
    emoji: '⚡',
    gradient: 'from-amber-50 to-orange-50',
    accent: 'border-amber-200 text-amber-800',
  },
  TRUSTED_PAYER: {
    label: 'Trusted Payer',
    emoji: '💎',
    gradient: 'from-cyan-50 to-blue-50',
    accent: 'border-cyan-200 text-cyan-800',
  },
  CONSISTENT_CONTRIBUTOR: {
    label: 'Consistent Contributor',
    emoji: '🔥',
    gradient: 'from-orange-50 to-rose-50',
    accent: 'border-orange-200 text-orange-800',
  },
  FOOD_SPONSOR: {
    label: 'Food Sponsor',
    emoji: '🍕',
    gradient: 'from-yellow-50 to-amber-50',
    accent: 'border-yellow-200 text-amber-800',
  },
  TRIP_CAPTAIN: {
    label: 'Trip Captain',
    emoji: '🏖️',
    gradient: 'from-sky-50 to-indigo-50',
    accent: 'border-sky-200 text-sky-800',
  },
  GROUP_LEADER: {
    label: 'Group Leader',
    emoji: '🚀',
    gradient: 'from-violet-50 to-purple-50',
    accent: 'border-violet-200 text-violet-800',
  },
  EXPENSE_MASTER: {
    label: 'Expense Master',
    emoji: '🧾',
    gradient: 'from-emerald-50 to-teal-50',
    accent: 'border-emerald-200 text-emerald-800',
  },
  RELIABLE_ROOMMATE: {
    label: 'Reliable Roommate',
    emoji: '🤝',
    gradient: 'from-green-50 to-emerald-50',
    accent: 'border-green-200 text-green-800',
  },
};

export function getBadgeMeta(badgeType) {
  return BADGE_CONFIG[badgeType] || {
    label: badgeType,
    emoji: '🏆',
    gradient: 'from-brand-50 to-brand-100',
    accent: 'border-brand-200 text-brand-800',
  };
}
