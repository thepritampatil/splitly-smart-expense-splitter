import {
  LayoutDashboard, Users, Wallet, TrendingUp, Activity,
  Settings, Plus, MoreHorizontal, Bell, Lightbulb,
} from 'lucide-react';

export const SIDEBAR_COLLAPSED_KEY = 'splitnest_sidebar_collapsed';

export const MAIN_NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/groups', icon: Users, label: 'Groups' },
  { to: '/settlements', icon: Wallet, label: 'Settlements' },
  { to: '/analytics', icon: TrendingUp, label: 'Analytics' },
  { to: '/insights', icon: Lightbulb, label: 'Insights' },
  { to: '/activity', icon: Activity, label: 'Activity' },
];

export const ACCOUNT_NAV_ITEMS = [
  { to: '/settings', icon: Settings, label: 'Settings' },
  { to: '/invites', icon: Bell, label: 'Invites' },
];

export const MOBILE_NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Home', id: 'dashboard' },
  { to: '/groups', icon: Users, label: 'Groups', id: 'groups' },
  { id: 'add-expense', action: 'expense', icon: Plus, label: 'Add', center: true },
  { to: '/settlements', icon: Wallet, label: 'Settle', id: 'settlements' },
  { id: 'more', action: 'more', icon: MoreHorizontal, label: 'More' },
];

export const MORE_MENU_ITEMS = [
  { to: '/analytics', icon: TrendingUp, label: 'Analytics' },
  { to: '/insights', icon: Lightbulb, label: 'Insights' },
  { to: '/activity', icon: Activity, label: 'Activity' },
  { to: '/settings', icon: Settings, label: 'Settings' },
  { to: '/invites', icon: Bell, label: 'Invites' },
];

export const PAGE_TITLES = {
  '/dashboard': { mobile: 'Home', desktop: 'Dashboard' },
  '/groups': { mobile: 'Groups', desktop: 'Groups' },
  '/settlements': { mobile: 'Settlements', desktop: 'Settlements' },
  '/analytics': { mobile: 'Analytics', desktop: 'Analytics' },
  '/insights': { mobile: 'Insights', desktop: 'AI Insights' },
  '/activity': { mobile: 'Activity', desktop: 'Activity' },
  '/settings': { mobile: 'Settings', desktop: 'Settings' },
  '/invites': { mobile: 'Invites', desktop: 'Invitations' },
};

export function isNavActive(pathname, to) {
  if (to === '/groups') return pathname.startsWith('/groups');
  if (to === '/dashboard') return pathname === '/dashboard';
  return pathname.startsWith(to);
}

export function getPageTitle(pathname, variant = 'mobile') {
  if (pathname.startsWith('/groups/')) {
    return variant === 'mobile' ? 'Group' : 'Group details';
  }
  const entry = PAGE_TITLES[pathname];
  if (!entry) return 'SplitNest';
  return variant === 'mobile' ? entry.mobile : entry.desktop;
}
