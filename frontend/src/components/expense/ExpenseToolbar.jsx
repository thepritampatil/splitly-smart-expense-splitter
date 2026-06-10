import { Search, LayoutGrid, Table2 } from 'lucide-react';
import { CATEGORY_CONFIG } from '../ui';

const CATEGORIES = ['ALL', ...Object.keys(CATEGORY_CONFIG)];

export default function ExpenseToolbar({
  search,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  viewMode,
  onViewModeChange,
  totalCount,
  filteredCount,
}) {
  return (
    <div className="mb-4 space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search expenses…"
            className="input-field pl-10 text-sm"
            aria-label="Search expenses"
          />
        </div>
        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <span className="text-xs text-ink-muted sm:hidden">
            {filteredCount} of {totalCount}
          </span>
          <div className="flex rounded-xl border border-line bg-surface p-1 shadow-sm">
            <button
              type="button"
              onClick={() => onViewModeChange('cards')}
              aria-label="Card view"
              aria-pressed={viewMode === 'cards'}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors touch-manipulation
                ${viewMode === 'cards' ? 'bg-brand-50 text-brand-600' : 'text-ink-muted'}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('table')}
              aria-label="Table view"
              aria-pressed={viewMode === 'table'}
              className={`hidden h-9 w-9 items-center justify-center rounded-lg transition-colors touch-manipulation sm:flex
                ${viewMode === 'table' ? 'bg-brand-50 text-brand-600' : 'text-ink-muted'}`}
            >
              <Table2 size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {CATEGORIES.map((cat) => {
          const config = CATEGORY_CONFIG[cat];
          const active = categoryFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryFilterChange(cat)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-all touch-manipulation
                ${active
                  ? 'border-brand-300 bg-brand-50 text-brand-700'
                  : 'border-line bg-surface text-ink-secondary hover:border-brand-200'}`}
            >
              {config ? `${config.emoji} ${config.label}` : 'All'}
            </button>
          );
        })}
      </div>
      <p className="hidden text-xs text-ink-muted sm:block">
        Showing {filteredCount} of {totalCount} expenses
      </p>
    </div>
  );
}
