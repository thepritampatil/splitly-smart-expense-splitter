import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, ArrowRight, Receipt, Zap } from 'lucide-react';
import { GROUP_TYPE_CONFIG } from '../ui';
import { getGroupTheme } from '../../lib/theme';
import { fadeUpItem } from '../../lib/motion';
import AvatarStack from '../domain/AvatarStack';

function activityProgress(group) {
  const members = group.members?.length || 0;
  const spend = Number(group.totalExpenses || 0);
  const score = Math.min(100, Math.round(members * 12 + Math.log10(spend + 1) * 15));
  return score;
}

export default function GroupCard({ group, viewMode = 'grid' }) {
  const groupType = group.type || group.groupType;
  const typeConfig = GROUP_TYPE_CONFIG[groupType] || GROUP_TYPE_CONFIG.OTHER;
  const theme = getGroupTheme(groupType);
  const emoji = group.avatar?.length <= 2 ? group.avatar : typeConfig.emoji;
  const total = Number(group.totalExpenses || 0);
  const members = group.members?.filter((m) => m.status === 'ACCEPTED' || !m.status) || group.members || [];
  const progress = activityProgress(group);
  const memberUsers = members.map((m) => m.user).filter(Boolean);

  if (viewMode === 'list') {
    return (
      <motion.div variants={fadeUpItem} layout>
        <Link to={`/groups/${group.id}`} className="glass-card-interactive group flex overflow-hidden">
          <div className={`w-1 shrink-0 bg-gradient-to-b ${theme.bar}`} />
          <div className="flex min-w-0 flex-1 items-center gap-4 p-4">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-xl shadow-sm ring-1 ${theme.ring}`}>
              {emoji}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="truncate font-semibold text-ink group-hover:text-brand-700">{group.groupName}</h3>
                <span className={`hidden rounded-full border px-2 py-0.5 text-[10px] font-semibold sm:inline-flex ${theme.badgeClass}`}>
                  {typeConfig.label}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-ink-secondary">{group.description || typeConfig.label}</p>
            </div>
            <div className="hidden items-center gap-4 sm:flex">
              <AvatarStack users={memberUsers} max={4} size="xs" />
              <div className="text-right">
                <p className="text-sm font-bold text-ink">₹{total.toLocaleString('en-IN')}</p>
                <p className="text-[10px] text-ink-muted">{members.length} members</p>
              </div>
            </div>
            <ArrowRight size={16} className="shrink-0 text-ink-muted group-hover:text-brand-600" />
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div variants={fadeUpItem} layout>
      <Link to={`/groups/${group.id}`} className="glass-card-interactive group block overflow-hidden">
        <div className={`h-1 bg-gradient-to-r ${theme.bar}`} />
        <div className="p-5">
          <div className="mb-4 flex items-start justify-between gap-2">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface text-2xl shadow-sm ring-1 ${theme.ring}`}>
              {emoji}
            </div>
            <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${theme.badgeClass}`}>
              {typeConfig.emoji} {typeConfig.label}
            </span>
          </div>

          <h3 className="font-display truncate text-base font-semibold text-ink transition-colors group-hover:text-brand-700">
            {group.groupName}
          </h3>
          {group.description && (
            <p className="mt-1 line-clamp-2 text-xs text-ink-secondary">{group.description}</p>
          )}

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-ink-secondary">
              <Users size={12} /> {members.length}
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
              <Receipt size={12} className="text-brand-500" />
              ₹{total.toLocaleString('en-IN')}
            </div>
          </div>

          {memberUsers.length > 0 && (
            <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
              <AvatarStack users={memberUsers} max={4} size="xs" />
              <span className="flex items-center gap-1 text-[10px] font-medium text-accent-dark">
                <Zap size={10} /> Active
              </span>
            </div>
          )}

          <div className="mt-3">
            <div className="mb-1 flex justify-between text-[10px] text-ink-muted">
              <span>Group activity</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-canvas">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${theme.bar}`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          <div className="mt-4 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
            <span className="btn-secondary flex-1 justify-center py-1.5 text-xs pointer-events-none">
              Open group
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
