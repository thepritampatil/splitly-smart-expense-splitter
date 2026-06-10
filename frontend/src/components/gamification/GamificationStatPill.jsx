import { motion } from 'framer-motion';

const ACCENTS = {
  brand: 'border-brand-100 bg-brand-50/60 text-brand-700',
  amber: 'border-warning/30 bg-warning-light/60 text-amber-700',
  emerald: 'border-success/30 bg-success-light/60 text-emerald-700',
  slate: 'border-line bg-canvas/80 text-ink-secondary',
};

export default function GamificationStatPill({ icon: Icon, label, value, accent = 'brand' }) {
  return (
    <motion.div
      whileHover={{ y: -1 }}
      className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${ACCENTS[accent]}`}
    >
      {Icon && <Icon size={14} className="shrink-0 opacity-80" />}
      <div className="min-w-0">
        <p className="text-[10px] font-medium uppercase tracking-wide opacity-80">{label}</p>
        <p className="truncate text-sm font-semibold">{value}</p>
      </div>
    </motion.div>
  );
}
