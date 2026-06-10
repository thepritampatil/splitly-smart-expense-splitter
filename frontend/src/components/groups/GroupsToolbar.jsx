import { motion } from 'framer-motion';
import { Search, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import { GROUP_TYPE_CONFIG } from '../ui';

export default function GroupsToolbar({
  search,
  onSearchChange,
  filter,
  onFilterChange,
  viewMode,
  onViewModeChange,
  resultCount,
}) {
  const filterTypes = ['ALL', ...Object.keys(GROUP_TYPE_CONFIG)];

  return (
    <div className="mb-6 space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search groups by name or description…"
            className="input-field pl-10 text-sm"
            aria-label="Search groups"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-xl border border-line bg-surface p-1 shadow-sm">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors touch-manipulation
                ${viewMode === 'grid' ? 'bg-brand-50 text-brand-600' : 'text-ink-muted hover:text-ink'}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors touch-manipulation
                ${viewMode === 'list' ? 'bg-brand-50 text-brand-600' : 'text-ink-muted hover:text-ink'}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <SlidersHorizontal size={14} className="shrink-0 text-ink-muted" />
        <div className="flex flex-1 gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {filterTypes.map((type) => {
            const config = GROUP_TYPE_CONFIG[type];
            const active = filter === type;
            return (
              <motion.button
                key={type}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => onFilterChange(type)}
                className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-all touch-manipulation
                  ${active
                    ? 'border-brand-300 bg-brand-50 text-brand-700 shadow-sm'
                    : 'border-line bg-surface text-ink-secondary hover:border-brand-200 hover:text-ink'}`}
              >
                {config ? `${config.emoji} ${config.label}` : 'All groups'}
              </motion.button>
            );
          })}
        </div>
        <span className="hidden shrink-0 text-xs text-ink-muted sm:inline">
          {resultCount} result{resultCount !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  );
}
