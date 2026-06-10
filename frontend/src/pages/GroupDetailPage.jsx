import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Receipt, Wallet, BarChart2, MessageSquare, TrendingUp, TrendingDown, LayoutDashboard,
} from 'lucide-react';
import {
  useGroupStore, useExpenseStore, useSettlementStore,
  useActivityStore, useAuthStore, useGamificationStore,
} from '../store';
import { GroupActivityBanner } from '../components/gamification';
import {
  EmptyState, SkeletonList, Section, ConfirmDialog,
} from '../components/ui';
import AddExpenseModal from '../components/modals/AddExpenseModal';
import CreateGroupModal from '../components/modals/CreateGroupModal';
import InviteMemberModal from '../components/modals/InviteMemberModal';
import { PageContainer } from '../components/shell';
import { GroupTabBar, GroupOverviewTab } from '../components/group-detail';
import {
  GroupHeader, BalanceCard, SettlementCard,
  MemberRail, GroupDiscussion, ActivityTimeline,
  OptimizationSummaryBanner, OptimizedSettlementCard,
} from '../components/domain';
import { ExpenseListPanel } from '../components/expense';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'expenses', label: 'Expenses', icon: Receipt },
  { id: 'balances', label: 'Balances', icon: Wallet },
  { id: 'settlements', label: 'Settlements', icon: TrendingUp },
  { id: 'discussion', label: 'Discussion', icon: MessageSquare },
  { id: 'activity', label: 'Activity', icon: BarChart2 },
];

function GroupActivityTab({ groupId }) {
  const { groupActivities, fetchGroupActivities } = useActivityStore();
  useEffect(() => { fetchGroupActivities(groupId); }, [groupId]);

  if (groupActivities.length === 0) {
    return (
      <EmptyState
        emoji="📋"
        title="No activity yet"
        description="Expenses, payments, and joins will show up in this timeline."
      />
    );
  }

  return <ActivityTimeline activities={groupActivities} showGroup={false} />;
}

