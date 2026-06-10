import { Link } from 'react-router-dom';
import { CheckCircle2, Clock } from 'lucide-react';
import { Card, SectionHeader } from '../ui';

export default function DashboardRecentSettlements({ settlements = [], loading }) {
  const recent = settlements.slice(0, 6);

  return (
    <Card className="card-premium">
      <SectionHeader title="Recent settlements" subtitle="All groups" actionTo="/settlements" />
      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => <div key={i} className="skeleton h-14 rounded-xl" />)}
        </div>
      ) : recent.length === 0 ? (
        <p className="py-8 text-center text-sm text-ink-muted">No settlements yet</p>
      ) : (
        <ul className="divide-y divide-line">
          {recent.map((s) => {
            const done = s.status === 'COMPLETED' || s.status === 'CONFIRMED';
            return (
              <li key={s.id} className="flex items-center gap-3 py-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${done ? 'bg-success-light text-success' : 'bg-brand-50 text-brand-600 dark:bg-brand-500/15'}`}>
                  {done ? <CheckCircle2 size={18} /> : <Clock size={18} />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">
                    {s.payer?.fullName} → {s.receiver?.fullName}
                  </p>
                  <p className="truncate text-xs text-ink-secondary">
                    {s.groupName || 'Group'} · {s.status}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-bold text-ink">
                  ₹{Number(s.amount).toLocaleString('en-IN')}
                </p>
              </li>
            );
          })}
        </ul>
      )}
      <Link to="/settlements" className="btn-ghost mt-2 w-full justify-center text-xs">
        View all settlements
      </Link>
    </Card>
  );
}
