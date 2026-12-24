import { Check, Copy, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { useToast } from '../../lib/toast';
import { PRECISION_EASE } from './Reveal';

/**
 * Minimalist geometric share glyph tailored to BYRALVJ's 1.5px architectural line language.
 */
export function MinimalShareIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 2.25V10"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M5.25 4.75L8 2L10.75 4.75"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.25 9.75V12.25C3.25 13.0784 3.92157 13.75 4.75 13.75H11.25C12.0784 13.75 12.75 13.0784 12.75 12.25V9.75"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface JournalShareControlProps {
  title: string;
  excerpt: string;
  variant?: 'header' | 'sidebar';
}

export function JournalShareControl({
  title,
  excerpt,
  variant = 'header',
}: JournalShareControlProps) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const { showToast } = useToast();
  const prefersReduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onOutside);
    };
  }, [menuOpen]);

  const getShareUrl = () => (typeof window !== 'undefined' ? window.location.href : 'https://byralvj.com/journal');

  const copyLink = () => {
    const url = getShareUrl();
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    playCue('confirm');
    showToast(t('Enlace copiado', 'Link copied'), title, 'success');
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleShare = async () => {
    playCue('tap');
    const url = getShareUrl();

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${title} — BYRALVJ`,
          text: excerpt,
          url,
        });
        playCue('confirm');
        showToast(t('Artículo compartido', 'Article shared'), title, 'success');
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        // If native share fails in restricted preview/desktop environments, open crisp fallback menu
      }
    }

    setMenuOpen((prev) => !prev);
  };

  const shareUrl = encodeURIComponent(getShareUrl());
  const shareText = encodeURIComponent(`${title} — BYRALVJ`);

  const socialTargets = [
    {
      label: 'X / Twitter',
      href: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`,
    },
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
    },
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${title} — ${getShareUrl()}`)}`,
    },
  ];

  return (
    <div ref={containerRef} className="relative no-print">
      <button
        type="button"
        onClick={handleShare}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label={t('Compartir artículo', 'Share article')}
        className={`inline-flex items-center gap-2 font-mono text-xs rounded-[7px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          variant === 'header' ? 'h-8 px-3' : 'px-3 py-2'
        } ${
          menuOpen
            ? 'border-[var(--violet)]/55 bg-[var(--violet)]/12 text-[var(--text)]'
            : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/50'
        }`}
      >
        <MinimalShareIcon className="w-3.5 h-3.5 text-[var(--violet)]" />
        <span>{t('Compartir', 'Share')}</span>
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="menu"
            aria-label={t('Opciones para compartir', 'Share options')}
            initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0 : 0.16, ease: PRECISION_EASE }}
            className={`absolute ${
              variant === 'header' ? 'right-0' : 'left-0'
            } top-full mt-2 w-48 rounded-[10px] border border-[var(--border)] bg-[var(--surface)]/95 byral-glass-nav p-1.5 shadow-[var(--card-shadow)] z-30`}
          >
            {socialTargets.map((item) => (
              <a
                key={item.label}
                role="menuitem"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  playCue('tap');
                  setMenuOpen(false);
                }}
                className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-[6px] font-mono text-xs text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors"
              >
                <span>{item.label}</span>
                <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" aria-hidden="true" />
              </a>
            ))}
            <div className="my-1 border-t border-[var(--border)]" />
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                copyLink();
                setMenuOpen(false);
              }}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-[6px] font-mono text-xs text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors cursor-pointer"
            >
              <span>{copied ? t('Copiado', 'Copied') : t('Copiar enlace', 'Copy link')}</span>
              {copied ? (
                <Check className="w-3 h-3 text-[var(--mint)]" aria-hidden="true" />
              ) : (
                <Copy className="w-3 h-3 text-[var(--violet)]" aria-hidden="true" />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
