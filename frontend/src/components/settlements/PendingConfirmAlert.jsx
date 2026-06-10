import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';

export default function PendingConfirmAlert({ count = 0 }) {
  if (count <= 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4 flex items-center gap-3 rounded-xl border border-warning/40 bg-warning-light px-4 py-3"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-warning/20">
        <Bell size={18} className="text-amber-700" />
      </div>
      <div>
        <p className="text-sm font-semibold text-ink">
          {count} payment{count !== 1 ? 's' : ''} awaiting confirmation
        </p>
        <p className="text-xs text-ink-secondary">Confirm received to update balances & trust score</p>
      </div>
    </motion.div>
  );
}
