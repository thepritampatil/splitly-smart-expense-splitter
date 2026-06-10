import { motion } from 'framer-motion';
import { Avatar } from '../ui';
import { ProgressBar } from '../ui';
import { computeGamificationProgress } from '../../lib/gamificationLevel';
import AnimatedNumber from '../motion/AnimatedNumber';

export default function ProfileHero({ user, stats, loading }) {
  const progress = computeGamificationProgress(stats);

  if (loading && !user) {
    return <div className="skeleton mb-6 h-40 rounded-3xl" />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="page-hero mb-6"
    >
      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="relative shrink-0">
          <Avatar src={user?.avatar} name={user?.fullName} size="xl" className="ring-4 ring-brand-100" />
          <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-primary text-xs font-bold text-white shadow-md">
            {progress.level}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Your profile</p>
          <h1 className="font-display truncate text-2xl font-bold text-ink sm:text-3xl">{user?.fullName}</h1>
          <p className="mt-0.5 text-sm text-ink-secondary">{user?.email}</p>
          {user?.createdAt && (
            <p className="mt-1 text-xs text-ink-muted">
              Member since {new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </p>
          )}

          <div className="mt-4 max-w-md">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-ink-secondary">
                Level {progress.level} · <AnimatedNumber value={progress.xp} format={(n) => `${Math.round(n)} XP`} />
              </span>
              <span className="text-ink-muted">{progress.xpToNext} XP to next</span>
            </div>
            <ProgressBar value={progress.xpInLevel} max={100} color="brand" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
