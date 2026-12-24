import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { useTheme } from '../../lib/theme';
import { ByralMark } from './ByralMark';

interface OrbitDotProps {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  duration: number;
  phase: number;
  r: number;
  color: string;
  prefersReduced: boolean | null;
}

/**
 * Satélite que recorre una órbita elíptica con velocidad constante.
 * Se calcula con motion values para no re-renderizar en cada frame.
 */
function OrbitDot({ cx, cy, rx, ry, duration, phase, r, color, prefersReduced }: OrbitDotProps) {
  const angle = useMotionValue(phase);

  useAnimationFrame((time) => {
    if (prefersReduced) return;
    angle.set(phase + (time / 1000) * ((Math.PI * 2) / duration));
  });

  const x = useTransform(angle, (a) => cx + Math.cos(a) * rx);
  const y = useTransform(angle, (a) => cy + Math.sin(a) * ry);
  const depth = useTransform(angle, (a) => 0.45 + 0.55 * Math.abs(Math.sin(a)));

  return (
    <g>
      <motion.circle cx={x} cy={y} r={r * 4} fill={color} opacity={0.12} />
      <motion.circle cx={x} cy={y} r={r} fill={color} style={{ opacity: depth }} />
    </g>
  );
}

/**
 * Emblema de horizonte ByralVJ: una composición orbital centrada en el
 * símbolo de marca, con anillos concéntricos, satélites en órbita,
 * arcos de horizonte y pulso de luz recorriendo la curvatura.
 */
