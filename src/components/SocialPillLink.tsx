import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import type { SocialLink } from '../data/portfolio';

const SOCIAL_ICON: Record<SocialLink['id'], typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

interface SocialPillLinkProps {
  link: SocialLink;
  size?: 'sm' | 'md';
  rounded?: 'lg' | 'full';
}

/**
 * Interactive social button that smoothly expands on hover/focus/active
 * to reveal the platform name using a zero-JS CSS grid-template-columns transition.
 */
export function SocialPillLink({
  link,
  size = 'md',
  rounded = 'lg',
}: SocialPillLinkProps) {
  const Icon = SOCIAL_ICON[link.id];
  const heightClass = size === 'sm' ? 'h-9 px-2.5' : 'h-10 px-3';
  const radiusClass = rounded === 'full' ? 'rounded-full' : 'rounded-lg';

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label}
      title={link.displayValue}
      className={`social-pill group relative inline-flex ${heightClass} ${radiusClass} items-center overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-text)] focus-visible:-translate-y-0.5 focus-visible:border-[var(--accent-border)] focus-visible:bg-[var(--accent-soft)] focus-visible:text-[var(--accent-text)]`}
    >
      {/* Subtle diagonal shimmer sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[var(--accent-soft)] to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
      />

      <Icon
        className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6"
        aria-hidden="true"
      />

      {/* Smooth zero-jank expanding label reveal */}
      <span className="social-pill-reveal relative z-10 grid grid-cols-[0fr] transition-[grid-template-columns,opacity,margin] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] opacity-0 group-hover:ml-2 group-hover:grid-cols-[1fr] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:grid-cols-[1fr] group-focus-visible:opacity-100 group-active:ml-2 group-active:grid-cols-[1fr] group-active:opacity-100">
        <span className="flex items-center gap-1 overflow-hidden whitespace-nowrap text-xs font-semibold tracking-wide">
          <span>{link.label}</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </span>
    </a>
  );
}
