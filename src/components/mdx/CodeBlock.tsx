'use client';

import { useRef, useState, type HTMLAttributes } from 'react';
import { HiCheck, HiClipboardDocument } from 'react-icons/hi2';

/** Interactive code block wrapper providing one-click copy-to-clipboard for Shiki-highlighted MDX <pre> blocks. */
export const CodeBlock = ({
  children,
  className = '',
  ...props
}: HTMLAttributes<HTMLPreElement>) => {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const code = preRef.current?.textContent ?? '';
    if (!code) return;
    await navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="group relative my-4">
      <button
        type="button"
        onClick={() => void handleCopy()}
        aria-label={
          copied ? 'Copied code to clipboard' : 'Copy code to clipboard'
        }
        className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-md border border-slate-700/70 bg-slate-900/90 px-2 py-1 font-mono text-xs text-slate-300 opacity-0 backdrop-blur-sm transition-opacity hover:border-indigo-500/60 hover:text-white group-hover:opacity-100 focus-visible:opacity-100"
      >
        {copied ? (
          <>
            <HiCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <HiClipboardDocument className="h-3.5 w-3.5" />
            <span>Copy</span>
          </>
        )}
      </button>
      <pre
        ref={preRef}
        className={`overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 p-4 font-mono text-sm leading-relaxed ${className}`.trim()}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
};
