import { useEffect, useMemo, useState, useCallback } from 'react';
import { useAuthStore, useGroupStore, useActivityStore, useGamificationStore } from '../store';
import { expenseAPI, settlementAPI, analyticsAPI } from '../services/api';
import { useFinancialSummary } from '../hooks/useFinancialSummary';
import { FinancialMetricCards } from '../components/financial';
import {
  DashboardHero,
  DashboardRecentExpenses,
  DashboardRecentSettlements,
  DashboardActivitySection,
  DashboardInsightsSection,
  DashboardGamificationPanel,
  DashboardGroupOverview,
} from '../components/dashboard';
import { PageContainer } from '../components/shell';
import { buildGlobalInsights } from '../lib/insights';

export default function Dashboard() {
  const { user } = useAuthStore();
  const { groups, loading: groupsLoading, fetchGroups } = useGroupStore();
  const { activities, loading: activityLoading, fetchMyActivities } = useActivityStore();
  const { summary: gamification, fetchMySummary } = useGamificationStore();
  const { summary: financial, loading: financialLoading } = useFinancialSummary();

  const [recentExpenses, setRecentExpenses] = useState([]);
  const [settlements, setSettlements] = useState([]);
  const [category, setCategory] = useState([]);
  const [listsLoading, setListsLoading] = useState(true);

  useEffect(() => {
    fetchGroups();
    fetchMyActivities();
    fetchMySummary();
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setListsLoading(true);
      try {
        const [expRes, setRes, catRes] = await Promise.all([
          expenseAPI.getMyRecent(8),
          settlementAPI.getMy({ limit: 10 }),
          analyticsAPI.getMyCategory(),
        ]);
        if (!cancelled) {
          setRecentExpenses(expRes.data || []);
          setSettlements(setRes.data || []);
          setCategory(catRes.data || []);
        }
      } catch {
        if (!cancelled) {
          setRecentExpenses([]);
          setSettlements([]);
          setCategory([]);
        }
      } finally {
        if (!cancelled) setListsLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const insights = useMemo(
    () => buildGlobalInsights({
      summary: financial,
      category,
      groups,
      settlements,
    }),
    [financial, category, groups, settlements],
  );

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const handleAddExpense = useCallback(() => {
    window.dispatchEvent(new CustomEvent('splitnest:open-expense-modal'));
  }, []);

  return (
    <PageContainer maxWidth="7xl">
      <DashboardHero
        greeting={greeting()}
        firstName={user?.fullName?.split(' ')[0] || 'there'}
        onAddExpense={handleAddExpense}
        subtitle="Your complete financial position across all groups"
      />

      <section className="mb-8" aria-label="Financial overview">
        <h2 className="mb-3 text-sm font-semibold text-ink-secondary">Financial overview</h2>
        <FinancialMetricCards summary={financial} loading={financialLoading} />
        {financial && Number(financial.toReceive) === 0 && Number(financial.iOwe) === 0 && !financialLoading && (
          <div className="mt-4 rounded-2xl border border-success/30 bg-success-light/40 p-4 text-center dark:bg-success-light/10">
            <p className="text-sm font-bold text-emerald-800 dark:text-success flex items-center justify-center gap-1.5">
              ✓ All Settled Up
            </p>
            <p className="mt-1 text-xs text-emerald-700/90 dark:text-success/80">
              No pending payments. All expenses have been successfully settled.
            </p>
          </div>
        )}
      </section>

      <div className="space-y-6">
        <DashboardRecentExpenses expenses={recentExpenses} loading={listsLoading} />
        <DashboardRecentSettlements settlements={settlements} loading={listsLoading} />
        <DashboardActivitySection activities={activities} loading={activityLoading} />
        <DashboardInsightsSection insights={insights} />

        {groups.length > 0 && (
          <DashboardGroupOverview
            groups={groups}
            groupBreakdown={financial?.groupBreakdown || []}
            loading={groupsLoading || financialLoading}
          />
        )}

        <DashboardGamificationPanel
          stats={gamification?.stats}
          recentBadges={gamification?.recentBadges}
        />
      </div>
    </PageContainer>
  );
}
