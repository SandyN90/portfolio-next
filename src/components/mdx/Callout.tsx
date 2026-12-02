import type { ReactNode } from 'react';
import {
  HiCheckCircle,
  HiCpuChip,
  HiExclamationTriangle,
  HiInformationCircle,
} from 'react-icons/hi2';

export type CalloutType = 'info' | 'warning' | 'success' | 'architecture';

export interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}

const calloutStyles: Record<
  CalloutType,
  { border: string; iconColor: string; Icon: typeof HiInformationCircle }
> = {
  info: {
    border: 'border-indigo-500/35 bg-indigo-500/10',
    iconColor: 'text-indigo-400',
    Icon: HiInformationCircle,
  },
  warning: {
    border: 'border-amber-500/35 bg-amber-500/10',
    iconColor: 'text-amber-400',
    Icon: HiExclamationTriangle,
  },
  success: {
    border: 'border-emerald-500/35 bg-emerald-500/10',
    iconColor: 'text-emerald-400',
    Icon: HiCheckCircle,
  },
  architecture: {
    border: 'border-amber-500/35 bg-amber-500/10',
    iconColor: 'text-amber-400',
    Icon: HiCpuChip,
  },
};

/** Highlighted architectural note, trade-off, or warning callout block for MDX case studies. */
export const Callout = ({ type = 'info', title, children }: CalloutProps) => {
  const { border, iconColor, Icon } = calloutStyles[type];

  return (
    <aside
      className={`my-6 rounded-xl border p-4 text-sm backdrop-blur-sm ${border}`}
    >
      <div className="flex items-start gap-3">
        <Icon
          className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`}
          aria-hidden="true"
        />
        <div className="min-w-0 space-y-1 text-slate-800 dark:text-white/85">
          {title ? (
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              {title}
            </p>
          ) : null}
          <div className="leading-relaxed [&>p]:m-0 [&>p]:text-inherit">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
};
