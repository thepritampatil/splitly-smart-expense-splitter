import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * V2 design system primitives
 */

export function Card({
  children,
  className = '',
  interactive = false,
  padding = true,
  as: Component = 'div',
  ...props
}) {
  const base = interactive ? 'glass-card-interactive' : 'glass-card';
  return (
    <Component
      className={`${base} ${padding ? 'p-5' : ''} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export function MotionCard({ children, className = '', delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`glass-card-interactive p-5 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  title,
  subtitle,
  action,
  actionLabel,
  actionTo,
  onAction,
  className = '',
}) {
  const actionEl = action || (actionTo && (
    <Link
      to={actionTo}
      className="flex items-center gap-1 text-xs font-medium text-brand-600 transition-colors hover:text-brand-700"
    >
      {actionLabel || 'View all'} <ArrowRight size={12} />
    </Link>
  )) || (onAction && (
    <button
      type="button"
      onClick={onAction}
      className="flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700"
    >
      {actionLabel || 'View all'} <ArrowRight size={12} />
    </button>
  ));

  return (
    <div className={`mb-4 flex items-start justify-between gap-3 ${className}`}>
      <div className="min-w-0">
        <h2 className="text-sm font-semibold text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-ink-secondary">{subtitle}</p>}
      </div>
      {actionEl}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  sub,
  icon: Icon,
  accent = 'brand',
  trend,
  className = '',
}) {
  const accents = {
    brand: { bg: 'bg-brand-50', text: 'text-brand-600', ring: 'ring-brand-100' },
    accent: { bg: 'bg-accent-light', text: 'text-accent-dark', ring: 'ring-accent/20' },
    success: { bg: 'bg-success-light', text: 'text-emerald-600', ring: 'ring-success/20' },
    warning: { bg: 'bg-warning-light', text: 'text-amber-600', ring: 'ring-warning/20' },
    danger: { bg: 'bg-danger-light', text: 'text-red-600', ring: 'ring-danger/20' },
  };
  const a = accents[accent] || accents.brand;

  return (
    <div className={`stat-card ${className}`}>
      <div className="relative z-10 mb-3 flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">{label}</p>
        {Icon && (
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${a.bg} ${a.ring}`}>
            <Icon size={18} className={a.text} />
          </div>
        )}
      </div>
      <p className="relative z-10 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
        {value}
      </p>
      {sub && <p className="relative z-10 mt-1.5 text-xs text-ink-secondary">{sub}</p>}
      {trend != null && (
        <p className="relative z-10 mt-1 text-xs font-medium text-success">{trend}</p>
      )}
    </div>
  );
}

export function IconButton({ children, className = '', variant = 'ghost', ...props }) {
  const variants = {
    ghost: 'text-ink-secondary hover:bg-canvas hover:text-ink',
    primary: 'bg-brand-500 text-white hover:bg-brand-600 shadow-sm',
    danger: 'text-danger hover:bg-danger-light',
  };
  return (
    <button
      type="button"
      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 active:scale-95 touch-manipulation ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function ProgressBar({ value = 0, max = 100, className = '', color = 'brand' }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const fills = {
    brand: 'bg-gradient-to-r from-brand-400 to-brand-600',
    accent: 'bg-gradient-to-r from-accent to-accent-dark',
    success: 'bg-success',
  };
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-canvas ${className}`}>
      <motion.div
        className={`h-full rounded-full ${fills[color] || fills.brand}`}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
