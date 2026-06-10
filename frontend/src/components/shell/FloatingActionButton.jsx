import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

export default function FloatingActionButton({ onClick, label = 'Add expense', className = '' }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      whileHover={{ scale: 1.06, y: -3 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`fab fixed left-1/2 z-40 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-2xl bg-gradient-primary text-white shadow-lg ${className}`}
    >
      <Plus size={26} strokeWidth={2.5} />
    </motion.button>
  );
}
