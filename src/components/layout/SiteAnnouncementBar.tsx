import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { HERO_STAGE_DISPATCH } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE } from '../ui/Reveal';

interface SiteAnnouncementBarProps {
  hidden?: boolean;
}

const DISMISS_STORAGE_KEY = 'byral_dispatch_dismissed_v1';
const AUTO_HIDE_MS = 8500;

/**
 * Franja editorial del estudio acoplada al borde inferior del menú superior (`top-full`):
 * - Se oculta automáticamente tras unos segundos razonables sin ocupar altura de flujo.
 * - Si el usuario no presionó ×, vuelve a mostrarse al refrescar; si presionó ×, queda cerrada.
 */
export function SiteAnnouncementBar({ hidden = false }: SiteAnnouncementBarProps) {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.localStorage.getItem(DISMISS_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [autoHidden, setAutoHidden] = useState(false);
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useState(0);

  const visible = !dismissed && !autoHidden && !hidden && HERO_STAGE_DISPATCH.length > 0;

  useEffect(() => {
    if (!visible || paused) return;
    const timer = window.setTimeout(() => {
      setAutoHidden(true);
    }, AUTO_HIDE_MS);
    return () => window.clearTimeout(timer);
  }, [visible, paused, idx]);

  if (HERO_STAGE_DISPATCH.length === 0) return null;

  const current = HERO_STAGE_DISPATCH[idx % HERO_STAGE_DISPATCH.length];

  const cycle = (dir: -1 | 1) => {
    playCue('switch');
    setIdx((prev) => (prev + dir + HERO_STAGE_DISPATCH.length) % HERO_STAGE_DISPATCH.length);
  };

  const handleDismiss = () => {
    playCue('tap');
    try {
      window.localStorage.setItem(DISMISS_STORAGE_KEY, '1');
    } catch {
      // Ignore storage access errors in private browsing contexts
    }
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="header-attached-dispatch"
          role="region"
          aria-label={t('Avisos de BYRALVJ', 'BYRALVJ announcements')}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          initial={prefersReduced ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: PRECISION_EASE }}
          className="no-print absolute top-full inset-x-0 z-30 border-t border-b border-[var(--border)]/75 bg-[#FAFAFA]/88 dark:bg-[#080A0F]/88 byral-glass-nav text-[var(--text)]"
        >
          <div className="max-w-[1340px] mx-auto px-3.5 sm:px-8 h-8 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
              {HERO_STAGE_DISPATCH.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => cycle(-1)}
                    aria-label={t('Aviso anterior', 'Previous announcement')}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-[5px] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="hidden sm:inline font-mono text-[10px] tabular-nums text-[var(--text-muted)] px-0.5">
                    0{idx + 1}/0{HERO_STAGE_DISPATCH.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => cycle(1)}
                    aria-label={t('Siguiente aviso', 'Next announcement')}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-[5px] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -3 }}
                transition={{ duration: 0.18, ease: PRECISION_EASE }}
                className="flex-1 min-w-0 flex items-center sm:justify-center gap-2 text-[11px] sm:text-xs"
              >
                <span className="font-mono text-[10px] text-[var(--violet)] font-medium whitespace-nowrap shrink-0">
                  {current.badge[locale]}
                </span>
                <span className="text-[var(--border-strong)] shrink-0" aria-hidden="true">·</span>
                <Link
                  to={current.route}
                  onClick={() => playCue('tap')}
                  className="group inline-flex items-center gap-1.5 min-w-0 text-[var(--text-2)] hover:text-[var(--text)] transition-colors"
                >
                  <span className="truncate">{current.headline[locale]}</span>
                  <span className="hidden md:inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--violet)] whitespace-nowrap shrink-0">
                    <span>{current.cta[locale]}</span>
                    <ArrowRight
                      className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={handleDismiss}
              aria-label={t('Cerrar aviso', 'Dismiss announcement')}
              className="inline-flex items-center justify-center w-6 h-6 rounded-[5px] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
