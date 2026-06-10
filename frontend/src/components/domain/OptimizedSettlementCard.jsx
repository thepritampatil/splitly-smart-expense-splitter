import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Send } from 'lucide-react';
import { Avatar } from '../ui';

export default function OptimizedSettlementCard({
  debt,
  currentUserId,
  onPay,
  showOptimizedBadge = true,
}) {
  const isMyDebt = debt.fromUserId === currentUserId;
  const [paying, setPaying] = useState(false);

  const handlePay = async () => {
    if (!onPay || paying) return;
    setPaying(true);
    try {
      await onPay(debt);
    } finally {
      setPaying(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={isMyDebt ? { y: -1 } : undefined}
      className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-shadow
        ${isMyDebt ? 'border-danger/30 bg-danger-light shadow-sm' : 'border-line bg-canvas/60'}`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Avatar name={debt.fromUserName} size="sm" />
        <div className="min-w-0">
          <p className="truncate text-sm text-ink">
            <span className="font-medium">{isMyDebt ? 'You' : debt.fromUserName}</span>
            <ArrowRight size={12} className="mx-1 inline text-brand-500" />
            <span className="font-medium">
              {debt.toUserId === currentUserId ? 'You' : debt.toUserName}
            </span>
          </p>
          {showOptimizedBadge && (
            <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-medium text-brand-600">
              <Sparkles size={10} /> Optimized path
            </span>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="font-display text-sm font-bold text-ink">
          ₹{Number(debt.amount).toLocaleString('en-IN', { minimumFractionDigits: 0 })}
        </span>
        {isMyDebt && onPay && (
          <button
            type="button"
            onClick={handlePay}
            disabled={paying}
            className="btn-primary px-3 py-1.5 text-xs"
          >
            <Send size={12} />
            {paying ? 'Sending…' : 'Mark sent'}
          </button>
        )}
      </div>
    </motion.div>
  );
}
