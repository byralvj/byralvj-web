import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useTheme } from '../../lib/theme';

type CursorVariant =
  | 'default'
  | 'nav'
  | 'cta'
  | 'photo'
  | 'interactive'
  | 'headline'
  | '3d'
  | 'accent'
  | 'text';

interface ClickBurst {
  id: number;
  x: number;
  y: number;
}

const NAV_SELECTOR = '[data-cursor="nav"]';
const CTA_SELECTOR = '[data-cursor="cta"]';
const PHOTO_SELECTOR = '[data-cursor="photo"]';
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], summary, label[for], input[type="range"], [data-cursor="interactive"]';
const INPUT_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="range"]), textarea, select, [contenteditable="true"]';
const THREE_D_SELECTOR = '[data-cursor="3d"]';
const HEADLINE_SELECTOR = '[data-cursor="headline"]';
const ACCENT_SELECTOR = '.byral-studio-bezel, [data-cursor="accent"]';

/**
 * Cursor personalizado expresivo de BYRALVJ:
 * - Física reactiva a la velocidad de desplazamiento y ondas expansivas al hacer clic.
 * - Morfología contextual con física spring:
 *   · Opciones de menú ('nav'): rombo óptico diagonal luminoso.
 *   · Botones principales ('cta'): mira de precisión con esquinas encendidas.
 *   · Escenas fotográficas ('photo'): visor óptico con etiqueta contextual.
 *   · Titulares Hero ('headline'), escenas 3D ('3d') y campos de texto ('text').
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const { isDark } = useTheme();
  const { t } = useI18n();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [pressed, setPressed] = useState(false);
  const [bursts, setBursts] = useState<ClickBurst[]>([]);

  const initializedRef = useRef(false);
  const lastTargetRef = useRef<EventTarget | null>(null);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const burstIdRef = useRef(0);
  const burstTimersRef = useRef<number[]>([]);

  const dotX = useMotionValue(-120);
  const dotY = useMotionValue(-120);
  const stretchX = useMotionValue(1);
  const stretchY = useMotionValue(1);

  const ringX = useSpring(dotX, { stiffness: 390, damping: 28, mass: 0.42 });
  const ringY = useSpring(dotY, { stiffness: 390, damping: 28, mass: 0.42 });

  const auraX = useSpring(dotX, { stiffness: 120, damping: 24, mass: 0.8 });
  const auraY = useSpring(dotY, { stiffness: 120, damping: 24, mass: 0.8 });

  const smoothStretchX = useSpring(stretchX, { stiffness: 320, damping: 22 });
  const smoothStretchY = useSpring(stretchY, { stiffness: 320, damping: 22 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const sync = () => setEnabled(mediaQuery.matches);
    sync();

    mediaQuery.addEventListener('change', sync);
    return () => mediaQuery.removeEventListener('change', sync);
  }, [prefersReduced]);

  useEffect(() => {
    const root = document.documentElement;
    if (enabled && visible && variant !== 'text') {
      root.classList.add('byral-cursor-active');
    } else {
      root.classList.remove('byral-cursor-active');
    }

    return () => {
      root.classList.remove('byral-cursor-active');
    };
  }, [enabled, visible, variant]);

  useEffect(() => {
    if (!enabled) return;

    const resolveVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest(INPUT_SELECTOR)) return 'text';
      if (target.closest(NAV_SELECTOR)) return 'nav';
      if (target.closest(CTA_SELECTOR)) return 'cta';
      if (target.closest(PHOTO_SELECTOR)) return 'photo';
      if (target.closest(THREE_D_SELECTOR)) return '3d';
      if (target.closest(INTERACTIVE_SELECTOR)) return 'interactive';
      if (target.closest(HEADLINE_SELECTOR)) return 'headline';
      if (target.closest(ACCENT_SELECTOR)) return 'accent';
      return 'default';
    };

    let resetTimer = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        setVisible(false);
        return;
      }

      if (!initializedRef.current) {
        initializedRef.current = true;
        dotX.jump(e.clientX);
        dotY.jump(e.clientY);
        ringX.jump(e.clientX);
        ringY.jump(e.clientY);
        auraX.jump(e.clientX);
        auraY.jump(e.clientY);
        lastPosRef.current = { x: e.clientX, y: e.clientY };
      } else {
        const vx = e.clientX - lastPosRef.current.x;
        const vy = e.clientY - lastPosRef.current.y;
        lastPosRef.current = { x: e.clientX, y: e.clientY };

        const speed = Math.min(26, Math.hypot(vx, vy));
        if (speed > 3) {
          const sx = 1 + Math.min(0.28, (Math.abs(vx) / 26) * 0.28);
          const sy = 1 + Math.min(0.28, (Math.abs(vy) / 26) * 0.28);
          stretchX.set(sx);
          stretchY.set(sy);
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            stretchX.set(1);
            stretchY.set(1);
          }, 70);
        }

        dotX.set(e.clientX);
        dotY.set(e.clientY);
      }

      setVisible(true);

      if (e.target !== lastTargetRef.current) {
        lastTargetRef.current = e.target;
        setVariant(resolveVariant(e.target));
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      setPressed(true);
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
        const id = ++burstIdRef.current;
        setBursts((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
        const timer = window.setTimeout(() => {
          setBursts((prev) => prev.filter((b) => b.id !== id));
        }, 480);
        burstTimersRef.current.push(timer);
      }
    };
    const onPointerUp = () => setPressed(false);

    const onPointerLeave = () => {
      setVisible(false);
      setPressed(false);
      lastTargetRef.current = null;
      stretchX.set(1);
      stretchY.set(1);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);

    return () => {
      window.clearTimeout(resetTimer);
      burstTimersRef.current.forEach((tId) => window.clearTimeout(tId));
      burstTimersRef.current = [];
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.documentElement.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
    };
  }, [enabled, dotX, dotY, ringX, ringY, auraX, auraY, stretchX, stretchY]);

  if (!enabled || prefersReduced) {
    return null;
  }

  const isNav = variant === 'nav';
  const isCta = variant === 'cta';
  const isPhoto = variant === 'photo';
  const isInteractive = variant === 'interactive';
  const isHeadline = variant === 'headline';
  const is3D = variant === '3d';
  const isAccent = variant === 'accent';
  const isText = variant === 'text';

  const ringScale = isText
    ? 0.5
    : pressed
      ? isNav || isCta
        ? 1.04
        : isPhoto || is3D
          ? 1.65
          : isInteractive
            ? 1.18
            : 0.82
      : isPhoto
        ? 2.15
        : isHeadline
          ? 2.1
          : is3D
            ? 2.0
            : isCta
              ? 1.72
              : isNav
                ? 1.48
                : isInteractive
                  ? 1.52
                  : isAccent
                    ? 1.25
                    : 1;

  const ringBorderRadius = isNav ? '6px' : isCta ? '9px' : '9999px';
  const ringRotate = isNav ? (pressed ? 135 : 45) : isCta ? (pressed ? 90 : 0) : is3D ? (pressed ? 45 : 0) : 0;

  const ringBorderColor = isNav || isCta || isPhoto || is3D
    ? isDark
      ? 'rgba(195, 185, 255, 0.94)'
      : 'rgba(98, 70, 234, 0.94)'
    : isHeadline
      ? isDark
        ? 'rgba(169, 157, 255, 0.62)'
        : 'rgba(98, 70, 234, 0.56)'
      : isInteractive
        ? isDark
          ? 'rgba(140, 124, 255, 0.9)'
          : 'rgba(98, 70, 234, 0.9)'
        : isAccent
          ? isDark
            ? 'rgba(169, 157, 255, 0.65)'
            : 'rgba(98, 70, 234, 0.68)'
          : isDark
            ? 'rgba(244, 245, 247, 0.36)'
            : 'rgba(17, 19, 24, 0.36)';

  const ringBackgroundColor = isNav || isCta
    ? isDark
      ? 'rgba(140, 124, 255, 0.14)'
      : 'rgba(98, 70, 234, 0.1)'
    : isPhoto
      ? isDark
        ? 'rgba(140, 124, 255, 0.1)'
        : 'rgba(98, 70, 234, 0.08)'
      : isHeadline
        ? isDark
          ? 'rgba(140, 124, 255, 0.08)'
          : 'rgba(98, 70, 234, 0.06)'
        : is3D
          ? isDark
            ? 'rgba(169, 157, 255, 0.07)'
            : 'rgba(98, 70, 234, 0.06)'
          : isInteractive
            ? isDark
              ? 'rgba(140, 124, 255, 0.13)'
              : 'rgba(98, 70, 234, 0.1)'
            : isAccent
              ? isDark
                ? 'rgba(140, 124, 255, 0.06)'
                : 'rgba(98, 70, 234, 0.05)'
              : 'rgba(244, 245, 247, 0)';

  const dotScale = isText ? 0 : pressed ? 0.68 : isHeadline ? 0.55 : isNav || isCta ? 1.38 : isInteractive ? 1.2 : 1;
  const dotColor = isNav || isCta || isPhoto || is3D || isInteractive
    ? isDark
      ? '#CFC7FF'
      : '#6246EA'
    : isHeadline || isAccent
      ? isDark
        ? '#8C7CFF'
        : '#472FC4'
      : isDark
        ? '#F4F5F7'
        : '#111318';

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[110] overflow-hidden"
    >
      {/* Ondas expansivas instantáneas al hacer clic */}
      <AnimatePresence>
        {bursts.map((b) => (
          <motion.div
            key={b.id}
            initial={{ opacity: 0.72, scale: 0.4 }}
            animate={{ opacity: 0, scale: 2.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
            style={{ left: b.x - 16, top: b.y - 16 }}
            className="fixed h-8 w-8 rounded-full border border-[var(--violet-bright)] will-change-transform"
          />
        ))}
      </AnimatePresence>

      {/* Aura luminosa ambiental */}
      <motion.div
        style={{ x: auraX, y: auraY }}
        animate={{ opacity: visible && !isText ? (isNav || isCta || isPhoto || isHeadline || is3D ? 0.94 : 0.45) : 0 }}
        transition={{ duration: 0.25 }}
        className="fixed -top-32 -left-32 h-64 w-64 rounded-full will-change-transform"
      >
        <div
          className="h-full w-full rounded-full blur-2xl"
          style={{
            background: isNav || isCta || isPhoto || is3D
              ? isDark
                ? 'radial-gradient(circle, rgba(169, 157, 255, 0.2) 0%, transparent 68%)'
                : 'radial-gradient(circle, rgba(98, 70, 234, 0.14) 0%, transparent 68%)'
              : isDark
                ? 'radial-gradient(circle, rgba(140, 124, 255, 0.14) 0%, transparent 68%)'
                : 'radial-gradient(circle, rgba(98, 70, 234, 0.1) 0%, transparent 68%)',
          }}
        />
      </motion.div>

      {/* Anillo / Rombo / Visor óptico con elasticidad direccional */}
      <motion.div
        style={{ x: ringX, y: ringY, scaleX: smoothStretchX, scaleY: smoothStretchY }}
        animate={{ opacity: visible ? (isText ? 0.25 : 1) : 0 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="fixed -top-4 -left-4 h-8 w-8 will-change-transform"
      >
        <motion.div
          animate={{
            scale: ringScale,
            borderRadius: ringBorderRadius,
            borderColor: ringBorderColor,
            backgroundColor: ringBackgroundColor,
            rotate: ringRotate,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 27, mass: 0.44 }}
          className="relative h-full w-full border flex items-center justify-center"
          style={{
            borderStyle: is3D ? 'dashed' : 'solid',
            boxShadow:
              isNav || isCta || isPhoto || isInteractive || isHeadline || is3D
                ? isDark
                  ? '0 0 24px rgba(140, 124, 255, 0.34)'
                  : '0 0 18px rgba(98, 70, 234, 0.22)'
                : '0 0 0 rgba(0, 0, 0, 0)',
          }}
        />

        {(is3D || isPhoto) && (
          <motion.span
            initial={{ opacity: 0, x: -3 }}
            animate={{ opacity: 0.92, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute left-10 top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] tracking-wide text-[var(--violet-bright)]"
          >
            {is3D
              ? pressed
                ? t('Rotando', 'Orbiting')
                : t('Arrastra', 'Drag')
              : t('Escena', 'Scene')}
          </motion.span>
        )}
      </motion.div>

      {/* Punto central instantáneo */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{ opacity: visible && !isText ? 1 : 0 }}
        transition={{ duration: 0.12 }}
        className="fixed -top-[3px] -left-[3px] h-1.5 w-1.5 will-change-transform"
      >
        <motion.div
          animate={{
            scale: dotScale,
            backgroundColor: dotColor,
          }}
          transition={{ duration: 0.14, ease: [0.2, 0.8, 0.2, 1] }}
          className="h-full w-full rounded-full"
        />
      </motion.div>
    </div>
  );
}
