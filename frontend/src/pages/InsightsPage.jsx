import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  TrendingUp, TrendingDown, Flame, Shield,
  Zap, ArrowRight, RefreshCw,
  PieChart, BarChart2, CheckCircle2, Clock, Star,
} from "lucide-react";
import { useGamificationStore, useGroupStore, useAnalyticsStore, useActivityStore } from "../store";
import { useFinancialSummary } from "../hooks/useFinancialSummary";
import { PageContainer } from "../components/shell";
import PageTitle from "../components/ui/PageTitle";
import { Card, SectionHeader, ProgressBar } from "../components/ui/primitives";
import { SkeletonCard, StatCard, CATEGORY_CONFIG, EmptyState } from "../components/ui";
import { TrustScoreCard, GamificationHubPanel, BadgeCard } from "../components/gamification";
import { StaggerGrid } from "../components/motion";
import { fadeUpItem } from "../lib/motion";
import { computeGamificationProgress, getTrustTier } from "../lib/gamificationLevel";

// Derived insight chips from financial summary + analytics
function buildSpendingInsights({ summary, category }) {
  const chips = [];
  const net = Number(summary?.netBalance ?? 0);
  chips.push({
    id: "net",
    icon: net >= 0 ? TrendingUp : TrendingDown,
    color: net >= 0 ? "text-success" : "text-danger",
    bg: net >= 0
      ? "bg-success-light/60 border-success/20"
      : "bg-danger-light/60 border-danger/20",
    title: net >= 0 ? "You're in the green" : "Outstanding debt",
    body: net >= 0
      ? `Others owe you ${"₹"}${Math.abs(net).toLocaleString("en-IN")} net across all groups.`
      : `You owe ${"₹"}${Math.abs(net).toLocaleString("en-IN")} net. Consider settling soon.`,
  });
  if (category.length > 0) {
    const top = category.reduce((a, b) => Number(a.amount) > Number(b.amount) ? a : b, category[0]);
    const cfg = CATEGORY_CONFIG[top.category] || CATEGORY_CONFIG.OTHER;
    chips.push({
      id: "top-cat",
      icon: PieChart,
      color: "text-brand-600",
      bg: "bg-brand-50/60 border-brand-100 dark:bg-brand-500/10 dark:border-brand-500/20",
      title: `Biggest spend: ${cfg.label}`,
      body: `${"₹"}${Number(top.amount).toLocaleString("en-IN")} — ${cfg.emoji} dominates your expense history.`,
    });
  }
  const toReceive = Number(summary?.toReceive ?? 0);
  const iOwe = Number(summary?.iOwe ?? 0);
  if (toReceive > 0 || iOwe > 0) {
    chips.push({
      id: "receive-owe",
      icon: BarChart2,
      color: "text-amber-600",
      bg: "bg-warning-light/60 border-warning/20",
      title: iOwe < toReceive ? "Mostly a creditor" : "More to pay than receive",
      body: `You're owed ${"₹"}${toReceive.toLocaleString("en-IN")} and owe ${"₹"}${iOwe.toLocaleString("en-IN")}.`,
    });
  }
  return chips;
}

function buildGamificationTips(stats) {
  const tips = [];
  if (!stats) return tips;
  const trust = Number(stats.trustScore || 0);
  const streak = Number(stats.streakCount || 0);
  const rate = Number(stats.settlementSuccessRate || 0);
  if (trust < 60) tips.push({ id: "trust", icon: Shield, text: "Settle debts promptly to boost your trust score above 60." });
  if (streak < 3) tips.push({ id: "streak", icon: Flame, text: "Build a settlement streak — 3 consecutive days unlock the Fire badge." });
  if (rate < 0.7) tips.push({ id: "rate", icon: CheckCircle2, text: "Confirm payments when received to improve your success rate." });
  if (tips.length === 0) tips.push({ id: "great", icon: Star, text: "Great habits! Keep settling on time to maintain your top-tier status." });
  return tips;
}

function InsightChip({ chip }) {
  const Icon = chip.icon;
  return (
    <motion.div variants={fadeUpItem} className={`flex gap-3 rounded-2xl border p-4 ${chip.bg}`}>
      <div className={`mt-0.5 shrink-0 ${chip.color}`}><Icon size={18} /></div>
      <div>
        <p className="text-sm font-semibold text-ink">{chip.title}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary">{chip.body}</p>
      </div>
    </motion.div>
  );
}

