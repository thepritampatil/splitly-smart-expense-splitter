import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MOBILE_NAV_ITEMS, isNavActive } from '../../config/navConfig';

export default function MobileBottomNav({ onAddExpense, onOpenMore }) {
  const location = useLocation();

  const isActive = (to) => (to ? isNavActive(location.pathname, to) : false);

  return (
    <nav
      className="bottom-nav fixed bottom-0 left-0 right-0 z-30 lg:hidden"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1">
        {MOBILE_NAV_ITEMS.map((item) => {
          const Icon = item.icon;

          if (item.action === 'expense') {
            return (
              <button
                key={item.id}
                type="button"
                onClick={onAddExpense}
                aria-label="Add expense"
                className="relative -mt-5 flex min-h-[52px] min-w-[64px] flex-1 flex-col items-center justify-center touch-manipulation"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-primary text-white shadow-[var(--shadow-glow-brand)]">
                  <Icon size={22} strokeWidth={2.25} />
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-brand-600 dark:text-brand-400">
                  {item.label}
                </span>
              </button>
            );
          }

          if (item.action === 'more') {
            return (
              <button
                key={item.id}
                type="button"
                onClick={onOpenMore}
                aria-label="More options"
                className="relative flex min-h-[52px] min-w-[64px] flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium text-ink-muted touch-manipulation active:text-ink-secondary"
              >
                <Icon size={22} strokeWidth={1.75} />
                <span>{item.label}</span>
              </button>
            );
          }

          const active = isActive(item.to);
          return (
            <NavLink
              key={item.id}
              to={item.to}
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              className={`relative flex min-h-[52px] min-w-[64px] flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium transition-colors touch-manipulation
                ${active ? 'text-brand-600 dark:text-brand-400' : 'text-ink-muted active:text-ink-secondary'}`}
            >
              {active && (
                <motion.span
                  layoutId="bottom-nav-indicator"
                  className="absolute inset-x-2 top-1 h-0.5 rounded-full bg-brand-500"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon size={22} strokeWidth={active ? 2.25 : 1.75} className="relative z-10" />
              <span className="relative z-10">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
