import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        backgroundColor: 'var(--accent)',
        boxShadow: '0 0 12px var(--accent-glow)',
      }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left"
    />
  );
}
