/**
 * Client-side filters for global settlements list.
 */

export const SETTLEMENT_SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'amount-desc', label: 'Amount (high → low)' },
  { value: 'amount-asc', label: 'Amount (low → high)' },
];

export function filterSettlements(settlements, { groupId, status, search }) {
  let result = [...settlements];

  if (groupId) {
    result = result.filter((s) => String(s.groupId) === String(groupId));
  }

  if (status && status !== 'ALL') {
    result = result.filter((s) => s.status === status);
  }

  const q = search?.trim().toLowerCase();
  if (q) {
    result = result.filter((s) => {
      const payer = s.payer?.fullName?.toLowerCase() || '';
      const receiver = s.receiver?.fullName?.toLowerCase() || '';
      const group = s.groupName?.toLowerCase() || '';
      return payer.includes(q) || receiver.includes(q) || group.includes(q);
    });
  }

  return result;
}

export function sortSettlements(settlements, sortBy = 'newest') {
  const list = [...settlements];
  list.sort((a, b) => {
    const dateA = new Date(a.createdAt || 0).getTime();
    const dateB = new Date(b.createdAt || 0).getTime();
    const amtA = Number(a.amount) || 0;
    const amtB = Number(b.amount) || 0;

    switch (sortBy) {
      case 'oldest':
        return dateA - dateB;
      case 'amount-desc':
        return amtB - amtA;
      case 'amount-asc':
        return amtA - amtB;
      case 'newest':
      default:
        return dateB - dateA;
    }
  });
  return list;
}

export function partitionSettlements(settlements) {
  const pending = settlements.filter(
    (s) => s.status === 'PENDING' || s.status === 'PROCESSING',
  );
  const completed = settlements.filter((s) => s.status === 'COMPLETED');
  return { pending, completed };
}
