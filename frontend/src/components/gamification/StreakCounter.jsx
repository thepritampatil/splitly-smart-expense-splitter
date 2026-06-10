import AnimatedNumber from '../motion/AnimatedNumber';

export default function StreakCounter({ count = 0, label = 'day streak', subLabel }) {
  return (
    <div className="text-center">
      <p className="font-display text-3xl font-bold text-amber-600">
        <AnimatedNumber value={count} />
      </p>
      <p className="text-xs font-medium text-ink-secondary">{label}</p>
      {subLabel && <p className="mt-0.5 text-[10px] text-ink-muted">{subLabel}</p>}
    </div>
  );
}
