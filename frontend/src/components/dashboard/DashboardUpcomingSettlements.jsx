import { Link } from 'react-router-dom';
import { Wallet, ArrowRight } from 'lucide-react';
import { Card, SectionHeader, SettlementBadge } from '../ui';

export default function DashboardUpcomingSettlements({
  settlements = [],
  loading,
  groupId,
}) {
  const pending = settlements.filter(
    (s) => s.status === 'PENDING' || s.status === 'PROCESSING'
  ).slice(0, 3);

  return (
    <Card>
      <SectionHeader
        title="Upcoming settlements"
        subtitle="Pending payments in this group"
        actionTo="/settlements"
        actionLabel="Settle up"
      />
      {loading ? (
        <div className="space-y-2">
          {[1, 2].map((i) => (
            <div key={i} className="skeleton h-14 rounded-xl" />
          ))}
        </div>
      ) : pending.length === 0 ? (
        <div className="py-6 text-center">
          <p className="text-2xl" aria-hidden>✅</p>
          <p className="mt-2 text-sm font-medium text-ink">All caught up</p>
          <p className="mt-1 text-xs text-ink-secondary">No pending settlements</p>
          {groupId && (
            <Link to="/settlements" className="btn-secondary mt-3 inline-flex text-sm">
              View settlements
            </Link>
          )}
        </div>
      ) : (
        <ul className="space-y-2">
          {pending.map((s) => (
            <li
              key={s.id}
              className="list-row"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Wallet size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink">
                  {s.fromUser?.fullName} → {s.toUser?.fullName}
                </p>
                <p className="text-xs text-ink-secondary">
                  ₹{Number(s.amount).toLocaleString('en-IN')}
                </p>
              </div>
              <SettlementBadge status={s.status} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
