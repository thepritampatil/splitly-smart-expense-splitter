import { motion, AnimatePresence } from 'framer-motion';
import { useMemo } from 'react';

const COLORS = ['#7C5CFF', '#14B8A6', '#22C55E', '#F59E0B', '#9B7BFF', '#EF4444'];

function Particle({ delay, x, color }) {
  return (
    <motion.span
      className="pointer-events-none absolute h-2 w-2 rounded-sm"
      style={{ backgroundColor: color, left: `${x}%`, top: '40%' }}
      initial={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      animate={{
        opacity: [1, 1, 0],
        y: [0, -120 - Math.random() * 80, 40],
        x: [(Math.random() - 0.5) * 40, (Math.random() - 0.5) * 160],
        rotate: Math.random() * 720,
        scale: [1, 1.2, 0.5],
      }}
      transition={{ duration: 1.8, delay, ease: 'easeOut' }}
    />
  );
}

export default function SettlementSuccessCelebration({ show, onDone }) {
  const particles = useMemo(
    () => Array.from({ length: 24 }, (_, i) => ({
      id: i,
      delay: Math.random() * 0.3,
      x: 10 + Math.random() * 80,
      color: COLORS[i % COLORS.length],
    })),
    [show]
  );

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center"
          aria-live="polite"
        >
          <div className="relative h-full w-full max-w-lg">
            {particles.map((p) => (
              <Particle key={p.id} delay={p.delay} x={p.x} color={p.color} />
            ))}
          </div>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="absolute rounded-2xl border border-success/30 bg-surface px-8 py-6 text-center shadow-elevated"
          >
            <motion.span
              className="text-4xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5 }}
              role="img"
              aria-hidden
            >
              🎉
            </motion.span>
            <p className="mt-2 font-display text-lg font-bold text-ink">Payment confirmed!</p>
            <p className="text-sm text-ink-secondary">Trust score updated</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
