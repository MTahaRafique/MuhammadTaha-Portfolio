import { type MouseEvent, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PERSONAL_INFO, type SocialLink } from '../data/portfolio';

function useTypewriter(words: string[], disabled: boolean) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(disabled ? words[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (disabled) {
      setSubIndex(words[0].length);
      return;
    }

    const current = words[index];
    let timeoutMs = deleting ? 36 : 68;

    if (!deleting && subIndex === current.length) {
      timeoutMs = 1750;
    } else if (deleting && subIndex === 0) {
      timeoutMs = 340;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && subIndex === current.length) {
        setDeleting(true);
      } else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      } else {
        setSubIndex((prev) => prev + (deleting ? -1 : 1));
      }
    }, timeoutMs);

    return () => window.clearTimeout(timer);
  }, [words, index, subIndex, deleting, disabled]);

  return words[index].slice(0, subIndex);
}

const SOCIAL_ICON: Record<SocialLink['id'], typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const typedRole = useTypewriter(PERSONAL_INFO.typewriterRoles, prefersReducedMotion);
  const [imgError, setImgError] = useState(false);
  const [isFrameActive, setIsFrameActive] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleProfilePointerMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-py * 12).toFixed(2)), ry: Number((px * 12).toFixed(2)) });
  };

  const handleProfileTouchPulse = () => {
    setIsFrameActive(true);
  };

  const handleProfileReset = () => {
    setIsFrameActive(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      {/* Subtle architectural grid backdrop */}
      <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-60" />

      {/* Ambient mouse-follow light */}
      {!prefersReducedMotion && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(560px circle at ${mousePos.x}% ${mousePos.y}%, var(--accent-soft), transparent 68%)`,
          }}
        />
      )}

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN: Introduction (below image on mobile) */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7"
        >
          <p
            className="mb-3 font-medium tracking-wide text-sm sm:text-base"
            style={{ color: 'var(--accent-text)' }}
          >
            {PERSONAL_INFO.greeting}
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            I&apos;m {PERSONAL_INFO.name}
          </h1>

          <div
            className="mt-4 flex min-h-[2rem] items-center text-lg font-medium text-[var(--text-secondary)] sm:text-2xl"
            aria-live="polite"
          >
            <span>{typedRole}</span>
            <span
              className="typewriter-caret ml-1 inline-block h-[1.15em] w-[2px] rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
              aria-hidden="true"
            />
          </div>

          <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.7] text-[var(--text-secondary)] sm:text-base">
            {PERSONAL_INFO.heroDescription}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="accent-btn inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <span>View My Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_INFO.assets.cvUrl}
              download={PERSONAL_INFO.assets.cvFileName}
              className="ghost-btn inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {PERSONAL_INFO.socialLinks.map((link) => {
              const Icon = SOCIAL_ICON[link.id];
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={
                    link.isPlaceholder
                      ? `${link.label} (replace placeholder URL in src/data/portfolio.ts)`
                      : link.label
                  }
                  className="group flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
            <span className="ml-2 text-xs text-[var(--text-muted)]">
              {PERSONAL_INFO.location.label}
            </span>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Profile Frame (above text on mobile, clean without floating icons) */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div
            onMouseEnter={() => setIsFrameActive(true)}
            onMouseMove={handleProfilePointerMove}
            onMouseLeave={handleProfileReset}
            onTouchStart={handleProfileTouchPulse}
            onTouchEnd={handleProfileReset}
            onTouchCancel={handleProfileReset}
            style={{ perspective: '900px' }}
            className={`profile-float profile-orbit-wrap group relative flex h-64 w-64 select-none items-center justify-center sm:h-80 sm:w-80 lg:h-[364px] lg:w-[364px] ${
              isFrameActive ? 'is-active' : ''
            }`}
          >
            {/* Breathing soft theme aurora glow behind the frame */}
            <div
              className="profile-aurora pointer-events-none absolute -inset-6 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, var(--accent-glow) 0%, var(--accent-soft) 45%, transparent 72%)',
              }}
            />

            {/* Staggered sonar ripple rings on hover / touch */}
            <div
              className="profile-ripple pointer-events-none absolute inset-[2px] rounded-full border-[1.5px]"
              style={{ borderColor: 'var(--accent)' }}
            />
            <div
              className="profile-ripple profile-ripple-delay pointer-events-none absolute inset-[2px] rounded-full border"
              style={{ borderColor: 'var(--accent-text)' }}
            />

            {/* Layer 1: Outer ultra-fine precision counter-rotating dashed dial */}
            <div className="profile-dial-track pointer-events-none absolute -inset-4 opacity-55">
              <svg
                viewBox="0 0 220 220"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <circle
                  cx="110"
                  cy="110"
                  r="106"
                  fill="none"
                  stroke="var(--accent-border)"
                  strokeWidth="1"
                  strokeDasharray="2 7"
                  strokeLinecap="round"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="100"
                  fill="none"
                  stroke="var(--border-subtle)"
                  strokeWidth="0.75"
                  strokeDasharray="28 18"
                />
              </svg>
            </div>

            {/* Layer 2: Luminous tapered satellite comet arcs with glowing heads */}
            <div className="profile-comet-track pointer-events-none absolute -inset-1.5 opacity-85">
              <svg
                viewBox="0 0 220 220"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="cometArcA" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
                    <stop offset="65%" stopColor="var(--accent)" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="var(--accent-text)" stopOpacity="1" />
                  </linearGradient>
                  <linearGradient id="cometArcB" x1="100%" y1="100%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
                    <stop offset="70%" stopColor="var(--accent-text)" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.95" />
                  </linearGradient>
                </defs>
                {/* Top sweeping comet arc (exact r=100 around 110,110) */}
                <path
                  d="M 39.3 39.3 A 100 100 0 0 1 180.7 39.3"
                  fill="none"
                  stroke="url(#cometArcA)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="180.7" cy="39.3" r="3.6" fill="var(--accent-text)" />
                {/* Bottom opposing comet arc (exact r=100 around 110,110) */}
                <path
                  d="M 180.7 180.7 A 100 100 0 0 1 39.3 180.7"
                  fill="none"
                  stroke="url(#cometArcB)"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <circle cx="39.3" cy="180.7" r="2.9" fill="var(--accent)" />
              </svg>
            </div>

            {/* Layer 3: Razor-sharp transparent-masked liquid conic gradient ring */}
            <div className="profile-liquid-border pointer-events-none absolute inset-[6px]" />

            {/* Clean circular photograph container with smooth interactive micro-tilt */}
            <div
              style={{
                transform: prefersReducedMotion
                  ? undefined
                  : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${isFrameActive ? 1.03 : 1})`,
                transition:
                  tilt.rx === 0 && tilt.ry === 0
                    ? 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)'
                    : 'transform 110ms ease-out',
              }}
              className="relative z-10 h-[calc(100%-24px)] w-[calc(100%-24px)] overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl"
            >
              {!imgError ? (
                <img
                  src={PERSONAL_INFO.assets.profilePrimary}
                  alt="Muhammad Taha — Software Engineer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-[center_22%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-surface-elevated)] px-6 text-center">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-60"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 35%, var(--accent-soft) 0%, transparent 65%)',
                    }}
                  />
                  <span
                    className="relative font-display text-6xl font-bold tracking-tight sm:text-7xl"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {PERSONAL_INFO.initials}
                  </span>
                  <span className="relative mt-3 text-xs font-medium text-[var(--text-secondary)]">
                    Profile Photo Ready
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
