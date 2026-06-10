import { Download } from 'lucide-react';

export default function AnalyticsExportButton({ onExport, disabled }) {
  return (
    <button
      type="button"
      onClick={onExport}
      disabled={disabled}
      className="btn-secondary text-sm touch-manipulation disabled:opacity-50"
    >
      <Download size={15} /> Export report
    </button>
  );
}
