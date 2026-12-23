import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Mail, ArrowRight, User } from 'lucide-react';
import { useAuthStore } from '../store';
import { FormField } from '../components/ui';
import { AuthLayout, PasswordInput } from '../components/auth';

export function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login, loading } = useAuthStore();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const ok = await login(data);
    if (ok) navigate('/dashboard');
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your SplitNest account"
      linkText="Don't have an account?"
      link="Sign up"
      linkTo="/signup"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField label="Email" error={errors.email?.message}>
          <div className="relative">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              placeholder="you@example.com"
              className="input-field pl-9"
              autoComplete="email"
            />
          </div>
        </FormField>

        <FormField label="Password" error={errors.password?.message}>
          <PasswordInput
            register={register('password', { required: 'Password is required' })}
            error={errors.password?.message}
            autoComplete="current-password"
          />
        </FormField>

        <button type="submit" disabled={loading} className="btn-primary mt-2 w-full justify-center py-2.5">
          {loading ? 'Signing in…' : <>Sign In <ArrowRight size={15} /></>}
        </button>
      </form>
    </AuthLayout>
  );
}

export function SignupPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { signup, loading } = useAuthStore();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const ok = await signup(data);
    if (ok) navigate('/dashboard');
  };

  return (
    <AuthLayout
      title="Create account"
      subtitle="Start splitting expenses with your group"
      linkText="Already have an account?"
      link="Sign in"
      linkTo="/login"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField label="Full Name" error={errors.fullName?.message}>
          <div className="relative">
            <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
            <input
              {...register('fullName', {
                required: 'Full name is required',
                minLength: { value: 2, message: 'Min 2 characters' },
              })}
              placeholder="Your full name"
              className="input-field pl-9"
              autoComplete="name"
            />
          </div>
        </FormField>

        <FormField label="Email" error={errors.email?.message}>
          <div className="relative">
            <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
            <input
              type="email"
              {...register('email', { required: 'Email is required' })}
              placeholder="you@example.com"
              className="input-field pl-9"
              autoComplete="email"
            />
          </div>
        </FormField>

        <FormField label="Password" error={errors.password?.message}>
          <PasswordInput
            register={register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'Min 6 characters' },
            })}
            error={errors.password?.message}
            placeholder="Min 6 characters"
            autoComplete="new-password"
          />
        </FormField>

        <button type="submit" disabled={loading} className="btn-primary mt-2 w-full justify-center py-2.5">
          {loading ? 'Creating account…' : <>Create Account <ArrowRight size={15} /></>}
        </button>

        <p className="text-center text-xs text-ink-muted">
          By signing up you agree to fair expense splitting 🤝
        </p>
      </form>
    </AuthLayout>
  );
}

export default LoginPage;
