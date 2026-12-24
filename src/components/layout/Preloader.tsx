import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { ByralMark } from '../ui/ByralMark';

interface PreloaderProps {
  onComplete?: () => void;
}

const SESSION_KEY = 'byral_intro_seen';
const SEQUENCE_DURATION_MS = 420;
const HOLD_AT_COMPLETE_MS = 90;

function hasSeenIntro(): boolean {
  try {
    return typeof window !== 'undefined' && window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen(): void {
  try {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    }
  } catch {
    // ignore storage errors
  }
}

/**
 * Entrada inicial veloz de BYRALVJ (una sola vez por sesión, ~0.5s):
 * - No bloquea recargas posteriores ni usuarios con prefers-reduced-motion.
 * - Paleta estricta negro / blanco / gris / violeta.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const { t } = useI18n();
  const [visible, setVisible] = useState(() => !prefersReduced && !hasSeenIntro());
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    markIntroSeen();
    setExiting(true);
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        if (e.key === ' ') e.preventDefault();
        finish();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, finish]);

  useEffect(() => {
    if (!visible) {
      finish();
      return;
    }

    let rafId = 0;
    let holdTimer: number | undefined;
    let cancelled = false;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (cancelled || completedRef.current) return;

      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / SEQUENCE_DURATION_MS);
      const eased = 1 - Math.pow(1 - raw, 3);
      const pct = Math.round(eased * 100);

      setProgress(pct);

      if (raw >= 1) {
        setProgress(100);
        holdTimer = window.setTimeout(() => {
          if (!cancelled) finish();
        }, HOLD_AT_COMPLETE_MS);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (holdTimer) window.clearTimeout(holdTimer);
    };
  }, [visible, finish]);

  if (prefersReduced || (!visible && !exiting)) {
    return null;
  }

  const paddedProgress = String(progress).padStart(2, '0');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="byral-preloader"
          role="status"
          aria-live="polite"
          aria-label={t('Cargando BYRALVJ', 'Loading BYRALVJ')}
          onClick={finish}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -8,
            scale: 1.01,
            transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
          }}
          className={`no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)] select-none ${
            exiting ? 'pointer-events-none' : 'cursor-pointer'
          }`}
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.4, scale: 0.92 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[320px] w-[320px] rounded-full blur-[90px]"
            style={{
              background:
                'radial-gradient(circle, rgba(140,124,255,0.22) 0%, rgba(98,70,234,0.08) 48%, transparent 74%)',
            }}
          />

          <div className="relative flex flex-col items-center">
            <div className="relative flex items-center justify-center mb-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              >
                <ByralMark size={44} />
              </motion.div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <span className="font-display font-semibold text-xl tracking-[-0.03em] byral-text-metallic">
                BYRALVJ
              </span>
            </div>

            <div className="w-40">
              <div className="relative h-[1.5px] w-full rounded-full bg-[var(--border)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-[width] duration-75 ease-out"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, var(--violet-deep) 0%, var(--violet) 55%, var(--violet-soft) 100%)',
                    boxShadow: '0 0 10px rgba(140, 124, 255, 0.45)',
                  }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
                <span>COCHABAMBA</span>
                <span className="tabular-nums text-[var(--text-2)]">{paddedProgress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
