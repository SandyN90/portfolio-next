import { NextResponse } from 'next/server';
import { z } from 'zod';

const webVitalSchema = z.object({
  id: z.string().min(1).max(100),
  name: z.enum(['CLS', 'FCP', 'FID', 'INP', 'LCP', 'TTFB']),
  value: z.number().finite().nonnegative(),
  rating: z.enum(['good', 'needs-improvement', 'poor']).optional(),
  path: z.string().max(200).optional(),
});

/** Privacy-friendly Core Web Vitals ingestion endpoint (cookieless, no PII). */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = webVitalSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid web vital metric' },
      { status: 400 }
    );
  }

  return NextResponse.json({ recorded: true }, { status: 202 });
}
