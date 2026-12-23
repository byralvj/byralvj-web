import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

interface ProductMaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  radius?: number;
}

/**
 * Scroll-triggered top-to-bottom clip-path mask reveal with a synchronized
 * GPU-composited hairline trace for product showcases on HomePage.
 */
export function ProductMaskReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.85,
  radius = 14,
}: ProductMaskRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(containerRef, {
    once: true,
    amount: 0.14,
  });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const hiddenClip = `inset(0% 0% 100% 0% round ${radius}px)`;
  const visibleClip = `inset(0% 0% 0% 0% round ${radius}px)`;

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: hiddenClip }}
        animate={isInView ? { clipPath: visibleClip } : { clipPath: hiddenClip }}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="h-full will-change-[clip-path]"
      >
        <motion.div
          initial={{ scale: 1.028, opacity: 0.72 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 1.028, opacity: 0.72 }}
          transition={{
            duration: duration * 1.05,
            delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="h-full will-change-transform origin-top"
        >
          {children}
        </motion.div>
      </motion.div>

      {/* Precision top-to-bottom deployment scanline trace (compositor-only transform + opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ borderRadius: `${radius}px` }}
      >
        <motion.div
          initial={{ y: '-100%', opacity: 0 }}
          animate={
            isInView
              ? { y: '0%', opacity: [0, 0.95, 0.85, 0] }
              : { y: '-100%', opacity: 0 }
          }
          transition={{
            y: { duration, delay, ease: [0.16, 1, 0.3, 1] },
            opacity: { duration, delay, times: [0, 0.12, 0.82, 1], ease: 'linear' },
          }}
          className="relative w-full h-full will-change-transform"
        >
          <div
            className="absolute inset-x-0 bottom-0 h-10"
            style={{
              background:
                'linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--violet) 12%, transparent) 78%, color-mix(in srgb, var(--mint) 32%, transparent) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[1.5px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, var(--violet) 32%, var(--mint) 68%, transparent 100%)',
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
