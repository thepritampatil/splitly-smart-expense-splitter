import { motion } from 'framer-motion';
import { Clock, CheckCircle2, Wallet, AlertCircle } from 'lucide-react';
import { StatCard } from '../ui';
import { fadeUpItem, staggerContainer } from '../../lib/motion';

export default function SettlementsGlobalStats({
  pendingCount = 0,
  processingCount = 0,
  completedCount = 0,
  awaitingConfirm = 0,
  loading,
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="skeleton h-24 rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="grid grid-cols-2 gap-3 sm:grid-cols-4"
    >
      <motion.div variants={fadeUpItem}>
        <StatCard label="Pending" count={pendingCount} icon={Wallet} color="yellow" sub="All groups" />
      </motion.div>
      <motion.div variants={fadeUpItem}>
        <StatCard label="Processing" count={processingCount} icon={Clock} color="accent" sub="In progress" />
      </motion.div>
      <motion.div variants={fadeUpItem}>
        <StatCard
          label="Awaiting you"
          count={awaitingConfirm}
          icon={AlertCircle}
          color="red"
          sub="Confirm receipt"
        />
      </motion.div>
      <motion.div variants={fadeUpItem}>
        <StatCard label="Completed" count={completedCount} icon={CheckCircle2} color="green" sub="All time" />
      </motion.div>
    </motion.div>
  );
}
