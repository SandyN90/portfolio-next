'use client';

import { useEffect, useRef } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { HiEye, HiHandThumbUp } from 'react-icons/hi2';
import type { TelemetryCounts } from '@/lib/telemetry';

export interface ClapButtonProps {
  slug: string;
}

/** Optimistic view & clap telemetry widget backed by TanStack Query and /api/views. */
export const ClapButton = ({ slug }: ClapButtonProps) => {
  const queryClient = useQueryClient();
  const viewedRef = useRef(false);
  const queryKey = ['telemetry', slug] as const;

  const { data } = useQuery<TelemetryCounts>({
    queryKey,
    queryFn: async () => {
      const res = await fetch(`/api/views?slug=${encodeURIComponent(slug)}`);
      if (!res.ok) {
        throw new Error('Failed to load telemetry');
      }
      return (await res.json()) as TelemetryCounts;
    },
    initialData: { slug, views: 0, claps: 0 },
  });

  const {
    mutate: sendAction,
    isPending,
    isError,
  } = useMutation({
    mutationFn: async (action: 'view' | 'clap') => {
      const res = await fetch('/api/views', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, action }),
      });
      if (!res.ok) {
        throw new Error('Telemetry request failed');
      }
      return (await res.json()) as TelemetryCounts;
    },
    onMutate: async (action) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<TelemetryCounts>(queryKey);
      queryClient.setQueryData<TelemetryCounts>(queryKey, (old) => {
        const current = old ?? { slug, views: 0, claps: 0 };
        return action === 'view'
          ? { ...current, views: current.views + 1 }
          : { ...current, claps: current.claps + 1 };
      });
      return { previous };
    },
    onError: (_err, _action, context) => {
      if (context?.previous) {
        queryClient.setQueryData(queryKey, context.previous);
      }
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKey, updated);
    },
  });

  useEffect(() => {
    if (viewedRef.current) return;
    viewedRef.current = true;
    sendAction('view');
  }, [sendAction]);

  return (
    <div className="inline-flex flex-wrap items-center gap-3 font-mono text-xs">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-white/75">
        <HiEye className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
        <span>{data.views} views</span>
      </span>

      <button
        type="button"
        onClick={() => sendAction('clap')}
        disabled={isPending}
        aria-label="Applaud this article"
        className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/40 bg-indigo-500/15 px-3 py-1.5 text-indigo-200 transition-colors hover:border-accent/60 hover:bg-accent/20 hover:text-white disabled:opacity-60"
      >
        <HiHandThumbUp className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{data.claps} claps</span>
      </button>

      {isError ? (
        <span className="text-[11px] text-accent">
          Sync failed — rolled back
        </span>
      ) : null}
    </div>
  );
};
