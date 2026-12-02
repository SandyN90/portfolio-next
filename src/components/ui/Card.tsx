import type { HTMLAttributes } from 'react';

/** Surface container card with 1px Slate border and dark/light theme support. */
export const Card = ({
  className = '',
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 text-slate-900 dark:text-slate-100 shadow-sm backdrop-blur-sm ${className}`.trim()}
    {...props}
  />
);

export const CardHeader = ({
  className = '',
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={`flex flex-col gap-1.5 p-6 ${className}`.trim()} {...props} />
);

export const CardTitle = ({
  className = '',
  ...props
}: HTMLAttributes<HTMLHeadingElement>) => (
  <h3
    className={`text-lg font-semibold leading-snug tracking-tight ${className}`.trim()}
    {...props}
  />
);

export const CardDescription = ({
  className = '',
  ...props
}: HTMLAttributes<HTMLParagraphElement>) => (
  <p
    className={`text-sm text-slate-600 dark:text-slate-400 ${className}`.trim()}
    {...props}
  />
);

export const CardContent = ({
  className = '',
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div className={`px-6 pb-6 ${className}`.trim()} {...props} />
);

export const CardFooter = ({
  className = '',
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={`flex items-center gap-3 border-t border-slate-200 dark:border-slate-800 px-6 py-4 ${className}`.trim()}
    {...props}
  />
);
