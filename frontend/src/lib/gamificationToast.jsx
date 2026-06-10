import toast from 'react-hot-toast';
import { getBadgeMeta } from './badgeConfig';

export function showBadgeUnlockToast(badgeType) {
  const meta = getBadgeMeta(badgeType);
  toast.custom(
    (t) => (
      <div
        className={`flex items-center gap-3 rounded-xl border border-brand-200 bg-surface px-4 py-3 shadow-card
          ${t.visible ? 'animate-in' : ''}`}
        style={{ maxWidth: 320 }}
      >
        <span className="text-2xl">{meta.emoji}</span>
        <div>
          <p className="text-xs font-medium text-brand-600">Badge unlocked</p>
          <p className="text-sm font-semibold text-ink">{meta.label}</p>
        </div>
      </div>
    ),
    { duration: 4000, position: 'top-right' }
  );
}

export function showStreakToast(streakCount) {
  toast(`🔥 ${streakCount}-day settlement streak!`, { icon: '🔥' });
}

export function showTrustScoreToast(score) {
  toast(`💎 Trust score: ${Math.round(score)}`, { icon: '💎' });
}
