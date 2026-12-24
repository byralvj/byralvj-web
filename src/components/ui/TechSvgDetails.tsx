import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE } from './Reveal';

/**
 * Microchip / procesador 2D interactivo en SVG:
 * - Pines metálicos en los 4 lados, núcleo de silicio central y buses diagonales.
 * - Al hacer hover ilumina los trazos internos; al presionar dispara un pulso de reloj
 *   y permite ejecutar una acción opcional (ej. rotar el sistema activo del Hero).
 */
export function MicrochipProcessor2D({
  activeLabel,
  onTrigger,
  compact = false,
}: {
  activeLabel?: string;
  onTrigger?: () => void;
  compact?: boolean;
}) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);

  const active = hovered || pulseCount > 0;

  useEffect(() => {
    if (pulseCount === 0) return;
    const timer = window.setTimeout(() => setPulseCount(0), 760);
    return () => window.clearTimeout(timer);
  }, [pulseCount]);

  const handleActivate = () => {
    playCue('switch');
    setPulseCount((c) => c + 1);
    onTrigger?.();
  };

  return (
    <motion.button
      type="button"
      onClick={handleActivate}
      onMouseEnter={() => {
        setHovered(true);
        playCue('hover');
      }}
      onMouseLeave={() => setHovered(false)}
      whileHover={prefersReduced ? undefined : { scale: 1.07 }}
      whileTap={prefersReduced ? undefined : { scale: 0.93 }}
      aria-label={t(
        'Procesador 2D de silicio · Clic para alternar núcleo del ecosistema',
        '2D silicon processor · Click to cycle active ecosystem core'
      )}
      title={t('Pulso de silicio · Clic para alternar núcleo', 'Silicon pulse · Click to cycle core')}
      className="group/chip relative inline-flex items-center gap-2 rounded-[10px] border border-[var(--border)] hover:border-[var(--violet)]/60 bg-[var(--surface)]/88 px-2 py-1.5 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] shrink-0"
    >
      {/* Onda expansiva concéntrica al hacer clic */}
      <AnimatePresence>
        {pulseCount > 0 && !prefersReduced && (
          <motion.span
            key={pulseCount}
            aria-hidden="true"
            initial={{ scale: 0.7, opacity: 0.75 }}
            animate={{ scale: 1.45, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: PRECISION_EASE }}
            className="pointer-events-none absolute inset-0 rounded-[10px] border border-[var(--violet-bright)]"
          />
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 44 44"
        className={compact ? 'w-7 h-7 shrink-0' : 'w-8 h-8 sm:w-9 sm:h-9 shrink-0'}
        fill="none"
        aria-hidden="true"
      >
        {/* 16 pines perimetrales (4 por lado) */}
        {[14, 19.5, 24.5, 30].map((pos, idx) => (
          <g key={pos}>
            {/* Top */}
            <line
              x1={pos}
              y1="3.5"
              x2={pos}
              y2="9"
              stroke={active && idx % 2 === 0 ? 'var(--violet-bright)' : 'var(--border-strong)'}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Bottom */}
            <line
              x1={pos}
              y1="35"
              x2={pos}
              y2="40.5"
              stroke={active && idx % 2 === 1 ? 'var(--violet-bright)' : 'var(--border-strong)'}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Left */}
            <line
              x1="3.5"
              y1={pos}
              x2="9"
              y2={pos}
              stroke={active && idx % 2 === 1 ? 'var(--violet)' : 'var(--border-strong)'}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Right */}
            <line
              x1="35"
              y1={pos}
              x2="40.5"
              y2={pos}
              stroke={active && idx % 2 === 0 ? 'var(--violet)' : 'var(--border-strong)'}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Encapsulado principal */}
        <rect
          x="9"
          y="9"
          width="26"
          height="26"
          rx="4"
          fill="var(--bg-inset)"
          stroke={active ? 'var(--violet)' : 'var(--text)'}
          strokeOpacity={active ? 1 : 0.65}
          strokeWidth="1.35"
        />

        {/* Pistas internas hacia las esquinas */}
        <path
          d="M 13 13 L 16.5 16.5 M 31 13 L 27.5 16.5 M 13 31 L 16.5 27.5 M 31 31 L 27.5 27.5"
          stroke={active ? 'var(--violet-bright)' : 'var(--border-strong)'}
          strokeWidth="1.15"
          strokeLinecap="round"
        />

        {/* Die central de silicio */}
        <rect
          x="16.5"
          y="16.5"
          width="11"
          height="11"
          rx="2"
          fill={active ? 'var(--violet)' : 'var(--surface)'}
          fillOpacity={active ? 0.22 : 1}
          stroke={active ? 'var(--violet-bright)' : 'var(--violet)'}
          strokeWidth="1.3"
        />

        {/* Núcleo interno animado en hover/clic */}
        <motion.rect
          x="20"
          y="20"
          width="4"
          height="4"
          rx="0.8"
          fill="var(--violet)"
          animate={
            prefersReduced
              ? undefined
              : active
                ? { scale: [1, 1.35, 1], opacity: [0.85, 1, 0.85] }
                : { scale: 1, opacity: 0.75 }
          }
          transition={{ duration: 0.55, ease: PRECISION_EASE }}
          style={{ transformOrigin: '22px 22px' }}
        />

        {/* Señal animada sobre trazo superior en hover */}
        {!prefersReduced && (
          <motion.circle
            cx="22"
            cy="12.5"
            r="1.3"
            fill="var(--violet-bright)"
            animate={active ? { opacity: [0, 1, 0], cx: [14, 22, 30] } : { opacity: 0 }}
            transition={{ duration: 0.75, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
          />
        )}
      </svg>

      {activeLabel && (
        <div className="hidden sm:flex flex-col items-start leading-tight pr-0.5 whitespace-nowrap">
          <span className="font-mono text-[9.5px] text-[var(--text-muted)]">
            {t('Núcleo', 'Core')}
          </span>
          <span className="font-mono text-[10.5px] font-medium text-[var(--text)] group-hover/chip:text-[var(--violet)] transition-colors uppercase">
            {activeLabel}
          </span>
        </div>
      )}
    </motion.button>
  );
}

/**
 * Pequeño robot compañero 2D minimalista en SVG:
 * - Chasis geométrico limpio acorde a la estética arquitectónica de BYRALVJ.
 * - Parpadeo sutil, antena reactiva en hover y salto + escaneo feliz al hacer clic.
 */
export function MiniBot2D({ onClick }: { onClick?: () => void }) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [waveTick, setWaveTick] = useState(0);

  const handlePress = () => {
    playCue('tap');
    setWaveTick((n) => n + 1);
    onClick?.();
  };

  return (
    <motion.button
      type="button"
      onClick={handlePress}
      onMouseEnter={() => {
        setHovered(true);
        playCue('hover');
      }}
      onMouseLeave={() => setHovered(false)}
      animate={
        prefersReduced
          ? undefined
          : waveTick > 0
            ? { y: [0, -7, 0, -3, 0], rotate: [0, -6, 5, 0] }
            : { y: [0, -2.5, 0] }
      }
      transition={
        waveTick > 0
          ? { duration: 0.55, ease: PRECISION_EASE }
          : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
      }
      onAnimationComplete={() => {
        if (waveTick > 0) setWaveTick(0);
      }}
      whileTap={prefersReduced ? undefined : { scale: 0.92 }}
      aria-label={t('Asistente geométrico 2D · Clic para saludar', '2D geometric bot · Click to greet')}
      title={t('Pequeño bot 2D · Haz clic', 'Tiny 2D bot · Click')}
      className="group/bot relative inline-flex items-center justify-center w-10 h-10 rounded-[11px] border border-[var(--border)] hover:border-[var(--violet)]/65 bg-[var(--surface)]/92 shadow-sm transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] shrink-0"
    >
      <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none" aria-hidden="true">
        {/* Antena articulada que se inclina al hacer hover */}
        <motion.g
          animate={
            prefersReduced
              ? undefined
              : hovered
                ? { rotate: [0, -14, 10, 0] }
                : { rotate: 0 }
          }
          transition={{ duration: 0.55, ease: PRECISION_EASE }}
          style={{ transformOrigin: '20px 12px' }}
        >
          <line x1="20" y1="6.5" x2="20" y2="11.5" stroke="var(--text)" strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" />
          <circle
            cx="20"
            cy="5.5"
            r="2"
            fill={hovered ? 'var(--violet-bright)' : 'var(--violet)'}
          />
        </motion.g>

        {/* Orejas / conectores laterales */}
        <rect x="5" y="17.5" width="2.5" height="7" rx="1.2" fill="var(--border-strong)" />
        <rect x="32.5" y="17.5" width="2.5" height="7" rx="1.2" fill="var(--border-strong)" />

        {/* Cabeza geométrica */}
        <rect
          x="8.5"
          y="11.5"
          width="23"
          height="18"
          rx="5.5"
          fill="var(--bg-inset)"
          stroke={hovered ? 'var(--violet)' : 'var(--text)'}
          strokeOpacity={hovered ? 1 : 0.72}
          strokeWidth="1.35"
        />

        {/* Visor frontal */}
        <rect
          x="11.5"
          y="15"
          width="17"
          height="8.5"
          rx="3"
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth="1"
        />

        {/* Ojos ópticos con parpadeo periódico suave */}
        <motion.g
          animate={
            prefersReduced
              ? undefined
              : hovered
                ? { scaleY: [1, 0.25, 1] }
                : { scaleY: [1, 1, 1, 0.15, 1] }
          }
          transition={
            hovered
              ? { duration: 0.3, ease: 'easeInOut' }
              : { duration: 5.5, repeat: Infinity, times: [0, 0.9, 0.93, 0.96, 1] }
          }
          style={{ transformOrigin: '20px 19.2px' }}
        >
          <rect
            x="14.5"
            y="17.6"
            width="3"
            height="3.3"
            rx="1.2"
            fill={hovered ? 'var(--violet-bright)' : 'var(--violet)'}
          />
          <rect
            x="22.5"
            y="17.6"
            width="3"
            height="3.3"
            rx="1.2"
            fill={hovered ? 'var(--violet-bright)' : 'var(--violet)'}
          />
        </motion.g>

        {/* Línea inferior de base / gesto */}
        <path
          d={hovered ? 'M 15.5 26 Q 20 28.2 24.5 26' : 'M 16 26.4 L 24 26.4'}
          stroke={hovered ? 'var(--violet)' : 'var(--text-muted)'}
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Peana / cuello compacto */}
        <line x1="15" y1="33" x2="25" y2="33" stroke="var(--border-strong)" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="29.5" x2="20" y2="33" stroke="var(--border-strong)" strokeWidth="1.4" />
      </svg>
    </motion.button>
  );
}

