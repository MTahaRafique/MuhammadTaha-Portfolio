import { type MouseEvent, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

export type ThemeMode = 'dark' | 'light';
export type AccentTheme = 'blue' | 'purple' | 'green' | 'red';

export const ACCENT_ORDER: AccentTheme[] = ['blue', 'purple', 'green', 'red'];

export const ACCENT_META: Record<
  AccentTheme,
  { label: string; swatch: string; hexDark: number; hexLight: number }
> = {
  blue: {
    label: 'Blue',
    swatch: '#3b82f6',
    hexDark: 0x3b82f6,
    hexLight: 0x2563eb,
  },
  purple: {
    label: 'Purple',
    swatch: '#8b5cf6',
    hexDark: 0x8b5cf6,
    hexLight: 0x7c3aed,
  },
  green: {
    label: 'Green',
    swatch: '#10b981',
    hexDark: 0x10b981,
    hexLight: 0x059669,
  },
  red: {
    label: 'Soft Red',
    swatch: '#f43f5e',
    hexDark: 0xf43f5e,
    hexLight: 0xe11d48,
  },
};

const MODE_STORAGE_KEY = 'mt-theme-mode';
const ACCENT_STORAGE_KEY = 'mt-theme-accent';

function getInitialMode(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = window.localStorage.getItem(MODE_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

function getInitialAccent(): AccentTheme {
  if (typeof window === 'undefined') return 'blue';
  try {
    const stored = window.localStorage.getItem(ACCENT_STORAGE_KEY);
    if (
      stored === 'blue' ||
      stored === 'purple' ||
      stored === 'green' ||
      stored === 'red'
    ) {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'blue';
}

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>(getInitialMode);
  const [accent, setAccent] = useState<AccentTheme>(getInitialAccent);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors
    }
  }, [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, accent);
    } catch {
      // Ignore storage access errors
    }
  }, [accent]);

  /**
   * Smooth circular cut-shape reveal radiating from the clicked toggle button
   * using the View Transitions API, with graceful fallback.
   */
  const toggleMode = (event?: MouseEvent<HTMLButtonElement>) => {
    const nextMode: ThemeMode = mode === 'dark' ? 'light' : 'dark';
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const doc = document as DocumentWithTransition;

    if (!doc.startViewTransition || prefersReduced) {
      setMode(nextMode);
      return;
    }

    let x = window.innerWidth - 64;
    let y = 40;
    if (event) {
      const rect = event.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const applyNext = () => {
      const root = document.documentElement;
      if (nextMode === 'dark') root.classList.add('dark');
      else root.classList.remove('dark');
      flushSync(() => {
        setMode(nextMode);
      });
    };

    const transition = doc.startViewTransition(applyNext);

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 620,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Transition already settled
      });
  };

  /**
   * Cycles accent themes strictly in order: Blue -> Purple -> Green -> Soft Red
   */
  const cycleAccent = () => {
    setAccent((prev) => {
      const idx = ACCENT_ORDER.indexOf(prev);
      return ACCENT_ORDER[(idx + 1) % ACCENT_ORDER.length];
    });
  };

  return {
    mode,
    accent,
    accentMeta: ACCENT_META[accent],
    toggleMode,
    cycleAccent,
    setAccent,
  };
}
