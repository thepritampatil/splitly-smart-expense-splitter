import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Card, SectionHeader, CATEGORY_CONFIG } from '../ui';

export default function DashboardRecentExpenses({ expenses = [], loading }) {
  return (
    <Card className="card-premium">
      <SectionHeader title="Recent expenses" subtitle="Across all your groups" actionTo="/groups" actionLabel="All groups" />
      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => <div key={i} className="skeleton h-14 rounded-xl" />)}
        </div>
      ) : expenses.length === 0 ? (
        <p className="py-8 text-center text-sm text-ink-muted">No expenses yet — add one from any group</p>
      ) : (
        <ul className="divide-y divide-line">
          {expenses.slice(0, 8).map((e) => {
            const cat = CATEGORY_CONFIG[e.category] || CATEGORY_CONFIG.OTHER;
            return (
              <li key={e.id}>
                <Link
                  to={e.groupId ? `/groups/${e.groupId}` : '/groups'}
                  className="flex items-center gap-3 py-3 transition-colors hover:bg-canvas/60 -mx-2 px-2 rounded-xl"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-canvas text-lg">
                    {cat.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{e.description}</p>
                    <p className="truncate text-xs text-ink-secondary">
                      {e.groupName || 'Group'} · {e.paidBy?.fullName || 'Someone'} paid
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-bold text-ink">
                      ₹{Number(e.amount).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                    </p>
                    <p className="text-[10px] text-ink-muted">
                      {e.createdAt ? format(new Date(e.createdAt), 'MMM d') : ''}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
