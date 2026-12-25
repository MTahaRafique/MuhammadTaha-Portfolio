import { type FormEvent, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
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
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [statusNote, setStatusNote] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const buildMessageText = () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanMessage) {
      return 'Assalam-o-Alaikum Muhammad Taha, I visited your portfolio and would like to connect.';
    }

    return [
      'Assalam-o-Alaikum Muhammad Taha,',
      '',
      cleanMessage,
      '',
      cleanName ? `Name: ${cleanName}` : '',
      cleanEmail ? `Email: ${cleanEmail}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PERSONAL_INFO.contact.email
  )}&su=${encodeURIComponent(
    `Portfolio Message from ${name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(buildMessageText())}`;

  const whatsappHref = `https://wa.me/${PERSONAL_INFO.contact.whatsappNumber}?text=${encodeURIComponent(
    buildMessageText()
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatusNote('');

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
          _subject: `New Portfolio Message from ${trimmedName}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await res.json().catch(() => null);
      const formFailed =
        !res.ok || (data && (data.success === false || data.success === 'false'));

      if (formFailed) {
        const msg =
          typeof data?.message === 'string' && data.message.trim()
            ? data.message
            : 'Could not send directly right now.';
        setStatus('error');
        setStatusNote(msg);
        return;
      }

      setStatus('sent');
      setStatusNote(
        'Message sent to Muhammad Taha’s Gmail. Thank you for reaching out — I will reply soon!'
      );
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setStatusNote(
        'Direct email could not be completed right now. Please send your message via WhatsApp or Gmail below.'
      );
    }
  };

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
            <p className="text-xs font-medium text-[var(--text-muted)]">Direct Email</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={gmailComposeHref}
                target="_blank"
                rel="noopener noreferrer"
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
                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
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

          {/* Direct WhatsApp Card */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card surface-card-hover group mt-3 flex items-center justify-between gap-3 rounded-xl p-4 hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/12 text-emerald-500 transition-transform duration-300 group-hover:scale-105">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  WhatsApp Direct
                </p>
                <p className="font-mono text-sm font-medium text-[var(--text-primary)] transition-colors group-hover:text-emerald-500">
                  {PERSONAL_INFO.contact.whatsappDisplay}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-500"
              aria-hidden="true"
            />
          </a>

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
                    className="surface-card surface-card-hover group flex min-h-[44px] items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:-translate-y-0.5 hover:text-[var(--accent-text)]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Icon
                        className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                        aria-hidden="true"
                      />
                      <span className="truncate">{link.label}</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 opacity-0 -translate-x-1 translate-y-1 transition-all duration-200 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* RIGHT: Validated Contact Form — sends straight to Gmail or WhatsApp */}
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
                    if (error) setError(null);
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
                    if (error) setError(null);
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
                  if (error) setError(null);
                }}
                placeholder="Tell me about your project, role, or idea..."
                className="w-full resize-y rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="mt-4 text-xs font-medium text-rose-500">
                {error}
              </p>
            )}

            {status === 'sent' && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs leading-relaxed text-emerald-600 dark:text-emerald-400"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{statusNote}</span>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="mt-4 space-y-2.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 text-xs text-[var(--text-primary)]"
              >
                <p>{statusNote}</p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={gmailComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Gmail</span>
                  </a>
                </div>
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
                  {status === 'submitting' ? 'Sending...' : 'Send to Gmail'}
                </span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/12 px-4 py-2.5 text-sm font-semibold text-emerald-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60 hover:bg-emerald-500 hover:text-white dark:text-emerald-400 dark:hover:text-white whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>

              <a
                href={gmailComposeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="ghost-btn inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open Gmail</span>
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
