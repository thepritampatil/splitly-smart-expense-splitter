import { useEffect, useState, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useActivityStore, useGroupStore } from '../store';
import { EmptyState } from '../components/ui';
import { PageContainer } from '../components/shell';
import PageTitle from '../components/ui/PageTitle';
import { ActivityTimeline } from '../components/domain';
import { ActivityFilters, ActivityStatsBar, ActivityToolbar } from '../components/activity';
import {
  applyActivityFilters,
  countByFilter,
  filterByGroup,
  getUniqueGroups,
} from '../lib/activityFilters';

export default function ActivityPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { activities, loading, fetchMyActivities } = useActivityStore();
  const { groups, fetchGroups } = useGroupStore();

  const [typeFilter, setTypeFilter] = useState('ALL');
  const [groupFilter, setGroupFilter] = useState(searchParams.get('group') || '');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchMyActivities();
    fetchGroups();
  }, []);

  useEffect(() => {
    setGroupFilter(searchParams.get('group') || '');
  }, [searchParams]);

  const groupOptions = useMemo(() => {
    const fromActivities = getUniqueGroups(activities);
    const fromStore = groups.map((g) => ({ id: g.id, name: g.groupName }));
    const map = new Map();
    [...fromStore, ...fromActivities].forEach((g) => {
      map.set(String(g.id), { id: g.id, name: g.name });
    });
    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [activities, groups]);

  const scopedByGroup = useMemo(
    () => filterByGroup(activities, groupFilter),
    [activities, groupFilter],
  );

  const counts = useMemo(() => countByFilter(scopedByGroup), [scopedByGroup]);

  const filtered = useMemo(
    () => applyActivityFilters(activities, {
      typeFilter,
      groupId: groupFilter,
      search,
    }),
    [activities, typeFilter, groupFilter, search],
  );

  const handleGroupChange = useCallback((gid) => {
    setGroupFilter(gid);
    if (gid) setSearchParams({ group: gid });
    else setSearchParams({});
  }, [setSearchParams]);

  const clearFilters = () => {
    setTypeFilter('ALL');
    setGroupFilter('');
    setSearch('');
    setSearchParams({});
  };

  const hasActiveFilters = typeFilter !== 'ALL' || groupFilter || search.trim();

  return (
    <PageContainer maxWidth="4xl">
      <div className="page-hero mb-6">
        <PageTitle
          title="Activity feed"
          subtitle="Global timeline — expenses, settlements, and group events"
          emoji="⚡"
          gradient
        />
      </div>

      {!loading && activities.length > 0 && (
        <>
          <ActivityStatsBar counts={counts} />
          <ActivityToolbar
            groups={groupOptions}
            groupId={groupFilter}
            onGroupChange={handleGroupChange}
            search={search}
            onSearchChange={setSearch}
          />
          <ActivityFilters active={typeFilter} onChange={setTypeFilter} counts={counts} />
        </>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="skeleton h-20 rounded-2xl" />
          ))}
        </div>
      ) : activities.length === 0 ? (
        <EmptyState
          emoji="⚡"
          title="No activity yet"
          description="Join a group and add expenses — your feed will come alive here."
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          emoji="🔍"
          title="No matching activity"
          description={
            search
              ? 'Try different keywords or clear your search'
              : 'Try another filter or view all activity'
          }
          action={
            hasActiveFilters ? (
              <button type="button" onClick={clearFilters} className="btn-secondary text-sm">
                Clear all filters
              </button>
            ) : (
              <button type="button" onClick={() => setTypeFilter('ALL')} className="btn-secondary text-sm">
                Show all activity
              </button>
            )
          }
        />
      ) : (
        <>
          {hasActiveFilters && (
            <p className="mb-4 text-xs text-ink-muted">
              Showing {filtered.length} of {scopedByGroup.length} events
              {groupFilter ? ' in selected group' : ''}
            </p>
          )}
          <ActivityTimeline activities={filtered} showGroup={!groupFilter} />
        </>
      )}
    </PageContainer>
  );
}
