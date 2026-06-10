import { useEffect, useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Sparkles } from 'lucide-react';
import {
  useGroupStore, useSettlementStore, useAuthStore, useGamificationStore,
} from '../store';
import { EmptyState, SkeletonList, Card, SectionHeader } from '../components/ui';
import { SettlementCard, OptimizedSettlementCard } from '../components/domain';
import {
  OptimizationCompareCard,
  SettlementSuccessCelebration,
  SettlementGamificationAside,
  PendingConfirmAlert,
  SettlementsFilters,
  SettlementsGlobalStats,
} from '../components/settlements';
import { PageContainer } from '../components/shell';
import PageTitle from '../components/ui/PageTitle';
import { StaggerGrid } from '../components/motion';
import { fadeUpItem } from '../lib/motion';
import {
  filterSettlements, sortSettlements, partitionSettlements,
} from '../lib/settlementFilters';

export default function SettlementsPage() {
  const { groups, fetchGroups } = useGroupStore();
  const {
    optimizedDebts, optimizationSummary,
    fetchMySettlements, fetchGroupOptimization, clearGroupOptimization,
    confirmPayment, declinePayment, initiatePayment,
    loading: storeLoading,
  } = useSettlementStore();
  const { user } = useAuthStore();
  const { summary, loading: gamificationLoading, fetchMySummary } = useGamificationStore();

  const [allSettlements, setAllSettlements] = useState([]);
  const [listLoading, setListLoading] = useState(true);
  const [groupFilter, setGroupFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [celebrating, setCelebrating] = useState(false);

  const loadGlobalSettlements = useCallback(async () => {
    setListLoading(true);
    const data = await fetchMySettlements({ limit: 100 });
    setAllSettlements(data);
    setListLoading(false);
  }, [fetchMySettlements]);

  useEffect(() => {
    fetchGroups();
    fetchMySummary();
    loadGlobalSettlements();
  }, []);

  const groupId = groupFilter ? parseInt(groupFilter, 10) : null;

  useEffect(() => {
    if (groupId) {
      fetchGroupOptimization(groupId);
    } else {
      clearGroupOptimization();
    }
  }, [groupId]);

  const filtered = useMemo(() => {
    const filteredList = filterSettlements(allSettlements, {
      groupId: groupFilter || null,
      status: statusFilter,
      search,
    });
    return sortSettlements(filteredList, sortBy);
  }, [allSettlements, groupFilter, statusFilter, search, sortBy]);

  const globalStats = useMemo(() => {
    const scoped = groupFilter
      ? allSettlements.filter((s) => String(s.groupId) === String(groupFilter))
      : allSettlements;
    return {
      pending: scoped.filter((s) => s.status === 'PENDING').length,
      processing: scoped.filter((s) => s.status === 'PROCESSING').length,
      completed: scoped.filter((s) => s.status === 'COMPLETED').length,
      awaitingConfirm: scoped.filter(
        (s) => s.status === 'PROCESSING' && s.receiver?.id === user?.id,
      ).length,
    };
  }, [allSettlements, groupFilter, user?.id]);

  const { pending, completed } = useMemo(
    () => partitionSettlements(filtered),
    [filtered],
  );

  const myDebts = optimizedDebts.filter((d) => d.fromUserId === user?.id);
  const pendingConfirm = allSettlements.filter(
    (s) => s.status === 'PROCESSING' && s.receiver?.id === user?.id
      && (!groupFilter || String(s.groupId) === String(groupFilter)),
  );

  const showGroupName = !groupFilter && groups.length > 1;

  const handleConfirm = useCallback(async (settlementId) => {
    const record = allSettlements.find((s) => s.id === settlementId);
    const gId = record?.groupId ?? groupId;
    if (!gId) return;
    const result = await confirmPayment(settlementId, gId);
    if (result) {
      setCelebrating(true);
      setAllSettlements((prev) => prev.map((s) => (s.id === settlementId ? result : s)));
      await fetchMySummary();
      if (groupId) fetchGroupOptimization(groupId);
    }
  }, [allSettlements, groupId, confirmPayment, fetchMySummary, fetchGroupOptimization]);

  const handleDecline = useCallback(async (settlementId) => {
    const result = await declinePayment(settlementId);
    if (result) {
      setAllSettlements((prev) => prev.map((s) => (s.id === settlementId ? result : s)));
    }
  }, [declinePayment]);

  const handlePay = useCallback(async (debt) => {
    const gId = groupId;
    if (!gId) return;
    const result = await initiatePayment({
      receiverId: debt.toUserId,
      amount: debt.amount,
      groupId: gId,
    });
    if (result) {
      setAllSettlements((prev) => [result, ...prev]);
      fetchGroupOptimization(gId);
    }
  }, [groupId, initiatePayment, fetchGroupOptimization]);

  const loading = listLoading || (storeLoading && !!groupId);

  const renderList = (items) => (
    <StaggerGrid className="space-y-3">
      {items.map((s) => (
        <motion.div key={s.id} variants={fadeUpItem} layout>
          <SettlementCard
            settlement={s}
            currentUserId={user?.id}
            onConfirm={handleConfirm}
            onDecline={handleDecline}
            showGroupName={showGroupName}
          />
        </motion.div>
      ))}
    </StaggerGrid>
  );

  return (
    <PageContainer maxWidth="6xl">
      <SettlementSuccessCelebration
        show={celebrating}
        onDone={() => setCelebrating(false)}
      />

      <div className="page-hero mb-6">
        <PageTitle
          title="Settlements"
          subtitle="All payments across your groups — filter, search, and settle up"
          emoji="💸"
          gradient
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <SettlementsGlobalStats
            pendingCount={globalStats.pending}
            processingCount={globalStats.processing}
            completedCount={globalStats.completed}
            awaitingConfirm={globalStats.awaitingConfirm}
            loading={listLoading}
          />

          <SettlementsFilters
            groups={groups}
            selectedGroup={groupFilter}
            onGroupChange={setGroupFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            search={search}
            onSearchChange={setSearch}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          <PendingConfirmAlert count={pendingConfirm.length} />

          {groupId && (
            <>
              <OptimizationCompareCard summary={optimizationSummary} loading={loading} />

              {myDebts.length > 0 && (
                <Card>
                  <SectionHeader
                    title="Your payments to make"
                    subtitle={groups.find((g) => g.id === groupId)?.groupName || 'This group'}
                  />
                  <div className="space-y-2">
                    {myDebts.map((d, i) => (
                      <OptimizedSettlementCard
                        key={`${d.fromUserId}-${d.toUserId}-${i}`}
                        debt={d}
                        currentUserId={user?.id}
                        onPay={handlePay}
                      />
                    ))}
                  </div>
                </Card>
              )}

              {optimizedDebts.length > 0 && myDebts.length === 0 && !optimizationSummary?.allSettled && (
                <Card className="border-success/30 bg-success-light/50 dark:bg-success-light/10">
                  <p className="text-sm font-medium text-emerald-800 dark:text-success">
                    ✓ You have no outstanding optimized payments in this group
                  </p>
                </Card>
              )}

              {optimizationSummary?.allSettled && (
                <Card className="border-success/30 bg-success-light/40 dark:bg-success-light/10 text-center p-4">
                  <p className="text-sm font-bold text-emerald-800 dark:text-success">✓ All Settled Up</p>
                  <p className="mt-1 text-xs text-emerald-700/95 dark:text-success/80">
                    No pending payments. All expenses have been successfully settled.
                  </p>
                </Card>
              )}

              {!optimizedDebts.length && !optimizationSummary?.allSettled && !loading && (
                <p className="text-center text-xs text-ink-muted">
                  Select a group with balances to see optimized payment paths
                </p>
              )}
            </>
          )}

          {!groupId && groups.length > 0 && (
            <Card className="border-brand-100 bg-brand-50/40 dark:border-brand-500/20 dark:bg-brand-500/10">
              <p className="text-sm text-ink-secondary">
                <Sparkles size={14} className="mr-1 inline text-brand-600" />
                Pick a group above to view smart debt optimization and pay optimized amounts.
              </p>
            </Card>
          )}

          {loading ? (
            <SkeletonList count={4} />
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={Wallet}
              title={
                (statusFilter === 'PENDING' || statusFilter === 'PROCESSING') && !search
                  ? "✓ All Settled Up"
                  : "No settlements found"
              }
              description={
                search
                  ? 'Try a different search or clear filters'
                  : (statusFilter === 'PENDING' || statusFilter === 'PROCESSING') && !search
                    ? 'No pending payments. All expenses have been successfully settled.'
                    : statusFilter !== 'ALL'
                      ? `No ${statusFilter.toLowerCase()} settlements`
                      : 'Settlements will appear here when you or others mark payments'
              }
            />
          ) : statusFilter === 'ALL' ? (
            <div className="space-y-8">
              {pending.length > 0 && (
                <section>
                  <SectionHeader
                    title="Pending & processing"
                    subtitle={`${pending.length} settlement${pending.length !== 1 ? 's' : ''}`}
                  />
                  {renderList(pending)}
                </section>
              )}
              {completed.length > 0 && (
                <section>
                  <SectionHeader
                    title="Completed"
                    subtitle={`${completed.length} settlement${completed.length !== 1 ? 's' : ''}`}
                  />
                  {renderList(completed)}
                </section>
              )}
            </div>
          ) : (
            <section>
              <SectionHeader
                title={`${statusFilter.charAt(0) + statusFilter.slice(1).toLowerCase()} settlements`}
                subtitle={`${filtered.length} record${filtered.length !== 1 ? 's' : ''}`}
              />
              {renderList(filtered)}
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <SettlementGamificationAside summary={summary} loading={gamificationLoading} />
        </aside>
      </div>
    </PageContainer>
  );
}
