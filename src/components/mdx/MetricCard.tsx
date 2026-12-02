import type { ReactNode } from 'react';

export interface MetricCardProps {
  label: string;
  value: string;
  detail?: string;
}

/** Displays a single engineering KPI metric inside MDX case studies. */
export const MetricCard = ({ label, value, detail }: MetricCardProps) => {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-white/5 p-4 backdrop-blur-sm">
      <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-white/55">
        {label}
      </div>
      <div className="mt-1 font-mono text-2xl font-bold text-indigo-600 dark:text-accent">
        {value}
      </div>
      {detail ? (
        <div className="mt-1 text-xs text-slate-600 dark:text-white/65">
          {detail}
        </div>
      ) : null}
    </div>
  );
};

export const MetricGrid = ({ children }: { children: ReactNode }) => {
  return (
    <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-3">{children}</div>
  );
};
