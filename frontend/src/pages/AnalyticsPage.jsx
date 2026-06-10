import { useEffect, useState, useMemo, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, PieChart as PieIcon, BarChart2 } from 'lucide-react';
import {
  useGroupStore, useAnalyticsStore, useExpenseStore,
  useSettlementStore, useGamificationStore,
} from '../store';
import { useFinancialSummary } from '../hooks/useFinancialSummary';
import { EmptyState, StatCard, SkeletonCard, CATEGORY_CONFIG } from '../components/ui';
import { PageContainer } from '../components/shell';
import PageTitle from '../components/ui/PageTitle';
import { StaggerGrid } from '../components/motion';
import { fadeUpItem } from '../lib/motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { computeAnalyticsInsights } from '../lib/charts';
import { exportAnalyticsReport } from '../lib/analyticsExport';
import {
  MonthlyTrendChart,
  CategoryBreakdownChart,
  MonthlyComparisonChart,
  TopSpendersCard,
  SettlementEfficiencyCard,
  GamificationAnalyticsCard,
  AnalyticsExportButton,
  AnalyticsModeToggle,
  GroupSpendComparisonCard,
} from '../components/analytics';

function computeTopSpenders(expenses) {
  const map = {};
  expenses.forEach((e) => {
    const id = e.paidBy?.id;
    if (!id) return;
    if (!map[id]) {
      map[id] = {
        userId: id,
        fullName: e.paidBy.fullName,
        avatar: e.paidBy.avatar,
        total: 0,
      };
    }
    map[id].total += Number(e.amount);
  });
  return Object.values(map).sort((a, b) => b.total - a.total);
}

