import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import AuthBrandPanel from './AuthBrandPanel';
import { scaleIn } from '../../lib/motion';

export default function AuthLayout({ children, title, subtitle, linkText, link, linkTo }) {
  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-2">
      <AuthBrandPanel />

      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-10 sm:px-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-80 lg:hidden"
          style={{
            background: `
              radial-gradient(ellipse 70% 50% at 50% 0%, rgba(124, 92, 255, 0.12), transparent 55%)
            `,
          }}
        />

        <motion.div
          variants={scaleIn}
          initial="initial"
          animate="animate"
          className="relative w-full max-w-[420px]"
        >
          <div className="mb-6 flex items-center justify-center gap-2 lg:hidden">
            <Link to="/" className="flex items-center gap-2.5 transition-transform hover:scale-[1.02]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary text-sm font-bold text-white shadow-md">
                S
              </div>
              <span className="font-display text-xl font-bold text-ink">Splitly</span>
            </Link>
          </div>

          <motion.div
            whileHover={{ boxShadow: '0 12px 48px rgba(124, 92, 255, 0.12)' }}
            className="overflow-hidden rounded-3xl border border-line/80 bg-surface shadow-glass-lg"
          >
            <div className="border-b border-line bg-gradient-to-br from-brand-50/80 to-accent-light/30 px-7 py-6 text-center">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary text-3xl shadow-lg shadow-brand-500/30">
                🤝
              </div>
              <h1 className="font-display text-xl font-bold text-ink">{title}</h1>
              <p className="mt-1 text-sm text-ink-secondary">{subtitle}</p>
            </div>

            <div className="p-7">
              {children}

              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-brand-100 bg-brand-50/50 px-3.5 py-3">
                <Lock size={14} className="mt-0.5 shrink-0 text-brand-600" />
                <p className="text-xs leading-relaxed text-ink-secondary">
                  Your data is safe with us. JWT-secured sessions and encrypted transport.
                </p>
              </div>

              <p className="mt-5 text-center text-xs text-ink-muted">
                {linkText}{' '}
                <Link to={linkTo} className="font-semibold text-brand-600 transition-colors hover:text-brand-700">
                  {link}
                </Link>
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
