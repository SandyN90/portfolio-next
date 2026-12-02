import { NextResponse } from 'next/server';
import {
  getTelemetryCounts,
  recordTelemetryAction,
  telemetryActionSchema,
  telemetrySlugSchema,
} from '@/lib/telemetry';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = telemetrySlugSchema.safeParse(searchParams.get('slug') ?? '');

  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Valid slug query parameter is required.' },
      { status: 400 }
    );
  }

  return NextResponse.json(getTelemetryCounts(parsed.data), { status: 200 });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = telemetryActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid telemetry payload.' },
      { status: 400 }
    );
  }

  const updated = recordTelemetryAction(parsed.data.slug, parsed.data.action);
  return NextResponse.json(updated, { status: 200 });
}
