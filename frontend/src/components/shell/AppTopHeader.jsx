import { useLocation, Link } from 'react-router-dom';
import { Bell, Plus, PanelLeftClose, PanelLeft } from 'lucide-react';
import { useAuthStore } from '../../store';
import { getPageTitle } from '../../config/navConfig';

export default function AppTopHeader({
  inviteCount = 0,
  onAddExpense,
  collapsed = false,
  onToggleSidebar,
}) {
  const { user } = useAuthStore();
  const { pathname } = useLocation();
  const title = getPageTitle(pathname, 'desktop');

  return (
    <header className="app-top-header">
      <div className="flex min-w-0 items-center gap-2">
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-canvas hover:text-ink md:flex"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeft size={20} /> : <PanelLeftClose size={20} />}
          </button>
        )}
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold text-ink">{title}</h1>
          <p className="text-xs text-ink-secondary">
            Welcome back, {user?.fullName?.split(' ')[0] || 'there'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button type="button" onClick={onAddExpense} className="btn-primary hidden py-2 text-sm sm:flex">
          <Plus size={16} /> Add expense
        </button>
        <Link
          to="/invites"
          aria-label={`Invitations${inviteCount ? `, ${inviteCount} pending` : ''}`}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-ink-secondary transition-colors hover:bg-canvas hover:text-ink"
        >
          <Bell size={18} />
          {inviteCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
              {inviteCount > 9 ? '9+' : inviteCount}
            </span>
          )}
        </Link>
        <Link to="/settings" className="touch-manipulation">
          <img
            src={user?.avatar}
            alt=""
            className="h-9 w-9 rounded-full bg-canvas ring-2 ring-brand-200"
          />
        </Link>
      </div>
    </header>
  );
}
