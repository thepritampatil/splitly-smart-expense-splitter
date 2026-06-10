import { Monitor, Moon, Sun } from 'lucide-react';
import { Card, SectionHeader } from '../ui';
import { useTheme } from '../../context/ThemeContext';

const OPTIONS = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Monitor },
];

export default function ThemeSettingsCard() {
  const { preference, setPreference } = useTheme();

  return (
    <Card>
      <SectionHeader title="Appearance" subtitle="Theme persists across sessions" />
      <div className="grid grid-cols-3 gap-2">
        {OPTIONS.map(({ id, label, icon: Icon }) => {
          const active = preference === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setPreference(id)}
              className={`flex min-h-[72px] flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 text-xs font-medium transition-all touch-manipulation
                ${active
                  ? 'border-brand-400 bg-brand-50 text-brand-700 shadow-sm dark:border-brand-500/50 dark:bg-brand-500/15 dark:text-brand-300'
                  : 'border-line bg-canvas text-ink-secondary hover:border-brand-200 hover:text-ink dark:hover:border-brand-500/30'}`}
            >
              <Icon size={18} className={active ? 'text-brand-600 dark:text-brand-400' : ''} />
              {label}
            </button>
          );
        })}
      </div>
    </Card>
  );
}
