import { motion } from 'framer-motion';
import {
  Wallet, User, ArrowDownLeft, ArrowUpRight, Scale,
} from 'lucide-react';
import { Card } from '../ui';
import AnimatedNumber from '../motion/AnimatedNumber';
import { staggerContainer, fadeUpItem } from '../../lib/motion';

const METRICS = [
  { key: 'mySpend', label: 'My Spend', subtitle: 'Total you paid', icon: Wallet, tone: 'brand' },
  { key: 'myShare', label: 'My Share', subtitle: 'Your responsibility', icon: User, tone: 'neutral' },
  { key: 'toReceive', label: 'To Receive', subtitle: 'Owed to you', icon: ArrowDownLeft, tone: 'success' },
  { key: 'iOwe', label: 'I Owe', subtitle: 'You owe others', icon: ArrowUpRight, tone: 'danger' },
];

const TONE_CLASSES = {
  brand: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
  neutral: 'bg-canvas text-ink-secondary border border-line',
  success: 'bg-success-light text-emerald-700 dark:bg-success-light/20 dark:text-success',
  danger: 'bg-danger-light text-red-700 dark:bg-danger-light/20 dark:text-danger',
};

function formatRupee(value) {
  return `₹${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

function MetricSkeleton() {
  return (
    <Card className="!p-4" padding={false}>
      <div className="skeleton mb-3 h-8 w-8 rounded-lg" />
      <div className="skeleton mb-2 h-3 w-20 rounded" />
      <div className="skeleton h-7 w-24 rounded" />
    </Card>
  );
}

export default function FinancialMetricCards({ summary, loading, className = '' }) {
  const net = Number(summary?.netOutstanding ?? summary?.netBalance ?? 0);
  const netPositive = net >= 0;

  if (loading) {
    return (
      <div className={`grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 ${className}`}>
        {[1, 2, 3, 4, 5].map((i) => <MetricSkeleton key={i} />)}
      </div>
    );
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="animate"
      className={`grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 ${className}`}
    >
      {METRICS.map(({ key, label, subtitle, icon: Icon, tone }) => (
        <motion.div key={key} variants={fadeUpItem}>
          <Card className="card-premium !p-4 h-full" padding={false}>
            <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${TONE_CLASSES[tone]}`}>
              <Icon size={16} />
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted">{label}</p>
            <p className="mt-0.5 text-[10px] text-ink-muted">{subtitle}</p>
            <p className="mt-2 font-display text-xl font-bold text-ink sm:text-2xl">
              <AnimatedNumber value={Number(summary?.[key] ?? 0)} format={formatRupee} />
            </p>
          </Card>
        </motion.div>
      ))}

      <motion.div variants={fadeUpItem} className="col-span-2 sm:col-span-3 lg:col-span-1">
        <Card
          className={`card-premium !p-4 h-full border-2 ${netPositive ? 'border-success/30' : 'border-danger/30'}`}
          padding={false}
        >
          <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${netPositive ? TONE_CLASSES.success : TONE_CLASSES.danger}`}>
            <Scale size={16} />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted">Net Outstanding</p>
          <p className="mt-0.5 text-[10px] text-ink-muted">
            {netPositive ? 'You are owed' : 'You owe'}
          </p>
          <p className={`mt-2 font-display text-xl font-bold sm:text-2xl ${netPositive ? 'text-success' : 'text-danger'}`}>
            <AnimatedNumber value={Math.abs(net)} format={formatRupee} />
          </p>
        </Card>
      </motion.div>
    </motion.div>
  );
}
