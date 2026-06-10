import { motion } from 'framer-motion';

const STEPS = [
  { key: 'PENDING', label: 'Pending', emoji: '⏳' },
  { key: 'PROCESSING', label: 'Sent', emoji: '💸' },
  { key: 'COMPLETED', label: 'Done', emoji: '✅' },
];

const STATUS_INDEX = { PENDING: 0, PROCESSING: 1, COMPLETED: 2 };

export default function SettlementStatusTrack({ status = 'PENDING' }) {
  const activeIdx = STATUS_INDEX[status] ?? 0;

  return (
    <div className="mt-3 flex items-center gap-0">
      {STEPS.map((step, i) => {
        const done = i < activeIdx;
        const active = i === activeIdx;
        const pending = i > activeIdx;
        return (
          <div key={step.key} className="flex flex-1 flex-col items-center">
            <div className="flex w-full items-center">
              {i > 0 && (
                <div
                  className={`h-0.5 flex-1 transition-colors ${done ? 'bg-success' : active ? 'bg-brand-300' : 'bg-line'}`}
                />
              )}
              <motion.div
                layout
                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs transition-all
                  ${done ? 'bg-success-light ring-2 ring-success/30' : ''}
                  ${active ? 'bg-brand-100 ring-2 ring-brand-400 scale-110 shadow-sm' : ''}
                  ${pending ? 'bg-canvas ring-1 ring-line' : ''}`}
                title={step.label}
                animate={active ? { scale: [1, 1.08, 1] } : {}}
                transition={{ duration: 0.4 }}
              >
                {step.emoji}
              </motion.div>
              {i < STEPS.length - 1 && (
                <div
                  className={`h-0.5 flex-1 transition-colors ${done ? 'bg-success' : 'bg-line'}`}
                />
              )}
            </div>
            <span
              className={`mt-1.5 text-[9px] font-semibold uppercase tracking-wide
                ${active ? 'text-brand-600' : done ? 'text-success' : 'text-ink-muted'}`}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
