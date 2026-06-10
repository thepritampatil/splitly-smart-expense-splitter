import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bell, Users, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store';
import { MORE_MENU_ITEMS } from '../../config/navConfig';

export default function MoreMenuSheet({ open, onClose, onNewGroup, inviteCount = 0 }) {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    onClose();
    logout();
    navigate('/login');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="More options"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed bottom-0 left-0 right-0 z-50 rounded-t-2xl border border-line bg-surface pb-safe shadow-elevated lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-semibold text-ink">More</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-muted hover:bg-canvas hover:text-ink touch-manipulation"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-1 p-3">
              <button
                type="button"
                onClick={() => { onNewGroup(); onClose(); }}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-medium text-ink hover:bg-canvas touch-manipulation"
              >
                <Users size={18} className="text-brand-600" />
                New Group
              </button>
              {MORE_MENU_ITEMS.map(({ to, icon: Icon, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={onClose}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-ink-secondary hover:bg-canvas hover:text-ink touch-manipulation"
                >
                  <Icon size={18} className="text-ink-muted" />
                  {label}
                  {to === '/invites' && inviteCount > 0 && (
                    <span className="ml-auto rounded-full bg-danger-light px-2 py-0.5 text-xs font-medium text-danger">
                      {inviteCount}
                    </span>
                  )}
                </Link>
              ))}
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-danger hover:bg-danger-light touch-manipulation"
              >
                <LogOut size={18} />
                Log out
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
