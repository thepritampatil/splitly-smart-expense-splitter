import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Modal, Avatar, FormField } from '../ui';
import { useGroupStore, useUserStore } from '../../store';

export default function InviteMemberModal({ groupId, onClose }) {
  const { inviteMember } = useGroupStore();
  const { searchResults, searching, searchUsers, clearSearch } = useUserStore();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => { if (query.length >= 2) searchUsers(query); else clearSearch(); }, 300);
    return () => clearTimeout(t);
  }, [query]);

  const handleInvite = async (email) => {
    setLoading(true);
    const ok = await inviteMember(groupId, email);
    setLoading(false);
    if (ok) { setQuery(''); clearSearch(); }
  };

  return (
    <Modal title="Invite Member" onClose={onClose} size="sm">
      <FormField label="Search by name or email">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="name or email@example.com"
            className="input-field pl-8 text-sm"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(''); clearSearch(); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted transition-colors hover:text-ink-secondary"
            >
              <X size={13} />
            </button>
          )}
        </div>
      </FormField>

      {searching && <p className="py-2 text-center text-xs text-ink-muted">Searching…</p>}

      {searchResults.length > 0 && (
        <div className="mt-2 space-y-1">
          {searchResults.map((u) => (
            <div
              key={u.id}
              className="flex items-center gap-2.5 rounded-xl border border-line bg-canvas/50 p-2.5"
            >
              <Avatar src={u.avatar} name={u.fullName} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-ink">{u.fullName}</p>
                <p className="truncate text-xs text-ink-muted">{u.email}</p>
              </div>
              <button
                type="button"
                onClick={() => handleInvite(u.email)}
                disabled={loading}
                className="btn-primary px-3 py-1.5 text-xs"
              >
                Invite
              </button>
            </div>
          ))}
        </div>
      )}

      {query.includes('@') && searchResults.length === 0 && (
        <div className="mt-3 rounded-xl border border-line bg-brand-50/40 p-3">
          <p className="mb-2 text-xs text-ink-secondary">Send invite to:</p>
          <div className="flex items-center justify-between gap-3">
            <p className="truncate text-sm text-ink">{query}</p>
            <button
              type="button"
              onClick={() => handleInvite(query)}
              disabled={loading}
              className="btn-primary shrink-0 px-3 py-1.5 text-xs"
            >
              Send Invite
            </button>
          </div>
        </div>
      )}

      <p className="mt-3 text-xs text-ink-muted">
        The user must have a SplitNest account. They&apos;ll need to accept the invite.
      </p>
    </Modal>
  );
}
