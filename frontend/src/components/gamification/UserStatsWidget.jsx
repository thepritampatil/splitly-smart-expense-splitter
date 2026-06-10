import { Card } from '../ui';
import ProfileGamificationCard from '../settings/ProfileGamificationCard';

export default function UserStatsWidget({ stats, loading }) {
  return <ProfileGamificationCard stats={stats} loading={loading} />;
}
