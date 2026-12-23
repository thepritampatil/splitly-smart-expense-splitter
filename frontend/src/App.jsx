import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store';
import { useTheme } from './context/ThemeContext';
import AppLayout from './components/layouts/AppLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import GroupsPage from './pages/GroupsPage';
import GroupDetailPage from './pages/GroupDetailPage';
import GroupBudgetsPage from './pages/GroupBudgetsPage';
import SettlementsPage from './pages/SettlementsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ActivityPage from './pages/ActivityPage';
import SettingsPage from './pages/SettingsPage';
import InvitesPage from './pages/InvitesPage';
import InsightsPage from './pages/InsightsPage';

function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function GuestRoute({ children }) {
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
}

function RootRoute() {
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <LandingPage />;
}

function ThemeAwareToaster() {
  const { isDark } = useTheme();
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: isDark ? '#1E293B' : '#FFFFFF',
          color: isDark ? '#F1F5F9' : '#0F172A',
          border: isDark ? '1px solid #334155' : '1px solid #E5E7EB',
          borderRadius: '12px',
          fontSize: '14px',
          boxShadow: isDark
            ? '0 4px 16px rgba(0, 0, 0, 0.4)'
            : '0 4px 16px rgba(15, 23, 42, 0.08)',
        },
        success: {
          iconTheme: { primary: '#22C55E', secondary: isDark ? '#1E293B' : '#FFFFFF' },
        },
        error: {
          iconTheme: { primary: '#EF4444', secondary: isDark ? '#1E293B' : '#FFFFFF' },
        },
        duration: 3500,
      }}
    />
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeAwareToaster />
      <Routes>
        {/* Public */}
        <Route path="/" element={<RootRoute />} />
        <Route path="/welcome" element={<Navigate to="/" replace />} />
        <Route path="/login"  element={<GuestRoute><LoginPage /></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><SignupPage /></GuestRoute>} />

        {/* Protected */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="dashboard"            element={<Dashboard />} />
          <Route path="groups"               element={<GroupsPage />} />
          <Route path="groups/:id"           element={<GroupDetailPage />} />
          <Route path="groups/:id/budgets"   element={<GroupBudgetsPage />} />
          <Route path="settlements"          element={<SettlementsPage />} />
          <Route path="analytics"            element={<AnalyticsPage />} />
          <Route path="activity"             element={<ActivityPage />} />
          <Route path="settings"             element={<SettingsPage />} />
          <Route path="invites"              element={<InvitesPage />} />
          <Route path="insights"             element={<InsightsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
