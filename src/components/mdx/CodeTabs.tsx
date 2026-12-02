'use client';

import { useState } from 'react';
import { HiCheck, HiClipboardDocument } from 'react-icons/hi2';

export interface CodeTabItem {
  label: string;
  language?: string;
  code: string;
}

export interface CodeTabsProps {
  tabs: CodeTabItem[];
}

/** Interactive multi-language/multi-file tabbed code viewer with clipboard copy support. */
export const CodeTabs = ({ tabs }: CodeTabsProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeTab = tabs[activeIndex] ?? tabs[0];
  if (!activeTab) return null;

  const handleCopy = async () => {
    await navigator.clipboard?.writeText(activeTab.code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-3 py-2">
        <div role="tablist" className="flex flex-wrap gap-1.5">
          {tabs.map((tab, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={tab.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => void handleCopy()}
          aria-label="Copy active code tab"
          className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 font-mono text-xs text-slate-300 transition-colors hover:border-indigo-500/60 hover:text-white"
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
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-100">
        <code>{activeTab.code}</code>
      </pre>
    </div>
  );
};
