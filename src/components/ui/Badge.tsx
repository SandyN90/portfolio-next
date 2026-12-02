import type { HTMLAttributes } from 'react';

export type BadgeVariant = 'default' | 'accent' | 'available' | 'highlight';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  mono?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    'border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300',
  accent:
    'border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
  available:
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  highlight:
    'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400',
};

/** Compact pill badge for tech stack tags, status indicators, and architectural highlights. */
export const Badge = ({
  className = '',
  variant = 'default',
  mono = false,
  children,
  ...props
}: BadgeProps) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${mono ? 'font-mono' : ''} ${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {variant === 'available' ? (
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-available opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-status-available" />
        </span>
      ) : null}
      {children}
    </span>
  );
};
