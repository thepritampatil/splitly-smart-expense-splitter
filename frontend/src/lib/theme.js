/**
 * SplitNest V2 design tokens — fintech SaaS light theme
 */

export const tokens = {
  colors: {
    primary: '#7C5CFF',
    primaryHover: '#6B4FE8',
    secondary: '#9B7BFF',
    accent: '#14B8A6',
    success: '#22C55E',
    warning: '#F59E0B',
    danger: '#EF4444',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    border: '#E5E7EB',
    textPrimary: '#0F172A',
    textSecondary: '#64748B',
    textMuted: '#94A3B8',
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    weights: { medium: 500, semibold: 600, bold: 700 },
    display: { min: '2.75rem', max: '4rem' },
    section: { min: '1.75rem', max: '2.25rem' },
    body: { sm: '0.875rem', base: '1rem' },
  },
  radius: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
  },
  shadow: {
    card: '0 1px 3px rgba(15, 23, 42, 0.06), 0 4px 16px rgba(15, 23, 42, 0.04)',
    cardHover: '0 4px 12px rgba(124, 92, 255, 0.12), 0 8px 24px rgba(15, 23, 42, 0.08)',
    elevated: '0 8px 32px rgba(124, 92, 255, 0.1), 0 2px 8px rgba(15, 23, 42, 0.06)',
    fab: '0 8px 28px rgba(124, 92, 255, 0.35)',
  },
  gradient: {
    primary: 'linear-gradient(135deg, #9B7BFF 0%, #7C5CFF 50%, #6B4FE8 100%)',
    hero: 'linear-gradient(135deg, rgba(124, 92, 255, 0.08) 0%, rgba(20, 184, 166, 0.06) 100%)',
    text: 'linear-gradient(135deg, #7C5CFF 0%, #9B7BFF 40%, #14B8A6 100%)',
    mesh: `
      radial-gradient(ellipse 80% 50% at 0% 0%, rgba(124, 92, 255, 0.12), transparent 50%),
      radial-gradient(ellipse 60% 40% at 100% 0%, rgba(20, 184, 166, 0.08), transparent 45%),
      radial-gradient(ellipse 50% 30% at 50% 100%, rgba(155, 123, 255, 0.06), transparent 50%)
    `,
  },
};

/** Per-group accent themes (light surfaces) */
export const GROUP_THEMES = {
  HOSTEL: {
    gradient: 'from-violet-500/15 via-indigo-400/10 to-fuchsia-500/10',
    bar: 'from-violet-500 via-indigo-500 to-violet-600',
    glow: 'shadow-violet-500/15',
    accent: 'text-violet-600',
    ring: 'ring-violet-500/25',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  TRIP: {
    gradient: 'from-cyan-500/15 via-sky-400/10 to-teal-500/10',
    bar: 'from-cyan-500 via-sky-500 to-teal-500',
    glow: 'shadow-cyan-500/15',
    accent: 'text-cyan-600',
    ring: 'ring-cyan-500/25',
    badgeClass: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  },
  FLATMATES: {
    gradient: 'from-amber-500/15 via-orange-400/10 to-rose-500/10',
    bar: 'from-amber-500 via-orange-500 to-rose-400',
    glow: 'shadow-amber-500/15',
    accent: 'text-amber-600',
    ring: 'ring-amber-500/25',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  COLLEGE: {
    gradient: 'from-emerald-500/15 via-green-400/10 to-lime-500/10',
    bar: 'from-emerald-500 via-green-500 to-lime-500',
    glow: 'shadow-emerald-500/15',
    accent: 'text-emerald-600',
    ring: 'ring-emerald-500/25',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  OFFICE: {
    gradient: 'from-slate-400/15 via-blue-400/10 to-indigo-500/10',
    bar: 'from-slate-500 via-blue-500 to-indigo-500',
    glow: 'shadow-blue-500/15',
    accent: 'text-blue-600',
    ring: 'ring-blue-500/25',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  OTHER: {
    gradient: 'from-brand-500/15 via-purple-400/10 to-pink-500/10',
    bar: 'from-brand-500 via-purple-500 to-pink-400',
    glow: 'shadow-brand-500/15',
    accent: 'text-brand-600',
    ring: 'ring-brand-500/25',
    badgeClass: 'bg-brand-50 text-brand-700 border-brand-200',
  },
};

export function getGroupTheme(type) {
  return GROUP_THEMES[type] || GROUP_THEMES.OTHER;
}
