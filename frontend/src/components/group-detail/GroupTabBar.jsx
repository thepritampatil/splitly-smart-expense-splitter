import { motion } from 'framer-motion';

export default function GroupTabBar({ tabs, activeTab, onTabChange }) {
  return (
    <div className="mb-5 flex gap-1 overflow-x-auto rounded-2xl border border-line bg-canvas/80 p-1 scrollbar-hide snap-x snap-mandatory">
      {tabs.map((t) => {
        const Icon = t.icon;
        const active = activeTab === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onTabChange(t.id)}
            className={`relative flex min-h-[44px] min-w-[88px] flex-1 snap-start items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-medium whitespace-nowrap transition-all touch-manipulation
              ${active ? 'text-brand-700' : 'text-ink-muted hover:text-ink-secondary'}`}
          >
            {active && (
              <motion.span
                layoutId="group-tab-indicator"
                className="absolute inset-0 rounded-xl border border-brand-200 bg-surface shadow-sm"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <Icon size={14} className="relative z-10" />
            <span className="relative z-10">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
