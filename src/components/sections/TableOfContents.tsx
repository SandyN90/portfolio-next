'use client';

import { useEffect, useState } from 'react';
import type { TocHeading } from '@/lib/mdx';

export interface TableOfContentsProps {
  headings: TocHeading[];
}

/** Sticky Table of Contents sidebar tracking the active heading via IntersectionObserver. */
const TableOfContents = ({ headings }: TableOfContentsProps) => {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '');

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0 && visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: [0, 1],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <aside
      aria-label="Table of Contents"
      className="rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm lg:sticky lg:top-24"
    >
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-white/60">
        On This Page
      </p>
      <nav className="mt-4 space-y-2 border-l border-white/15">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          const indentClass =
            heading.level === 3
              ? 'pl-6'
              : heading.level === 4
                ? 'pl-9'
                : 'pl-3';

          return (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              onClick={() => setActiveId(heading.id)}
              className={`-ml-px block border-l-2 py-1 text-xs transition-colors ${indentClass} ${
                isActive
                  ? 'border-accent font-medium text-accent'
                  : 'border-transparent text-white/60 hover:text-white'
              }`}
            >
              {heading.text}
            </a>
          );
        })}
      </nav>
    </aside>
  );
};

export default TableOfContents;
