import { ArrowRight, Mail } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import React, { useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { useToast } from '../../lib/toast';
import { Button } from './Button';
import { PRECISION_EASE } from './Reveal';

const STORAGE_KEY = 'byral_dispatch_email';

function loadSavedEmail(): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
  } catch {
    return null;
  }
}

/**
 * Suscripción minimalista al despacho del Journal con persistencia local
 * y estética estricta monocromo / violeta.
 */
export function NewsletterSignup() {
  const { t } = useI18n();
  const { playCue } = useSound();
  const { showToast } = useToast();
  const prefersReduced = useReducedMotion();

  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() => loadSavedEmail());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError(t('Ingresa una dirección de correo válida.', 'Please enter a valid email address.'));
      return;
    }

    setError('');
    setSubmitting(true);

    window.setTimeout(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, trimmed);
      } catch {
        // ignore storage errors
      }
      setSubmitting(false);
      setSubscribedEmail(trimmed);
      setEmail('');
      playCue('confirm');
      showToast(
        t('Suscripción registrada', 'Subscription recorded'),
        t('Recibirás avisos cuando publiquemos nuevos ensayos.', 'You will receive notes when new essays are published.'),
        'success'
      );
    }, 340);
  };

  const handleReset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setSubscribedEmail(null);
  };

  return (
    <section aria-labelledby="journal-newsletter-heading" className="mt-14">
      <div className="byral-card rounded-[14px] p-6 sm:p-8 relative overflow-hidden">
        {/* Subtle violet corner ambient highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 w-72 h-56 rounded-full blur-3xl opacity-25"
          style={{
            background:
              'radial-gradient(circle, rgba(140,124,255,0.42) 0%, rgba(98,70,234,0.16) 55%, transparent 75%)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="inline-flex items-center gap-2 font-mono text-xs text-[var(--violet)]">
              <Mail className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>{t('Journal · Despacho ocasional', 'Journal · Occasional dispatch')}</span>
            </p>
            <h2
              id="journal-newsletter-heading"
              className="font-display font-semibold text-xl sm:text-2xl byral-text-metallic text-balance"
            >
              {t(
                'Notas cuando exista algo real que compartir.',
                'Notes when there is something real to share.'
              )}
            </h2>
            <p className="text-sm text-[var(--text-2)] leading-relaxed max-w-[54ch]">
              {t(
                'Recibe nuevos ensayos sobre tecnología, ingeniería y criterio propio en torno a NEXO, BYLE y BYOS. Sin frecuencia forzada ni ruido automatizado.',
                'Receive new essays on technology, engineering, and independent judgment around NEXO, BYLE, and BYOS. No forced cadence or automated noise.'
              )}
            </p>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {subscribedEmail ? (
                <motion.div
                  key="newsletter-success"
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReduced ? 0 : 0.24, ease: PRECISION_EASE }}
                  className="rounded-[10px] border border-[var(--violet)]/40 bg-[var(--bg-inset)] p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" aria-hidden="true">
                      <circle cx="16" cy="16" r="14" fill="rgba(140, 124, 255, 0.14)" stroke="var(--violet)" strokeWidth="1.4" />
                      <motion.path
                        d="M 10 16.5 L 14 20.5 L 22 12"
                        fill="none"
                        stroke="var(--violet-bright)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: prefersReduced ? 1 : 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: prefersReduced ? 0 : 0.35, ease: PRECISION_EASE }}
                      />
                    </svg>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--text)]">
                        {t('Despacho activado', 'Dispatch saved')}
                      </p>
                      <p className="font-mono text-[11px] text-[var(--violet)] truncate">{subscribedEmail}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--text)] shrink-0 cursor-pointer"
                  >
                    {t('Cambiar', 'Change')}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="newsletter-form"
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-2.5"
                >
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder={t('tu@correo.com', 'you@domain.com')}
                      aria-label={t('Correo electrónico para el Journal', 'Email address for Journal updates')}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? 'journal-newsletter-error' : undefined}
                      className="flex-1 h-10 px-3.5 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--violet)] transition-colors"
                    />
                    <Button type="submit" variant="primary" size="md" loading={submitting} className="shrink-0">
                      <span>{t('Suscribirme', 'Subscribe')}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Button>
                  </div>

                  {error ? (
                    <p id="journal-newsletter-error" className="text-xs text-[var(--danger)]">
                      {error}
                    </p>
                  ) : (
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      {t(
                        'Publicaciones puntuales · sin rastreadores ni spam.',
                        'Occasional essays · zero trackers or spam.'
                      )}
                    </p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
