import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Avatar, SettlementBadge } from '../ui';
import SettlementStatusTrack from './SettlementStatusTrack';

export default function SettlementCard({
  settlement,
  currentUserId,
  onConfirm,
  onDecline,
  showGroupName = false,
  className = '',
}) {
  const isReceiver = settlement.receiver?.id === currentUserId;
  const isPayer = settlement.payer?.id === currentUserId;

  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-surface shadow-sm ${className}`}>
      {showGroupName && settlement.groupName && (
        <div className="bg-brand-50/50 dark:bg-brand-500/5 border-b border-line px-4 py-1.5">
          <span className="text-[10px] font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
            {settlement.groupName}
          </span>
        </div>
      )}
      <div className="border-b border-line px-4 py-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <div className="flex flex-col items-center gap-0.5">
              <Avatar src={settlement.payer?.avatar} name={settlement.payer?.fullName} size="md" />
              <span className="max-w-[72px] truncate text-[10px] text-ink-secondary">
                {isPayer ? 'You' : settlement.payer?.fullName?.split(' ')[0]}
              </span>
            </div>

            <div className="flex flex-col items-center px-1">
              <div className="flex items-center gap-1 rounded-full bg-canvas px-2.5 py-1 ring-1 ring-line">
                <span className="font-display text-sm font-bold text-ink">
                  ₹{Number(settlement.amount).toFixed(0)}
                </span>
              </div>
              <ArrowRight size={14} className="my-0.5 text-brand-500" />
              <span className="text-[10px] text-ink-muted">payment</span>
            </div>

            <div className="flex flex-col items-center gap-0.5">
              <Avatar src={settlement.receiver?.avatar} name={settlement.receiver?.fullName} size="md" />
              <span className="max-w-[72px] truncate text-[10px] text-ink-secondary">
                {isReceiver ? 'You' : settlement.receiver?.fullName?.split(' ')[0]}
              </span>
            </div>
          </div>

          <SettlementBadge status={settlement.status} />
        </div>

        <p className="mt-1.5 text-center text-[10px] text-ink-muted">
          {settlement.createdAt && format(new Date(settlement.createdAt), 'MMM d, h:mm a')}
        </p>
      </div>

      <div className="px-4 pb-4">
        <SettlementStatusTrack status={settlement.status} />

        {settlement.status === 'PROCESSING' && isReceiver && onConfirm && (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => onConfirm(settlement.id)}
              className="btn-primary flex-1 justify-center py-2.5 text-xs touch-manipulation"
            >
              Confirm received
            </button>
            {onDecline && (
              <button
                type="button"
                onClick={() => onDecline(settlement.id)}
                className="btn-danger px-4 py-2.5 text-xs touch-manipulation"
                aria-label="Decline payment"
              >
                ✗
              </button>
            )}
          </div>
        )}

        {settlement.status === 'PROCESSING' && isPayer && (
          <p className="mt-3 rounded-xl border border-warning/30 bg-warning-light py-2.5 text-center text-xs text-amber-800">
            ⏳ Waiting for {settlement.receiver?.fullName} to confirm
          </p>
        )}

        {settlement.status === 'COMPLETED' && (
          <motion.p
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-3 rounded-xl border border-success/30 bg-success-light py-2.5 text-center text-xs font-medium text-emerald-800"
          >
            🎉 Settled
            {settlement.settledAt && ` · ${format(new Date(settlement.settledAt), 'MMM d, yyyy')}`}
          </motion.p>
        )}
      </div>
    </div>
  );
}
