import { format } from 'date-fns';
import { Edit2, Trash2, ChevronRight } from 'lucide-react';
import { Avatar, CATEGORY_CONFIG } from '../ui';
import { SPLIT_TYPES } from '../../lib/splitValidation';

const SPLIT_MAP = Object.fromEntries(SPLIT_TYPES.map((t) => [t.value, t]));

export default function ExpenseTable({
  expenses = [],
  currentUserId,
  onSelect,
  onEdit,
  onDelete,
}) {
  return (
    <div className="hidden overflow-hidden rounded-2xl border border-line bg-surface shadow-sm sm:block">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-canvas/80 text-xs font-medium uppercase tracking-wide text-ink-muted">
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Paid by</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3">Split</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 w-20" />
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => {
              const cat = CATEGORY_CONFIG[expense.category] || CATEGORY_CONFIG.OTHER;
              const split = SPLIT_MAP[expense.splitType] || { emoji: '•', label: expense.splitType };
              const isMine = expense.paidBy?.id === currentUserId;

              return (
                <tr
                  key={expense.id}
                  onClick={() => onSelect?.(expense)}
                  className="group cursor-pointer border-b border-line/60 transition-colors last:border-0 hover:bg-brand-50/40"
                >
                  <td className="px-4 py-3 font-medium text-ink">{expense.description}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-xs text-ink-secondary">
                      {cat.emoji} {cat.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Avatar src={expense.paidBy?.avatar} name={expense.paidBy?.fullName} size="xs" />
                      <span className="text-xs text-ink-secondary">
                        {isMine ? 'You' : expense.paidBy?.fullName?.split(' ')[0]}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-ink">
                    ₹{Number(expense.amount).toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-muted">
                    {split.emoji} {split.label}
                  </td>
                  <td className="px-4 py-3 text-xs text-ink-muted">
                    {expense.createdAt
                      ? format(new Date(expense.createdAt), 'MMM d, yyyy')
                      : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
                      {isMine && onEdit && (
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); onEdit(expense); }}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-canvas hover:text-ink"
                          aria-label="Edit"
                        >
                          <Edit2 size={14} />
                        </button>
                      )}
                      {isMine && onDelete && (
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); onDelete(expense); }}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-danger-light hover:text-danger"
                          aria-label="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                      <ChevronRight size={14} className="text-ink-muted" />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
