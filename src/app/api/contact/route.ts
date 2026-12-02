import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { checkRateLimit } from '@/lib/rate-limit';
import { contactFormSchema, parseContactEnv } from '@/lib/validations';

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'anonymous';
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Validation failed.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit(`contact:${clientIp}`, {
    maxTokens: 5,
    windowMs: 60_000,
  });

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a moment and try again.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(rateLimit.retryAfterSeconds),
          'X-RateLimit-Remaining': '0',
        },
      }
    );
  }

  const envCheck = parseContactEnv();
  if (!envCheck.ok) {
    return NextResponse.json(
      {
        error: 'Contact email service is not configured.',
        missingEnv: envCheck.missingOrInvalid,
      },
      { status: 500 }
    );
  }

  const { name, email, subject, message } = parsed.data;
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } =
    envCheck.data;

  const resend = new Resend(RESEND_API_KEY);

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  const inquiryResult = await resend.emails.send({
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `[Portfolio Inquiry] ${subject}`,
    html: `
      <h2>New Portfolio Inquiry</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Subject:</strong> ${safeSubject}</p>
      <hr />
      <p>${safeMessage}</p>
    `,
  });

  if (inquiryResult.error) {
    return NextResponse.json(
      { error: 'Failed to deliver inquiry email.' },
      { status: 502 }
    );
  }

  await resend.emails.send({
    from: CONTACT_FROM_EMAIL,
    to: email,
    subject: `Thanks for reaching out — ${subject}`,
    html: `
      <p>Hi ${safeName},</p>
      <p>Thanks for your message regarding <strong>${safeSubject}</strong>. I received your inquiry and will get back to you shortly.</p>
      <p>Best regards,<br />esportfolio</p>
    `,
  });

  return NextResponse.json(
    { ok: true, message: 'Message sent successfully.' },
    {
      status: 200,
      headers: {
        'X-RateLimit-Remaining': String(rateLimit.remaining),
      },
    }
  );
}
