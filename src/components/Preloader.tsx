import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolio';

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = prefersReducedMotion ? 220 : 1450;
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, duration);
    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  const letters = Array.from(PERSONAL_INFO.name);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-canvas)] px-6"
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="relative flex flex-col items-center gap-5">
            {/* Subtle theme ambient halo */}
            <div
              className="pointer-events-none absolute -inset-16 rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
              }}
            />

            <h1
              className="relative flex flex-wrap justify-center text-3xl font-semibold tracking-tight sm:text-5xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {letters.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 14, filter: 'blur(6px)' }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                  }}
                  transition={{
                    duration: prefersReducedMotion ? 0.1 : 0.42,
                    delay: prefersReducedMotion ? 0 : 0.045 * index,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={char === ' ' ? 'w-2.5 sm:w-3.5' : 'inline-block'}
                  style={{
                    textShadow: '0 0 24px var(--accent-glow)',
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </h1>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.95,
                delay: prefersReducedMotion ? 0 : 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-[2px] w-40 origin-left rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, var(--accent) 50%, transparent 100%)',
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
