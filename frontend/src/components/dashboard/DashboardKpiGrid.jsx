import { motion } from 'framer-motion';
import {
  Users, Receipt, TrendingUp, TrendingDown, Shield,
} from 'lucide-react';
import { StatCard, SkeletonCard } from '../ui';
import { StaggerGrid } from '../motion';
import { fadeUpItem } from '../../lib/motion';

export default function DashboardKpiGrid({
  loading,
  activeGroups,
  totalSpend,
  monthlySpend,
  monthlyLabel,
  monthTrend,
  trustScore,
  youAreOwed = 0,
  youOwe = 0,
  groupName,
}) {
  if (loading) {
    return (
      <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonCard key={i} lines={2} />
        ))}
      </div>
    );
  }

  const formatCurrency = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

  return (
    <StaggerGrid className="mb-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
      <motion.div variants={fadeUpItem}>
        <StatCard
          label="Total Groups"
          count={activeGroups}
          icon={Users}
          color="brand"
          sub={activeGroups === 0 ? 'Create your first' : '+1 this week'}
        />
      </motion.div>
      <motion.div variants={fadeUpItem}>
        <StatCard
          label="Total Spend"
          count={totalSpend}
          formatCount={formatCurrency}
          icon={Receipt}
          color="yellow"
          sub={groupName ? `In ${groupName}` : 'Across groups'}
          trend={monthTrend}
        />
      </motion.div>
      <motion.div variants={fadeUpItem}>
        <StatCard
          label="You Are Owed"
          count={youAreOwed}
          formatCount={formatCurrency}
          icon={TrendingUp}
          color="green"
          sub="Money coming back"
        />
      </motion.div>
      <motion.div variants={fadeUpItem}>
        <StatCard
          label="You Owe"
          count={youOwe}
          formatCount={formatCurrency}
          icon={TrendingDown}
          color="red"
          sub="Outstanding balance"
        />
      </motion.div>
      <motion.div variants={fadeUpItem} className="col-span-2 lg:col-span-1">
        <StatCard
          label="Trust Score"
          count={trustScore}
          formatCount={(n) => `${Math.round(n)}`}
          icon={Shield}
          color="accent"
          sub={trustScore >= 80 ? 'Excellent' : trustScore >= 60 ? 'Good' : 'Building'}
        />
      </motion.div>
    </StaggerGrid>
  );
}
