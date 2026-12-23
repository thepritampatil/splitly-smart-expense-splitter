import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  authAPI, groupAPI, expenseAPI, settlementAPI,
  analyticsAPI, activityAPI, messageAPI, userAPI
} from '../services/api';

import { useGamificationStore } from './gamificationStore';
export { useGamificationStore };
import toast from 'react-hot-toast';

function authErrorMessage(err, fallback) {
  if (!err.response) {
    return 'Cannot reach server. Is the backend running on port 8080?';
  }
  const data = err.response.data;
  if (data?.message) return data.message;
  if (data?.errors) return Object.values(data.errors).join(', ');
  return fallback;
}

// =============================================
// AUTH STORE
// =============================================
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,

      signup: async (data) => {
        set({ loading: true });
        try {
          const res = await authAPI.signup(data);
          const { token, user } = res.data;
          localStorage.setItem('splitnest_token', token);
          set({ user, token, isAuthenticated: true, loading: false });
          toast.success(`Welcome to SplitNest, ${user.fullName}! 🎉`);
          return true;
        } catch (err) {
          const msg = authErrorMessage(err, 'Signup failed');
          toast.error(msg);
          set({ loading: false });
          return false;
        }
      },

      login: async (data) => {
        set({ loading: true });
        try {
          const res = await authAPI.login(data);
          const { token, user } = res.data;
          localStorage.setItem('splitnest_token', token);
          set({ user, token, isAuthenticated: true, loading: false });
          toast.success(`Welcome back, ${user.fullName}!`);
          return true;
        } catch (err) {
          const msg = authErrorMessage(err, 'Invalid email or password');
          toast.error(msg);
          set({ loading: false });
          return false;
        }
      },

      logout: () => {
        localStorage.removeItem('splitnest_token');
        set({ user: null, token: null, isAuthenticated: false });
        toast.success('Logged out successfully');
      },

      refreshUser: async () => {
        try {
          const res = await userAPI.getMe();
          set({ user: res.data });
        } catch {}
      },

      updateProfile: async (data) => {
        try {
          const res = await userAPI.updateProfile(data);
          set({ user: res.data });
          toast.success('Profile updated!');
          return true;
        } catch {
          toast.error('Failed to update profile');
          return false;
        }
      },
    }),
    {
      name: 'splitnest_auth',
      storage: createJSONStorage(() => ({
        getItem: (name) => {
          try {
            const raw = localStorage.getItem(name);
            return raw;
          } catch {
            return null;
          }
        },
        setItem: (name, value) => localStorage.setItem(name, value),
        removeItem: (name) => localStorage.removeItem(name),
      })),
      partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }),
      onRehydrateStorage: () => (_state, err) => {
        if (err) {
          localStorage.removeItem('splitnest_auth');
        }
      },
    }
  )
);

