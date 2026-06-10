import { CATEGORY_CONFIG } from '../components/ui';

/**
 * Build dashboard insight chips from global analytics + financial summary.
 */
export function buildGlobalInsights({ summary, category = [], groups = [], settlements = [] }) {
  const insights = [];

  if (category.length > 0) {
    const top = category.reduce(
      (a, b) => (Number(a.amount) > Number(b.amount) ? a : b),
      category[0],
    );
    const label = CATEGORY_CONFIG[top.category]?.label || top.category;
    insights.push({
      id: 'top-category',
      title: 'Top category',
      value: label,
      detail: `₹${Number(top.amount).toLocaleString('en-IN')} across all groups`,
    });
  }

  if (groups.length > 0 && summary?.groupBreakdown?.length) {
    const mostActive = [...summary.groupBreakdown].sort(
      (a, b) => Number(b.mySpend) - Number(a.mySpend),
    )[0];
    if (mostActive) {
      insights.push({
        id: 'active-group',
        title: 'Most active group',
        value: mostActive.groupName,
        detail: `₹${Number(mostActive.mySpend).toLocaleString('en-IN')} paid by you`,
      });
    }
  }

  const pending = settlements.filter(
    (s) => s.status === 'PENDING' || s.status === 'PROCESSING',
  ).length;
  if (pending > 0) {
    insights.push({
      id: 'pending-settlements',
      title: 'Pending settlements',
      value: String(pending),
      detail: 'Awaiting payment or confirmation',
    });
  }

  const net = Number(summary?.netBalance ?? 0);
  insights.push({
    id: 'net-position',
    title: net >= 0 ? 'Overall position' : 'Outstanding debt',
    value: net >= 0 ? 'In the green' : 'Settle up',
    detail: net >= 0
      ? `You're owed ₹${Math.abs(net).toLocaleString('en-IN')} net across groups`
      : `You owe ₹${Math.abs(net).toLocaleString('en-IN')} net across groups`,
  });

  return insights.slice(0, 4);
}
