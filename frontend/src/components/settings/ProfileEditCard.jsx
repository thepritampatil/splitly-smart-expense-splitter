import { motion } from 'framer-motion';
import { User, Mail, Lock, LogOut, Shield } from 'lucide-react';
import { Card, FormField } from '../ui';

export default function ProfileEditCard({
  user,
  register,
  handleSubmit,
  onSubmit,
  errors,
  loading,
  avatarPicker,
}) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card>
        <div className="mb-4 flex items-center gap-3 border-b border-line pb-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50">
            <User size={16} className="text-brand-600" />
          </div>
          <h2 className="font-semibold text-ink">Edit profile</h2>
        </div>

        {avatarPicker}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
          <FormField label="Full name" error={errors.fullName?.message}>
            <input
              {...register('fullName', {
                required: 'Name is required',
                minLength: { value: 2, message: 'Min 2 characters' },
              })}
              className="input-field"
            />
          </FormField>
          <button type="submit" disabled={loading} className="btn-primary text-sm">
            {loading ? 'Saving…' : 'Save changes'}
          </button>
        </form>
      </Card>
    </motion.div>
  );
}

export function AccountSettingsCard({ user, onLogout }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 }}
    >
      <Card>
        <div className="mb-4 flex items-center gap-3 border-b border-line pb-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success-light">
            <Shield size={16} className="text-success" />
          </div>
          <h2 className="font-semibold text-ink">Account</h2>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3 rounded-xl border border-line bg-canvas/50 p-3">
            <Mail size={15} className="text-ink-muted" />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-ink-muted">Email address</p>
              <p className="truncate text-sm text-ink">{user?.email}</p>
            </div>
            <span className="badge badge-green shrink-0">Verified</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-line bg-canvas/50 p-3">
            <Lock size={15} className="text-ink-muted" />
            <div>
              <p className="text-xs text-ink-muted">Password</p>
              <p className="text-sm text-ink">••••••••</p>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export function SignOutCard({ onLogout }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.12 }}
    >
      <Card className="border-danger/20">
        <h2 className="mb-4 font-semibold text-ink">Sign out</h2>
        <button type="button" onClick={onLogout} className="btn-danger w-full justify-center py-2.5">
          <LogOut size={16} /> Sign out of SplitNest
        </button>
      </Card>
    </motion.div>
  );
}
