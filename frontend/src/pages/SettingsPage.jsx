import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuthStore, useGamificationStore } from '../store';
import { PageContainer } from '../components/shell';
import {
  ProfileHero,
  ProfileGamificationCard,
  AvatarPicker,
  AchievementShowcase,
  ProfileEditCard,
  AccountSettingsCard,
  SignOutCard,
  ThemeSettingsCard,
} from '../components/settings';

export default function SettingsPage() {
  const { user, updateProfile, logout } = useAuthStore();
  const {
    summary,
    badges,
    loading: gamificationLoading,
    fetchMySummary,
    fetchMyBadges,
  } = useGamificationStore();

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { fullName: user?.fullName || '' },
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [avatarStyle, setAvatarStyle] = useState('avataaars');

  useEffect(() => {
    fetchMySummary();
    fetchMyBadges();
  }, []);

  useEffect(() => {
    if (user?.fullName) {
      reset({ fullName: user.fullName });
    }
  }, [user?.fullName, reset]);

  const onSubmit = async (data) => {
    setLoading(true);
    await updateProfile(data);
    setLoading(false);
  };

  const handleAvatarChange = async (style) => {
    setAvatarStyle(style);
    const newAvatar = `https://api.dicebear.com/7.x/${style}/svg?seed=${user?.email}`;
    await updateProfile({ avatar: newAvatar });
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const earnedBadges = badges.length ? badges : summary?.recentBadges || [];
  const stats = summary?.stats;

  return (
    <PageContainer maxWidth="5xl">
      <ProfileHero user={user} stats={stats} loading={gamificationLoading} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-1">
          <ProfileEditCard
            user={user}
            register={register}
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            errors={errors}
            loading={loading}
            avatarPicker={
              <AvatarPicker
                email={user?.email}
                activeStyle={avatarStyle}
                onSelect={handleAvatarChange}
              />
            }
          />
          <ThemeSettingsCard />
          <AccountSettingsCard user={user} />
          <SignOutCard onLogout={handleLogout} />
        </div>

        <div className="space-y-5 lg:col-span-2">
          <ProfileGamificationCard stats={stats} loading={gamificationLoading} />
          <AchievementShowcase badges={earnedBadges} loading={gamificationLoading} />
        </div>
      </div>
    </PageContainer>
  );
}
