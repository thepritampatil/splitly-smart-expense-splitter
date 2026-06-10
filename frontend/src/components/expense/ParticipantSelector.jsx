import { motion } from 'framer-motion';
import { Avatar } from '../ui';

export default function ParticipantSelector({
  members = [],
  selectedIds = [],
  onToggle,
  currentUserId,
  splitType,
  shares = {},
  exactAmounts = {},
  percentages = {},
  onExactChange,
  onPercentChange,
  showAmountInputs = false,
}) {
  return (
    <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
      {members.map(({ user: member }) => {
        const isSelected = selectedIds.includes(member.id);
        const isCurrentUser = member.id === currentUserId;
        const share = shares[member.id];

        return (
          <motion.div
            key={member.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => onToggle(member.id)}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-all touch-manipulation
              ${isSelected ? 'border-brand-200 bg-brand-50' : 'border-line bg-surface hover:border-brand-100'}`}
          >
            <Avatar src={member.avatar} name={member.fullName} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">
                {member.fullName}
                {isCurrentUser && <span className="text-brand-600"> (you)</span>}
              </p>
              {isSelected && splitType === 'EQUAL' && share != null && (
                <p className="text-xs text-success">₹{share.toFixed(2)} each</p>
              )}
              {isSelected && splitType === 'PERCENTAGE' && share != null && !showAmountInputs && (
                <p className="text-xs text-ink-secondary">→ ₹{share.toFixed(2)}</p>
              )}
            </div>

            {isSelected && showAmountInputs && splitType === 'EXACT' && (
              <input
                type="number"
                step="0.01"
                min="0"
                value={exactAmounts[member.id] || ''}
                onChange={(e) => onExactChange(member.id, e.target.value)}
                onClick={(e) => e.stopPropagation()}
                placeholder="0.00"
                className="w-24 rounded-lg border border-line bg-canvas px-2 py-1.5 text-right text-xs text-ink focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            )}

            {isSelected && showAmountInputs && splitType === 'PERCENTAGE' && (
              <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="100"
                  value={percentages[member.id] || ''}
                  onChange={(e) => onPercentChange(member.id, e.target.value)}
                  placeholder="0"
                  className="w-16 rounded-lg border border-line bg-canvas px-2 py-1.5 text-right text-xs text-ink focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
                <span className="text-xs text-ink-muted">%</span>
              </div>
            )}

            <div
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors
                ${isSelected ? 'bg-brand-500 text-white' : 'border-2 border-line'}`}
            >
              {isSelected && <span className="text-[10px]">✓</span>}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
