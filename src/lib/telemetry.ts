import { z } from 'zod';

export const telemetrySlugSchema = z
  .string()
  .trim()
  .min(1)
  .max(120)
  .regex(/^[a-zA-Z0-9:_-]+$/, 'Invalid telemetry slug.');

export const telemetryActionSchema = z.object({
  slug: telemetrySlugSchema,
  action: z.enum(['view', 'clap']),
});

export interface TelemetryCounts {
  slug: string;
  views: number;
  claps: number;
}

const telemetryStore = new Map<string, { views: number; claps: number }>();

export function getTelemetryCounts(slug: string): TelemetryCounts {
  const entry = telemetryStore.get(slug) ?? { views: 0, claps: 0 };
  return { slug, views: entry.views, claps: entry.claps };
}

export function recordTelemetryAction(
  slug: string,
  action: 'view' | 'clap'
): TelemetryCounts {
  const current = telemetryStore.get(slug) ?? { views: 0, claps: 0 };
  const next =
    action === 'view'
      ? { views: current.views + 1, claps: current.claps }
      : { views: current.views, claps: current.claps + 1 };

  telemetryStore.set(slug, next);
  return { slug, views: next.views, claps: next.claps };
}
