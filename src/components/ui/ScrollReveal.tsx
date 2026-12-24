import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset'];

export interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  scaleRange?: [number, number] | [number, number, number];
  opacityRange?: [number, number] | [number, number, number];
  yRange?: [number, number] | [number, number, number];
  blurRange?: [number, number];
  rotateRange?: [number, number];
  inputRange?: number[];
  offset?: ScrollOffset;
}

/**
 * ScrollReveal vincula escala, opacidad y profundidad vertical sutil
 * al progreso real de scroll usando useScroll y useTransform de Framer Motion.
 */
export function ScrollReveal({
  children,
  className = '',
  scaleRange = [0.9, 1],
  opacityRange = [0.22, 1],
  yRange = [30, 0],
  blurRange = [12, 0],
  rotateRange = [1.4, 0],
  inputRange,
  offset = ['start 0.94', 'center 0.52'],
}: ScrollRevealProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset,
  });

  const resolvedInput =
    inputRange ?? (scaleRange.length === 3 ? [0, 0.55, 1] : [0, 1]);

  const scale = useTransform(scrollYProgress, resolvedInput, scaleRange);
  const opacity = useTransform(scrollYProgress, resolvedInput, opacityRange);
  const y = useTransform(scrollYProgress, resolvedInput, yRange);
  const rotate = useTransform(scrollYProgress, resolvedInput, rotateRange);
  const blur = useTransform(scrollYProgress, resolvedInput, blurRange);
  const filter = useTransform(blur, (value) => `blur(${value}px)`);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={targetRef} className={className}>
      <motion.div
        style={{ scale, opacity, y, rotate, filter }}
        className="h-full will-change-transform origin-center"
      >
        {children}
      </motion.div>
    </div>
  );
}
