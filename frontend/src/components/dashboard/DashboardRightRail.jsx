import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Wallet, Bell } from 'lucide-react';
import { Card, SectionHeader, CATEGORY_CONFIG } from '../ui';
import { format } from 'date-fns';
import DashboardStreakCard from './DashboardStreakCard';

function RailListItem({ icon, iconClass, title, subtitle, amount, date, badge }) {
  return (
    <motion.li
      whileHover={{ x: 2 }}
      className="flex items-center gap-3 rounded-xl border border-transparent p-2 transition-colors hover:border-line hover:bg-canvas/60"
    >
      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${iconClass}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink">{title}</p>
        <p className="truncate text-xs text-ink-secondary">{subtitle}</p>
      </div>
      <div className="shrink-0 text-right">
        {amount && <p className="text-sm font-bold text-ink">{amount}</p>}
        {date && <p className="text-[10px] text-ink-muted">{date}</p>}
        {badge}
      </div>
    </motion.li>
  );
}

export default function DashboardRightRail({
  streakCount = 0,
  recentExpenses = [],
  settlements = [],
  expensesLoading,
  settlementsLoading,
  groupId,
}) {
  const recentSettled = settlements
    .filter((s) => s.status === 'COMPLETED' || s.status === 'CONFIRMED')
    .slice(0, 4);

  const pending = settlements
    .filter((s) => s.status === 'PENDING' || s.status === 'PROCESSING')
    .slice(0, 3);

  return (
    <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
      <DashboardStreakCard streakCount={streakCount} />

      <Card padding className="card-premium">
        <SectionHeader title="Recent expenses" actionTo={groupId ? `/groups/${groupId}` : '/groups'} />
        {expensesLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => <div key={i} className="skeleton h-12 rounded-xl" />)}
          </div>
        ) : recentExpenses.length === 0 ? (
          <p className="py-6 text-center text-xs text-ink-muted">No expenses yet</p>
        ) : (
          <ul className="space-y-0.5">
            {recentExpenses.slice(0, 5).map((e) => {
              const cat = CATEGORY_CONFIG[e.category] || CATEGORY_CONFIG.OTHER;
              return (
                <RailListItem
                  key={e.id}
                  icon={<span className="text-base">{cat.emoji}</span>}
                  iconClass="bg-canvas border border-line"
                  title={e.description}
                  subtitle={`${e.paidBy?.fullName || 'Someone'} paid`}
                  amount={`₹${Number(e.amount).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`}
                  date={e.expenseDate ? format(new Date(e.expenseDate), 'MMM d') : ''}
                />
              );
            })}
          </ul>
        )}
      </Card>

      <Card padding className="card-premium">
        <SectionHeader title="Recent settlements" actionTo="/settlements" />
        {settlementsLoading ? (
          <div className="space-y-2">
            {[1, 2].map((i) => <div key={i} className="skeleton h-12 rounded-xl" />)}
          </div>
        ) : recentSettled.length === 0 ? (
          <p className="py-4 text-center text-xs text-ink-muted">No completed settlements</p>
        ) : (
          <ul className="space-y-0.5">
            {recentSettled.map((s) => (
              <RailListItem
                key={s.id}
                icon={<CheckCircle2 size={16} />}
                iconClass="bg-success-light text-success"
                title={`${s.fromUser?.fullName || s.fromUserName} → ${s.toUser?.fullName || s.toUserName}`}
                subtitle="Settlement complete"
                amount={`₹${Number(s.amount).toLocaleString('en-IN')}`}
                badge={<CheckCircle2 size={14} className="text-success" />}
              />
            ))}
          </ul>
        )}
      </Card>

      <Card padding className="card-premium">
        <SectionHeader title="Upcoming reminders" actionTo="/settlements" actionLabel="View all" />
        {settlementsLoading ? (
          <div className="skeleton h-16 rounded-xl" />
        ) : pending.length === 0 ? (
          <div className="flex items-center gap-3 rounded-xl bg-success-light/50 p-3">
            <CheckCircle2 size={18} className="text-success" />
            <p className="text-xs font-medium text-emerald-800">All caught up — no pending payments</p>
          </div>
        ) : (
          <ul className="space-y-0.5">
            {pending.map((s) => (
              <RailListItem
                key={s.id}
                icon={<Wallet size={16} />}
                iconClass="bg-brand-50 text-brand-600"
                title={`Pay ${s.toUser?.fullName || s.toUserName}`}
                subtitle={`From ${s.fromUser?.fullName || s.fromUserName}`}
                amount={`₹${Number(s.amount).toLocaleString('en-IN')}`}
              />
            ))}
          </ul>
        )}
        {pending.length > 0 && (
          <Link to="/settlements" className="btn-primary mt-3 w-full justify-center py-2 text-xs">
            Settle up
          </Link>
        )}
      </Card>

      <div className="flex items-start gap-2 rounded-xl border border-brand-100 bg-brand-50/50 p-3">
        <Bell size={14} className="mt-0.5 shrink-0 text-brand-600" />
        <p className="text-xs text-ink-secondary">
          Mark payments sent and confirm receipts to grow your trust score and streak.
        </p>
      </div>
    </aside>
  );
}
