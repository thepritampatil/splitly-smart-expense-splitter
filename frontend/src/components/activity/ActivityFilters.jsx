import { motion } from 'framer-motion';
import { ACTIVITY_FILTERS } from '../../lib/activityFilters';

export default function ActivityFilters({ active, onChange, counts = {} }) {
  return (
    <div className="mb-5 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {ACTIVITY_FILTERS.map(({ id, label }) => {
        const selected = active === id;
        return (
          <motion.button
            key={id}
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onChange(id)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all touch-manipulation
              ${selected
                ? 'border-brand-300 bg-brand-50 text-brand-700 shadow-sm dark:border-brand-500/40 dark:bg-brand-500/15 dark:text-brand-300'
                : 'border-line bg-surface text-ink-secondary hover:border-brand-200 dark:hover:border-brand-500/30'}`}
          >
            {label}
            {counts[id] != null && (
              <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${selected ? 'bg-brand-100' : 'bg-canvas'}`}>
                {counts[id]}
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