/**
 * Pequeño glifo 2D de micro-chip/circuito para iniciar o acompañar encabezados de sección.
 */
export function SiliconPinMicro2D({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <line x1="7" y1="1.8" x2="7" y2="4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="13" y1="1.8" x2="13" y2="4.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="7" y1="15.5" x2="7" y2="18.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="13" y1="15.5" x2="13" y2="18.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="1.8" y1="7" x2="4.5" y2="7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="1.8" y1="13" x2="4.5" y2="13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="15.5" y1="7" x2="18.2" y2="7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <line x1="15.5" y1="13" x2="18.2" y2="13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <rect x="4.5" y="4.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.35" />
      <rect x="7.8" y="7.8" width="4.4" height="4.4" rx="0.8" fill="currentColor" fillOpacity="0.8" />
    </svg>
  );
}

/**
 * Separador arquitectónico de trazo PCB 2D entre secciones con nodo lógico central.
 */
export function CircuitTraceDivider2D() {
  const prefersReduced = useReducedMotion();

  return (
    <div aria-hidden="true" className="relative max-w-[1340px] mx-auto px-5 sm:px-8 flex items-center justify-center py-1">
      <svg viewBox="0 0 600 22" className="w-full h-[22px] text-[var(--border-strong)]" fill="none">
        <line x1="0" y1="11" x2="262" y2="11" stroke="var(--border)" strokeWidth="1" />
        <line x1="338" y1="11" x2="600" y2="11" stroke="var(--border)" strokeWidth="1" />
        <path d="M 262 11 L 274 11 L 281 4 L 292 4" stroke="var(--violet)" strokeOpacity="0.65" strokeWidth="1.1" />
        <path d="M 338 11 L 326 11 L 319 18 L 308 18" stroke="var(--violet)" strokeOpacity="0.65" strokeWidth="1.1" />
        <motion.polygon
          points="300,4 307,11 300,18 293,11"
          fill="var(--surface)"
          stroke="var(--violet)"
          strokeWidth="1.25"
          initial={prefersReduced ? false : { scale: 0.85, opacity: 0.6 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.45, ease: PRECISION_EASE }}
          style={{ transformOrigin: '300px 11px' }}
        />
        <circle cx="300" cy="11" r="1.8" fill="var(--violet)" />
      </svg>
    </div>
  );
}
