import { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';

export default function PasswordInput({
  register,
  error,
  placeholder = '••••••••',
  autoComplete = 'current-password',
}) {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="relative">
      <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
      <input
        type={showPass ? 'text' : 'password'}
        {...register}
        placeholder={placeholder}
        className={`input-field pl-9 pr-10 ${error ? 'border-danger/50 focus:ring-danger/20' : ''}`}
        autoComplete={autoComplete}
      />
      <button
        type="button"
        onClick={() => setShowPass((s) => !s)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted transition-colors hover:text-ink-secondary"
        aria-label={showPass ? 'Hide password' : 'Show password'}
      >
        {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>
    </div>
  );
}
