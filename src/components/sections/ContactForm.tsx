'use client';

import { useState, type FormEvent } from 'react';
import {
  HiArrowRight,
  HiCheck,
  HiClipboardDocument,
  HiEnvelope,
} from 'react-icons/hi2';
import { contactFormSchema } from '@/lib/validations';

const CONTACT_EMAIL = 'contact@esportfolio.dev';

interface FieldErrors {
  name?: string[];
  email?: string[];
  subject?: string[];
  message?: string[];
}

/** Validated contact form with one-click email copy and loading/success/error feedback. */
const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [feedback, setFeedback] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(CONTACT_EMAIL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFieldErrors({});
    setFeedback('');

    const validation = contactFormSchema.safeParse({
      name,
      email,
      subject,
      message,
    });

    if (!validation.success) {
      setFieldErrors(validation.error.flatten().fieldErrors);
      setStatus('error');
      setFeedback('Please correct the highlighted fields.');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.data),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus('error');
        setFeedback(data.error ?? 'Unable to send message.');
        return;
      }

      setStatus('success');
      setFeedback(data.message ?? 'Message sent successfully.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error while sending message. Please try again.');
    }
  };

  const inputClass =
    'h-[52px] w-full rounded-lg border border-white/20 bg-transparent px-4 text-sm text-white normal-case outline-none placeholder:font-light placeholder:text-white/35 focus:border-accent focus:ring-1 focus:ring-accent';

  return (
    <div className="space-y-6">
      {/* One-click email copy bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-sm">
        <div className="flex items-center gap-2.5 text-sm text-white/80">
          <HiEnvelope className="h-4 w-4 text-accent" aria-hidden="true" />
          <span className="font-mono text-xs sm:text-sm">{CONTACT_EMAIL}</span>
        </div>
        <button
          type="button"
          onClick={() => void copyEmail()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-xs text-white transition-colors hover:border-accent/60 hover:text-accent"
        >
          {copied ? (
            <>
              <HiCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <HiClipboardDocument className="h-3.5 w-3.5" />
              <span>Copy Email</span>
            </>
          )}
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={(event) => void handleSubmit(event)}
        noValidate
        className="flex flex-col gap-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Name"
              aria-label="Your name"
              className={inputClass}
            />
            {fieldErrors.name?.[0] ? (
              <p className="mt-1.5 text-xs text-accent">
                {fieldErrors.name[0]}
              </p>
            ) : null}
          </div>

          <div>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email"
              aria-label="Your email"
              className={inputClass}
            />
            {fieldErrors.email?.[0] ? (
              <p className="mt-1.5 text-xs text-accent">
                {fieldErrors.email[0]}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <input
            type="text"
            name="subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            placeholder="Subject"
            aria-label="Message subject"
            className={inputClass}
          />
          {fieldErrors.subject?.[0] ? (
            <p className="mt-1.5 text-xs text-accent">
              {fieldErrors.subject[0]}
            </p>
          ) : null}
        </div>

        <div>
          <textarea
            name="message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Message"
            aria-label="Your message"
            className="h-[160px] w-full resize-none rounded-lg border border-white/20 bg-transparent p-4 text-sm text-white normal-case outline-none placeholder:font-light placeholder:text-white/35 focus:border-accent focus:ring-1 focus:ring-accent"
          />
          {fieldErrors.message?.[0] ? (
            <p className="mt-1.5 text-xs text-accent">
              {fieldErrors.message[0]}
            </p>
          ) : null}
        </div>

        {feedback ? (
          <div
            role="status"
            className={`rounded-lg border px-4 py-3 text-xs font-medium ${
              status === 'success'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-accent/40 bg-accent/10 text-red-300'
            }`}
          >
            {feedback}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="group inline-flex h-[52px] max-w-[190px] items-center justify-center gap-2 rounded-full border border-white/40 px-8 text-sm font-medium text-white transition-all duration-300 hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>{status === 'submitting' ? 'Sending...' : "Let's talk"}</span>
          <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
