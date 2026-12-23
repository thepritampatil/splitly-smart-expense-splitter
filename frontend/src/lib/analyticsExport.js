/** Client-side CSV export from analytics data (no API changes) */

function escapeCsv(value) {
  const s = String(value ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportAnalyticsReport({
  groupName,
  monthly = [],
  category = [],
  categoryConfig = {},
}) {
  const lines = [
    `SplitNest Analytics Report — ${groupName || 'Group'}`,
    `Generated,${new Date().toISOString()}`,
    '',
    'Monthly Spending',
    'Month,Amount (INR)',
    ...monthly.map((m) => `${escapeCsv(m.month)},${Number(m.amount).toFixed(2)}`),
    '',
    'Category Breakdown',
    'Category,Amount (INR)',
    ...category.map((c) => {
      const label = categoryConfig[c.category]?.label || c.category;
      return `${escapeCsv(label)},${Number(c.amount).toFixed(2)}`;
    }),
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `splitnest-analytics-${(groupName || 'group').replace(/\s+/g, '-').toLowerCase()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
