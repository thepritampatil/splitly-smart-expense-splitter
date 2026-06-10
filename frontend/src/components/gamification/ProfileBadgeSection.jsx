import AchievementShowcase from '../settings/AchievementShowcase';

export default function ProfileBadgeSection({ badges, loading }) {
  return <AchievementShowcase badges={badges} loading={loading} />;
}
