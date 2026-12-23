import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Users, X, ChevronDown, UserCircle, LogOut,
  PanelLeftClose, PanelLeft,
} from 'lucide-react';
import { useAuthStore } from '../../store';
import { MAIN_NAV_ITEMS, ACCOUNT_NAV_ITEMS } from '../../config/navConfig';
import { useTheme } from '../../context/ThemeContext';
import SidebarGamificationCard from './SidebarGamificationCard';

function NavItem({ to, icon: Icon, label, collapsed, badge }) {
  return (
    <NavLink
      to={to}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        `sidebar-item touch-manipulation ${collapsed ? 'justify-center px-2' : ''} ${isActive ? 'active' : ''}`
      }
    >
      <Icon size={17} className="shrink-0" />
      {!collapsed && <span className="truncate">{label}</span>}
      {!collapsed && badge > 0 && (
        <span className="ml-auto rounded-full bg-danger px-1.5 py-0.5 text-xs font-bold text-white">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
      {collapsed && badge > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </NavLink>
  );
}

export default function AppSidebar({
  collapsed = false,
  onToggleCollapsed,
  onCloseMobile,
  showCloseButton = false,
  onAddExpense,
  onCreateGroup,
  inviteCount = 0,
}) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const iconSrc = isDark ? '/icon-dark.png' : '/icon-light.png';

  return (
    <div className="flex h-full flex-col">
      <div className={`flex items-center px-3 py-4 ${collapsed ? 'justify-center' : 'justify-between'}`}>
        <div className={`flex items-center gap-2.5 ${collapsed ? '' : 'min-w-0'}`}>
          <img src={iconSrc} alt="SplitNest" className="h-9 w-9 shrink-0" />
          {!collapsed && <span className="truncate text-lg font-bold text-ink font-display">SplitNest</span>}
        </div>
        {showCloseButton && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="text-ink-muted hover:text-ink md:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {onToggleCollapsed && (
        <div className="hidden px-2 pb-2 md:block">
          <button
            type="button"
            onClick={onToggleCollapsed}
            className={`sidebar-item w-full touch-manipulation ${collapsed ? 'justify-center' : ''}`}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeft size={17} /> : <PanelLeftClose size={17} />}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      )}

      <div className="px-2 pb-2">
        {!collapsed && <p className="section-title">Shortcuts</p>}
        <button
          type="button"
          onClick={onAddExpense}
          title={collapsed ? 'Add expense' : undefined}
          className={`sidebar-item w-full touch-manipulation text-left ${collapsed ? 'justify-center' : ''}`}
        >
          <Plus size={17} /> {!collapsed && 'Add Expense'}
        </button>
        <button
          type="button"
          onClick={onCreateGroup}
          title={collapsed ? 'Create group' : undefined}
          className={`sidebar-item w-full touch-manipulation text-left ${collapsed ? 'justify-center' : ''}`}
        >
          <Users size={17} /> {!collapsed && 'Create Group'}
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto overflow-x-hidden px-2">
        {!collapsed && <p className="section-title">Navigation</p>}
        {MAIN_NAV_ITEMS.map((item) => (
          <div key={item.to} className="relative">
            <NavItem {...item} collapsed={collapsed} />
          </div>
        ))}

        <div className="pt-3">
          {!collapsed && <p className="section-title">Account</p>}
          {ACCOUNT_NAV_ITEMS.map((item) => (
            <div key={item.to} className="relative">
              <NavItem
                {...item}
                collapsed={collapsed}
                badge={item.to === '/invites' ? inviteCount : 0}
              />
            </div>
          ))}
        </div>
      </nav>

      {!collapsed && <SidebarGamificationCard />}

      <div className="border-t border-line p-3">
        {collapsed ? (
          <button
            type="button"
            onClick={() => navigate('/settings')}
            className="mx-auto flex touch-manipulation"
            aria-label="Profile settings"
          >
            <img src={user?.avatar} alt="" className="h-9 w-9 rounded-full bg-canvas ring-2 ring-brand-200" />
          </button>
        ) : (
          <>
            <button
              type="button"
              className="flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 hover:bg-canvas touch-manipulation"
              onClick={() => setShowUserMenu((s) => !s)}
              aria-expanded={showUserMenu}
            >
              <img src={user?.avatar} alt="" className="h-8 w-8 rounded-full bg-canvas ring-2 ring-brand-200" />
              <div className="min-w-0 flex-1 text-left">
                <p className="truncate text-sm font-medium text-ink">{user?.fullName}</p>
                <p className="truncate text-xs text-ink-secondary">{user?.email}</p>
              </div>
              <ChevronDown size={14} className="text-ink-muted" />
            </button>
            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-1 overflow-hidden rounded-xl border border-line bg-surface shadow-card"
                >
                  <button
                    type="button"
                    onClick={() => { navigate('/settings'); setShowUserMenu(false); }}
                    className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-ink-secondary hover:bg-canvas hover:text-ink touch-manipulation"
                  >
                    <UserCircle size={15} /> Profile
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-danger hover:bg-danger-light touch-manipulation"
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
}
