import { Search, Users } from 'lucide-react';

export default function ActivityToolbar({
  groups = [],
  groupId = '',
  onGroupChange,
  search = '',
  onSearchChange,
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
        />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search activity, groups, or people…"
          className="input-field w-full pl-10 text-sm"
          aria-label="Search activity feed"
        />
      </div>

      <div className="relative min-w-[160px] sm:max-w-[220px]">
        <Users
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
        />
        <select
          value={groupId}
          onChange={(e) => onGroupChange(e.target.value)}
          className="input-field w-full pl-10 text-sm"
          aria-label="Filter by group"
        >
          <option value="">All groups</option>
          {groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
