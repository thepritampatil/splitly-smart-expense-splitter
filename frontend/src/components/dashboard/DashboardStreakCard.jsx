import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export default function DashboardStreakCard({ streakCount = 0 }) {
  const today = new Date().getDay();
  const mondayIndex = today === 0 ? 6 : today - 1;
  const activeDays = Math.min(streakCount, 7);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="sidebar-xp-card relative overflow-hidden rounded-2xl p-4 text-white"
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 blur-2xl" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Settlement streak</p>
          <p className="mt-1 font-display text-2xl font-bold">
            {streakCount} <span className="text-lg font-semibold">Day{streakCount !== 1 ? 's' : ''}</span>
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
          <Flame size={22} className="text-amber-200" />
        </div>
      </div>

      <div className="relative mt-4 flex justify-between gap-1">
        {DAYS.map((day, i) => {
          const isToday = i === mondayIndex;
          const isActive = i < activeDays || (isToday && streakCount > 0);
          return (
            <div key={`${day}-${i}`} className="flex flex-1 flex-col items-center gap-1">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`flex h-8 w-full max-w-[36px] items-center justify-center rounded-lg text-xs font-bold
                  ${isActive ? 'bg-white/25 text-white' : 'bg-white/10 text-white/50'}
                  ${isToday && streakCount > 0 ? 'ring-2 ring-amber-300/80' : ''}`}
              >
                {isToday && streakCount > 0 ? <Flame size={14} /> : day}
              </motion.div>
            </div>
          );
        })}
      </div>

      {streakCount > 0 && (
        <Link
          to="/settlements"
          className="relative mt-3 block text-center text-[10px] font-medium text-white/90 underline-offset-2 hover:underline"
        >
          Keep it going →
        </Link>
      )}
    </motion.div>
  );
}
