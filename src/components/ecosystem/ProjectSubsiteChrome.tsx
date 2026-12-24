import { ArrowRight, ArrowUpRight, Globe, Instagram, MessageCircle, RefreshCw, Youtube } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  ECOSYSTEM_PROJECTS,
  ROADMAP_MILESTONES,
  type EcosystemItem,
  type ProjectSocialPlatform,
} from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { Button } from '../ui/Button';
import { PRECISION_EASE, Reveal } from '../ui/Reveal';
import { StatusBadge } from '../ui/StatusBadge';

function GithubMark({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function XBrandMark({ className = 'w-3 h-3' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function TikTokMark({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2 6.34 6.34 0 009.49 21.5a6.34 6.34 0 006.34-6.34V8.76a8.26 8.26 0 004.76 1.5v-3.4a4.85 4.85 0 01-1-.17z" />
    </svg>
  );
}

function FacebookMark({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.96c-.28-.04-1.23-.12-2.34-.12-2.31 0-3.9 1.41-3.9 4v2.16H7.7v3h2.66v8h3.14z" />
    </svg>
  );
}

function SubsiteSocialIcon({ platform }: { platform: ProjectSocialPlatform }) {
  if (platform === 'x') return <XBrandMark className="w-3.5 h-3.5" />;
  if (platform === 'instagram') return <Instagram className="w-3.5 h-3.5" aria-hidden="true" />;
  if (platform === 'youtube') return <Youtube className="w-3.5 h-3.5" aria-hidden="true" />;
  if (platform === 'tiktok') return <TikTokMark className="w-3.5 h-3.5" />;
  if (platform === 'facebook') return <FacebookMark className="w-3.5 h-3.5" />;
  return <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />;
}

/**
 * Barra superior unificada de mini-sitio para cada iniciativa (nexo.byralvj.com, byle-lang.org, byos.byralvj.com):
 * conecta rápidamente los 3 proyectos + acceso a repositorio y canales sin saturar el flujo.
 */
export function ProjectSubsiteNav({ activeId }: { activeId: EcosystemItem['id'] }) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const project = ECOSYSTEM_PROJECTS.find((p) => p.id === activeId) ?? ECOSYSTEM_PROJECTS[0];

  return (
    <div className="mb-8 sm:mb-10 pb-3.5 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3 sm:gap-5">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text)] whitespace-nowrap shrink-0">
          <Globe className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
          <span>{project.websiteLabel}</span>
        </span>

        <span className="hidden sm:inline text-[var(--border-strong)]" aria-hidden="true">
          |
        </span>

        <nav aria-label={t('Cambiar de proyecto en ByralVJ', 'Switch ByralVJ initiative')} className="flex items-center gap-1 sm:gap-2">
          {ECOSYSTEM_PROJECTS.map((item, idx) => {
            const current = item.id === activeId;
            return (
              <Link
                key={item.id}
                to={item.route}
                onClick={() => playCue('tap')}
                aria-current={current ? 'page' : undefined}
                className={`px-2.5 py-1 rounded-[7px] font-mono text-[11px] transition-colors whitespace-nowrap shrink-0 ${
                  current
                    ? 'bg-[var(--violet)]/12 text-[var(--violet)] font-medium'
                    : 'text-[var(--text-2)] hover:text-[var(--text)]'
                }`}
              >
                0{idx + 1} · {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playCue('tap')}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--violet)]/50 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--text)] transition-colors whitespace-nowrap shrink-0"
        >
          <GithubMark className="w-3.5 h-3.5" />
          <span>{project.githubRepo}</span>
          <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
        </a>

        {project.socials[0] && (
          <a
            href={project.socials[0].url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playCue('tap')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--violet)]/50 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--violet)] transition-colors whitespace-nowrap shrink-0"
          >
            <SubsiteSocialIcon platform={project.socials[0].platform} />
            <span>{project.socials[0].handle}</span>
            <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

/**
 * Galería fotográfica cinemática para cada proyecto + ficha técnica estructurada (`techSpecs`).
 */
export function ProjectHeroGallery({ project }: { project: EcosystemItem }) {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [frameIdx, setFrameIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const frame = project.gallery[frameIdx % project.gallery.length];
  const nextFrame = project.gallery[(frameIdx + 1) % project.gallery.length];

  useEffect(() => {
    if (paused || prefersReduced || project.gallery.length <= 1) return;
    const id = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % project.gallery.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused, prefersReduced, project.gallery.length]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--pmx', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--pmy', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="py-10 sm:py-12 border-b border-[var(--border)] space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        {/* Escenario fotográfico principal */}
        <div
          ref={cardRef}
          data-cursor="photo"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onPointerMove={handlePointerMove}
          className="lg:col-span-8 group relative aspect-[16/9.5] overflow-hidden rounded-[16px] sm:rounded-[20px] bg-[var(--bg-inset)] ring-1 ring-black/[0.06] dark:ring-white/[0.08] shadow-[0_24px_60px_-24px_rgba(15,17,23,0.3)] dark:shadow-[0_28px_72px_-24px_rgba(0,0,0,0.88)]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={frame.src}
              initial={prefersReduced ? false : { opacity: 0.25, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0.2 }}
              transition={{ duration: 0.48, ease: PRECISION_EASE }}
              className="w-full h-full"
            >
              <img
                src={frame.src}
                loading="lazy"
                decoding="async"
                alt={locale === 'es' ? frame.altEs : frame.altEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
              />
            </motion.div>
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-screen"
            style={{
              background:
                'radial-gradient(360px circle at var(--pmx, 50%) var(--pmy, 50%), rgba(169, 157, 255, 0.2), transparent 65%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/18 to-black/15"
          />

          <div className="absolute top-3.5 right-4 z-10 flex items-center gap-1.5">
            {project.gallery.map((g, idx) => {
              const selected = idx === frameIdx;
              return (
                <button
                  key={g.src}
                  type="button"
                  onClick={() => {
                    playCue('tap');
                    setFrameIdx(idx);
                  }}
                  aria-label={locale === 'es' ? g.captionEs : g.captionEn}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    selected ? 'w-7 bg-white/35' : 'w-2 bg-white/45 hover:bg-white/85'
                  }`}
                >
                  {selected && (
                    <span className="absolute inset-0 rounded-full bg-white" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-4">
            <div className="space-y-0.5 min-w-0">
              <span className="block font-mono text-[10.5px] text-white/70 tabular-nums">
                0{frameIdx + 1} / 0{project.gallery.length} · {project.layer[locale]}
              </span>
              <p className="text-sm sm:text-base font-medium text-white truncate">
                {locale === 'es' ? frame.captionEs : frame.captionEn}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                playCue('switch');
                setFrameIdx((prev) => (prev + 1) % project.gallery.length);
              }}
              aria-label={
                locale === 'es'
                  ? `Siguiente escena: ${nextFrame.captionEs}`
                  : `Next frame: ${nextFrame.captionEn}`
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-black/55 hover:bg-[var(--violet)] border border-white/20 text-[11px] font-mono text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RefreshCw className="w-3 h-3" aria-hidden="true" />
              <span>{t('Cambiar escena', 'Next view')}</span>
            </button>
          </div>
        </div>

        {/* Columna derecha: Ficha técnica + Canales */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[var(--border)] pt-6 lg:pt-0 lg:pl-8">
          <div className="space-y-4">
            <p className="font-mono text-xs text-[var(--violet)]">
              {t('Ficha arquitectónica', 'Architectural brief')}
            </p>
            <p className="text-sm text-[var(--text-body)] leading-relaxed">
              {project.detail[locale]}
            </p>
          </div>

          <dl className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {project.techSpecs[locale].map((spec) => (
              <div key={spec.label} className="py-3 flex items-baseline justify-between gap-4">
                <dt className="font-mono text-[11px] text-[var(--text-muted)]">{spec.label}</dt>
                <dd className="text-sm font-medium text-[var(--text)] text-right">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-2">
            {project.socials.map((soc) => (
              <a
                key={soc.url}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playCue('tap')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--violet)]/45 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--violet)] transition-colors whitespace-nowrap shrink-0"
              >
                <SubsiteSocialIcon platform={soc.platform} />
                <span>{soc.handle}</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Pie común de sub-sitio: hitos reales filtrados para el proyecto, vínculo al ensayo editorial
 * y llamada directa al contacto temático.
 */
export function ProjectRoadmapAndJournal({
  project,
  essayRoute,
  essayTitle,
}: {
  project: EcosystemItem;
  essayRoute: string;
  essayTitle: string;
}) {
  const { locale, t } = useI18n();
  const milestones = ROADMAP_MILESTONES.filter((m) => m.projectId === project.id);

  return (
    <Reveal y={14}>
      <section className="pt-12 sm:pt-14 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs text-[var(--violet)]">
              {t(`Hoja de ruta · ${project.name}`, `Roadmap · ${project.name}`)}
            </p>
            <h2 className="font-display font-semibold text-2xl text-[var(--text)] mt-1">
              {t('Etapas reales y próximos hitos', 'Real stage and upcoming milestones')}
            </h2>
          </div>
          <StatusBadge status={project.status} />
        </div>

        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {milestones.map((item, idx) => (
            <div key={item.id} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline">
              <div className="md:col-span-3 flex items-center gap-2.5 font-mono text-xs">
                <span className="text-[var(--violet)] tabular-nums">0{idx + 1}</span>
                <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
                <span className="text-[var(--text-muted)]">{item.phaseLabel[locale]}</span>
              </div>
              <div className="md:col-span-6 space-y-1">
                <h3 className="font-display font-medium text-base text-[var(--text)]">
                  {item.title[locale]}
                </h3>
                <p className="text-sm text-[var(--text-2)] leading-relaxed">{item.detail[locale]}</p>
              </div>
              <div className="md:col-span-3 md:text-right font-mono text-[11px] text-[var(--violet)]">
                {item.gate[locale]}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pt-2">
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              {t('Lectura recomendada en Journal', 'Recommended essay in Journal')}
            </p>
            <Link
              to={essayRoute}
              className="group inline-flex items-center gap-2 font-display font-medium text-base text-[var(--text)] hover:text-[var(--violet)] transition-colors"
            >
              <span>{essayTitle}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button variant="secondary" to="/ecosystem">
              <span>{t('Volver al ecosistema', 'Back to ecosystem')}</span>
            </Button>
            <Button variant="primary" to={`/contact?topic=${project.id}`}>
              <span>{t(`Escribir sobre ${project.name}`, `Write about ${project.name}`)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
