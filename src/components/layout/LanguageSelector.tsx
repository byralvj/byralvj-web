import { Check, ChevronDown, Globe } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Locale, useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE } from '../ui/Reveal';

interface LanguageSelectorProps {
  variant?: 'compact' | 'footer' | 'drawer';
  placement?: 'down' | 'up';
  onSelect?: (locale: Locale) => void;
}

export function LanguageSelector({
  variant = 'compact',
  placement = 'down',
  onSelect,
}: LanguageSelectorProps) {
  const { locale, setLocale, supportedLocales, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentMeta =
    supportedLocales.find((item) => item.id === locale) ?? supportedLocales[0];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [open]);

  const handleSelect = (next: Locale) => {
    if (next !== locale) {
      playCue('switch');
      setLocale(next);
    } else {
      playCue('tap');
    }
    setOpen(false);
    onSelect?.(next);
  };

  if (variant === 'drawer') {
    return (
      <div className="space-y-1.5" ref={containerRef}>
        <button
          type="button"
          onClick={() => {
            playCue('tap');
            setOpen((prev) => !prev);
          }}
          aria-expanded={open}
          aria-haspopup="listbox"
          className="w-full flex items-center justify-between rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text)] cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
            <span>{currentMeta.nativeName}</span>
            <span className="text-[var(--text-muted)]">({currentMeta.code})</span>
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-[var(--text-muted)] transition-transform duration-200 ${
              open ? 'rotate-180 text-[var(--violet)]' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              role="listbox"
              aria-label={t('Idiomas disponibles', 'Available languages')}
              initial={prefersReduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.18, ease: PRECISION_EASE }}
              className="overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--bg-inset)] p-1 space-y-0.5"
            >
              {supportedLocales.map((opt) => {
                const active = locale === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => handleSelect(opt.id)}
                    className={`w-full flex items-center justify-between rounded-[8px] px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--surface)] text-[var(--text)] font-medium'
                        : 'text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface)]/60'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <span className="font-mono text-[10.5px] text-[var(--violet)] w-5">
                        {opt.code}
                      </span>
                      <span>{opt.nativeName}</span>
                    </span>
                    {active && <Check className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  const isFooter = variant === 'footer';

  return (
    <div ref={containerRef} className="relative inline-flex items-center shrink-0">
      <button
        type="button"
        onClick={() => {
          playCue('tap');
          setOpen((prev) => !prev);
        }}
        onMouseEnter={() => playCue('hover')}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('Seleccionar idioma', 'Select language')}
        className={`group inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
          isFooter
            ? 'font-mono text-xs px-3 py-1.5 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--violet)]/50'
            : 'h-8 px-2 text-[12.5px] font-medium text-[var(--text-2)] hover:text-[var(--text)]'
        }`}
      >
        <Globe
          className={`w-3.5 h-3.5 transition-colors ${
            open ? 'text-[var(--violet)]' : 'text-[var(--text-muted)] group-hover:text-[var(--violet)]'
          }`}
          strokeWidth={1.65}
          aria-hidden="true"
        />
        <span className={isFooter ? '' : 'font-mono text-[11.5px] tracking-wide'}>
          {isFooter ? currentMeta.nativeName : currentMeta.code}
        </span>
        <ChevronDown
          className={`w-3 h-3 transition-transform duration-200 ${
            open ? 'rotate-180 text-[var(--violet)]' : 'text-[var(--text-muted)]'
          }`}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={t('Idiomas disponibles', 'Available languages')}
            initial={prefersReduced ? false : { opacity: 0, y: placement === 'up' ? 6 : -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: placement === 'up' ? 6 : -6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: PRECISION_EASE }}
            className={`absolute ${
              placement === 'up' ? 'bottom-full mb-2 left-0' : 'top-full mt-2 right-0'
            } z-[70] min-w-[208px] rounded-[12px] border border-[var(--border)] bg-[var(--surface)]/98 byral-glass-nav p-1.5 shadow-[0_20px_48px_-14px_rgba(17,19,24,0.22)] dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.92)]`}
          >
            <div className="px-2.5 py-1.5 flex items-center justify-between border-b border-[var(--border)]/65 mb-1">
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                {t('Idioma', 'Language')}
              </span>
              <span className="font-mono text-[10px] text-[var(--violet)]">
                {supportedLocales.length}
              </span>
            </div>

            <div className="space-y-0.5">
              {supportedLocales.map((opt) => {
                const active = locale === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => handleSelect(opt.id)}
                    className={`w-full flex items-center justify-between gap-3 rounded-[8px] px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--violet)]/[0.09] text-[var(--text)]'
                        : 'text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--bg-inset)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`font-mono text-[10.5px] font-semibold w-5 shrink-0 ${
                          active ? 'text-[var(--violet)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {opt.code}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium leading-tight truncate">{opt.nativeName}</p>
                        <p className="text-[10px] text-[var(--text-muted)] truncate">{opt.regionLabel}</p>
                      </div>
                    </div>
                    {active && <Check className="w-3.5 h-3.5 text-[var(--violet)] shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
