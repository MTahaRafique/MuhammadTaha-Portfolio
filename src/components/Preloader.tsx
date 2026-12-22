import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete?: () => void;
}

const LINE_ONE = Array.from('MUHAMMAD');
const LINE_TWO = Array.from('TAHA');

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>('enter');

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReducedMotion) {
      const doneTimer = window.setTimeout(() => {
        document.body.style.overflow = prevOverflow;
        setPhase('done');
        onComplete?.();
      }, 280);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.clearTimeout(doneTimer);
      };
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
      document.body.style.overflow = prevOverflow;
    }, 1850);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2680);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, prefersReducedMotion]);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <div
        key="cinematic-preloader"
        className={`fixed inset-0 z-[100] overflow-hidden ${
          phase === 'exit' ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
        aria-label="Muhammad Taha portfolio intro"
        role="status"
      >
        {/* Top Split Curtain */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: phase === 'exit' ? '-100%' : '0%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[var(--bg-canvas)]"
        >
          <div className="hero-grid-bg pointer-events-none absolute inset-x-0 top-0 h-[100svh] opacity-40" />
          <div
            className="pointer-events-none absolute left-1/2 top-full h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, var(--accent-glow) 0%, var(--accent-soft) 42%, transparent 72%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-px bg-[var(--border-subtle)]" />
        </motion.div>

        {/* Bottom Split Curtain */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: phase === 'exit' ? '100%' : '0%' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[var(--bg-canvas)]"
        >
          <div className="hero-grid-bg pointer-events-none absolute inset-x-0 bottom-0 h-[100svh] opacity-40" />
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, var(--accent-glow) 0%, var(--accent-soft) 42%, transparent 72%)',
            }}
          />
          <div className="absolute inset-x-0 top-0 h-px bg-[var(--border-subtle)]" />
        </motion.div>

        {/* Center Seam Flash Line expanding across screen */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            phase === 'exit'
              ? { scaleX: 1, opacity: [1, 0.9, 0] }
              : { scaleX: 0.6, opacity: [0, 0.85, 0.85] }
          }
          transition={{
            duration: phase === 'exit' ? 0.52 : 1.0,
            delay: phase === 'exit' ? 0 : 0.45,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute left-0 right-0 top-1/2 z-20 h-[1.5px] -translate-y-1/2 origin-center"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, var(--accent-border) 22%, var(--accent) 50%, var(--accent-border) 78%, transparent 100%)',
            boxShadow: '0 0 18px var(--accent-glow)',
          }}
        />

        {/* Monumental Full-Screen Name Stage */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={
            phase === 'exit'
              ? { opacity: 0, scale: 1.08, filter: 'blur(8px)' }
              : { opacity: 1, scale: 1, filter: 'blur(0px)' }
          }
          transition={{
            duration: phase === 'exit' ? 0.42 : 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative z-30 flex h-full w-full flex-col items-center justify-center px-5 select-none"
        >
          {/* Ambient radial spotlight */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: [0.6, 1.1, 1], opacity: [0, 0.55, 0.4] }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[280px] w-[280px] rounded-full blur-3xl sm:h-[420px] sm:w-[420px]"
            style={{
              background:
                'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
            }}
          />

          {/* Top tiny accent eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12, letterSpacing: '0.45em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.32em' }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 font-mono text-[11px] font-medium uppercase sm:text-xs"
            style={{ color: 'var(--accent-text)' }}
          >
            Portfolio · 2026
          </motion.p>

          {/* MUHAMMAD TAHA — Full-impact kinetic letter reveal */}
          <h1 className="relative flex flex-col items-center justify-center text-center font-display font-bold uppercase leading-[0.94] tracking-[0.09em] text-[var(--text-primary)] sm:flex-row sm:gap-x-[0.38em] sm:tracking-[0.11em]">
            <span className="inline-flex overflow-hidden py-1">
              {LINE_ONE.map((char, i) => (
                <motion.span
                  key={`m-${i}`}
                  initial={{ y: '115%', opacity: 0, rotateX: -55 }}
                  animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                  transition={{
                    duration: 0.62,
                    delay: 0.08 + i * 0.042,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block text-[clamp(2.5rem,9.5vw,6.8rem)]"
                  style={{
                    textShadow: '0 0 36px var(--accent-glow)',
                    transformOrigin: 'bottom center',
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>

            <span className="inline-flex overflow-hidden py-1">
              {LINE_TWO.map((char, i) => (
                <motion.span
                  key={`t-${i}`}
                  initial={{ y: '115%', opacity: 0, rotateX: -55 }}
                  animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                  transition={{
                    duration: 0.62,
                    delay: 0.42 + i * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block text-[clamp(2.5rem,9.5vw,6.8rem)]"
                  style={{
                    color: 'var(--accent-text)',
                    textShadow: '0 0 38px var(--accent-glow)',
                    transformOrigin: 'bottom center',
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Subtitle hairline wipe */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.85, y: 0 }}
            transition={{ duration: 0.55, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-sans text-xs font-medium tracking-[0.22em] uppercase text-[var(--text-secondary)] sm:text-sm"
          >
            Software Engineer · AI &amp; Flutter
          </motion.p>

          {/* Expanding center loading bar */}
          <div className="relative mt-7 h-[2px] w-44 overflow-hidden rounded-full bg-[var(--border-subtle)] sm:w-56">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.55, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
              className="h-full w-full origin-left rounded-full"
              style={{
                background:
                  'linear-gradient(90deg, var(--accent-border) 0%, var(--accent) 55%, var(--accent-text) 100%)',
                boxShadow: '0 0 12px var(--accent-glow)',
              }}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
