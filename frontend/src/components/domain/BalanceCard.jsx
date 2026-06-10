import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Avatar } from '../ui';

export default function BalanceCard({ balance, currentUserId }) {
  const isMe = balance.userId === currentUserId;
  const net = Number(balance.netBalance);

  const status = net > 0
    ? { emoji: '💚', label: 'gets back', color: 'text-success', bg: 'bg-success-light border-success/30' }
    : net < 0
      ? { emoji: '💸', label: 'owes', color: 'text-danger', bg: 'bg-danger-light border-danger/30' }
      : { emoji: '✅', label: 'settled up', color: 'text-ink-secondary', bg: 'bg-canvas border-line' };

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border p-4 transition-all ${status.bg}
        ${isMe ? 'ring-1 ring-brand-200' : ''}`}
    >
      <Avatar name={balance.fullName} size="md" className={isMe ? 'ring-2 ring-brand-300' : ''} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-ink">
          {balance.fullName}
          {isMe && <span className="ml-1 text-xs text-brand-600">(you)</span>}
        </p>
        <div className="mt-0.5 flex gap-3 text-xs text-ink-secondary">
          <span>Paid ₹{Number(balance.totalPaid).toLocaleString('en-IN')}</span>
          <span>Owes ₹{Number(balance.totalOwed).toLocaleString('en-IN')}</span>
        </div>
      </div>
      <div className="text-right">
        <div className={`flex items-center justify-end gap-1 text-sm font-bold ${status.color}`}>
          {net > 0 ? <TrendingUp size={14} /> : net < 0 ? <TrendingDown size={14} /> : <Minus size={14} />}
          {net > 0 ? '+' : ''}₹{Math.abs(net).toFixed(2)}
        </div>
        <p className="mt-0.5 text-xs text-ink-muted">
          {status.emoji} {status.label}
        </p>
      </div>
    </div>
  );
}
