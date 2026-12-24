import { ArrowUpRight, Check, Share2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import React, { useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { useToast } from '../../lib/toast';

export interface SocialNetworkItem {
  id: 'github' | 'twitter' | 'instagram' | 'facebook' | 'tiktok' | 'youtube';
  name: string;
  handle: string;
  url: string;
  noteEs: string;
  noteEn: string;
}

export const BYRAL_SOCIALS: SocialNetworkItem[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@byralvj',
    url: 'https://github.com/byralvj',
    noteEs: 'Código e investigación',
    noteEn: 'Code & research',
  },
  {
    id: 'twitter',
    name: 'X / Twitter',
    handle: '@byralvj',
    url: 'https://x.com/byralvj',
    noteEs: 'Notas en vivo',
    noteEn: 'Live dispatches',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@byralvj',
    url: 'https://instagram.com/byralvj',
    noteEs: 'Proceso visual',
    noteEn: 'Visual process',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: '@byralvj',
    url: 'https://facebook.com/byralvj',
    noteEs: 'Comunidad local',
    noteEn: 'Local community',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@byralvj',
    url: 'https://tiktok.com/@byralvj',
    noteEs: 'Avances en video',
    noteEn: 'Short motion clips',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@byralvj',
    url: 'https://youtube.com/@byralvj',
    noteEs: 'Demos y recorridos',
    noteEn: 'Demos & walkthroughs',
  },
];

function SocialBrandIcon({ id, className = 'w-4 h-4' }: { id: SocialNetworkItem['id']; className?: string }) {
  switch (id) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.96c-.28-.04-1.23-.12-2.34-.12-2.31 0-3.9 1.41-3.9 4v2.16H7.7v3h2.66v8h3.14z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2 6.34 6.34 0 009.49 21.5a6.34 6.34 0 006.34-6.34V8.76a8.26 8.26 0 004.76 1.5v-3.4a4.85 4.85 0 01-1-.17z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 00.5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 002.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 002.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.6 15.6V8.4l6.23 3.6L9.6 15.6z" />
        </svg>
      );
  }
}

/**
 * Muro arquitectónico de redes sociales en cabecera de Contacto:
 * cada red ofrece una acción clara para visitarla y otra para compartir su enlace.
 */
export function ContactSocialWall() {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const { showToast } = useToast();
  const prefersReduced = useReducedMotion();
  const [sharedId, setSharedId] = useState<SocialNetworkItem['id'] | null>(null);

  const handleShare = async (soc: SocialNetworkItem) => {
    playCue('tap');
    const shareData = {
      title: `ByralVJ · ${soc.name}`,
      text: t(`Sigue a ByralVJ en ${soc.name}`, `Follow ByralVJ on ${soc.name}`),
      url: soc.url,
    };

    const markShared = () => {
      setSharedId(soc.id);
      showToast(t('Enlace copiado', 'Link copied'), soc.url, 'success');
      window.setTimeout(() => setSharedId((curr) => (curr === soc.id ? null : curr)), 2200);
    };

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(soc.url);
      markShared();
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return;
      try {
        await navigator.clipboard.writeText(soc.url);
        markShared();
      } catch {
        showToast(t('No se pudo compartir', 'Could not share'), soc.url);
      }
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-[var(--violet)]">
          {t('Canales y redes oficiales', 'Official social channels')}
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          {t('Presencia directa en seis redes', 'Direct presence across 6 platforms')}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {BYRAL_SOCIALS.map((soc, idx) => {
          const isShared = sharedId === soc.id;
          return (
            <motion.div
              key={soc.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={prefersReduced ? undefined : { y: -3 }}
              transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)]/80 hover:border-[var(--violet)]/55 hover:bg-[var(--surface)] p-3.5 transition-colors flex flex-col justify-between gap-3"
            >
              {/* Línea de acento superior al hacer hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[var(--violet)]"
              />

              <div className="min-w-0 space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex shrink-0 items-center justify-center w-8 h-8 rounded-[7px] border border-[var(--border)] bg-[var(--bg-inset)] text-[var(--text)] group-hover:border-[var(--violet)]/45 group-hover:text-[var(--violet)] transition-all duration-200 group-hover:scale-105">
                    <SocialBrandIcon id={soc.id} className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display font-medium text-sm text-[var(--text)] group-hover:text-[var(--violet)] transition-colors truncate">
                      {soc.name}
                    </span>
                    <span className="block font-mono text-[11px] text-[var(--text-2)] truncate">{soc.handle}</span>
                  </div>
                </div>
                <p className="text-[10.5px] text-[var(--text-muted)] leading-snug">
                  {locale === 'es' ? soc.noteEs : soc.noteEn}
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <a
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playCue('tap')}
                  onMouseEnter={() => playCue('hover')}
                  aria-label={t(`Ir a ${soc.name} (abre en una pestaña nueva)`, `Go to ${soc.name} (opens in a new tab)`)}
                  className="inline-flex items-center justify-between gap-2 min-h-9 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] px-2.5 py-1.5 text-[11.5px] font-medium text-[var(--text)] hover:border-[var(--violet)]/60 hover:bg-[var(--violet)]/10 hover:text-[var(--violet)] transition-all duration-200"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <SocialBrandIcon id={soc.id} className="w-3.5 h-3.5" />
                    <span>{t('Ir a', 'Go to')} {soc.name}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleShare(soc)}
                  aria-label={
                    isShared
                      ? t(`Enlace de ${soc.name} copiado`, `${soc.name} link copied`)
                      : t(`Compartir perfil de ${soc.name}`, `Share ${soc.name} profile`)
                  }
                  className={`inline-flex items-center justify-center gap-2 min-h-9 rounded-[8px] border px-2.5 py-1.5 text-[11.5px] font-medium transition-all duration-200 cursor-pointer ${
                    isShared
                      ? 'border-[var(--violet)]/60 bg-[var(--violet)]/10 text-[var(--violet)]'
                      : 'border-[var(--border)] text-[var(--text-2)] hover:border-[var(--violet)]/50 hover:text-[var(--violet)] hover:bg-[var(--violet)]/[0.06]'
                  }`}
                >
                  {isShared ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{isShared ? t('Copiado', 'Copied') : t('Compartir', 'Share')}</span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