// =============================================
// GROUP STORE
// =============================================
export const useGroupStore = create((set, get) => ({
  groups: [],
  currentGroup: null,
  loading: false,
  membersLoading: false,

  fetchGroups: async () => {
    set({ loading: true });
    try {
      const res = await groupAPI.getAll();
      set({ groups: res.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  fetchGroup: async (id) => {
    set({ loading: true });
    try {
      const res = await groupAPI.getById(id);
      set({ currentGroup: res.data, loading: false });
      return res.data;
    } catch {
      set({ loading: false });
      return null;
    }
  },

  createGroup: async (data) => {
    try {
      const res = await groupAPI.create(data);
      set(state => ({ groups: [res.data, ...state.groups] }));
      toast.success(`Group "${res.data.groupName}" created!`);
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create group');
      return null;
    }
  },

  updateGroup: async (id, data) => {
    try {
      const res = await groupAPI.update(id, data);
      set(state => ({
        groups: state.groups.map(g => g.id === id ? res.data : g),
        currentGroup: state.currentGroup?.id === id ? res.data : state.currentGroup,
      }));
      toast.success('Group updated!');
      return res.data;
    } catch {
      toast.error('Failed to update group');
      return null;
    }
  },

  archiveGroup: async (id) => {
    try {
      await groupAPI.archive(id);
      set(state => ({ groups: state.groups.filter(g => g.id !== id) }));
      toast.success('Group archived');
    } catch {
      toast.error('Failed to archive group');
    }
  },

  inviteMember: async (groupId, email) => {
    try {
      await groupAPI.invite(groupId, { email });
      toast.success(`Invitation sent to ${email}`);
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send invite');
      return false;
    }
  },

  acceptInvite: async (groupId) => {
    try {
      await groupAPI.accept(groupId);
      await get().fetchGroups();
      toast.success('You joined the group!');
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to accept invite');
      return false;
    }
  },

  removeMember: async (groupId, userId) => {
    try {
      await groupAPI.removeMember(groupId, userId);
      await get().fetchGroup(groupId);
      toast.success('Member removed');
    } catch {
      toast.error('Failed to remove member');
    }
  },

  setCurrentGroup: (group) => set({ currentGroup: group }),
}));

// =============================================
// EXPENSE STORE
// =============================================
export const useExpenseStore = create((set, get) => ({
  expenses: [],
  balances: [],
  loading: false,

  fetchExpenses: async (groupId) => {
    set({ loading: true });
    try {
      const res = await expenseAPI.getByGroup(groupId);
      set({ expenses: res.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  fetchBalances: async (groupId) => {
    try {
      const res = await expenseAPI.getBalances(groupId);
      set({ balances: res.data });
    } catch {}
  },

  createExpense: async (data) => {
    try {
      const res = await expenseAPI.create(data);
      set(state => ({ expenses: [res.data, ...state.expenses] }));
      toast.success(`Expense "${res.data.description}" added!`);
      await get().fetchBalances(data.groupId);
      useGamificationStore.getState().refreshAfterAction();
      window.dispatchEvent(new CustomEvent('splitnest:refresh-financial'));
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add expense');
      return null;
    }
  },

  updateExpense: async (id, data) => {
    try {
      const res = await expenseAPI.update(id, data);
      set(state => ({
        expenses: state.expenses.map(e => e.id === id ? res.data : e),
      }));
      toast.success('Expense updated!');
      await get().fetchBalances(data.groupId);
      window.dispatchEvent(new CustomEvent('splitnest:refresh-financial'));
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update expense');
      return null;
    }
  },

  deleteExpense: async (id, groupId) => {
    try {
      await expenseAPI.delete(id);
      set(state => ({ expenses: state.expenses.filter(e => e.id !== id) }));
      toast.success('Expense deleted');
      if (groupId) await get().fetchBalances(groupId);
      window.dispatchEvent(new CustomEvent('splitnest:refresh-financial'));
    } catch {
      toast.error('Failed to delete expense');
    }
  },

  clearExpenses: () => set({ expenses: [], balances: [] }),
}));

// =============================================
// SETTLEMENT STORE
// =============================================
export const useSettlementStore = create((set) => ({
  settlements: [],
  optimizedDebts: [],
  optimizationSummary: null,
  loading: false,

  fetchSettlements: async (groupId) => {
    set({ loading: true });
    try {
      const [sRes, summaryRes] = await Promise.all([
        settlementAPI.getByGroup(groupId),
        settlementAPI.getOptimizationSummary(groupId),
      ]);
      const summary = summaryRes.data;
      set({
        settlements: sRes.data,
        optimizedDebts: summary.transactions || [],
        optimizationSummary: summary,
        loading: false,
      });
    } catch {
      set({ loading: false });
    }
  },

  fetchMySettlements: async (params = {}) => {
    set({ loading: true });
    try {
      const res = await settlementAPI.getMy({ limit: 100, ...params });
      set({ loading: false });
      return res.data || [];
    } catch {
      set({ loading: false });
      return [];
    }
  },

  fetchGroupOptimization: async (groupId) => {
    try {
      const summaryRes = await settlementAPI.getOptimizationSummary(groupId);
      const summary = summaryRes.data;
      set({
        optimizedDebts: summary.transactions || [],
        optimizationSummary: summary,
      });
      return summary;
    } catch {
      set({ optimizedDebts: [], optimizationSummary: null });
      return null;
    }
  },

  clearGroupOptimization: () => set({ optimizedDebts: [], optimizationSummary: null }),

  updateSettlementInList: (updated) => set((state) => ({
    settlements: state.settlements.map((s) => (s.id === updated.id ? updated : s)),
  })),

  initiatePayment: async (data) => {
    try {
      const res = await settlementAPI.initiatePayment(data);
      set(state => ({ settlements: [res.data, ...state.settlements] }));
      toast.success('Payment marked as sent! Waiting for confirmation.');
      window.dispatchEvent(new CustomEvent('splitnest:refresh-financial'));
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to initiate payment');
      return null;
    }
  },

  confirmPayment: async (settlementId, groupId) => {
    try {
      const res = await settlementAPI.confirmPayment({ settlementId });
      set(state => ({
        settlements: state.settlements.map(s => s.id === settlementId ? res.data : s),
      }));
      toast.success('Payment confirmed! ✅');
      useGamificationStore.getState().refreshAfterAction();
      const summaryRes = await settlementAPI.getOptimizationSummary(groupId);
      const summary = summaryRes.data;
      set({
        optimizedDebts: summary.transactions || [],
        optimizationSummary: summary,
      });
      window.dispatchEvent(new CustomEvent('splitnest:refresh-financial'));
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to confirm payment');
      return null;
    }
  },

  declinePayment: async (settlementId) => {
    try {
      const res = await settlementAPI.declinePayment(settlementId);
      set(state => ({
        settlements: state.settlements.map(s => s.id === settlementId ? res.data : s),
      }));
      toast.error('Payment declined.');
      window.dispatchEvent(new CustomEvent('splitnest:refresh-financial'));
      return res.data;
    } catch {
      toast.error('Failed to decline payment');
      return null;
    }
  },
}));

// =============================================
// ANALYTICS STORE
// =============================================
export const useAnalyticsStore = create((set) => ({
  monthly: [],
  category: [],
  loading: false,

  fetchAnalytics: async (groupId) => {
    set({ loading: true });
    try {
      const [mRes, cRes] = await Promise.all([
        analyticsAPI.getMonthly(groupId),
        analyticsAPI.getCategory(groupId),
      ]);
      set({ monthly: mRes.data, category: cRes.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  fetchMyAnalytics: async () => {
    set({ loading: true });
    try {
      const [mRes, cRes] = await Promise.all([
        analyticsAPI.getMyMonthly(),
        analyticsAPI.getMyCategory(),
      ]);
      set({ monthly: mRes.data, category: cRes.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },
}));

// =============================================
// ACTIVITY STORE
// =============================================
export const useActivityStore = create((set) => ({
  activities: [],
  groupActivities: [],
  loading: false,

  fetchMyActivities: async () => {
    set({ loading: true });
    try {
      const res = await activityAPI.getMy();
      set({ activities: res.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  fetchGroupActivities: async (groupId) => {
    try {
      const res = await activityAPI.getByGroup(groupId);
      set({ groupActivities: res.data });
    } catch {}
  },
}));

// =============================================
// MESSAGE STORE
// =============================================
export const useMessageStore = create((set) => ({
  messages: [],
  loading: false,

  fetchMessages: async (groupId) => {
    set({ loading: true });
    try {
      const res = await messageAPI.getByGroup(groupId);
      set({ messages: res.data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  sendMessage: async (groupId, content) => {
    try {
      const res = await messageAPI.send({ groupId, content });
      set(state => ({ messages: [...state.messages, res.data] }));
      return res.data;
    } catch {
      toast.error('Failed to send message');
      return null;
    }
  },
}));

// =============================================
// USER SEARCH STORE
// =============================================
export const useUserStore = create((set) => ({
  searchResults: [],
  friends: [],
  searching: false,

  searchUsers: async (query) => {
    if (!query || query.length < 2) {
      set({ searchResults: [] });
      return;
    }
    set({ searching: true });
    try {
      const res = await userAPI.search(query);
      set({ searchResults: res.data, searching: false });
    } catch {
      set({ searching: false });
    }
  },

  fetchFriends: async () => {
    try {
      const res = await userAPI.getFriends();
      set({ friends: res.data });
    } catch {}
  },

  clearSearch: () => set({ searchResults: [] }),
}));

// =============================================
// BUDGET STORE
// =============================================
import { budgetAPI } from '../services/api';

export const useBudgetStore = create((set, get) => ({
  budgets: {},      // keyed by groupId
  loading: false,

  fetchBudgets: async (groupId) => {
    set({ loading: true });
    try {
      const res = await budgetAPI.getByGroup(groupId);
      set(state => ({
        budgets: { ...state.budgets, [groupId]: res.data },
        loading: false,
      }));
      return res.data;
    } catch {
      set({ loading: false });
      return [];
    }
  },

  createBudget: async (groupId, data) => {
    try {
      const res = await budgetAPI.create(groupId, data);
      set(state => ({
        budgets: {
          ...state.budgets,
          [groupId]: [res.data, ...(state.budgets[groupId] || [])],
        },
      }));
      toast.success('Budget created!');
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create budget');
      return null;
    }
  },

  updateBudget: async (groupId, budgetId, data) => {
    try {
      const res = await budgetAPI.update(groupId, budgetId, data);
      set(state => ({
        budgets: {
          ...state.budgets,
          [groupId]: (state.budgets[groupId] || []).map(b =>
            b.id === budgetId ? res.data : b
          ),
        },
      }));
      toast.success('Budget updated!');
      return res.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update budget');
      return null;
    }
  },

  deleteBudget: async (groupId, budgetId) => {
    try {
      await budgetAPI.remove(groupId, budgetId);
      set(state => ({
        budgets: {
          ...state.budgets,
          [groupId]: (state.budgets[groupId] || []).filter(b => b.id !== budgetId),
        },
      }));
      toast.success('Budget deleted');
    } catch {
      toast.error('Failed to delete budget');
    }
  },

  getBudgetsForGroup: (groupId) => (get().budgets[groupId] || []),
}));

// =============================================
// INSIGHT STORE
// =============================================
import { insightAPI } from '../services/api';

export const useInsightStore = create((set) => ({
  myInsights: [],
  groupInsights: {},
  loading: false,
  lastUpdated: null,

  fetchMyInsights: async () => {
    set({ loading: true });
    try {
      const res = await insightAPI.getMy();
      set({ myInsights: res.data, loading: false, lastUpdated: new Date() });
    } catch {
      set({ loading: false });
    }
  },

  fetchGroupInsights: async (groupId) => {
    set({ loading: true });
    try {
      const res = await insightAPI.getByGroup(groupId);
      set(state => ({
        groupInsights: { ...state.groupInsights, [groupId]: res.data },
        loading: false,
        lastUpdated: new Date(),
      }));
    } catch {
      set({ loading: false });
    }
  },
}));

