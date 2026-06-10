import { Receipt, Wallet, Users, Zap, Sparkles } from 'lucide-react';

const STATS = [
  { key: 'total', label: 'Total events', icon: Zap, color: 'text-brand-600 dark:text-brand-400', bg: 'bg-brand-50 dark:bg-brand-500/10' },
  { key: 'EXPENSES', label: 'Expenses', icon: Receipt, color: 'text-accent-dark dark:text-accent', bg: 'bg-accent-light dark:bg-accent-light/20' },
  { key: 'PAYMENTS', label: 'Settlements', icon: Wallet, color: 'text-warning dark:text-warning', bg: 'bg-warning-light dark:bg-warning-light/20' },
  { key: 'MEMBERS', label: 'Members', icon: Users, color: 'text-success dark:text-success', bg: 'bg-success-light dark:bg-success-light/20' },
  { key: 'GROUPS', label: 'Groups', icon: Sparkles, color: 'text-brand-600 dark:text-brand-400', bg: 'bg-brand-50 dark:bg-brand-500/10' },
];

export default function ActivityStatsBar({ counts = {} }) {
  return (
    <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {STATS.map(({ key, label, icon: Icon, color, bg }) => (
        <div key={key} className={`rounded-xl border border-line p-3 ${bg}`}>
          <div className={`mb-1 flex items-center gap-1.5 text-xs ${color}`}>
            <Icon size={13} /> {label}
          </div>
          <p className="font-display text-xl font-bold text-ink">{counts[key] ?? 0}</p>
        </div>
      ))}
    </div>
  );
}
