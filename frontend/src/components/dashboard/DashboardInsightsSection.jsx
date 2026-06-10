import { Link } from 'react-router-dom';
import { Lightbulb, ChevronRight } from 'lucide-react';
import { Card, SectionHeader } from '../ui';

export default function DashboardInsightsSection({ insights = [] }) {
  if (!insights.length) return null;

  return (
    <Card className="card-premium">
      <SectionHeader
        title="Insights"
        subtitle="Patterns across your groups"
        actionTo="/analytics"
        actionLabel="Analytics"
      />
      <ul className="grid gap-2 sm:grid-cols-2">
        {insights.map((item) => (
          <li
            key={item.id}
            className="flex items-start gap-3 rounded-xl border border-line bg-canvas/50 p-3 dark:bg-canvas/30"
          >
            <Lightbulb size={16} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-400" />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-ink-muted">{item.title}</p>
              <p className="font-semibold text-ink">{item.value}</p>
              <p className="text-xs text-ink-secondary">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link
        to="/analytics"
        className="mt-3 flex items-center justify-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400"
      >
        Explore analytics <ChevronRight size={14} />
      </Link>
    </Card>
  );
}