export default function AnalyticsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const groupFromUrl = searchParams.get('group') || '';

  const { groups, fetchGroups } = useGroupStore();
  const { monthly, category, loading, fetchAnalytics, fetchMyAnalytics } = useAnalyticsStore();
  const { expenses, fetchExpenses } = useExpenseStore();
  const { settlements, optimizationSummary, fetchSettlements, fetchMySettlements } = useSettlementStore();
  const {
    groupInsights, groupLeaderboard, groupLoading, fetchGroupGamification,
    summary: gamificationSummary, fetchMySummary,
  } = useGamificationStore();
  const { summary: financial, loading: financialLoading } = useFinancialSummary();

  const [mode, setMode] = useState(groupFromUrl ? 'group' : 'overall');
  const [selectedGroup, setSelectedGroup] = useState(groupFromUrl);
  const [globalSettlements, setGlobalSettlements] = useState([]);
  const [globalSettlementsLoading, setGlobalSettlementsLoading] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const chartAnimate = !reducedMotion;

  const isOverall = mode === 'overall';
  const groupId = !isOverall && selectedGroup ? parseInt(selectedGroup, 10) : null;
  const selectedGroupData = groups.find((g) => g.id === groupId);

  useEffect(() => {
    fetchGroups();
    fetchMySummary();
  }, []);

  const loadGlobalSettlements = useCallback(async () => {
    setGlobalSettlementsLoading(true);
    try {
      const data = await fetchMySettlements({ limit: 100 });
      setGlobalSettlements(data || []);
    } finally {
      setGlobalSettlementsLoading(false);
    }
  }, [fetchMySettlements]);

  useEffect(() => {
    if (isOverall) {
      fetchMyAnalytics();
      loadGlobalSettlements();
    } else if (groupId) {
      fetchAnalytics(groupId);
      fetchExpenses(groupId);
      fetchSettlements(groupId);
      fetchGroupGamification(groupId);
    }
  }, [isOverall, groupId]);

  useEffect(() => {
    if (!isOverall && !selectedGroup && groups.length > 0 && !groupFromUrl) {
      setSelectedGroup(String(groups[0].id));
    }
  }, [isOverall, groups.length, selectedGroup, groupFromUrl]);

  useEffect(() => {
    const urlGroup = searchParams.get('group');
    if (urlGroup && urlGroup !== selectedGroup) {
      setMode('group');
      setSelectedGroup(urlGroup);
    }
  }, [searchParams]);

  const insights = useMemo(
    () => computeAnalyticsInsights(monthly, category, CATEGORY_CONFIG),
    [monthly, category],
  );

  const topSpenders = useMemo(
    () => (isOverall ? [] : computeTopSpenders(expenses)),
    [expenses, isOverall],
  );

  const chartKey = `${mode}-${selectedGroup}-${insights.monthlyData.length}`;
  const gradientId = `analytics-area-${mode}-${selectedGroup || 'all'}`;

  const handleModeChange = (next) => {
    setMode(next);
    if (next === 'overall') {
      setSearchParams({});
    } else {
      const gid = selectedGroup || (groups[0] ? String(groups[0].id) : '');
      setSelectedGroup(gid);
      if (gid) setSearchParams({ group: gid });
      else setSearchParams({});
    }
  };

  const handleGroupChange = (gid) => {
    setSelectedGroup(gid);
    if (gid) setSearchParams({ group: gid });
    else setSearchParams({});
  };

  const handleExport = () => {
    exportAnalyticsReport({
      groupName: isOverall ? 'All groups' : selectedGroupData?.groupName,
      monthly,
      category,
      categoryConfig: CATEGORY_CONFIG,
    });
  };

  const pageLoading = loading || (isOverall && financialLoading);
  const secondaryLoading = isOverall
    ? globalSettlementsLoading || loading
    : loading || groupLoading;

  const showCharts = isOverall || (groupId && !loading);

  return (
    <PageContainer maxWidth="6xl">
      <div className="page-hero mb-6">
        <PageTitle
          title="Analytics"
          subtitle={
            isOverall
              ? 'Spending trends and categories across all your groups'
              : 'Spending trends, categories, and group insights'
          }
          emoji="📊"
          gradient
          action={
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <AnalyticsModeToggle mode={mode} onModeChange={handleModeChange} />
              {!isOverall && (
                <select
                  value={selectedGroup}
                  onChange={(e) => handleGroupChange(e.target.value)}
                  className="input-field max-w-[200px] text-sm"
                  aria-label="Select group"
                >
                  <option value="">Select group…</option>
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>{g.groupName}</option>
                  ))}
                </select>
              )}
              <AnalyticsExportButton
                onExport={handleExport}
                disabled={pageLoading || (!isOverall && !selectedGroup)}
              />
            </div>
          }
        />
      </div>

      {!isOverall && !selectedGroup ? (
        <EmptyState
          icon={TrendingUp}
          title="Select a group"
          description="Choose a group for group analytics, or switch to Overall"
        />
      ) : pageLoading ? (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((i) => <SkeletonCard key={i} lines={2} />)}
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <SkeletonCard lines={4} />
            <SkeletonCard lines={4} />
          </div>
        </div>
      ) : showCharts ? (
        <motion.div
          key={chartKey}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="space-y-5"
        >
          <StaggerGrid className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <motion.div variants={fadeUpItem}>
              <StatCard
                label="Total spend"
                count={insights.totalSpend}
                formatCount={(n) => `₹${Math.round(n).toLocaleString('en-IN')}`}
                icon={TrendingUp}
                color="brand"
                trend={insights.monthTrend}
                sub={isOverall ? 'All groups' : selectedGroupData?.groupName}
              />
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <StatCard
                label="Peak month"
                value={insights.peakMonth.month || '—'}
                icon={BarChart2}
                color="yellow"
                sub={insights.peakMonth.amount ? `₹${Number(insights.peakMonth.amount).toLocaleString('en-IN')}` : 'No data'}
              />
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <StatCard
                label="Top category"
                value={insights.topCategoryLabel}
                icon={PieIcon}
                color="green"
                sub={insights.topCategory.amount ? `₹${Number(insights.topCategory.amount).toLocaleString('en-IN')}` : 'No data'}
              />
            </motion.div>
          </StaggerGrid>

          <div className="grid gap-5 lg:grid-cols-2">
            <MonthlyTrendChart
              data={insights.monthlyData}
              chartAnimate={chartAnimate}
              gradientId={gradientId}
            />
            <CategoryBreakdownChart
              data={insights.categoryData}
              chartAnimate={chartAnimate}
            />
          </div>

          {insights.monthlyData.length > 1 && (
            <MonthlyComparisonChart
              data={insights.monthlyData}
              chartAnimate={chartAnimate}
            />
          )}

          <div className="grid gap-5 lg:grid-cols-3">
            {isOverall ? (
              <GroupSpendComparisonCard
                breakdown={financial?.groupBreakdown}
                loading={financialLoading}
              />
            ) : (
              <TopSpendersCard spenders={topSpenders} loading={loading} />
            )}
            <SettlementEfficiencyCard
              summary={isOverall ? null : optimizationSummary}
              settlements={isOverall ? globalSettlements : settlements}
              loading={secondaryLoading}
              overall={isOverall}
            />
            <GamificationAnalyticsCard
              insights={groupId ? groupInsights[groupId] : null}
              leaderboard={groupId ? groupLeaderboard[groupId] : []}
              loading={secondaryLoading}
              globalStats={isOverall ? gamificationSummary?.stats : null}
            />
          </div>
        </motion.div>
      ) : null}
    </PageContainer>
  );
}
