import { useState, useEffect, useCallback } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGroupStore, useGamificationStore } from '../../store';
import { useSidebarCollapsed } from '../../hooks/useSidebarCollapsed';
import api from '../../services/api';
import AddExpenseModal from '../modals/AddExpenseModal';
import CreateGroupModal from '../modals/CreateGroupModal';
import {
  MobileBottomNav,
  FloatingActionButton,
  MobileHeader,
  MoreMenuSheet,
  AppTopHeader,
  AppSidebar,
} from '../shell';
import { PageTransition } from '../motion';
import { springModal } from '../../lib/motion';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [inviteCount, setInviteCount] = useState(0);
  const { fetchGroups } = useGroupStore();
  const { fetchMySummary } = useGamificationStore();
  const { collapsed, toggleCollapsed } = useSidebarCollapsed();
  const location = useLocation();

  const loadInviteCount = useCallback(async () => {
    try {
      const res = await api.get('/groups/pending');
      setInviteCount((res.data || []).length);
    } catch {
      setInviteCount(0);
    }
  }, []);

  useEffect(() => {
    fetchGroups();
    fetchMySummary();
  }, []);
  useEffect(() => { loadInviteCount(); }, [loadInviteCount]);
  useEffect(() => {
    setSidebarOpen(false);
    setShowMoreMenu(false);
  }, [location.pathname]);

  useEffect(() => {
    const openExpense = () => setShowExpenseModal(true);
    window.addEventListener('splitnest:open-expense-modal', openExpense);
    return () => window.removeEventListener('splitnest:open-expense-modal', openExpense);
  }, []);

  const sidebarProps = {
    collapsed,
    onToggleCollapsed: toggleCollapsed,
    onCloseMobile: () => setSidebarOpen(false),
    onAddExpense: () => setShowExpenseModal(true),
    onCreateGroup: () => setShowGroupModal(true),
    inviteCount,
  };

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-canvas">
      {/* Tablet + desktop sidebar */}
      <motion.aside
        layout
        className={`shell-sidebar hidden flex-shrink-0 flex-col border-r border-line md:flex ${collapsed ? 'w-[72px]' : 'w-64'}`}
        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
      >
        <AppSidebar {...sidebarProps} />
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={springModal}
              className="fixed inset-y-0 left-0 z-50 w-64 border-r border-line bg-surface md:hidden"
            >
              <AppSidebar {...sidebarProps} showCloseButton collapsed={false} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <MobileHeader
          inviteCount={inviteCount}
          onOpenMore={() => setShowMoreMenu(true)}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <AppTopHeader
          inviteCount={inviteCount}
          onAddExpense={() => setShowExpenseModal(true)}
          collapsed={collapsed}
          onToggleSidebar={toggleCollapsed}
        />

        <main className="app-main flex-1 overflow-y-auto overflow-x-hidden scroll-smooth">
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>
              <Outlet />
            </PageTransition>
          </AnimatePresence>
        </main>

        <MobileBottomNav
          onAddExpense={() => setShowExpenseModal(true)}
          onOpenMore={() => setShowMoreMenu(true)}
        />
        <FloatingActionButton
          className="hidden lg:flex"
          onClick={() => setShowExpenseModal(true)}
        />
      </div>

      <MoreMenuSheet
        open={showMoreMenu}
        onClose={() => setShowMoreMenu(false)}
        onNewGroup={() => setShowGroupModal(true)}
        inviteCount={inviteCount}
      />

      <AnimatePresence>
        {showExpenseModal && (
          <AddExpenseModal onClose={() => setShowExpenseModal(false)} />
        )}
        {showGroupModal && (
          <CreateGroupModal
            onClose={() => {
              setShowGroupModal(false);
              loadInviteCount();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
