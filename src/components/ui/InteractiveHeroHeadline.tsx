import { motion, useReducedMotion } from 'motion/react';
import React, { useEffect, useMemo, useRef } from 'react';
import { useTheme } from '../../lib/theme';
import { PRECISION_EASE } from './Reveal';

interface InteractiveHeroHeadlineProps {
  text: string;
  align?: 'center' | 'left';
  size?: 'wide' | 'column';
  className?: string;
}

/**
 * Titular escultórico principal del Hero con física óptica limpia por glifo a 60fps:
 * - Cero halos o manchas difuminadas detrás de las letras.
 * - Al deslizar el cursor sobre el texto, cada glifo reacciona orgánicamente con
 *   separación elástica suave y ligera inclinación según la velocidad del puntero.
 */
export function InteractiveHeroHeadline({
  text,
  align = 'center',
  size = 'wide',
  className = '',
}: InteractiveHeroHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const { isDark } = useTheme();
  const containerRef = useRef<HTMLHeadingElement>(null);
  const glyphRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const pointerRef = useRef({
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    velX: 0,
    active: 0,
    targetActive: 0,
  });

  const { firstLineWords, secondLineWords } = useMemo(() => {
    const words = text.split(' ');
    const periodWordIdx = words.findIndex((w) => w.endsWith('.'));
    const splitAt =
      periodWordIdx !== -1 && periodWordIdx < words.length - 1
        ? periodWordIdx + 1
        : Math.max(0, words.length - 3);
    return {
      firstLineWords: words.slice(0, splitAt),
      secondLineWords: words.slice(splitAt),
    };
  }, [text]);

  useEffect(() => {
    if (prefersReduced) return;

    let rafId = 0;
    let glyphCenters: Array<{ cx: number; cy: number }> = [];

    const measureCenters = () => {
      glyphCenters = glyphRefs.current.map((el) => {
        if (!el) return { cx: 0, cy: 0 };
        const r = el.getBoundingClientRect();
        return { cx: r.left + r.width * 0.5, cy: r.top + r.height * 0.5 };
      });
    };

    measureCenters();
    window.addEventListener('resize', measureCenters, { passive: true });
    window.addEventListener('scroll', measureCenters, { passive: true });

    const tick = () => {
      const p = pointerRef.current;
      const prevX = p.curX;
      p.curX += (p.targetX - p.curX) * 0.16;
      p.curY += (p.targetY - p.curY) * 0.16;
      p.velX = p.velX * 0.82 + (p.curX - prevX) * 0.35;
      p.active += (p.targetActive - p.active) * 0.11;

      const clampedVel = Math.max(-16, Math.min(16, p.velX));
      const radius = 160;
      const radiusSq = radius * radius;

      if (p.active > 0.005 || glyphRefs.current.some((el) => el?.dataset.shifted === '1')) {
        for (let i = 0; i < glyphRefs.current.length; i++) {
          const el = glyphRefs.current[i];
          const pos = glyphCenters[i];
          if (!el || !pos) continue;

          if (p.active <= 0.005) {
            el.style.transform = 'translate3d(0px, 0px, 0px) scale(1) skewX(0deg)';
            el.style.filter = '';
            el.dataset.shifted = '0';
            continue;
          }

          const dx = pos.cx - p.curX;
          const dy = pos.cy - p.curY;
          const distSq = dx * dx + dy * dy;

          if (distSq < radiusSq * 2.2) {
            const inf = Math.exp(-distSq / radiusSq) * p.active;
            const dist = Math.sqrt(distSq) || 1;
            const pushX = (dx / dist) * inf * 4.4;
            const liftY = -inf * 3.6;
            const sc = 1 + inf * 0.08;
            const skew = -clampedVel * inf * 0.45;
            el.style.transform = `translate3d(${pushX.toFixed(2)}px, ${liftY.toFixed(2)}px, 0px) scale(${sc.toFixed(4)}) skewX(${skew.toFixed(2)}deg)`;
            el.style.filter = `brightness(${(1 + inf * 0.42).toFixed(2)})`;
            el.dataset.shifted = '1';
          } else if (el.dataset.shifted === '1') {
            el.style.transform = 'translate3d(0px, 0px, 0px) scale(1) skewX(0deg)';
            el.style.filter = '';
            el.dataset.shifted = '0';
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const settleTimer = window.setTimeout(measureCenters, 780);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.removeEventListener('resize', measureCenters);
      window.removeEventListener('scroll', measureCenters);
    };
  }, [prefersReduced, text]);

  const handlePointerMove = (e: React.PointerEvent<HTMLHeadingElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    pointerRef.current.targetX = e.clientX;
    pointerRef.current.targetY = e.clientY;
    pointerRef.current.targetActive = 1;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetActive = 0;
  };

  let runningCharIdx = 0;

  const renderLine = (words: string[], isAccentLine: boolean, lineDelay: number) => (
    <span className="inline-block overflow-hidden py-[0.09em] -my-[0.09em]">
      <span
        className={`inline-flex flex-wrap ${align === 'center' ? 'justify-center' : 'justify-start'} gap-x-[0.22em]`}
        style={{ perspective: '900px' }}
      >
        {words.map((word, wIdx) => (
          <span key={`${word}-${wIdx}`} className="inline-flex whitespace-nowrap">
            {Array.from(word).map((char) => {
              const gIdx = runningCharIdx++;
              return (
                <span
                  key={gIdx}
                  ref={(el) => {
                    glyphRefs.current[gIdx] = el;
                  }}
                  className="relative inline-block will-change-transform"
                >
                  <motion.span
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, y: '0.42em', rotateX: -52, filter: 'blur(6px)' }
                    }
                    animate={{ opacity: 1, y: '0em', rotateX: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.72,
                      delay: lineDelay + gIdx * 0.012,
                      ease: PRECISION_EASE,
                    }}
                    style={{
                      transformOrigin: '50% 100%',
                      transformStyle: 'preserve-3d',
                      WebkitBackgroundClip: 'text',
                      backgroundImage: isAccentLine
                        ? isDark
                          ? 'linear-gradient(112deg, #F4F5F7 0%, #B5A7FF 24%, #8C7CFF 54%, #E4DEFF 80%, #8C7CFF 100%)'
                          : 'linear-gradient(112deg, #472FC4 0%, #6246EA 38%, #8C7CFF 66%, #472FC4 100%)'
                        : isDark
                          ? 'linear-gradient(180deg, #FFFFFF 0%, #EFF1F6 74%, #D2D6E2 100%)'
                          : 'linear-gradient(180deg, #08090B 0%, #161922 72%, #313646 100%)',
                    }}
                    className={`block bg-clip-text text-transparent ${isAccentLine ? 'byral-violet-flow-text' : ''}`}
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </span>
  );

  return (
    <h1
      ref={containerRef}
      data-cursor="headline"
      aria-label={text}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative font-display font-semibold leading-[0.98] sm:leading-[0.97] tracking-[-0.04em] sm:tracking-[-0.045em] select-none ${
        align === 'center'
          ? 'text-[clamp(2.45rem,8.2vw,6.85rem)] text-center'
          : size === 'column'
            ? 'text-[clamp(1.85rem,7.2vw,2.9rem)] lg:text-[clamp(2.35rem,3.85vw,3.75rem)] text-left'
            : 'text-[clamp(2.35rem,7.4vw,5rem)] text-left'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`relative flex flex-col gap-y-[0.08em] ${
          align === 'center' ? 'items-center' : 'items-start'
        }`}
      >
        {renderLine(firstLineWords, false, 0.04)}
        {renderLine(secondLineWords, true, 0.16)}
      </span>
    </h1>
  );
}

/**
 * Descripción cinética del Hero con revelación palabra por palabra al cargar
 * e iluminación óptica + micro-levitación al deslizar el cursor sobre el párrafo.
 */
export function KineticLeadText({
  text,
  accentWords = [],
  className = '',
}: {
  text: string;
  accentWords?: string[];
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const pointerRef = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, active: 0, targetActive: 0 });

  const words = useMemo(() => text.split(' '), [text]);
  const accentSet = useMemo(() => new Set(accentWords.map((w) => w.toLowerCase())), [accentWords]);

  useEffect(() => {
    if (prefersReduced) return;

    let rafId = 0;
    let centers: Array<{ cx: number; cy: number }> = [];

    const measure = () => {
      centers = wordRefs.current.map((el) => {
        if (!el) return { cx: 0, cy: 0 };
        const r = el.getBoundingClientRect();
        return { cx: r.left + r.width * 0.5, cy: r.top + r.height * 0.5 };
      });
    };

    measure();
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('scroll', measure, { passive: true });
    const t = window.setTimeout(measure, 900);

    const tick = () => {
      const p = pointerRef.current;
      p.cx += (p.tx - p.cx) * 0.18;
      p.cy += (p.ty - p.cy) * 0.18;
      p.active += (p.targetActive - p.active) * 0.12;

      const radius = 125;
      const radiusSq = radius * radius;

      if (p.active > 0.005 || wordRefs.current.some((el) => el?.dataset.lit === '1')) {
        for (let i = 0; i < wordRefs.current.length; i++) {
          const el = wordRefs.current[i];
          const pos = centers[i];
          if (!el || !pos) continue;

          if (p.active <= 0.005) {
            el.style.transform = 'translate3d(0px, 0px, 0px)';
            el.style.color = '';
            el.dataset.lit = '0';
            continue;
          }

          const dx = pos.cx - p.cx;
          const dy = pos.cy - p.cy;
          const dSq = dx * dx + dy * dy;

          if (dSq < radiusSq * 2) {
            const inf = Math.exp(-dSq / radiusSq) * p.active;
            const liftY = -inf * 2.4;
            el.style.transform = `translate3d(0px, ${liftY.toFixed(2)}px, 0px)`;
            el.style.color = inf > 0.35 ? 'var(--text)' : '';
            el.dataset.lit = '1';
          } else if (el.dataset.lit === '1') {
            el.style.transform = 'translate3d(0px, 0px, 0px)';
            el.style.color = '';
            el.dataset.lit = '0';
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(t);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure);
    };
  }, [prefersReduced, text]);

  return (
    <p
      aria-label={text}
      onPointerMove={(e) => {
        if (prefersReduced || e.pointerType !== 'mouse') return;
        pointerRef.current.tx = e.clientX;
        pointerRef.current.ty = e.clientY;
        pointerRef.current.targetActive = 1;
      }}
      onPointerLeave={() => {
        pointerRef.current.targetActive = 0;
      }}
      className={className}
    >
      <span aria-hidden="true" className="inline">
        {words.map((word, idx) => {
          const clean = word.toLowerCase().replace(/[.,—–:;!?¿¡]/g, '');
          const isAccent = accentSet.has(clean);
          return (
            <React.Fragment key={`${word}-${idx}`}>
              <span className="inline-block overflow-hidden align-bottom py-[1px] -my-[1px]">
                <motion.span
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  initial={prefersReduced ? false : { opacity: 0, y: '100%' }}
                  animate={{ opacity: 1, y: '0%' }}
                  transition={{
                    duration: 0.48,
                    delay: prefersReduced ? 0 : 0.24 + idx * 0.018,
                    ease: PRECISION_EASE,
                  }}
                  className={`inline-block will-change-transform transition-colors duration-150 ${
                    isAccent ? 'text-[var(--text)] font-medium underline decoration-[var(--violet)]/45 decoration-1 underline-offset-[5px]' : ''
                  }`}
                >
                  {word}
                </motion.span>
              </span>
              {idx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </span>
    </p>
  );
}
