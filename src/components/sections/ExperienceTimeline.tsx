'use client';

import { useState } from 'react';
import {
  HiAcademicCap,
  HiBriefcase,
  HiChevronDown,
  HiChevronUp,
} from 'react-icons/hi2';
import { Badge } from '@/components/ui/Badge';
import { experienceTimeline, type TimelineCategory } from '@/data/experience';

/** Chronological Career & Education Timeline with keyboard-accessible expandable impact details. */
const ExperienceTimeline = () => {
  const [filter, setFilter] = useState<'all' | TimelineCategory>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'senior-fullstack-xyz': true,
  });

  const visibleEntries =
    filter === 'all'
      ? experienceTimeline
      : experienceTimeline.filter((entry) => entry.type === filter);

  const toggleEntry = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience-timeline"
      className="relative z-10 border-t border-white/10 bg-primary/70 py-16 pb-28 xl:py-20"
    >
      <div className="container mx-auto">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Career & Education
            </p>
            <h2 className="h2 mb-0 mt-2">
              Experience <span className="text-accent">Timeline</span>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter timeline entries"
            className="inline-flex rounded-lg border border-white/15 bg-white/5 p-1 font-mono text-xs"
          >
            {(['all', 'work', 'education'] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-3 py-1.5 capitalize transition-colors ${
                    active
                      ? 'bg-accent text-white'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <ol className="relative space-y-6 border-l border-white/15 pl-6">
          {visibleEntries.map((entry) => {
            const isExpanded = Boolean(expandedIds[entry.id]);
            const panelId = `timeline-panel-${entry.id}`;

            return (
              <li key={entry.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-5 flex h-4 w-4 items-center justify-center rounded-full border border-accent bg-primary"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>

                <div className="rounded-xl border border-slate-200/15 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:border-accent/40 dark:border-slate-800 dark:bg-slate-950/70">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() => toggleEntry(entry.id)}
                    className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/75">
                        <span className="inline-flex items-center gap-1 text-accent">
                          {entry.type === 'work' ? (
                            <HiBriefcase className="h-3.5 w-3.5" />
                          ) : (
                            <HiAcademicCap className="h-3.5 w-3.5" />
                          )}
                          <span className="uppercase">{entry.type}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.location}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-white">
                        {entry.role}
                      </h3>
                      <p className="text-sm font-medium text-white/80">
                        {entry.organization}
                      </p>
                    </div>

                    <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/75">
                      {isExpanded ? (
                        <HiChevronUp className="h-4 w-4" />
                      ) : (
                        <HiChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <p className="mt-3 text-sm text-white/65">{entry.summary}</p>

                  {isExpanded ? (
                    <div
                      id={panelId}
                      className="mt-4 space-y-3 border-t border-white/10 pt-4"
                    >
                      <ul className="list-disc space-y-2 pl-5 text-sm text-white/75">
                        {entry.impactBullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {entry.stack.map((tech) => (
                          <Badge
                            key={tech}
                            mono
                            className="border-white/15 bg-white/5 text-white/80"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