export function HorizonEmblem() {
  const prefersReduced = useReducedMotion();
  const { isDark } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 110, damping: 22, mass: 0.8 });
  const smoothY = useSpring(rawY, { stiffness: 110, damping: 22, mass: 0.8 });

  const emblemX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const emblemY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const glowX = useTransform(smoothX, [-1, 1], [-26, 26]);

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

  const palette = isDark
    ? {
        core: '#F4F5F7',
        violet: '#8C7CFF',
        violetSoft: '#B5A7FF',
        orbit: 'rgba(255,255,255,0.10)',
        orbitStrong: 'rgba(181,167,255,0.28)',
        star: '#F4F5F7',
        glow: 'radial-gradient(ellipse 46% 84% at 50% 64%, rgba(140, 124, 255, 0.26), rgba(181, 167, 255, 0.08) 46%, transparent 74%)',
      }
    : {
        core: '#111318',
        violet: '#6246EA',
        violetSoft: '#8C7CFF',
        orbit: 'rgba(17,19,24,0.10)',
        orbitStrong: 'rgba(98,70,234,0.26)',
        star: '#323743',
        glow: 'radial-gradient(ellipse 46% 84% at 50% 64%, rgba(98, 70, 234, 0.16), rgba(140, 124, 255, 0.06) 46%, transparent 74%)',
      };

  const stars = [
    { cx: 128, cy: 58, r: 1.1, delay: 0 },
    { cx: 246, cy: 96, r: 0.85, delay: 1.2 },
    { cx: 388, cy: 42, r: 1.2, delay: 2.1 },
    { cx: 824, cy: 46, r: 1.0, delay: 0.6 },
    { cx: 968, cy: 84, r: 1.25, delay: 1.7 },
    { cx: 1084, cy: 54, r: 0.9, delay: 2.6 },
  ];

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-56 sm:h-64 overflow-hidden pointer-events-auto select-none"
      aria-hidden="true"
    >
      {/* Resplandor central */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: palette.glow, x: glowX }}
      />

      {/* Retícula tenue que se disuelve hacia los bordes */}
      <div
        className="absolute inset-0 pointer-events-none byral-dot-grid opacity-50"
        style={{
          maskImage: 'radial-gradient(ellipse 46% 70% at 50% 60%, black 10%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 46% 70% at 50% 60%, black 10%, transparent 78%)',
        }}
      />

      <svg
        viewBox="0 0 1200 260"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="horizonArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.violet} stopOpacity="0" />
            <stop offset="22%" stopColor={palette.violet} stopOpacity="0.5" />
            <stop offset="50%" stopColor={palette.core} stopOpacity={isDark ? '0.9' : '0.78'} />
            <stop offset="78%" stopColor={palette.violetSoft} stopOpacity="0.5" />
            <stop offset="100%" stopColor={palette.violetSoft} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="horizonHairline" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.violetSoft} stopOpacity="0" />
            <stop offset="50%" stopColor={palette.violetSoft} stopOpacity="0.34" />
            <stop offset="100%" stopColor={palette.violetSoft} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Estrellas con parpadeo lento */}
        {stars.map((s, idx) =>
          prefersReduced ? (
            <circle key={idx} cx={s.cx} cy={s.cy} r={s.r} fill={palette.star} fillOpacity="0.28" />
          ) : (
            <motion.circle
              key={idx}
              cx={s.cx}
              cy={s.cy}
              r={s.r}
              fill={idx % 2 === 0 ? palette.star : palette.violetSoft}
              animate={{ opacity: [0.14, 0.62, 0.14] }}
              transition={{ duration: 5.2, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
            />
          )
        )}

        {/* Órbitas concéntricas alrededor del emblema (centro 600, 98) */}
        <ellipse
          cx="600"
          cy="98"
          rx="168"
          ry="50"
          fill="none"
          stroke={palette.orbit}
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        <ellipse
          cx="600"
          cy="98"
          rx="246"
          ry="74"
          fill="none"
          stroke={palette.orbitStrong}
          strokeWidth="1"
          strokeDasharray="3 9"
        />

        {/* Satélites en órbita */}
        <OrbitDot
          cx={600}
          cy={98}
          rx={168}
          ry={50}
          duration={22}
          phase={0.6}
          r={2.6}
          color={palette.violetSoft}
          prefersReduced={prefersReduced}
        />
        <OrbitDot
          cx={600}
          cy={98}
          rx={246}
          ry={74}
          duration={34}
          phase={3.4}
          r={3.2}
          color={palette.violet}
          prefersReduced={prefersReduced}
        />

        {/* Arcos de horizonte */}
        <path d="M -80 262 Q 600 128 1280 262" fill="none" stroke="url(#horizonHairline)" strokeWidth="1" />
        <path d="M -80 262 Q 600 176 1280 262" fill="none" stroke="url(#horizonArc)" strokeWidth="1.5" />

        {/* Pulso de luz recorriendo la curvatura principal */}
        {!prefersReduced && (
          <motion.path
            d="M -80 262 Q 600 176 1280 262"
            fill="none"
            stroke={palette.violet}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="190 1500"
            animate={{ strokeDashoffset: [1690, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            opacity="0.7"
          />
        )}

        {/* Marcas de graduación sobre el horizonte */}
        {[-360, -240, -120, 120, 240, 360].map((dx) => {
          const x = 600 + dx;
          const t = (x + 80) / 1360;
          const y = 262 - 172 * t * (1 - t);
          return (
            <line
              key={dx}
              x1={x}
              y1={y - 5}
              x2={x}
              y2={y + 3}
              stroke={palette.violetSoft}
              strokeOpacity="0.4"
              strokeWidth="1"
            />
          );
        })}

        {/* Línea de señal vertical entre el emblema y el horizonte */}
        <line
          x1="600"
          y1="156"
          x2="600"
          y2="214"
          stroke={palette.violetSoft}
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="2 4"
        />
        {!prefersReduced && (
          <motion.circle
            cx="600"
            r="2"
            fill={palette.violetSoft}
            animate={{ cy: [158, 204, 158], opacity: [0, 0.9, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </svg>

      {/* Emblema central: marca real dentro de un medallón de cristal */}
      <motion.div
        className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2"
        style={prefersReduced ? undefined : { x: emblemX, y: emblemY }}
      >
        <div className="relative flex items-center justify-center w-[92px] h-[92px] sm:w-[108px] sm:h-[108px]">
          {/* Halo pulsante */}
          {!prefersReduced && (
            <motion.span
              className="absolute inset-[-18px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(140,124,255,0.22), transparent 68%)',
              }}
              animate={{ scale: [0.86, 1.12, 0.86], opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          {/* Anillo orbital exterior giratorio */}
          <motion.span
            className="absolute inset-0 rounded-full border border-dashed border-[var(--violet)]/40"
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute left-1/2 -top-[3px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--violet)] shadow-[0_0_10px_var(--violet)]" />
          </motion.span>

          {/* Anillo interior contrarrotante */}
          <motion.span
            className="absolute inset-[9px] rounded-full border border-[var(--border-strong)]/70"
            animate={prefersReduced ? undefined : { rotate: -360 }}
            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute left-1/2 -bottom-[2.5px] h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--violet-soft)]" />
          </motion.span>

          {/* Medallón de cristal */}
          <span className="relative inline-flex items-center justify-center w-[58px] h-[58px] sm:w-[66px] sm:h-[66px] rounded-full border border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-md shadow-[0_18px_44px_-18px_rgba(98,70,234,0.55)] dark:bg-[var(--surface)]/70">
            <ByralMark size={38} className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110" />
          </span>
        </div>
      </motion.div>

      {/* Desvanecido inferior para integrarse con la sección de contacto */}
      <div
        className="absolute inset-x-0 bottom-0 h-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, var(--bg))',
        }}
      />
    </div>
  );
}
