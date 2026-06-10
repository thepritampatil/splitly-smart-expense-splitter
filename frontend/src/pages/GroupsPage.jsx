import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useGroupStore } from '../store';
import { EmptyState, SkeletonCard } from '../components/ui';
import { GroupCard, GroupsToolbar } from '../components/groups';
import CreateGroupModal from '../components/modals/CreateGroupModal';
import { PageContainer } from '../components/shell';
import PageTitle from '../components/ui/PageTitle';
import { StaggerGrid } from '../components/motion';

export default function GroupsPage() {
  const { groups, loading, fetchGroups } = useGroupStore();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [viewMode, setViewMode] = useState('grid');
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => { fetchGroups(); }, []);

  const filtered = groups.filter((g) => {
    const groupType = g.type || g.groupType;
    const matchSearch =
      g.groupName.toLowerCase().includes(search.toLowerCase()) ||
      g.description?.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'ALL' || groupType === filter;
    return matchSearch && matchFilter;
  });

  return (
    <PageContainer maxWidth="5xl">
      <div className="page-hero mb-6">
        <PageTitle
          title="My Groups"
          subtitle={`${groups.length} space${groups.length !== 1 ? 's' : ''} for shared expenses`}
          emoji="👥"
          gradient
          action={
            <button
              type="button"
              onClick={() => setShowCreate(true)}
              className="btn-primary text-sm touch-manipulation"
            >
              <Plus size={16} /> New Group
            </button>
          }
        />
      </div>

      <GroupsToolbar
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={setFilter}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        resultCount={filtered.length}
      />

      {loading ? (
        <div className={viewMode === 'grid' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-3'}>
          {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonCard key={i} lines={3} />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          emoji={search || filter !== 'ALL' ? '🔍' : '🏠'}
          title={search || filter !== 'ALL' ? 'No groups found' : 'No groups yet'}
          description={
            search
              ? `No groups match "${search}"`
              : filter !== 'ALL'
                ? 'Try a different category filter'
                : 'Create a hostel, trip, or flatmate space to start splitting expenses.'
          }
          action={
            !search && filter === 'ALL' && (
              <button type="button" onClick={() => setShowCreate(true)} className="btn-primary text-sm">
                <Plus size={15} /> Create first group
              </button>
            )
          }
        />
      ) : (
        <StaggerGrid
          className={
            viewMode === 'grid'
              ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
              : 'flex flex-col gap-3'
          }
        >
          {filtered.map((g) => (
            <GroupCard key={g.id} group={g} viewMode={viewMode} />
          ))}
        </StaggerGrid>
      )}

      <AnimatePresence>
        {showCreate && <CreateGroupModal onClose={() => setShowCreate(false)} />}
      </AnimatePresence>
    </PageContainer>
  );
}
