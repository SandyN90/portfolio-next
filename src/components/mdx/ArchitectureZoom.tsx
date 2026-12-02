'use client';

import { useState } from 'react';
import {
  HiArrowsPointingOut,
  HiMagnifyingGlassMinus,
  HiMagnifyingGlassPlus,
} from 'react-icons/hi2';
import { Modal } from '@/components/ui/Modal';

export interface ArchitectureZoomProps {
  title: string;
  caption?: string;
  diagram: string;
}

const ZOOM_LEVELS = [100, 120, 140] as const;

/** Interactive system architecture diagram block with inline zoom controls and fullscreen modal inspection. */
export const ArchitectureZoom = ({
  title,
  caption,
  diagram,
}: ArchitectureZoomProps) => {
  const [zoomIndex, setZoomIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const zoomPercent = ZOOM_LEVELS[zoomIndex] ?? 100;

  return (
    <>
      <figure className="my-6 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
          <span className="font-mono text-xs font-semibold text-white">
            {title}
          </span>
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <button
              type="button"
              onClick={() => setZoomIndex((prev) => Math.max(0, prev - 1))}
              disabled={zoomIndex === 0}
              aria-label="Zoom out diagram"
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-700 bg-slate-800 text-slate-300 hover:text-white disabled:opacity-40"
            >
              <HiMagnifyingGlassMinus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[44px] text-center text-slate-400">
              {zoomPercent}%
            </span>
            <button
              type="button"
              onClick={() =>
                setZoomIndex((prev) =>
                  Math.min(ZOOM_LEVELS.length - 1, prev + 1)
                )
              }
              disabled={zoomIndex === ZOOM_LEVELS.length - 1}
              aria-label="Zoom in diagram"
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-700 bg-slate-800 text-slate-300 hover:text-white disabled:opacity-40"
            >
              <HiMagnifyingGlassPlus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label="Expand architecture diagram"
              className="inline-flex h-7 items-center gap-1 rounded border border-slate-700 bg-slate-800 px-2 text-slate-300 hover:border-indigo-500/60 hover:text-white"
            >
              <HiArrowsPointingOut className="h-3.5 w-3.5" />
              <span>Expand</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto p-4">
          <pre
            style={{ fontSize: `${(12 * zoomPercent) / 100}px` }}
            className="font-mono leading-relaxed text-emerald-300 transition-all"
          >
            <code>{diagram}</code>
          </pre>
        </div>

        {caption ? (
          <figcaption className="border-t border-slate-800 px-4 py-2 font-mono text-xs text-slate-400">
            {caption}
          </figcaption>
        ) : null}
      </figure>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={title}
        description={caption}
        className="max-w-3xl"
      >
        <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-4">
          <pre className="font-mono text-xs leading-relaxed text-emerald-300 sm:text-sm">
            <code>{diagram}</code>
          </pre>
        </div>
      </Modal>
    </>
  );
};
