import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { fadeUpItem } from '../../lib/motion';

export default function DashboardHero({ greeting, firstName, onAddExpense, subtitle }) {
  return (
    <motion.div
      variants={fadeUpItem}
      initial="initial"
      animate="animate"
      className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
          {greeting}, {firstName}
          <span className="ml-1.5" aria-hidden>👋</span>
        </h1>
        <p className="mt-2 max-w-xl text-sm text-ink-secondary sm:text-base">
          {subtitle || "Here's what's happening across your groups today."}
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button type="button" onClick={onAddExpense} className="btn-primary text-sm shadow-md hover:shadow-lg">
          <Plus size={16} /> Add expense
        </button>
        <Link to="/groups" className="btn-secondary text-sm">
          View groups
        </Link>
      </div>
    </motion.div>
  );
}
