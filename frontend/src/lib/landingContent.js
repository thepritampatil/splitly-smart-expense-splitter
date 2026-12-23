import {
  Users, Zap, Shield, TrendingUp, IndianRupee, Activity, Lock, Sparkles,
} from 'lucide-react';

export const LANDING_NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Why SplitNest', href: '#features' },
];

export const LANDING_FEATURES = [
  {
    icon: IndianRupee,
    title: 'Smart Expense Splitting',
    desc: 'Equal or exact split with automatic balance calculation across all group members.',
    color: 'brand',
  },
  {
    icon: Zap,
    title: 'Debt Optimization Algorithm',
    desc: 'Greedy algorithm minimizes total transactions needed to settle all group debts.',
    color: 'amber',
  },
  {
    icon: Shield,
    title: 'Two-Step Settlement',
    desc: 'Payer marks payment, receiver confirms — complete transparency, no disputes.',
    color: 'emerald',
  },
  {
    icon: Activity,
    title: 'Live Activity Feed',
    desc: 'Every action is logged — expenses added, payments made, members joined.',
    color: 'purple',
  },
  {
    icon: TrendingUp,
    title: 'Spending Analytics',
    desc: 'Monthly trends and category breakdowns with beautiful interactive charts.',
    color: 'rose',
  },
  {
    icon: Users,
    title: 'Friend List System',
    desc: 'Auto-adds group members to your friend list for quick future invites.',
    color: 'cyan',
  },
];

export const LANDING_STEPS = [
  {
    step: '1',
    title: 'Create a Group',
    desc: 'Set up hostel, trip, or flatmate groups and invite members.',
    color: 'bg-brand-500',
  },
  {
    step: '2',
    title: 'Add Members',
    desc: 'Invite friends by email or pick from your friend list.',
    color: 'bg-emerald-500',
  },
  {
    step: '3',
    title: 'Add Expenses',
    desc: 'Log who paid, split equally or by exact amount.',
    color: 'bg-sky-500',
  },
  {
    step: '4',
    title: 'Optimize Debts',
    desc: 'Minimum transactions to settle everything fairly.',
    color: 'bg-amber-500',
  },
  {
    step: '5',
    title: 'Settle & Earn XP',
    desc: 'Two-step settlements with badges, streaks, and trust score.',
    color: 'bg-teal-500',
  },
];

export const LANDING_USE_CASES = [
  { emoji: '🏠', label: 'Hostel Mates', desc: 'Shared rent, mess, and utilities' },
  { emoji: '🏖️', label: 'Trip Groups', desc: 'Travel, stays, and activities' },
  { emoji: '🛏️', label: 'Flatmates', desc: 'Groceries, bills, and chores' },
  { emoji: '🎓', label: 'College Events', desc: 'Fests, trips, and club spends' },
  { emoji: '💼', label: 'Office Outings', desc: 'Team lunches and offsites' },
  { emoji: '👨‍👩‍👧', label: 'Family Trips', desc: 'Vacations and celebrations' },
];

export const LANDING_TRUST_ITEMS = [
  { icon: Lock, text: 'Secure & Private' },
  { icon: Zap, text: 'Smart Debt Optimization' },
  { icon: Sparkles, text: 'Free to use' },
];

export const FEATURE_ICON_STYLES = {
  brand: 'bg-brand-50 text-brand-600 border-brand-100',
  amber: 'bg-amber-50 text-amber-600 border-amber-100',
  emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  purple: 'bg-purple-50 text-purple-600 border-purple-100',
  rose: 'bg-rose-50 text-rose-600 border-rose-100',
  cyan: 'bg-cyan-50 text-cyan-600 border-cyan-100',
};

export const LANDING_FOOTER_LINKS = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'How it Works', href: '#how-it-works' },
    { label: 'Settlements', href: '/login' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Contact', href: '#' },
  ],
  Legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
  ],
};
