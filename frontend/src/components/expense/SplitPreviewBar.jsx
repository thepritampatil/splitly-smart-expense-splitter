import { motion, AnimatePresence } from 'framer-motion';
import AnimatedNumber from '../motion/AnimatedNumber';

export default function SplitPreviewBar({ total, allocated, remaining, validation, splitType }) {
  const isPercent = splitType === 'PERCENTAGE';
  const target = isPercent ? 100 : total;
  const current = isPercent ? (100 - (validation.remaining ?? 0)) : allocated;
  const progress = target > 0 ? Math.min(100, (current / target) * 100) : 0;

  return (
    <motion.div
      layout
      className="rounded-xl border border-line bg-gradient-to-br from-brand-50/80 to-surface p-4"
    >
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-medium text-ink-secondary">
          {isPercent ? 'Percentage allocated' : 'Amount allocated'}
        </span>
        <span className={validation.valid ? 'font-semibold text-success' : 'font-semibold text-warning'}>
          {isPercent ? (
            <>
              <AnimatedNumber value={current} format={(n) => `${n.toFixed(1)}%`} /> / 100%
            </>
          ) : (
            <>
              ₹<AnimatedNumber value={allocated} format={(n) => n.toFixed(2)} />
              {' / '}
              ₹{total.toFixed(2)}
            </>
          )}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-canvas">
        <motion.div
          className={`h-full rounded-full ${validation.valid ? 'bg-gradient-to-r from-accent to-success' : 'bg-warning'}`}
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
      <AnimatePresence mode="wait">
        {validation.message ? (
          <motion.p
            key="err"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 text-xs text-danger"
          >
            {validation.message}
          </motion.p>
        ) : validation.valid && total > 0 ? (
          <motion.p
            key="ok"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-2 text-xs font-medium text-success"
          >
            Split looks good ✓
            {!isPercent && remaining !== 0 && (
              <span className="text-ink-muted"> · ₹{Math.abs(remaining).toFixed(2)} remaining</span>
            )}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
