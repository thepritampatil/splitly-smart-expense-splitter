import { Users, Search, ArrowUpDown } from 'lucide-react';
import { SETTLEMENT_SORT_OPTIONS } from '../../lib/settlementFilters';

const STATUS_OPTIONS = [
  { value: 'ALL', label: 'All' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'PROCESSING', label: 'Sent' },
  { value: 'COMPLETED', label: 'Completed' },
];

export default function SettlementsFilters({
  groups = [],
  selectedGroup,
  onGroupChange,
  statusFilter,
  onStatusChange,
  search = '',
  onSearchChange,
  sortBy = 'newest',
  onSortChange,
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="relative min-w-[140px] flex-1 sm:max-w-[200px]">
          <Users size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <select
            value={selectedGroup}
            onChange={(e) => onGroupChange(e.target.value)}
            className="input-field pl-9 text-sm"
            aria-label="Filter by group"
          >
            <option value="">All groups</option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>{g.groupName}</option>
            ))}
          </select>
        </div>

        <div className="relative min-w-[140px] flex-1 sm:max-w-[220px]">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search name or group…"
            className="input-field pl-9 text-sm"
            aria-label="Search settlements"
          />
        </div>

        <div className="relative min-w-[140px] sm:max-w-[180px]">
          <ArrowUpDown size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="input-field pl-9 text-sm"
            aria-label="Sort settlements"
          >
            {SETTLEMENT_SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
        {STATUS_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => onStatusChange(value)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-all touch-manipulation
              ${statusFilter === value
                ? 'border-brand-300 bg-brand-50 text-brand-700 shadow-sm dark:border-brand-500/40 dark:bg-brand-500/15 dark:text-brand-300'
                : 'border-line bg-surface text-ink-secondary hover:border-brand-200 dark:hover:border-brand-500/30'}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
