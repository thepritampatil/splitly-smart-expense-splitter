import { Users, Receipt, Clock } from 'lucide-react';
import { Card, SectionHeader } from '../ui';
import { FinancialMetricCards } from '../financial';
import { useFinancialSummary } from '../../hooks/useFinancialSummary';
import {
  BalanceCard, OptimizationSummaryBanner, OptimizedSettlementCard, MemberRail,
} from '../domain';
import { ActivityHeatWidget, LeaderboardCard } from '../gamification';

export default function GroupOverviewTab({
  group,
  balances = [],
  optimizedDebts = [],
  optimizationSummary,
  insights,
  heatmap,
  leaderboard,
  gamificationLoading,
  isAdmin,
  currentUserId,
  myNet,
  onInvite,
  onRemoveMember,
  onPayDebt,
  onGoSettlements,
  onGoBalances,
  pendingSettlements = 0,
  expenseCount = 0,
}) {
  const totalSpend = Number(group?.totalExpenses || 0);
  const members = group?.members?.filter((m) => m.status === 'ACCEPTED' || !m.status) || [];
  const { summary: groupFinancial, loading: financialLoading } = useFinancialSummary(group?.id);

  return (
    <div className="space-y-5">
      <FinancialMetricCards summary={groupFinancial} loading={financialLoading} />
      {groupFinancial && Number(groupFinancial.toReceive) === 0 && Number(groupFinancial.iOwe) === 0 && !financialLoading && (
        <div className="rounded-2xl border border-success/30 bg-success-light/40 p-4 text-center dark:bg-success-light/10">
          <p className="text-sm font-bold text-emerald-800 dark:text-success flex items-center justify-center gap-1.5">
            ✓ All Settled Up
          </p>
          <p className="mt-1 text-xs text-emerald-700/90 dark:text-success/80">
            No pending payments. All expenses have been successfully settled.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card className="!p-4" padding={false}>
          <div className="flex items-center gap-2 text-ink-muted">
            <Receipt size={14} /> <span className="text-[10px] font-medium uppercase tracking-wide">Group spend</span>
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-ink">₹{totalSpend.toLocaleString('en-IN')}</p>
        </Card>
        <Card className="!p-4" padding={false}>
          <div className="flex items-center gap-2 text-ink-muted">
            <Users size={14} /> <span className="text-[10px] font-medium uppercase tracking-wide">Members</span>
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-ink">{members.length}</p>
        </Card>
        <Card className="!p-4" padding={false}>
          <div className="flex items-center gap-2 text-ink-muted">
            <Receipt size={14} /> <span className="text-[10px] font-medium uppercase tracking-wide">Expenses</span>
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-ink">{expenseCount}</p>
        </Card>
        <Card className="!p-4" padding={false}>
          <div className="flex items-center gap-2 text-ink-muted">
            <Clock size={14} /> <span className="text-[10px] font-medium uppercase tracking-wide">Pending</span>
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-ink">{pendingSettlements}</p>
          {pendingSettlements > 0 && (
            <button type="button" onClick={onGoSettlements} className="mt-1 text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400">
              Settle up →
            </button>
          )}
        </Card>
      </div>

      {insights?.headline && (
        <Card>
          <p className="text-sm font-medium text-ink">{insights.headline}</p>
          <p className="mt-1 text-xs text-ink-secondary">
            {insights.weeklyExpenses} expenses · {insights.weeklySettlements} settlements this week
          </p>
        </Card>
      )}

      <Card>
        <SectionHeader title="Smart debt optimization" subtitle="Fewer payments to settle everyone" />
        <OptimizationSummaryBanner summary={optimizationSummary} />
        {optimizedDebts.length > 0 ? (
          <div className="space-y-2">
            {optimizedDebts.slice(0, 3).map((d, i) => (
              <OptimizedSettlementCard
                key={`${d.fromUserId}-${d.toUserId}-${i}`}
                debt={d}
                currentUserId={currentUserId}
                onPay={onPayDebt}
              />
            ))}
            {optimizedDebts.length > 3 && (
              <button type="button" onClick={onGoSettlements} className="btn-ghost w-full justify-center text-xs">
                View all {optimizedDebts.length} optimized payments
              </button>
            )}
          </div>
        ) : optimizationSummary?.allSettled ? null : (
          <p className="text-center text-xs text-ink-muted py-2">Add expenses to see optimized settlement paths</p>
        )}
      </Card>

      <Card>
        <SectionHeader title="Balance summary" actionLabel="All balances" onAction={onGoBalances} />
        {balances.length === 0 ? (
          <p className="py-6 text-center text-xs text-ink-muted">No balances yet — add an expense to get started</p>
        ) : (
          <div className="space-y-2">
            {balances.slice(0, 4).map((b) => (
              <BalanceCard key={b.userId} balance={b} currentUserId={currentUserId} />
            ))}
          </div>
        )}
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <ActivityHeatWidget heatmap={heatmap} loading={gamificationLoading} />
        <LeaderboardCard entries={leaderboard} loading={gamificationLoading} />
      </div>

      <MemberRail
        members={group.members}
        groupType={group.type || group.groupType}
        isAdmin={isAdmin}
        currentUserId={currentUserId}
        onInvite={onInvite}
        onRemoveMember={onRemoveMember}
      />
    </div>
  );
}
