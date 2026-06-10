import { motion } from 'framer-motion';
import { Avatar } from '../ui';
import { StaggerGrid } from '../motion';
import { fadeUpItem } from '../../lib/motion';

const RANK_STYLES = {
  1: 'border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50',
  2: 'border-slate-200 bg-gradient-to-r from-slate-50 to-zinc-50',
  3: 'border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50',
};

const RANK_MEDALS = { 1: '🥇', 2: '🥈', 3: '🥉' };

export default function LeaderboardCard({ entries = [], loading, title = 'Group leaderboard' }) {
  if (loading) {
    return <div className="glass-card p-4"><div className="skeleton h-32 rounded-lg" /></div>;
  }

  return (
    <div className="glass-card p-4">
      <p className="mb-3 text-sm font-semibold text-ink">{title}</p>
      {entries.length === 0 ? (
        <p className="py-4 text-center text-xs text-ink-muted">Leaderboard fills as members stay active</p>
      ) : (
        <StaggerGrid className="space-y-2">
          {entries.slice(0, 5).map((e) => {
            const podium = RANK_STYLES[e.rank];
            return (
              <motion.div
                key={e.userId}
                variants={fadeUpItem}
                layout
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5
                  ${podium || 'border-line/60 bg-canvas/50'}`}
              >
                <span className="w-7 text-center text-sm">
                  {RANK_MEDALS[e.rank] || (
                    <span className={`text-xs font-bold ${e.rank <= 5 ? 'text-brand-600' : 'text-ink-muted'}`}>
                      #{e.rank}
                    </span>
                  )}
                </span>
                <Avatar src={e.avatar} name={e.fullName} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{e.fullName}</p>
                  <p className="text-[10px] text-ink-muted">{e.label}</p>
                </div>
                <span className="font-display text-sm font-bold text-success">
                  {Number(e.score).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </span>
              </motion.div>
            );
          })}
        </StaggerGrid>
      )}
    </div>
  );
}