export default function GroupDetailPage() {
  const { id } = useParams();
  const groupId = parseInt(id, 10);
  const { currentGroup, loading: groupLoading, fetchGroup, removeMember } = useGroupStore();
  const { expenses, balances, loading: expLoading, fetchExpenses, fetchBalances, deleteExpense } = useExpenseStore();
  const {
    settlements, optimizedDebts, optimizationSummary, loading: settlLoading,
    fetchSettlements, initiatePayment, confirmPayment, declinePayment,
  } = useSettlementStore();
  const { user } = useAuthStore();
  const {
    groupInsights, groupHeatmap, groupLeaderboard, groupLoading: gamificationLoading,
    fetchGroupGamification,
  } = useGamificationStore();

  const [tab, setTab] = useState('overview');
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [showEditGroup, setShowEditGroup] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [editExpense, setEditExpense] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [removeMemberTarget, setRemoveMemberTarget] = useState(null);

  useEffect(() => {
    if (id) {
      fetchGroup(groupId);
      fetchExpenses(groupId);
      fetchBalances(groupId);
      fetchSettlements(groupId);
      fetchGroupGamification(groupId);
    }
  }, [id]);

  const group = currentGroup;
  const isAdmin = group?.members?.find((m) => m.user?.id === user?.id)?.role === 'ADMIN';
  const myBalance = balances.find((b) => b.userId === user?.id);
  const myNet = Number(myBalance?.netBalance || 0);

  const handleDeleteExpense = async () => {
    if (deleteTarget) {
      await deleteExpense(deleteTarget.id, groupId);
      setDeleteTarget(null);
      fetchBalances(groupId);
      fetchSettlements(groupId);
    }
  };

  const handlePayDebt = async (debt) => {
    await initiatePayment({ receiverId: debt.toUserId, amount: debt.amount, groupId });
    fetchSettlements(groupId);
  };

  const handleConfirm = async (settlementId) => {
    await confirmPayment(settlementId, groupId);
    fetchBalances(groupId);
  };

  const handleDecline = async (settlementId) => {
    await declinePayment(settlementId);
    fetchSettlements(groupId);
  };

  if (groupLoading && !group) {
    return (
      <PageContainer maxWidth="5xl">
        <div className="skeleton mb-4 h-32 rounded-2xl" />
        <SkeletonList count={3} />
      </PageContainer>
    );
  }

  if (!group) {
    return (
      <PageContainer maxWidth="5xl" className="text-center text-ink-secondary">
        Group not found.
      </PageContainer>
    );
  }

  return (
    <PageContainer maxWidth="5xl" className="!px-4 sm:!px-6">
      <GroupActivityBanner
        insights={groupInsights[groupId]}
        loading={gamificationLoading}
      />

      <GroupHeader
        group={group}
        isAdmin={isAdmin}
        onAddExpense={() => setShowAddExpense(true)}
        onInvite={() => setShowInvite(true)}
        onEdit={() => setShowEditGroup(true)}
      />

      {myNet !== 0 && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-4 flex items-center justify-between rounded-xl border p-3
            ${myNet > 0
              ? 'border-success/30 bg-success-light'
              : 'border-danger/30 bg-danger-light'}`}
        >
          <div className="flex items-center gap-2">
            {myNet > 0 ? (
              <TrendingUp size={16} className="text-success" />
            ) : (
              <TrendingDown size={16} className="text-danger" />
            )}
            <span className="text-sm font-medium text-ink">
              {myNet > 0 ? 'You are owed' : 'You owe'}
              <span className={`ml-1 font-bold ${myNet > 0 ? 'text-success' : 'text-danger'}`}>
                ₹{Math.abs(myNet).toFixed(2)}
              </span>
              {' in this group'}
            </span>
          </div>
          {myNet < 0 && optimizedDebts.filter((d) => d.fromUserId === user?.id).length > 0 && (
            <button
              type="button"
              onClick={() => setTab('settlements')}
              className="text-xs font-medium text-brand-600 hover:text-brand-700"
            >
              Settle →
            </button>
          )}
        </motion.div>
      )}

      <GroupTabBar tabs={TABS} activeTab={tab} onTabChange={setTab} />

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {tab === 'overview' && (
            <GroupOverviewTab
              group={group}
              groupId={groupId}
              balances={balances}
              optimizedDebts={optimizedDebts}
              optimizationSummary={optimizationSummary}
              insights={groupInsights[groupId]}
              heatmap={groupHeatmap[groupId]}
              leaderboard={groupLeaderboard[groupId]}
              gamificationLoading={gamificationLoading}
              isAdmin={isAdmin}
              currentUserId={user?.id}
              myNet={myNet}
              onInvite={() => setShowInvite(true)}
              onRemoveMember={setRemoveMemberTarget}
              onPayDebt={handlePayDebt}
              onGoSettlements={() => setTab('settlements')}
              onGoBalances={() => setTab('balances')}
              expenseCount={expenses.length}
              pendingSettlements={settlements.filter(
                (s) => s.status === 'PENDING' || s.status === 'PROCESSING',
              ).length}
            />
          )}

          {tab === 'expenses' && (
            <ExpenseListPanel
              expenses={expenses}
              loading={expLoading}
              currentUserId={user?.id}
              onAddExpense={() => setShowAddExpense(true)}
              onEdit={(exp) => setEditExpense(exp)}
              onDelete={(exp) => setDeleteTarget(exp)}
            />
          )}

          {tab === 'balances' && (
            <div className="space-y-3">
              <Section title="Member balances">
                {balances.length === 0 ? (
                  <EmptyState icon={Wallet} title="No balances yet" description="Add expenses to see balances" />
                ) : balances.every((b) => Number(b.netBalance) === 0) ? (
                  <EmptyState
                    icon={Wallet}
                    title="✓ All Settled Up"
                    description="No pending payments. All expenses have been successfully settled."
                  />
                ) : (
                  <div className="space-y-2">
                    {balances.map((b) => (
                      <BalanceCard key={b.userId} balance={b} currentUserId={user?.id} />
                    ))}
                  </div>
                )}
              </Section>

              {(optimizationSummary || optimizedDebts.length > 0) && (
                <Section title="Smart settlements">
                  <OptimizationSummaryBanner summary={optimizationSummary} />
                  <div className="space-y-2">
                    {optimizedDebts.map((d, i) => (
                      <OptimizedSettlementCard
                        key={`${d.fromUserId}-${d.toUserId}-${i}`}
                        debt={d}
                        currentUserId={user?.id}
                        onPay={handlePayDebt}
                      />
                    ))}
                  </div>
                </Section>
              )}
            </div>
          )}

          {tab === 'settlements' && (
            <div className="space-y-3">
              {settlLoading ? (
                <SkeletonList count={3} />
              ) : settlements.length === 0 ? (
                <EmptyState
                  icon={Wallet}
                  title="No settlements yet"
                  description="Settlements appear once members start paying each other"
                />
              ) : (
                settlements.map((s) => (
                  <SettlementCard
                    key={s.id}
                    settlement={s}
                    currentUserId={user?.id}
                    onConfirm={handleConfirm}
                    onDecline={handleDecline}
                  />
                ))
              )}
            </div>
          )}

          {tab === 'discussion' && <GroupDiscussion groupId={groupId} />}

          {tab === 'activity' && <GroupActivityTab groupId={groupId} />}
        </motion.div>
      </AnimatePresence>

      {tab !== 'overview' && (
        <div className="mt-6">
          <MemberRail
            members={group.members}
            groupType={group.type || group.groupType}
            isAdmin={isAdmin}
            currentUserId={user?.id}
            onInvite={() => setShowInvite(true)}
            onRemoveMember={setRemoveMemberTarget}
          />
        </div>
      )}

      <AnimatePresence>
        {showAddExpense && (
          <AddExpenseModal
            prefillGroupId={groupId}
            onClose={() => {
              setShowAddExpense(false);
              fetchBalances(groupId);
              fetchSettlements(groupId);
            }}
          />
        )}
        {editExpense && (
          <AddExpenseModal
            editExpense={editExpense}
            onClose={() => {
              setEditExpense(null);
              fetchBalances(groupId);
            }}
          />
        )}
        {showEditGroup && (
          <CreateGroupModal editGroup={group} onClose={() => setShowEditGroup(false)} />
        )}
        {showInvite && (
          <InviteMemberModal groupId={groupId} onClose={() => setShowInvite(false)} />
        )}
      </AnimatePresence>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteExpense}
        danger
        title="Delete Expense"
        message={`Delete "${deleteTarget?.description}" (₹${Number(deleteTarget?.amount || 0).toFixed(2)})? This cannot be undone.`}
        confirmLabel="Delete"
      />

      <ConfirmDialog
        isOpen={!!removeMemberTarget}
        onClose={() => setRemoveMemberTarget(null)}
        onConfirm={async () => {
          await removeMember(groupId, removeMemberTarget.user.id);
          setRemoveMemberTarget(null);
        }}
        danger
        title="Remove Member"
        message={`Remove ${removeMemberTarget?.user?.fullName} from the group?`}
        confirmLabel="Remove"
      />
    </PageContainer>
  );
}
