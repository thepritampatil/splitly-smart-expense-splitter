import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mountain } from 'lucide-react';
import { useGamificationStore } from '../../store';
import { computeGamificationProgress } from '../../lib/gamificationLevel';
export default function SidebarGamificationCard() {
  const { summary } = useGamificationStore();
  const stats = summary?.stats;
  const { level, xpInLevel } = computeGamificationProgress(stats);
  const xpMax = 100;

  return (
    <Link to="/settings" className="mx-3 mb-3 block touch-manipulation">
      <motion.div
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="sidebar-xp-card relative overflow-hidden rounded-2xl p-4 text-white"
      >
        <div className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10 blur-xl" />
        <Mountain size={48} className="pointer-events-none absolute bottom-0 right-0 text-white/10" strokeWidth={1} />

        <p className="relative text-[10px] font-semibold uppercase tracking-wider text-white/80">
          Level {level} Explorer
        </p>
        <p className="relative mt-0.5 text-sm font-bold">Keep the streak alive</p>

        <div className="relative mt-3">
          <div className="mb-1 flex justify-between text-[10px] font-medium text-white/90">
            <span>{xpInLevel} XP</span>
            <span>{xpMax} XP</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/20">
            <motion.div
              className="h-full rounded-full bg-white shadow-sm"
              initial={{ width: 0 }}
              animate={{ width: `${xpInLevel}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
