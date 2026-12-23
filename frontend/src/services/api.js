import axios from 'axios';
import toast from 'react-hot-toast';

// Empty VITE_API_URL → use Vite dev proxy (/api). Set in production (e.g. Railway URL).
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const api = axios.create({
  baseURL: API_BASE ? `${API_BASE}/api` : '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// Request interceptor — attach JWT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('splitnest_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle auth errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message;

    const isAuthRoute = error.config?.url?.includes('/auth/login')
      || error.config?.url?.includes('/auth/signup');

    if (status === 401 && !isAuthRoute) {
      localStorage.removeItem('splitnest_token');
      localStorage.removeItem('splitnest_auth');
      window.location.href = '/';
      return Promise.reject(error);
    }

    if (status === 403) {
      toast.error('You don\'t have permission to do that');
    } else if (status === 404) {
      // Let individual handlers deal with it
    } else if (status >= 500) {
      toast.error('Server error. Please try again.');
    }

    return Promise.reject(error);
  }
);

// =============================================
// AUTH
// =============================================
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login:  (data) => api.post('/auth/login',  data),
};

// =============================================
// USERS
// =============================================
export const userAPI = {
  getMe:                ()       => api.get('/users/me'),
  updateProfile:        (data)   => api.put('/users/me', data),
  search:               (query)  => api.get('/users/search', { params: { query } }),
  getFriends:           ()       => api.get('/friends'),
  getFinancialSummary:  (params) => api.get('/users/me/financial-summary', { params }),
};

// =============================================
// GROUPS
// =============================================
export const groupAPI = {
  getAll:       ()         => api.get('/groups'),
  getById:      (id)       => api.get(`/groups/${id}`),
  create:       (data)     => api.post('/groups', data),
  update:       (id, data) => api.put(`/groups/${id}`, data),
  archive:      (id)       => api.post(`/groups/${id}/archive`),
  invite:       (id, data) => api.post(`/groups/${id}/invite`, data),
  accept:       (id)       => api.post(`/groups/${id}/accept`),
  removeMember: (id, uid)  => api.delete(`/groups/${id}/members/${uid}`),
};

// =============================================
// EXPENSES
// =============================================
export const expenseAPI = {
  getMyRecent: (limit = 20) => api.get('/expenses/me/recent', { params: { limit } }),
  getByGroup: (groupId)    => api.get(`/expenses/group/${groupId}`),
  create:     (data)       => api.post('/expenses', data),
  update:     (id, data)   => api.put(`/expenses/${id}`, data),
  delete:     (id)         => api.delete(`/expenses/${id}`),
  getBalances:(groupId)    => api.get(`/expenses/group/${groupId}/balances`),
  previewSplit:(data)      => api.post('/expenses/preview', data),
};

// =============================================
// SETTLEMENTS
// =============================================
export const settlementAPI = {
  getMy:         (params)  => api.get('/settlements/me', { params }),
  getByGroup:    (groupId) => api.get(`/settlements/group/${groupId}`),
  getOptimized:  (groupId) => api.get(`/settlements/group/${groupId}/optimized`),
  getOptimizationSummary: (groupId) => api.get(`/settlements/group/${groupId}/optimized/summary`),
  initiatePayment:(data)   => api.post('/settlements/pay', data),
  confirmPayment: (data)   => api.post('/settlements/confirm', data),
  declinePayment: (id)     => api.post(`/settlements/${id}/decline`),
};

// =============================================
// ANALYTICS
// =============================================
export const analyticsAPI = {
  getMyMonthly:  ()        => api.get('/analytics/me/monthly'),
  getMyCategory: ()        => api.get('/analytics/me/category'),
  getMonthly:    (groupId) => api.get(`/analytics/monthly/${groupId}`),
  getCategory:   (groupId) => api.get(`/analytics/category/${groupId}`),
};

// =============================================
// ACTIVITIES
// =============================================
export const activityAPI = {
  getMy:      ()        => api.get('/activities'),
  getByGroup: (groupId) => api.get(`/activities/group/${groupId}`),
};

// =============================================
// MESSAGES
// =============================================
export const messageAPI = {
  getByGroup: (groupId) => api.get(`/messages/group/${groupId}`),
  send:       (data)    => api.post('/messages', data),
};

// =============================================
// GAMIFICATION
// =============================================
export const gamificationAPI = {
  getMySummary:      () => api.get('/gamification/me/summary'),
  getMyBadges:       () => api.get('/gamification/me/badges'),
  getMyStats:        () => api.get('/gamification/me/stats'),
  getGroupActivity:  (groupId) => api.get(`/gamification/group/${groupId}/activity`),
  getGroupInsights:  (groupId) => api.get(`/gamification/group/${groupId}/insights`),
  getLeaderboard:    (groupId, type = 'active') =>
    api.get(`/gamification/group/${groupId}/leaderboard`, { params: { type } }),
};

// =============================================
// BUDGETS
// =============================================
export const budgetAPI = {
  getByGroup: (groupId)           => api.get(`/groups/${groupId}/budgets`),
  getById:    (groupId, id)       => api.get(`/groups/${groupId}/budgets/${id}`),
  create:     (groupId, data)     => api.post(`/groups/${groupId}/budgets`, data),
  update:     (groupId, id, data) => api.put(`/groups/${groupId}/budgets/${id}`, data),
  remove:     (groupId, id)       => api.delete(`/groups/${groupId}/budgets/${id}`),
};

// =============================================
// RECEIPT SCAN
// =============================================
export const receiptAPI = {
  scan: (formData) =>
    api.post('/receipts/scan', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 45000, // OCR can be slow
    }),
};

// =============================================
// INSIGHTS
// =============================================
export const insightAPI = {
  getMy:      ()        => api.get('/insights/me'),
  getByGroup: (groupId) => api.get(`/insights/group/${groupId}`),
};

export default api;

