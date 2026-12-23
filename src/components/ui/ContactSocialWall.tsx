import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import React from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';

export interface SocialNetworkItem {
  id: 'github' | 'twitter' | 'instagram' | 'facebook' | 'tiktok';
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
    handle: '@byral-studio',
    url: 'https://github.com/byral-studio',
    noteEs: 'Código e investigación',
    noteEn: 'Code & research',
  },
  {
    id: 'twitter',
    name: 'X / Twitter',
    handle: '@byral_io',
    url: 'https://x.com/byral_io',
    noteEs: 'Notas en vivo',
    noteEn: 'Live dispatches',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@byral.studio',
    url: 'https://instagram.com/byral.studio',
    noteEs: 'Proceso visual',
    noteEn: 'Visual process',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: '/byralstudio',
    url: 'https://facebook.com/byralstudio',
    noteEs: 'Comunidad local',
    noteEn: 'Local community',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@byral.studio',
    url: 'https://tiktok.com/@byral.studio',
    noteEs: 'Avances en video',
    noteEn: 'Short motion clips',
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
  }
}

/**
 * Muro arquitectónico de redes sociales en cabecera de Contacto:
 * - GitHub, X/Twitter, Instagram, Facebook y TikTok visibles desde el primer vistazo.
 * - Micro-elevación y haz violeta deslizante al interactuar sin encerrar con cápsulas saturadas.
 */
export function ContactSocialWall() {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-[var(--violet)]">
          {t('Canales y redes oficiales', 'Official social channels')}
        </span>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          {t('Presencia directa en cinco redes', 'Direct presence across 5 platforms')}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {BYRAL_SOCIALS.map((soc, idx) => (
          <motion.a
            key={soc.id}
            href={soc.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playCue('tap')}
            onMouseEnter={() => playCue('hover')}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={prefersReduced ? undefined : { y: -3 }}
            transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="group relative overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)]/80 hover:border-[var(--violet)]/65 hover:bg-[var(--surface)] p-3.5 transition-colors flex flex-col justify-between gap-4"
          >
            {/* Línea de acento superior al hacer hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[var(--violet)]"
            />

            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-[7px] border border-[var(--border)] bg-[var(--bg-inset)] text-[var(--text)] group-hover:border-[var(--violet)]/45 group-hover:text-[var(--violet)] transition-all duration-200 group-hover:scale-105">
                <SocialBrandIcon id={soc.id} className="w-4 h-4" />
              </span>

              <ArrowUpRight
                className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--violet)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center justify-between gap-1">
                <span className="font-display font-medium text-sm text-[var(--text)] group-hover:text-[var(--violet)] transition-colors truncate">
                  {soc.name}
                </span>
              </div>
              <p className="font-mono text-[11px] text-[var(--text-2)] truncate">{soc.handle}</p>
              <p className="text-[10.5px] text-[var(--text-muted)] truncate">
                {locale === 'es' ? soc.noteEs : soc.noteEn}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
