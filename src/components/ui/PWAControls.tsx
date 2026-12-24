import { Download, Share, WifiOff, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useOnlineStatus, usePWAInstall } from '../../lib/pwa';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE } from './Reveal';

export function PWAInstallButton() {
  const { t } = useI18n();
  const { playCue } = useSound();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          playCue('tap');
          void install();
        }}
        className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--violet)]/50 transition-colors cursor-pointer whitespace-nowrap"
      >
        <Download className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
        <span>{t('Instalar app', 'Install app')}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => {
            playCue('tap');
            setShowIOSGuide(true);
          }}
          className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/50 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
          <span>{t('Instalar en iOS', 'Install on iOS')}</span>
        </button>

        <AnimatePresence>
          {showIOSGuide && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={t('Instalar en iPhone o iPad', 'Install on iPhone or iPad')}
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.2, ease: PRECISION_EASE }}
                className="w-full max-w-sm rounded-[14px] byral-surface p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] text-[var(--violet)]">PWA · iOS Safari</p>
                    <h3 className="font-display font-semibold text-base text-[var(--text)] mt-1">
                      {t('Instalar BYRALVJ en tu dispositivo', 'Install BYRALVJ on your device')}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowIOSGuide(false)}
                    aria-label={t('Cerrar', 'Close')}
                    className="p-1.5 rounded-[6px] border border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text)] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <ol className="space-y-2.5 text-sm text-[var(--text-2)] leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[var(--violet)] pt-0.5">01.</span>
                    <span>
                      {t('Pulsa el botón', 'Tap the')}{' '}
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text)]">
                        <Share className="w-3 h-3 text-[var(--mint)]" aria-hidden="true" />
                        {t('Compartir', 'Share')}
                      </span>{' '}
                      {t('en la barra de Safari.', 'button in Safari’s toolbar.')}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[var(--violet)] pt-0.5">02.</span>
                    <span>
                      {t('Desplázate y elige', 'Scroll down and choose')}{' '}
                      <strong className="font-medium text-[var(--text)]">
                        {t('Agregar a inicio', 'Add to Home Screen')}
                      </strong>
                      .
                    </span>
                  </li>
                </ol>

                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="w-full py-2 px-4 rounded-[8px] border border-[var(--border)] bg-[var(--surface-2)] font-mono text-xs text-[var(--text)] hover:border-[var(--violet)]/50 transition-colors cursor-pointer"
                >
                  {t('Entendido', 'Close')}
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const { t } = useI18n();
  const isOnline = useOnlineStatus();
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: prefersReduced ? 0 : 0.22, ease: PRECISION_EASE }}
          className="no-print fixed bottom-4 left-4 z-50 flex items-center gap-2.5 rounded-[9px] border border-[var(--mint)]/45 bg-[var(--surface)]/95 byral-glass-nav px-3.5 py-2 shadow-[var(--surface-shadow)]"
        >
          <WifiOff className="w-3.5 h-3.5 text-[var(--mint)] shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] text-[var(--text)]">
            {t('Sin conexión · Modo caché activo', 'Offline mode · Using cached content')}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
