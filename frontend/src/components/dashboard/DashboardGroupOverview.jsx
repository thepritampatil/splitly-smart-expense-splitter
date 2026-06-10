import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { Card, SectionHeader, GROUP_TYPE_CONFIG } from '../ui';
import { staggerContainer, fadeUpItem } from '../../lib/motion';

export default function DashboardGroupOverview({
  groups = [],
  groupBreakdown = [],
  loading,
}) {
  const breakdownById = Object.fromEntries(
    (groupBreakdown || []).map((b) => [String(b.groupId), b]),
  );

  return (
    <Card padding className="card-premium">
      <SectionHeader title="Your groups" subtitle="Quick links to group workspaces" actionTo="/groups" />

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="skeleton h-16 rounded-xl" />)}
        </div>
      ) : groups.length === 0 ? (
        <p className="py-8 text-center text-sm text-ink-muted">Create a group to get started</p>
      ) : (
        <motion.ul
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-3"
        >
          {groups.slice(0, 6).map((g) => {
            const typeConfig = GROUP_TYPE_CONFIG[g.type || g.groupType] || GROUP_TYPE_CONFIG.OTHER;
            const emoji = g.avatar?.length <= 2 ? g.avatar : typeConfig.emoji;
            const fin = breakdownById[String(g.id)];
            const net = Number(fin?.netBalance ?? 0);

            return (
              <motion.li key={g.id} variants={fadeUpItem}>
                <Link
                  to={`/groups/${g.id}`}
                  className="group block rounded-xl border border-line bg-canvas/30 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-100 hover:shadow-card-hover dark:hover:border-brand-500/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-xl shadow-sm">
                      {emoji}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate font-semibold text-ink group-hover:text-brand-700 dark:group-hover:text-brand-400">
                          {g.groupName}
                        </p>
                        <ArrowRight size={14} className="shrink-0 text-ink-muted opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-secondary">
                        <Users size={12} /> {g.members?.length || 0} members
                        <span className="text-ink-muted">·</span>
                        ₹{Number(g.totalExpenses || 0).toLocaleString('en-IN')} group spend
                      </p>
                    </div>
                    {fin && (
                      <div className="shrink-0 text-right">
                        <p className={`text-sm font-bold ${net >= 0 ? 'text-success' : 'text-danger'}`}>
                          {net >= 0 ? '+' : '-'}₹{Math.abs(net).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </p>
                        <p className="text-[10px] text-ink-muted">your net</p>
                      </div>
                    )}
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>
      )}
    </Card>
  );
}
