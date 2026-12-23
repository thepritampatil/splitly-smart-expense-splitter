import { AlertTriangle, CheckCircle, TrendingUp, Edit2, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

const CATEGORY_LABELS = {
  FOOD: '🍔 Food',
  UTILITIES: '💡 Utilities',
  INTERNET: '🌐 Internet',
  TRAVEL: '✈️ Travel',
  SHOPPING: '🛍️ Shopping',
  RENT: '🏠 Rent',
  OTHER: '📦 Other',
};

function BudgetProgressBar({ percent, overBudget, nearLimit }) {
  const clampedPct = Math.min(percent, 100);
  const color = overBudget
    ? 'bg-danger'
    : nearLimit
      ? 'bg-warning'
      : 'bg-brand-500';

  return (
    <div className="relative mt-3">
      <div className="flex justify-between mb-1 text-[11px] font-medium">
        <span className={overBudget ? 'text-danger' : nearLimit ? 'text-amber-600 dark:text-warning' : 'text-ink-secondary'}>
          {percent}% used
        </span>
        <span className="text-ink-muted">{percent > 100 ? `${percent - 100}% over` : `${100 - percent}% left`}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-canvas overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${clampedPct}%` }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      {/* 80% warning marker */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-warning/50"
        style={{ left: '80%', marginTop: '-4px', height: '18px' }}
        title="80% threshold"
      />
    </div>
  );
}

export default function BudgetCard({ budget, currentUserId, onEdit, onDelete }) {
  const isCreator = budget.createdBy?.id === currentUserId;
  const formattedStart = budget.startDate
    ? format(new Date(budget.startDate + 'T00:00:00'), 'MMM d')
    : '';
  const formattedEnd = budget.endDate
    ? format(new Date(budget.endDate + 'T00:00:00'), 'MMM d, yyyy')
    : '';

  const statusIcon = budget.overBudget
    ? <AlertTriangle size={14} className="text-danger" />
    : budget.nearLimit
      ? <AlertTriangle size={14} className="text-warning" />
      : <CheckCircle size={14} className="text-success" />;

  return (
    <div className={`rounded-2xl border bg-surface shadow-sm transition-colors ${
      budget.overBudget
        ? 'border-danger/40'
        : budget.nearLimit
          ? 'border-warning/40'
          : 'border-line'
    }`}>
      {/* Warning banner */}
      {(budget.overBudget || budget.nearLimit) && (
        <div className={`px-4 py-2 text-xs font-medium flex items-center gap-1.5 rounded-t-2xl ${
          budget.overBudget
            ? 'bg-danger-light text-red-800 dark:text-danger'
            : 'bg-warning-light text-amber-800 dark:text-warning'
        }`}>
          <AlertTriangle size={12} />
          {budget.overBudget ? 'Over budget!' : 'Approaching budget limit'}
        </div>
      )}

      <div className="p-4">
        {/* Title row */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              {statusIcon}
              <h3 className="font-semibold text-sm text-ink truncate">{budget.name}</h3>
            </div>
            <p className="mt-0.5 text-[11px] text-ink-muted">
              {budget.category ? CATEGORY_LABELS[budget.category] || budget.category : 'All categories'}
              {' · '}
              {formattedStart} – {formattedEnd}
            </p>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(budget)}
                className="btn-ghost p-1.5 rounded-lg"
                aria-label="Edit budget"
              >
                <Edit2 size={14} />
              </button>
            )}
            {(isCreator || onDelete) && onDelete && (
              <button
                type="button"
                onClick={() => onDelete(budget.id)}
                className="btn-ghost p-1.5 rounded-lg text-ink-muted hover:text-danger"
                aria-label="Delete budget"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Amount row */}
        <div className="mt-3 flex items-baseline gap-3">
          <div>
            <p className="text-[10px] text-ink-muted uppercase tracking-wide">Spent</p>
            <p className="text-lg font-bold text-ink">
              ₹{Number(budget.spentAmount).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </p>
          </div>
          <TrendingUp size={14} className="text-ink-muted self-center" />
          <div>
            <p className="text-[10px] text-ink-muted uppercase tracking-wide">Budget</p>
            <p className="text-base font-semibold text-ink-secondary">
              ₹{Number(budget.amount).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-[10px] text-ink-muted uppercase tracking-wide">Remaining</p>
            <p className={`text-base font-semibold ${budget.overBudget ? 'text-danger' : 'text-success'}`}>
              {budget.overBudget
                ? `-₹${(Number(budget.spentAmount) - Number(budget.amount)).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
                : `₹${Number(budget.remainingAmount).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
              }
            </p>
          </div>
        </div>

        <BudgetProgressBar
          percent={budget.percentUsed}
          overBudget={budget.overBudget}
          nearLimit={budget.nearLimit}
        />
      </div>
    </div>
  );
}
