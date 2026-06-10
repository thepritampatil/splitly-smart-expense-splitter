import { Link } from 'react-router-dom';
import { Card, SectionHeader } from '../ui';
import { ActivityTimeline } from '../domain';

export default function DashboardActivitySection({ activities = [], loading }) {
  return (
    <Card className="card-premium">
      <SectionHeader title="Activity feed" subtitle="Latest across all groups" actionTo="/activity" actionLabel="View all" />
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="skeleton h-16 rounded-xl" />)}
        </div>
      ) : activities.length === 0 ? (
        <p className="py-8 text-center text-sm text-ink-muted">No activity yet</p>
      ) : (
        <ActivityTimeline activities={activities.slice(0, 6)} showGroup />
      )}
      <Link to="/activity" className="btn-ghost mt-3 w-full justify-center text-xs">
        Open activity page
      </Link>
    </Card>
  );
}
