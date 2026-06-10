import { useEffect } from 'react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Edit2, Trash2, IndianRupee } from 'lucide-react';
import { Avatar, CATEGORY_CONFIG } from '../ui';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { SPLIT_TYPES } from '../../lib/splitValidation';
import SplitBreakdownList from './SplitBreakdownList';

const SPLIT_MAP = Object.fromEntries(SPLIT_TYPES.map((t) => [t.value, t]));

export default function ExpenseDetailDrawer({
  expense,
  onClose,
  currentUserId,
  onEdit,
  onDelete,
}) {
  const isMobile = useIsMobile();
  const isOpen = !!expense;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, onClose]);

  if (!expense) return null;

  const cat = CATEGORY_CONFIG[expense.category] || CATEGORY_CONFIG.OTHER;
  const split = SPLIT_MAP[expense.splitType] || { label: expense.splitType, emoji: '•' };
  const isMine = expense.paidBy?.id === currentUserId;
  const total = Number(expense.amount);
  const shares = {};
  (expense.participants || []).forEach((p) => {
    shares[p.userId] = Number(p.shareAmount);
  });

  const panelVariants = isMobile
    ? { initial: { y: '100%' }, animate: { y: 0 }, exit: { y: '100%' } }
    : { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Expense details"
            {...panelVariants}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className={`fixed z-50 flex flex-col bg-surface shadow-elevated
              ${isMobile
                ? 'inset-x-0 bottom-0 max-h-[92vh] rounded-t-2xl'
                : 'inset-y-0 right-0 w-full max-w-md border-l border-line'}`}
          >
            {isMobile && (
              <div className="mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-line" aria-hidden />
            )}

            <div className="flex items-start justify-between gap-3 border-b border-line p-5">
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-canvas text-2xl">
                  {cat.emoji}
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold text-ink">{expense.description}</h2>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    {expense.createdAt && format(new Date(expense.createdAt), 'EEEE, MMM d · h:mm a')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-muted hover:bg-canvas"
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <div className="rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-surface p-4 text-center">
                <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">Total</p>
                <p className="mt-1 flex items-center justify-center gap-1 font-display text-3xl font-bold text-ink">
                  <IndianRupee size={22} className="text-brand-500" />
                  {total.toFixed(2)}
                </p>
                <span className={`mt-2 inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs ${cat.color}`}>
                  {cat.emoji} {cat.label}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-line bg-canvas/50 p-3">
                  <p className="text-[10px] font-medium uppercase text-ink-muted">Paid by</p>
                  <div className="mt-2 flex items-center gap-2">
                    <Avatar src={expense.paidBy?.avatar} name={expense.paidBy?.fullName} size="sm" />
                    <span className="font-medium text-ink">
                      {isMine ? 'You' : expense.paidBy?.fullName}
                    </span>
                  </div>
                </div>
                <div className="rounded-xl border border-line bg-canvas/50 p-3">
                  <p className="text-[10px] font-medium uppercase text-ink-muted">Split type</p>
                  <p className="mt-2 font-medium text-ink">
                    {split.emoji} {split.label}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                  Split breakdown
                </p>
                <SplitBreakdownList
                  shares={shares}
                  members={(expense.participants || []).map((p) => ({
                    userId: p.userId,
                    fullName: p.fullName,
                    user: { id: p.userId, fullName: p.fullName },
                  }))}
                  splitType={expense.splitType}
                  total={total}
                />
              </div>
            </div>

            {isMine && (onEdit || onDelete) && (
              <div className="flex gap-2 border-t border-line p-4 pb-safe">
                {onEdit && (
                  <button type="button" onClick={() => onEdit(expense)} className="btn-secondary flex-1 justify-center">
                    <Edit2 size={14} /> Edit
                  </button>
                )}
                {onDelete && (
                  <button type="button" onClick={() => onDelete(expense)} className="btn-danger flex-1 justify-center">
                    <Trash2 size={14} /> Delete
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
