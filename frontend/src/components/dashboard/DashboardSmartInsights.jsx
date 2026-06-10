import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Lightbulb, ArrowRight } from 'lucide-react';
import { Card, SectionHeader } from '../ui';
import { staggerContainer, fadeUpItem } from '../../lib/motion';

const ACCENTS = {
  green: { bg: 'bg-success-light/60', border: 'border-success/20', icon: 'text-emerald-600' },
  brand: { bg: 'bg-brand-50', border: 'border-brand-100', icon: 'text-brand-600' },
  amber: { bg: 'bg-warning-light/60', border: 'border-warning/30', icon: 'text-amber-600' },
};

export default function DashboardSmartInsights({
  monthTrend,
  topCategoryLabel,
  topCategoryAmount,
  pendingSettlements = 0,
  groupId,
}) {
  const insights = [
    {
      key: 'trend',
      icon: TrendingUp,
      accent: 'green',
      title: monthTrend || 'Spending on track',
      desc: monthTrend ? 'Compared to your previous month' : 'Add expenses to see monthly trends',
    },
    {
      key: 'category',
      icon: Users,
      accent: 'brand',
      title: topCategoryLabel !== '—' ? `${topCategoryLabel} leads` : 'Category insights',
      desc: topCategoryAmount
        ? `₹${Number(topCategoryAmount).toLocaleString('en-IN')} in this category`
        : 'Top spending category appears here',
    },
    {
      key: 'pending',
      icon: Lightbulb,
      accent: 'amber',
      title: pendingSettlements > 0 ? `${pendingSettlements} pending settlement${pendingSettlements > 1 ? 's' : ''}` : 'All settlements clear',
      desc: pendingSettlements > 0 ? 'Review and mark payments to keep your streak' : 'Great job staying on top of payments',
    },
  ];

  return (
    <Card padding className="card-premium">
      <SectionHeader
        title="Smart insights"
        subtitle="Quick takeaways from your groups"
        actionTo={groupId ? `/analytics?group=${groupId}` : '/analytics'}
        actionLabel="View all"
      />

      <motion.ul
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="space-y-3"
      >
        {insights.map(({ key, icon: Icon, accent, title, desc }) => {
          const a = ACCENTS[accent];
          return (
            <motion.li
              key={key}
              variants={fadeUpItem}
              whileHover={{ x: 4 }}
              className={`flex items-start gap-3 rounded-xl border p-3.5 transition-shadow hover:shadow-sm ${a.bg} ${a.border}`}
            >
              <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface/80 ${a.icon}`}>
                <Icon size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">{title}</p>
                <p className="mt-0.5 text-xs text-ink-secondary">{desc}</p>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>

      <Link
        to="/analytics"
        className="mt-4 flex items-center justify-center gap-1 text-xs font-semibold text-brand-600 transition-colors hover:text-brand-700"
      >
        View all insights <ArrowRight size={14} />
      </Link>
    </Card>
  );
}
