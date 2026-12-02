'use client';

import { useEffect, useId, type ReactNode } from 'react';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

/** Accessible modal dialog supporting Escape dismissal and backdrop click. */
export const Modal = ({
  open,
  onClose,
  title,
  description,
  children,
  className = '',
}: ModalProps) => {
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        onClick={(event) => event.stopPropagation()}
        className={`w-full max-w-lg rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 text-slate-900 dark:text-slate-100 shadow-2xl ${className}`.trim()}
      >
        {title ? (
          <h2 id={titleId} className="text-lg font-semibold tracking-tight">
            {title}
          </h2>
        ) : null}
        {description ? (
          <p
            id={descriptionId}
            className="mt-1 text-sm text-slate-600 dark:text-slate-400"
          >
            {description}
          </p>
        ) : null}
        <div className={title || description ? 'mt-4' : ''}>{children}</div>
      </div>
    </div>
  );
};
