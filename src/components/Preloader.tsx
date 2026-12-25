import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete?: () => void;
}

const FULL_NAME = 'MUHAMMAD TAHA';
const FIRST_NAME_END = 8; // 'MUHAMMAD'.length

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [visibleCount, setVisibleCount] = useState(prefersReducedMotion ? FULL_NAME.length : 0);
  const [phase, setPhase] = useState<'typing' | 'hold' | 'fadeName' | 'open' | 'done'>(
    prefersReducedMotion ? 'hold' : 'typing'
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReducedMotion) {
      const doneTimer = window.setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        setPhase('done');
        onComplete?.();
      }, 300);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.clearTimeout(doneTimer);
      };
    }

    const timers: number[] = [];

    // 1. Reveal strictly one alphabet at a time (~120ms per letter)
    let elapsed = 220;
    for (let i = 1; i <= FULL_NAME.length; i++) {
      const char = FULL_NAME[i - 1];
      const stepDelay = char === ' ' ? 150 : 120;
      const count = i;
      timers.push(
        window.setTimeout(() => {
          setVisibleCount(count);
        }, elapsed)
      );
      elapsed += stepDelay;
    }

    // 2. Hold complete name gracefully with shimmer
    const holdAt = elapsed + 80;
    timers.push(window.setTimeout(() => setPhase('hold'), holdAt));

    // 3. Remove/fade out the name FIRST while curtains remain closed
    const fadeNameAt = holdAt + 880;
    timers.push(window.setTimeout(() => setPhase('fadeName'), fadeNameAt));

    // 4. After name is completely gone, smoothly open curtains to reveal portfolio
    const openAt = fadeNameAt + 560;
    timers.push(
      window.setTimeout(() => {
        setPhase('open');
        document.body.style.overflow = prevOverflow;
      }, openAt)
    );

    // 5. Unmount cleanly
    const doneAt = openAt + 780;
    timers.push(
      window.setTimeout(() => {
        setPhase('done');
        onComplete?.();
      }, doneAt)
    );

    return () => {
      document.body.style.overflow = prevOverflow;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [onComplete, prefersReducedMotion]);

  if (phase === 'done') return null;

  const isNameRemoved = phase === 'fadeName' || phase === 'open';

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden ${
        phase === 'open' ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      aria-label="Muhammad Taha"
      role="status"
    >
      {/* Top Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: phase === 'open' ? '-100%' : '0%' }}
        transition={{ duration: 0.76, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[var(--bg-canvas)]"
      >
        <div
          className="pointer-events-none absolute left-1/2 top-full h-[280px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, var(--accent-glow) 0%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Bottom Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: phase === 'open' ? '100%' : '0%' }}
        transition={{ duration: 0.76, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[var(--bg-canvas)]"
      >
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[280px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, var(--accent-glow) 0%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Subtle center seam line that flashes open when curtains part */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={
          phase === 'open'
            ? { scaleX: 1, opacity: [0.9, 0.6, 0] }
            : phase === 'fadeName'
            ? { scaleX: 0.45, opacity: 0.7 }
            : { scaleX: 0, opacity: 0 }
        }
        transition={{ duration: phase === 'open' ? 0.55 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-0 right-0 top-1/2 z-20 h-[1px] -translate-y-1/2 origin-center"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, var(--accent-border) 25%, var(--accent) 50%, var(--accent-border) 75%, transparent 100%)',
          boxShadow: '0 0 14px var(--accent-glow)',
        }}
      />

      {/* Centered Refined Name Stage — STRICTLY ONE-BY-ONE ALPHABETS, NAME ONLY */}
      <div className="relative z-30 flex h-full w-full flex-col items-center justify-center px-6 select-none">
        <motion.div
          initial={{ opacity: 1, y: 0, scale: 1 }}
          animate={
            isNameRemoved
              ? { opacity: 0, y: -14, scale: 0.96, filter: 'blur(6px)' }
              : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
          }
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center overflow-hidden px-2 py-2"
        >
          <h1 className="relative flex items-center justify-center whitespace-nowrap font-display text-[clamp(1.65rem,4.6vw,3.35rem)] font-bold uppercase tracking-[0.22em] sm:tracking-[0.28em]">
            {Array.from(FULL_NAME).map((char, idx) => {
              const isVisible = idx < visibleCount;
              const isLastName = idx > FIRST_NAME_END;

              if (char === ' ') {
                return (
                  <span key={`sp-${idx}`} className="inline-block w-[0.45em]" aria-hidden="true" />
                );
              }

              return (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={false}
                  animate={
                    isVisible
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 12, scale: 0.86 }
                  }
                  transition={{
                    duration: 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative inline-block"
                  style={{
                    color: isLastName ? 'var(--accent-text)' : 'var(--text-primary)',
                    textShadow: isVisible ? '0 0 24px var(--accent-glow)' : 'none',
                  }}
                >
                  {char}
                  {idx === visibleCount - 1 && (phase === 'typing' || phase === 'hold') && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ opacity: [1, 1, 0.15, 1] }}
                      transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute -right-[0.14em] top-[0.06em] h-[0.88em] w-[2px] rounded-full"
                      style={{
                        backgroundColor: 'var(--accent)',
                        boxShadow: '0 0 10px var(--accent-glow)',
                      }}
                    />
                  )}
                </motion.span>
              );
            })}
          </h1>

          {/* Soft light sheen gliding once across the completed name */}
          {phase === 'hold' && (
            <motion.span
              aria-hidden="true"
              initial={{ x: '-130%', opacity: 0 }}
              animate={{ x: '150%', opacity: [0, 0.85, 0] }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 mix-blend-screen"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
              }}
            />
          )}

          {/* Subtle underline expanding once name finishes */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              phase === 'hold'
                ? { scaleX: 1, opacity: 0.7 }
                : { scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 block h-[1.5px] w-28 origin-center rounded-full sm:w-36"
            style={{
              background:
                'linear-gradient(90deg, transparent, var(--accent), transparent)',
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
