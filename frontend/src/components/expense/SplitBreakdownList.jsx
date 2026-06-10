import { motion } from 'framer-motion';
import { Avatar } from '../ui';
import { SPLIT_TYPES } from '../../lib/splitValidation';

const SPLIT_LABELS = Object.fromEntries(SPLIT_TYPES.map((t) => [t.value, t]));

export default function SplitBreakdownList({
  shares = {},
  members = [],
  splitType,
  total,
  animated = true,
}) {
  const typeMeta = SPLIT_LABELS[splitType] || { label: splitType, emoji: '•' };
  const entries = members
    .filter((m) => shares[m.user?.id ?? m.userId] != null)
    .map((m) => {
      const id = m.user?.id ?? m.userId;
      const amount = shares[id] ?? 0;
      const pct = total > 0 ? (amount / total) * 100 : 0;
      return { id, member: m, amount, pct };
    });

  if (entries.length === 0) return null;

  const Wrapper = animated ? motion.ul : 'ul';
  const Item = animated ? motion.li : 'li';

  return (
    <div className="rounded-xl border border-line bg-canvas/60 p-3">
      <p className="mb-2 text-xs font-medium text-ink-secondary">
        {typeMeta.emoji} {typeMeta.label} split
      </p>
      <Wrapper className="space-y-2" {...(animated ? { initial: 'hidden', animate: 'visible' } : {})}>
        {entries.map(({ id, member, amount, pct }, i) => (
          <Item
            key={id}
            {...(animated
              ? {
                  initial: { opacity: 0, x: -8 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: i * 0.04 },
                }
              : {})}
            className="flex items-center gap-2 rounded-lg bg-surface px-2 py-1.5"
          >
            <Avatar
              src={member.user?.avatar}
              name={member.user?.fullName || member.fullName}
              size="xs"
            />
            <span className="min-w-0 flex-1 truncate text-sm text-ink">
              {member.user?.fullName || member.fullName}
            </span>
            <div className="text-right">
              <p className="text-sm font-semibold text-ink">₹{amount.toFixed(2)}</p>
              <p className="text-[10px] text-ink-muted">{pct.toFixed(0)}%</p>
            </div>
          </Item>
        ))}
      </Wrapper>
    </div>
  );
}
