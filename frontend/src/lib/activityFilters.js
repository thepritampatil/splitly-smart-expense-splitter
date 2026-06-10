export const ACTIVITY_FILTERS = [
  { id: 'ALL', label: 'All' },
  { id: 'EXPENSES', label: 'Expenses' },
  { id: 'PAYMENTS', label: 'Settlements' },
  { id: 'MEMBERS', label: 'Members' },
  { id: 'GROUPS', label: 'Groups' },
];

const FILTER_TYPES = {
  EXPENSES: ['EXPENSE_ADDED', 'EXPENSE_UPDATED', 'EXPENSE_DELETED'],
  PAYMENTS: ['SETTLEMENT_INITIATED', 'SETTLEMENT_CONFIRMED'],
  MEMBERS: [
    'USER_JOINED_GROUP',
    'USER_LEFT_GROUP',
    'MEMBER_INVITED',
    'MEMBER_REMOVED',
  ],
  GROUPS: ['GROUP_CREATED', 'GROUP_UPDATED'],
};

export function filterByType(activities, filterId) {
  if (filterId === 'ALL') return activities;
  const types = FILTER_TYPES[filterId] || [];
  return activities.filter((a) => types.includes(a.type));
}

/** @deprecated use filterByType */
export function filterActivities(activities, filterId) {
  return filterByType(activities, filterId);
}

export function filterByGroup(activities, groupId) {
  if (!groupId) return activities;
  return activities.filter((a) => String(a.groupId) === String(groupId));
}

export function filterBySearch(activities, search) {
  const q = search?.trim().toLowerCase();
  if (!q) return activities;

  return activities.filter((a) => {
    const message = a.message?.toLowerCase() || '';
    const group = a.groupName?.toLowerCase() || '';
    const user = a.triggeredBy?.fullName?.toLowerCase() || '';
    const typeLabel = (a.type || '').replace(/_/g, ' ').toLowerCase();
    return message.includes(q) || group.includes(q) || user.includes(q) || typeLabel.includes(q);
  });
}

/**
 * Apply group, type category, and search filters.
 */
export function applyActivityFilters(activities, { typeFilter = 'ALL', groupId = '', search = '' } = {}) {
  let result = filterByGroup(activities, groupId);
  result = filterByType(result, typeFilter);
  result = filterBySearch(result, search);
  return result;
}

export function countByFilter(activities) {
  const counts = { total: activities.length };
  ACTIVITY_FILTERS.forEach((f) => {
    counts[f.id] = filterByType(activities, f.id).length;
  });
  return counts;
}

export function getUniqueGroups(activities) {
  const map = new Map();
  activities.forEach((a) => {
    if (a.groupId && a.groupName) {
      map.set(String(a.groupId), { id: a.groupId, name: a.groupName });
    }
  });
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}
