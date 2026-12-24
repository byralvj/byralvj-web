import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { useTheme } from '../../lib/theme';

/**
 * Horizonte interactivo inspirado en el símbolo de BYRALVJ
 * (curvatura con rim-light violeta y monocromo, destellos suaves y parallax fluido con spring).
 */
export function HorizonEmblem() {
  const prefersReduced = useReducedMotion();
  const { isDark } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 20, mass: 0.7 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.7 });

  const moonX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const moonY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const craftX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const craftY = useTransform(smoothY, [-1, 1], [-11, 11]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const stars = [
    { cx: 190, cy: 52, r: 1.1, delay: 0 },
    { cx: 345, cy: 34, r: 1.3, delay: 1.1 },
    { cx: 472, cy: 64, r: 0.9, delay: 2.2 },
    { cx: 718, cy: 38, r: 1.2, delay: 0.7 },
    { cx: 888, cy: 48, r: 1.4, delay: 1.6 },
    { cx: 1020, cy: 76, r: 1.0, delay: 2.8 },
  ];

  const palette = isDark
    ? {
        rimCenter: '#F4F5F7',
        violet: '#8C7CFF',
        violetSoft: '#B5A7FF',
        planetTop: '#171A24',
        planetMid: '#0B0D12',
        planetBot: '#08090B',
        starPrimary: '#F4F5F7',
        orbitStroke: 'rgba(255,255,255,0.10)',
        moonFill: '#13161D',
        moonStroke: 'rgba(207, 199, 255, 0.58)',
        shipStroke: '#F4F5F7',
        glow: 'radial-gradient(ellipse 62% 74% at 50% 106%, rgba(140, 124, 255, 0.28), rgba(181, 167, 255, 0.09) 45%, transparent 72%)',
      }
    : {
        rimCenter: '#111318',
        violet: '#6246EA',
        violetSoft: '#8C7CFF',
        planetTop: '#E6E6EB',
        planetMid: '#EFEFEF',
        planetBot: '#F6F6F2',
        starPrimary: '#323743',
        orbitStroke: 'rgba(17,19,24,0.12)',
        moonFill: '#FFFFFF',
        moonStroke: 'rgba(98, 70, 234, 0.45)',
        shipStroke: '#111318',
        glow: 'radial-gradient(ellipse 62% 74% at 50% 106%, rgba(98, 70, 234, 0.17), rgba(140, 124, 255, 0.07) 45%, transparent 72%)',
      };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-44 sm:h-52 overflow-hidden pointer-events-auto select-none"
      aria-hidden="true"
    >
      {/* Horizon glow backdrop */}
      <div
        className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
        style={{ background: palette.glow }}
      />

      <svg viewBox="0 0 1200 220" className="w-full h-full">
        <defs>
          <linearGradient id="horizonRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.violet} stopOpacity="0" />
            <stop offset="26%" stopColor={palette.violet} stopOpacity="0.6" />
            <stop offset="50%" stopColor={palette.rimCenter} stopOpacity={isDark ? '0.94' : '0.78'} />
            <stop offset="74%" stopColor={palette.violetSoft} stopOpacity="0.6" />
            <stop offset="100%" stopColor={palette.violetSoft} stopOpacity="0" />
          </linearGradient>
          <radialGradient id="planetFill" cx="50%" cy="0%" r="100%">
            <stop offset="0%" stopColor={palette.planetTop} />
            <stop offset="55%" stopColor={palette.planetMid} />
            <stop offset="100%" stopColor={palette.planetBot} />
          </radialGradient>
        </defs>

        {/* Subtle twinkling stars */}
        {stars.map((s, idx) =>
          prefersReduced ? (
            <circle key={idx} cx={s.cx} cy={s.cy} r={s.r} fill={palette.starPrimary} fillOpacity="0.35" />
          ) : (
            <motion.circle
              key={idx}
              cx={s.cx}
              cy={s.cy}
              r={s.r}
              fill={idx % 2 === 0 ? palette.starPrimary : palette.violetSoft}
              animate={{ opacity: [0.2, 0.78, 0.2] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
            />
          )
        )}

        {/* Subtle planetary curvature */}
        <path d="M -80 230 Q 600 66 1280 230 Z" fill="url(#planetFill)" />
        <path d="M -80 230 Q 600 66 1280 230" fill="none" stroke="url(#horizonRim)" strokeWidth="1.6" />

        {/* Sweeping violet pulse along the horizon curvature */}
        {!prefersReduced && (
          <motion.path
            d="M -80 230 Q 600 66 1280 230"
            fill="none"
            stroke={palette.violet}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="180 1400"
            animate={{ strokeDashoffset: [1580, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
            opacity="0.72"
          />
        )}

        {/* Orbital path */}
        <ellipse
          cx="600"
          cy="170"
          rx="268"
          ry="76"
          fill="none"
          stroke={palette.orbitStroke}
          strokeWidth="1"
          strokeDasharray="3 5"
        />

        {/* Small moon with living drift + spring mouse parallax */}
        <motion.g style={prefersReduced ? undefined : { x: moonX, y: moonY }}>
          <motion.g
            animate={prefersReduced ? undefined : { y: [-2.5, 2.5, -2.5], x: [-3, 3, -3] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="776" cy="72" r="9" fill={palette.moonFill} stroke={palette.moonStroke} strokeWidth="1.2" />
            <path d="M 770 67 A 7 7 0 0 1 782 74" fill="none" stroke={palette.rimCenter} strokeOpacity="0.65" strokeWidth="1" />
          </motion.g>
        </motion.g>

        {/* Central minimal emblem with harmonic hover + spring parallax */}
        <motion.g style={prefersReduced ? undefined : { x: craftX, y: craftY }}>
          <motion.g
            animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M 600 42 L 611.5 68 L 600 61.5 L 588.5 68 Z"
              fill={palette.violet}
              fillOpacity="0.28"
              stroke={palette.shipStroke}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <line x1="600" y1="67" x2="600" y2="84" stroke={palette.violetSoft} strokeOpacity="0.75" strokeWidth="1.1" strokeDasharray="2 2" />
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
}
