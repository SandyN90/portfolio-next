import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(100, 'Name must be at most 100 characters.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Subject must be at least 3 characters.')
    .max(150, 'Subject must be at most 150 characters.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(3000, 'Message must be at most 3000 characters.'),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export const contactEnvSchema = z.object({
  RESEND_API_KEY: z.string().min(1, 'RESEND_API_KEY is required.'),
  CONTACT_FROM_EMAIL: z
    .string()
    .email('CONTACT_FROM_EMAIL must be a valid email.'),
  CONTACT_TO_EMAIL: z.string().email('CONTACT_TO_EMAIL must be a valid email.'),
});

export type ContactEnv = z.infer<typeof contactEnvSchema>;

/** Validates required email delivery environment variables via Zod, failing fast if missing. */
export function parseContactEnv():
  { ok: true; data: ContactEnv } | { ok: false; missingOrInvalid: string[] } {
  const result = contactEnvSchema.safeParse({
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
  });

  if (!result.success) {
    const missingOrInvalid = result.error.issues.map((issue) =>
      issue.path.join('.')
    );
    return { ok: false, missingOrInvalid };
  }

  return { ok: true, data: result.data };
}
