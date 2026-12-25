import { type MouseEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Palette, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';
import {
  ACCENT_META,
  ACCENT_ORDER,
  type AccentTheme,
  type ThemeMode,
} from '../hooks/useTheme';

interface NavbarProps {
  mode: ThemeMode;
  accent: AccentTheme;
  onToggleMode: (e?: MouseEvent<HTMLButtonElement>) => void;
  onCycleAccent: () => void;
}

export function Navbar({ mode, accent, onToggleMode, onCycleAccent }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrolled = window.scrollY > 20;
    setScrolled(lastScrolled);
    const onScroll = () => {
      const next = window.scrollY > 20;
      if (next !== lastScrolled) {
        lastScrolled = next;
        setScrolled(next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.08, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const nextAccent =
    ACCENT_ORDER[(ACCENT_ORDER.indexOf(accent) + 1) % ACCENT_ORDER.length];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 sm:top-5 sm:px-6">
      {/* Floating Curved Frosted-Glass Pill Bar */}
      <div
        className={`pointer-events-auto mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 rounded-full border px-3 backdrop-blur-md [transform:translateZ(0)] transition-[border-color,box-shadow] duration-250 sm:h-16 sm:px-4 ${
          scrolled
            ? 'border-[var(--border-strong)] bg-[var(--bg-glass)] shadow-[0_14px_40px_-14px_rgba(0,0,0,0.45)]'
            : 'border-[var(--border-subtle)] bg-[var(--bg-glass)] shadow-[0_10px_32px_-16px_rgba(0,0,0,0.3)]'
        }`}
      >
        {/* Left: Minimal MT logo */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="group flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-base font-bold tracking-tight text-[var(--text-primary)]"
          aria-label="Muhammad Taha Home"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold transition-transform duration-200 group-hover:scale-105"
            style={{
              borderColor: 'var(--accent-border)',
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--accent-text)',
            }}
          >
            {PERSONAL_INFO.initials}
          </span>
        </a>

        {/* Center: Navigation Links with Full Filled Active Highlight */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/65 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12.5px] font-medium transition-colors duration-200 lg:px-3.5 lg:text-[13px] ${
                  isActive
                    ? 'text-[var(--accent-on)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full shadow-sm"
                    style={{
                      backgroundColor: 'var(--accent)',
                      boxShadow: '0 6px 18px -6px var(--accent-glow)',
                    }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Controls & Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onCycleAccent}
            title={`Accent: ${ACCENT_META[accent].label} (Click for ${ACCENT_META[nextAccent].label})`}
            aria-label={`Cycle accent color. Current: ${ACCENT_META[accent].label}. Next: ${ACCENT_META[nextAccent].label}`}
            className="flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/80 px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span
              className="h-2.5 w-2.5 rounded-full transition-colors"
              style={{ backgroundColor: ACCENT_META[accent].swatch }}
              aria-hidden="true"
            />
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">{ACCENT_META[accent].label}</span>
          </button>

          <button
            type="button"
            onClick={(e) => onToggleMode(e)}
            title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/80 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] shrink-0 cursor-pointer"
          >
            {mode === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/80 text-[var(--text-primary)] md:hidden shrink-0 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Floating Curved Glass Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="pointer-events-auto mx-auto mt-2.5 max-w-5xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-glass)] p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--accent-on)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                    style={
                      isActive
                        ? { backgroundColor: 'var(--accent)' }
                        : undefined
                    }
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
