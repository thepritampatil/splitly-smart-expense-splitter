import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Check } from 'lucide-react';
import { useGroupStore } from '../store';
import { EmptyState, GROUP_TYPE_CONFIG } from '../components/ui';
import { PageContainer } from '../components/shell';
import PageTitle from '../components/ui/PageTitle';
import api from '../services/api';

export default function InvitesPage() {
  const { acceptInvite } = useGroupStore();
  const [pendingGroups, setPendingGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState(null);

  const loadPending = async () => {
    try {
      const res = await api.get('/groups/pending');
      setPendingGroups(res.data || []);
    } catch {
      setPendingGroups([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadPending(); }, []);

  const handleAccept = async (groupId) => {
    setAccepting(groupId);
    const ok = await acceptInvite(groupId);
    setAccepting(null);
    if (ok) setPendingGroups((prev) => prev.filter((g) => g.id !== groupId));
  };

  return (
    <PageContainer maxWidth="2xl">
      <PageTitle title="Invitations" subtitle="Pending group invites waiting for you" emoji="📬" />

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => <div key={i} className="skeleton h-20 rounded-xl" />)}
        </div>
      ) : pendingGroups.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No pending invitations"
          description="When someone invites you to a group, it will appear here"
        />
      ) : (
        <motion.div className="space-y-3">
          {pendingGroups.map((g) => {
            const typeConfig = GROUP_TYPE_CONFIG[g.type] || GROUP_TYPE_CONFIG.OTHER;
            const emoji = g.avatar?.length <= 2 ? g.avatar : typeConfig.emoji;
            return (
              <motion.div
                key={g.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card flex items-center gap-4 p-4"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-line bg-canvas text-2xl">
                  {emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-ink">{g.groupName}</h3>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    {typeConfig.label} · {g.members?.length || 0} members
                    {g.createdBy && ` · Invited by ${g.createdBy.fullName}`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAccept(g.id)}
                  disabled={accepting === g.id}
                  className="flex items-center gap-1.5 rounded-lg border border-success/30 bg-success-light px-3 py-2 text-sm font-medium text-emerald-700 transition-all hover:bg-emerald-100 disabled:opacity-60"
                >
                  <Check size={14} /> {accepting === g.id ? '…' : 'Accept'}
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      <div className="mt-6 rounded-xl border border-line bg-brand-50/40 p-4">
        <p className="flex items-start gap-2 text-xs text-ink-secondary">
          <Bell size={13} className="mt-0.5 flex-shrink-0 text-brand-600" />
          Accepting an invite automatically adds group members to your friend list for quick future invites.
        </p>
      </div>
    </PageContainer>
  );
}
