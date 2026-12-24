import React from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';

export const PRECISION_EASE = [0.2, 0.8, 0.2, 1] as const;

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: 'some' as const,
};

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
  replay?: boolean;
}

export function Reveal({
  children,
  delay = 0,
  y = 12,
  duration = 0.45,
  className = '',
  replay = false,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={replay ? { once: false, amount: 0.18 } : DEFAULT_VIEWPORT}
      transition={{
        duration: prefersReduced ? 0 : duration,
        delay: prefersReduced ? 0 : delay,
        ease: PRECISION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  immediate?: boolean;
  replay?: boolean;
}

export function StaggerGroup({
  children,
  className = '',
  stagger = 0.08,
  delay = 0.04,
  immediate = false,
  replay = false,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReduced ? 0 : stagger,
        delayChildren: prefersReduced ? 0 : delay,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial={prefersReduced ? 'visible' : 'hidden'}
      animate={immediate || prefersReduced ? 'visible' : undefined}
      whileInView={immediate || prefersReduced ? undefined : 'visible'}
      viewport={replay ? { once: false, amount: 0.18 } : DEFAULT_VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
}

export function StaggerItem({
  children,
  className = '',
  y = 14,
  duration = 0.45,
}: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  const itemVariants: Variants = {
    hidden: prefersReduced
      ? { opacity: 1, y: 0, scale: 1 }
      : { opacity: 0, y, scale: 0.985 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: prefersReduced ? 0 : duration,
        ease: PRECISION_EASE,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
