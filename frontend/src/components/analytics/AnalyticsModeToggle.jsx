import { motion } from 'framer-motion';
import { Globe, Users } from 'lucide-react';

const MODES = [
  { id: 'overall', label: 'Overall', icon: Globe, description: 'All groups' },
  { id: 'group', label: 'Group', icon: Users, description: 'Single group' },
];

export default function AnalyticsModeToggle({ mode, onModeChange }) {
  return (
    <div
      className="inline-flex rounded-xl border border-line bg-canvas/80 p-1"
      role="tablist"
      aria-label="Analytics scope"
    >
      {MODES.map(({ id, label, icon: Icon }) => {
        const active = mode === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onModeChange(id)}
            className={`relative flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors touch-manipulation
              ${active ? 'text-brand-700 dark:text-brand-300' : 'text-ink-secondary hover:text-ink'}`}
          >
            {active && (
              <motion.span
                layoutId="analytics-mode-indicator"
                className="absolute inset-0 rounded-lg border border-brand-200 bg-surface shadow-sm dark:border-brand-500/30"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <Icon size={16} className="relative z-10" />
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
