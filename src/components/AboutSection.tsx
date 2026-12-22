import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [img1Error, setImg1Error] = useState(false);
  const [img2Error, setImg2Error] = useState(false);
  const [cvNotice, setCvNotice] = useState<string | null>(null);

  const handleDownloadCV = async () => {
    setCvNotice(null);
    try {
      const res = await fetch(PERSONAL_INFO.assets.cvUrl, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || contentType.includes('text/html')) {
        setCvNotice('CV file not added yet — place your PDF at public/assets/cv/Muhammad-Taha-CV.pdf');
        return;
      }
      const link = document.createElement('a');
      link.href = PERSONAL_INFO.assets.cvUrl;
      link.download = PERSONAL_INFO.assets.cvFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setCvNotice('CV file not added yet — place your PDF at public/assets/cv/Muhammad-Taha-CV.pdf');
    }
  };

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* LEFT: Crossfade dual personal photographs */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div
            className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-shadow duration-500"
            style={{
              boxShadow: '0 24px 60px -30px var(--accent-glow)',
            }}
          >
            {/* Primary Photo: about-1.jpg */}
            {!img1Error ? (
              <img
                src={PERSONAL_INFO.assets.aboutPrimary}
                alt="Muhammad Taha portrait"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImg1Error(true)}
                className="absolute inset-0 h-full w-full object-cover object-[center_20%] opacity-100 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--bg-surface-elevated)] px-8 text-center opacity-100 transition-opacity duration-500 group-hover:opacity-0">
                <div
                  className="pointer-events-none absolute inset-0 opacity-60"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 35%, var(--accent-soft) 0%, transparent 65%)',
                  }}
                />
                <span
                  className="relative font-display text-5xl font-bold tracking-tight"
                  style={{ color: 'var(--accent-text)' }}
                >
                  {PERSONAL_INFO.initials}
                </span>
                <p className="relative mt-4 text-sm font-medium text-[var(--text-primary)]">
                  Primary About Photo
                </p>
                <p className="relative mt-1 font-mono text-xs text-[var(--text-muted)]">
                  public/assets/about/about-1.jpg
                </p>
                <p className="relative mt-4 text-xs text-[var(--text-muted)]">
                  Hover to preview second photo transition
                </p>
              </div>
            )}

            {/* Secondary Photo: about-2.jpg (smoothly revealed on hover) */}
            {!img2Error ? (
              <img
                src={PERSONAL_INFO.assets.aboutSecondary}
                alt="Muhammad Taha second portrait"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImg2Error(true)}
                className="absolute inset-0 h-full w-full object-cover object-[center_12%] opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--bg-surface)] px-8 text-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div
                  className="pointer-events-none absolute inset-0 opacity-80"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 60%, var(--accent-soft) 0%, transparent 70%)',
                  }}
                />
                <span className="relative font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {PERSONAL_INFO.name}
                </span>
                <p className="relative mt-2 text-sm text-[var(--text-secondary)]">
                  {PERSONAL_INFO.education.institution}
                </p>
                <p className="relative mt-4 text-sm font-medium text-[var(--text-primary)]">
                  Hover Portrait Slot
                </p>
                <p className="relative mt-1 font-mono text-xs text-[var(--text-muted)]">
                  public/assets/about/about-2.jpg
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* RIGHT: Bio, Education, Interests, CV */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start lg:col-span-7"
        >
          <p className="text-xs font-medium text-[var(--text-muted)]">Background</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            About Me
          </h2>

          <div className="mt-6 space-y-4 text-[15px] leading-[1.72] text-[var(--text-secondary)]">
            {PERSONAL_INFO.aboutParagraphs.map((paragraph, i) => (
              <p key={i} className="max-w-[65ch]">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Education Card */}
          <div className="surface-card mt-8 flex w-full items-start gap-4 rounded-xl p-5">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border"
              style={{
                borderColor: 'var(--accent-border)',
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent-text)',
              }}
            >
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                {PERSONAL_INFO.education.degree}
              </h3>
              <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                {PERSONAL_INFO.education.institution}
              </p>
              <p className="mt-1 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                {PERSONAL_INFO.education.duration} · {PERSONAL_INFO.education.location}
              </p>
            </div>
          </div>

          {/* Interests — clean unboxed typographic list */}
          <div className="mt-8 w-full">
            <h3 className="text-xs font-medium text-[var(--text-muted)]">
              Areas of Interest
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
              {PERSONAL_INFO.interests.map((interest, idx) => (
                <span key={interest}>
                  <span>{interest}</span>
                  {idx < PERSONAL_INFO.interests.length - 1 && (
                    <span
                      className="mx-2 text-[var(--text-muted)]"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>

          <div className="mt-8 flex flex-col items-start gap-2">
            <button
              type="button"
              onClick={handleDownloadCV}
              className="accent-btn inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </button>
            {cvNotice && (
              <p className="text-xs text-[var(--text-muted)]" role="status">
                {cvNotice}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