function TipsPanel({ tips }) {
  if (!tips.length) return null;
  return (
    <Card>
      <SectionHeader title="Personalised tips" subtitle="Actions to improve your financial health" />
      <ul className="space-y-3">
        {tips.map((tip) => {
          const Icon = tip.icon;
          return (
            <li key={tip.id} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-500/10">
                <Icon size={14} className="text-brand-600 dark:text-brand-400" />
              </span>
              <p className="text-sm text-ink-secondary">{tip.text}</p>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function GroupBreakdownCard({ breakdown = [], loading }) {
  if (loading) return <Card><div className="skeleton h-32 rounded-xl" /></Card>;
  if (!breakdown.length) return null;
  const sorted = [...breakdown].sort((a, b) => Number(b.mySpend) - Number(a.mySpend));
  const maxSpend = Number(sorted[0]?.mySpend || 0);
  return (
    <Card>
      <SectionHeader title="Spending by group" subtitle="Your contribution per group" />
      <ul className="space-y-3">
        {sorted.map((g) => {
          const pct = maxSpend > 0 ? Math.round((Number(g.mySpend) / maxSpend) * 100) : 0;
          return (
            <li key={g.groupId}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <Link to={`/groups/${g.groupId}`} className="font-medium text-ink hover:text-brand-600 hover:underline">
                  {g.groupName}
                </Link>
                <span className="font-semibold text-ink">{"₹"}{Number(g.mySpend).toLocaleString("en-IN")}</span>
              </div>
              <ProgressBar value={pct} max={100} color="brand" />
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

export default function InsightsPage() {
  const { summary: financial, loading: financialLoading } = useFinancialSummary();
  const { summary: gamification, badges, loading: gamLoading, fetchMySummary, fetchMyBadges } = useGamificationStore();
  const { fetchGroups } = useGroupStore();
  const { category, fetchMyAnalytics } = useAnalyticsStore();
  const { activities, fetchMyActivities } = useActivityStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchMySummary();
    fetchMyBadges();
    fetchGroups();
    fetchMyAnalytics();
    fetchMyActivities();
  }, []);

  const stats = gamification?.stats;
  const recentBadges = gamification?.recentBadges || [];
  const { level, xp, xpInLevel, xpToNext } = useMemo(() => computeGamificationProgress(stats), [stats]);
  const spendingInsights = useMemo(() => buildSpendingInsights({ summary: financial, category }), [financial, category]);
  const tips = useMemo(() => buildGamificationTips(stats), [stats]);
  const trust = Number(stats?.trustScore || 0);
  const tier = getTrustTier(trust);
  const recentActivity = (activities || []).slice(0, 5);
  const pageLoading = financialLoading || gamLoading;

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchMySummary(), fetchMyBadges(), fetchMyAnalytics(), fetchMyActivities()]);
    setRefreshing(false);
  };

  return (
    <PageContainer maxWidth="6xl">
      <div className="page-hero mb-6">
        <PageTitle
          title="Smart Insights"
          subtitle="Your personalised financial health, gamification progress, and spending patterns"
          emoji="💡"
          gradient
          action={
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="btn-secondary flex items-center gap-1.5 text-sm"
            >
              <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
              Refresh
            </button>
          }
        />
      </div>

      {/* Quick action links */}
      <div className="mb-6 flex flex-wrap gap-3">
        <Link to="/analytics" className="btn-secondary flex items-center gap-1.5 text-sm">
          <BarChart2 size={15} /> Analytics
        </Link>
        <Link to="/settlements" className="btn-secondary flex items-center gap-1.5 text-sm">
          <CheckCircle2 size={15} /> Settlements
        </Link>
        <Link to="/activity" className="btn-secondary flex items-center gap-1.5 text-sm">
          <Clock size={15} /> Activity
        </Link>
      </div>

      {pageLoading ? (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} lines={2} />)}
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <SkeletonCard lines={5} />
            <SkeletonCard lines={5} />
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* KPI strip */}
          <StaggerGrid className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <motion.div variants={fadeUpItem}>
              <StatCard label="Trust score" count={trust} formatCount={(n) => `${Math.round(n)}`} icon={Shield} color="brand" sub={tier.label} />
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <StatCard label="Streak" count={Number(stats?.streakCount ?? 0)} formatCount={(n) => `${Math.round(n)} days`} icon={Flame} color="yellow" sub="Settlement streak" />
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <StatCard label="XP level" value={`Lvl ${level}`} icon={Zap} color="accent" sub={`${xp} XP total`} />
            </motion.div>
            <motion.div variants={fadeUpItem}>
              <StatCard label="Badges" count={recentBadges.length} formatCount={(n) => `${Math.round(n)}`} icon={Star} color="green" sub="Achievements earned" />
            </motion.div>
          </StaggerGrid>

          {/* XP level progress bar */}
          {stats && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-medium text-ink-secondary">Level {level} progress</span>
                <span className="font-semibold text-ink">{xpToNext} XP to level {level + 1}</span>
              </div>
              <ProgressBar value={xpInLevel} max={100} color="brand" />
              <p className="mt-2 text-[10px] text-ink-muted">Earn XP by settling debts, adding expenses, and maintaining streaks.</p>
            </motion.div>
          )}

          {/* Financial insights + trust score */}
          <div className="grid gap-5 lg:grid-cols-2">
            <Card>
              <SectionHeader title="Financial insights" subtitle="Patterns across all your groups" actionTo="/analytics" actionLabel="Analytics" />
              {spendingInsights.length > 0 ? (
                <StaggerGrid className="space-y-3">
                  {spendingInsights.map((chip) => <InsightChip key={chip.id} chip={chip} />)}
                </StaggerGrid>
              ) : (
                <p className="py-6 text-center text-xs text-ink-muted">Add expenses to groups to see your financial insights here.</p>
              )}
            </Card>
            <div className="space-y-4">
              <TrustScoreCard stats={stats} loading={gamLoading} />
              <TipsPanel tips={tips} />
            </div>
          </div>

          {/* Badges */}
          {recentBadges.length > 0 && (
            <Card>
              <SectionHeader title="Your achievements" subtitle={`${recentBadges.length} badge${recentBadges.length !== 1 ? "s" : ""} earned`} actionTo="/settings" actionLabel="View all" />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {recentBadges.slice(0, 8).map((badge) => (
                  <BadgeCard key={badge.id || badge.badgeType} badge={badge} compact />
                ))}
              </div>
            </Card>
          )}

          {/* Group breakdown + Gamification hub */}
          <div className="grid gap-5 lg:grid-cols-2">
            <GroupBreakdownCard breakdown={financial?.groupBreakdown} loading={financialLoading} />
            <GamificationHubPanel stats={stats} recentBadges={recentBadges} loading={gamLoading} compact />
          </div>

          {/* Recent activity */}
          {recentActivity.length > 0 && (
            <Card>
              <SectionHeader title="Recent activity" subtitle="Latest actions across your groups" actionTo="/activity" actionLabel="View all" />
              <ul className="divide-y divide-line">
                {recentActivity.map((act) => (
                  <li key={act.id} className="flex items-start gap-3 py-3 text-sm">
                    <span className="mt-0.5 text-base" role="img" aria-hidden>
                      {act.type === "EXPENSE_ADDED" ? "💸" : act.type === "SETTLEMENT_PAID" ? "✅" : act.type === "MEMBER_JOINED" ? "👋" : "📋"}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-ink">{act.description}</p>
                      <p className="text-xs text-ink-muted">
                        {act.groupName} · {act.createdAt ? new Date(act.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/activity" className="mt-3 flex items-center justify-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400">
                Full activity log <ArrowRight size={13} />
              </Link>
            </Card>
          )}

          {/* Empty state */}
          {!stats && !financial && !gamLoading && !financialLoading && (
            <EmptyState
              emoji="💡"
              title="No insights yet"
              description="Join a group, add expenses, and settle up to start seeing personalised financial insights here."
              action={<Link to="/groups" className="btn-primary">Go to Groups</Link>}
            />
          )}
        </div>
      )}
    </PageContainer>
  );
}
