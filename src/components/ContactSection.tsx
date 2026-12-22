import { type FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO, type SocialLink } from '../data/portfolio';

const SOCIAL_ICON: Record<SocialLink['id'], typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'needs-config'>('idle');
  const [copied, setCopied] = useState(false);

  const endpointConfigured = Boolean(PERSONAL_INFO.contact.formEndpoint?.trim());

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage || trimmedMessage.length < 10) {
      setError('Please write a message of at least 10 characters.');
      return;
    }

    if (!endpointConfigured) {
      // Honest handling: never fake email submission
      setStatus('needs-config');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch(PERSONAL_INFO.contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });
      if (!res.ok) {
        throw new Error('Request failed');
      }
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('idle');
      setError(
        'Could not send the message right now. Please reach out directly using the email button.'
      );
    }
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.contact.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    message.trim()
      ? `${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`
      : 'Assalam-o-Alaikum Muhammad Taha,'
  )}`;

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* LEFT: Heading & Direct Contact */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-xs font-medium text-[var(--text-muted)]">Get In Touch</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {PERSONAL_INFO.contact.heading}
          </h2>
          <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-[var(--text-secondary)]">
            {PERSONAL_INFO.contact.description}
          </p>

          {/* Direct Email Action Card */}
          <div className="surface-card mt-8 rounded-xl p-5">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              Direct Email
              {PERSONAL_INFO.contact.isEmailPlaceholder ? ' (editable placeholder)' : ''}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.contact.email}`}
                className="font-mono text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)] break-all"
              >
                {PERSONAL_INFO.contact.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="ghost-btn inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium whitespace-nowrap cursor-pointer"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-6 space-y-2">
            <p className="text-xs font-medium text-[var(--text-muted)]">Connect</p>
            <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-3">
              {PERSONAL_INFO.socialLinks.map((link) => {
                const Icon = SOCIAL_ICON[link.id];
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card surface-card-hover flex min-h-[44px] items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-text)]"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{link.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Validated Contact Form */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="surface-card rounded-2xl p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Your full name"
                  className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Tell me about your project, role, or idea..."
                className="w-full resize-y rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="mt-4 text-xs font-medium text-rose-500"
              >
                {error}
              </p>
            )}

            {status === 'sent' && (
              <p
                role="status"
                className="mt-4 text-xs font-medium text-emerald-500"
              >
                Thank you — your message has been sent.
              </p>
            )}

            {status === 'needs-config' && (
              <div
                role="status"
                className="mt-4 flex flex-col gap-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 text-xs text-[var(--text-primary)] sm:flex-row sm:items-center sm:justify-between"
              >
                <span>
                  Your message looks great! No backend form service is configured
                  yet — open it in your email app to send directly.
                </span>
                <a
                  href={mailtoHref}
                  className="accent-btn inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Email App</span>
                </a>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="accent-btn inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
              </button>

              <a
                href={mailtoHref}
                className="ghost-btn inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Directly</span>
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
