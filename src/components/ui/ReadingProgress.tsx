import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import type { RefObject } from 'react';

interface ReadingProgressProps {
  target?: RefObject<HTMLElement | null>;
}

/**
 * Barra de progreso de lectura ultra fina (1px) sincronizada con el scroll
 * del artículo mediante Framer Motion.
 */
export function ReadingProgress({ target }: ReadingProgressProps) {
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll(
    target
      ? {
          target,
          offset: ['start start', 'end end'],
        }
      : undefined
  );

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  const scaleX = prefersReduced ? scrollYProgress : smoothProgress;

  return (
    <div
      aria-hidden="true"
      className="no-print fixed top-0 left-0 right-0 z-[45] h-px bg-black/[0.06] dark:bg-white/[0.04] pointer-events-none"
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-gradient-to-r from-[var(--violet)] via-[var(--violet-bright)] to-[var(--mint)] shadow-[0_0_8px_rgba(140,124,255,0.55)] will-change-transform"
      />
    </div>
  );
}
