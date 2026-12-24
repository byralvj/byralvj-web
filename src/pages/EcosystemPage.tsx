import { ArrowRight, ArrowUpRight, Globe, Instagram, Maximize2, MessageCircle, Youtube } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { EcosystemLayerDiagram2D } from '../components/ui/ArchitecturalSvgObjects';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/ui/Primitives';
import { ProductDetailModal, type ProductModalId } from '../components/ui/ProductDetailModal';
import { DEFAULT_VIEWPORT, PRECISION_EASE } from '../components/ui/Reveal';
import { ScrambleText } from '../components/ui/ScrambleText';
import { StatusBadge } from '../components/ui/StatusBadge';
import {
  ECOSYSTEM_PROJECTS,
  type EcosystemItem,
  type ProjectSocialPlatform,
  type ProjectStatus,
} from '../content/site';
import { useI18n } from '../lib/i18n';
import { Link } from '../lib/router';
import { useSound } from '../lib/sound';

function GithubMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function XBrandMark({ className = 'w-3.5 h-3.5' }: { className?: string }) {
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

function SocialChannelIcon({ platform }: { platform: ProjectSocialPlatform }) {
  if (platform === 'x') return <XBrandMark className="w-3.5 h-3.5" />;
  if (platform === 'instagram') return <Instagram className="w-3.5 h-3.5" aria-hidden="true" />;
  if (platform === 'youtube') return <Youtube className="w-3.5 h-3.5" aria-hidden="true" />;
  if (platform === 'tiktok') return <TikTokMark className="w-3.5 h-3.5" />;
  if (platform === 'facebook') return <FacebookMark className="w-3.5 h-3.5" />;
  return <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />;
}

/**
 * Indicador cinético calibrado para el estado real de cada proyecto (sin adornos artificiales).
 */
function AnimatedStageCue({ status }: { status: ProjectStatus }) {
  const prefersReduced = useReducedMotion();

  if (status === 'development') {
    return (
      <span className="relative inline-flex items-center justify-center w-5 h-5 shrink-0" aria-hidden="true">
        {!prefersReduced && (
          <motion.span
            animate={{ scale: [0.8, 1.55], opacity: [0.65, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full border border-[var(--violet)]"
          />
        )}
        <span className="w-2 h-2 rounded-full bg-[var(--violet)]" />
      </span>
    );
  }

  if (status === 'research') {
    return (
      <span className="relative inline-flex items-end gap-[2px] h-4 w-5 justify-center shrink-0" aria-hidden="true">
        {[0.5, 1, 0.7].map((h, i) => (
          <motion.span
            key={i}
            className="w-[2px] rounded-full bg-[var(--violet)]"
            animate={
              prefersReduced
                ? { height: `${h * 12}px` }
                : { height: [`${h * 5}px`, `${h * 14}px`, `${h * 5}px`] }
            }
            transition={{ duration: 1.1 + i * 0.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }}
          />
        ))}
      </span>
    );
  }

  return (
    <motion.span
      aria-hidden="true"
      animate={prefersReduced ? undefined : { rotate: 360 }}
      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      className="inline-flex items-center justify-center w-5 h-5 shrink-0"
    >
      <svg viewBox="0 0 20 20" className="w-4 h-4 text-[var(--violet)]" fill="none">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="3 3" strokeWidth="1.2" />
        <circle cx="10" cy="10" r="2.2" fill="currentColor" />
      </svg>
    </motion.span>
  );
}

/**
 * Exhibición fotográfica abierta de múltiples capas (sin marcos rígidos tipo "carta").
 * Combina imagen principal, detalle flotante superpuesto con paralaje y selector rápido de tomas.
 */
function ProjectVisualExhibition({
  project,
  locale,
  activeFrame,
  onSelectFrame,
  onOpenModal,
  flipped = false,
}: {
  project: EcosystemItem;
  locale: 'es' | 'en';
  activeFrame: number;
  onSelectFrame: (idx: number) => void;
  onOpenModal: () => void;
  flipped?: boolean;
}) {
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const total = project.gallery.length;
  const primary = project.gallery[activeFrame % total];
  const secondary = project.gallery[(activeFrame + 1) % total];

  return (
    <div className="relative group/exhibit pb-7 sm:pb-10">
      {/* Imagen principal sin encierro de tarjeta */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[var(--bg-inset)] shadow-[0_24px_60px_-24px_rgba(15,17,23,0.22)] dark:shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)]">
        <AnimatePresence mode="wait">
          <motion.img
            key={primary.src}
            src={primary.src}
            alt={locale === 'es' ? primary.altEs : primary.altEn}
            referrerPolicy="no-referrer"
            initial={prefersReduced ? false : { opacity: 0.2, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0.2 }}
            transition={{ duration: 0.4, ease: PRECISION_EASE }}
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/exhibit:scale-[1.03]"
          />
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/10"
        />

        {/* Barra superior de estado animado */}
        <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-[8px] bg-black/55 backdrop-blur-md px-2.5 py-1.5 border border-white/12 text-white">
            <AnimatedStageCue status={project.status} />
            <span className="font-mono text-[11px]">{project.layer[locale]}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              playCue('tap');
              onOpenModal();
            }}
            aria-label={locale === 'es' ? `Abrir vista rápida de ${project.name}` : `Open quick brief for ${project.name}`}
            className="inline-flex items-center gap-1.5 rounded-[8px] bg-black/55 hover:bg-black/75 backdrop-blur-md px-2.5 py-1.5 border border-white/15 font-mono text-[11px] text-white/90 hover:text-white transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3 h-3 text-[#B5A7FF]" aria-hidden="true" />
            <span className="hidden sm:inline">{locale === 'es' ? 'Ficha' : 'Brief'}</span>
          </button>
        </div>

        {/* Pie fotográfico y selector de tomas */}
        <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-4">
          <div className="space-y-0.5 max-w-[60%]">
            <span className="block font-mono text-[10px] text-[#B5A7FF]">
              0{(activeFrame % total) + 1} / 0{total}
            </span>
            <p className="text-xs sm:text-[13px] font-medium text-white line-clamp-1">
              {locale === 'es' ? primary.captionEs : primary.captionEn}
            </p>
          </div>
        </div>
      </div>

      {/* Segunda fotografía flotante superpuesta (clic para rotar la galería) */}
      <motion.button
        type="button"
        whileHover={prefersReduced ? undefined : { y: -4, scale: 1.02 }}
        transition={{ duration: 0.25, ease: PRECISION_EASE }}
        onClick={() => {
          playCue('tap');
          onSelectFrame((activeFrame + 1) % total);
        }}
        aria-label={
          locale === 'es'
            ? `Cambiar a toma siguiente de ${project.name}`
            : `Switch to next showcase frame for ${project.name}`
        }
        className={`hidden sm:block absolute bottom-0 ${
          flipped ? 'left-4 sm:left-6' : 'right-4 sm:right-6'
        } w-[44%] max-w-[235px] aspect-[16/10] overflow-hidden rounded-[12px] border border-white/25 dark:border-white/15 bg-[#090B10] shadow-[0_20px_48px_-12px_rgba(0,0,0,0.68)] cursor-pointer group/sub text-left`}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={secondary.src}
            src={secondary.src}
            alt={locale === 'es' ? secondary.altEs : secondary.altEn}
            referrerPolicy="no-referrer"
            initial={prefersReduced ? false : { opacity: 0.3 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0.3 }}
            transition={{ duration: 0.28 }}
            className="w-full h-full object-cover opacity-90 group-hover/sub:opacity-100 group-hover/sub:scale-[1.06] transition-all duration-500"
          />
        </AnimatePresence>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
        <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[10px] text-white/95">
          <span className="truncate">{locale === 'es' ? secondary.captionEs : secondary.captionEn}</span>
          <ArrowUpRight className="w-3 h-3 shrink-0 text-[#B5A7FF]" aria-hidden="true" />
        </div>
      </motion.button>

      {/* Tira rápida inferior en móvil o accesibilidad directa */}
      <div className="mt-3 flex items-center gap-2">
        {project.gallery.map((frame, i) => {
          const isCurrent = activeFrame % total === i;
          return (
            <button
              key={frame.src}
              type="button"
              onClick={() => {
                playCue('tap');
                onSelectFrame(i);
              }}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                isCurrent ? 'w-7 bg-[var(--violet)]' : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--violet)]/55'
              }`}
              aria-label={locale === 'es' ? frame.captionEs : frame.captionEn}
            />
          );
        })}
      </div>
    </div>
  );
}

/**
 * Fila reutilizable de enlaces del proyecto:
 * Página dedicada + Repositorio GitHub + Redes sociales oficiales.
 */
function ProjectChannelLinks({
  project,
  locale,
  t,
}: {
  project: EcosystemItem;
  locale: 'es' | 'en';
  t: <T>(es: T, en: T) => T;
}) {
  const { playCue } = useSound();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="primary" size="md" to={project.route}>
          <span>{t(`Explorar ${project.name}`, `Explore ${project.name}`)}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playCue('tap')}
          className="group inline-flex items-center gap-2 rounded-[9px] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--violet)]/60 px-3.5 py-2 text-xs font-mono text-[var(--text)] transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
        >
          <GithubMark className="w-4 h-4 text-[var(--text-2)] group-hover:text-[var(--violet)] transition-colors" />
          <span>{project.githubRepo}</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--violet)] transition-colors" aria-hidden="true" />
        </a>
      </div>

      {/* Canales web y redes sociales */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <Link
          to={project.route}
          onClick={() => playCue('tap')}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--violet)] transition-colors pr-2 border-r border-[var(--border)]"
        >
          <Globe className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
          <span>{project.websiteLabel}</span>
        </Link>

        {project.socials.map((social) => (
          <a
            key={social.url}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playCue('tap')}
            aria-label={`${project.name} en ${social.label}`}
            className="group inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--border)]/80 bg-[var(--bg-elevated)]/65 hover:border-[var(--violet)]/55 hover:bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--text)] transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <span className="text-[var(--text-muted)] group-hover:text-[var(--violet)] transition-colors">
              <SocialChannelIcon platform={social.platform} />
            </span>
            <span>{social.handle}</span>
          </a>
        ))}

        <span className="font-mono text-[10.5px] text-[var(--text-muted)] ml-auto hidden sm:inline">
          {locale === 'es' ? 'Canales del proyecto' : 'Project channels'}
        </span>
      </div>
    </div>
  );
}

export function EcosystemPage() {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const [heroProjectId, setHeroProjectId] = useState<'nexo' | 'byle' | 'byos'>('nexo');
  const [heroFrameByProject, setHeroFrameByProject] = useState<Record<string, number>>({
    nexo: 0,
    byle: 0,
    byos: 0,
  });
  const [bandFrames, setBandFrames] = useState<Record<string, number>>({
    nexo: 0,
    byle: 0,
    byos: 0,
  });
  const [modalProjectId, setModalProjectId] = useState<ProductModalId | null>(null);

  const heroProject =
    ECOSYSTEM_PROJECTS.find((p) => p.id === heroProjectId) ?? ECOSYSTEM_PROJECTS[0];

  const scrollToProjectBand = (id: string) => {
    playCue('tap');
    document.getElementById(`ecosystem-band-${id}`)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* FLAGSHIP INTERACTIVE HERO STAGE — El selector del ecosistema y la exhibición principal viven directo en el Hero */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 byral-violet-glow opacity-75"
        />

        <div className="relative z-10 max-w-[1260px] mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
          <Breadcrumbs />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-2">
            {/* Izquierda: Titular, selector vivo de proyectos del Hero y canales inmediatos */}
            <div className="lg:col-span-5 space-y-7">
              <div className="space-y-3.5">
                <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--violet)]">
                  <ScrambleText
                    text={t('Ecosistema ByralVJ · 03 frentes', 'ByralVJ Ecosystem · 03 tracks')}
                    mode="scramble"
                    trigger="mount"
                    duration={420}
                  />
                </div>
                <h1 className="font-display font-semibold text-3xl sm:text-5xl lg:text-[50px] leading-[1.04] tracking-[-0.035em] text-balance">
                  <ScrambleText
                    text={t(
                      'Cada proyecto con entidad propia, unidos por un criterio.',
                      'Each project with its own identity, unified by one craft.'
                    )}
                    mode="typewriter"
                    trigger="mount"
                    delay={40}
                    duration={640}
                    textClassName="byral-text-metallic"
                  />
                </h1>
                <p className="text-sm sm:text-base text-[var(--text-2)] leading-relaxed max-w-[44ch]">
                  {t(
                    'Explora aquí la visión resumida, el estado real de desarrollo y los canales oficiales de cada iniciativa antes de visitar su espacio dedicado.',
                    'Explore each initiative’s concise overview, real development stage, and official channels before jumping into its dedicated space.'
                  )}
                </p>
              </div>

              {/* Selector interactivo sin cajas pesadas — riel animado entre NEXO, byle y BYOS */}
              <div
                role="tablist"
                aria-label={t('Seleccionar proyecto destacado', 'Select featured project')}
                className="divide-y divide-[var(--border)]/75 border-t border-b border-[var(--border)]"
              >
                {ECOSYSTEM_PROJECTS.map((proj, idx) => {
                  const isCurrent = heroProjectId === proj.id;
                  return (
                    <div
                      key={proj.id}
                      className={`relative transition-colors ${
                        isCurrent ? 'bg-[var(--violet)]/[0.045]' : 'hover:bg-[var(--bg-elevated)]/45'
                      }`}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId="eco-hero-rail"
                          transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                          aria-hidden="true"
                          className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2.5px] bg-[var(--violet)]"
                        />
                      )}
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        onClick={() => {
                          playCue('tap');
                          setHeroProjectId(proj.id);
                        }}
                        onMouseEnter={() => {
                          if (heroProjectId !== proj.id) {
                            playCue('hover');
                            setHeroProjectId(proj.id);
                          }
                        }}
                        className="w-full text-left px-3.5 py-3.5 flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className={`font-mono text-xs tabular-nums ${isCurrent ? 'text-[var(--violet)] font-medium' : 'text-[var(--text-muted)]'}`}>
                            0{idx + 1}
                          </span>
                          <div className="min-w-0">
                            <span className={`font-display font-semibold text-base block leading-tight ${isCurrent ? 'text-[var(--text)]' : 'text-[var(--text-2)]'}`}>
                              {proj.name}
                            </span>
                            <span className="text-xs text-[var(--text-muted)] line-clamp-1">
                              {proj.tagline[locale]}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <StatusBadge status={proj.status} compact />
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Resumen activo + acceso rápido a su banda y enlaces */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={heroProject.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: PRECISION_EASE }}
                  className="space-y-4"
                >
                  <ProjectChannelLinks project={heroProject} locale={locale} t={t} />
                  <button
                    type="button"
                    onClick={() => scrollToProjectBand(heroProject.id)}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--violet)] transition-colors cursor-pointer"
                  >
                    <span>{t(`Ver exhibición completa de ${heroProject.name}`, `Jump to ${heroProject.name} showcase`)}</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Derecha: Exhibición visual multi-imagen en vivo directamente dentro del Hero */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={heroProject.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: PRECISION_EASE }}
                >
                  <ProjectVisualExhibition
                    project={heroProject}
                    locale={locale}
                    activeFrame={heroFrameByProject[heroProject.id] ?? 0}
                    onSelectFrame={(nextIdx) =>
                      setHeroFrameByProject((prev) => ({ ...prev, [heroProject.id]: nextIdx }))
                    }
                    onOpenModal={() => setModalProjectId(heroProject.id)}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* DIAGRAMA ARQUITECTÓNICO 2D INTERACTIVO — Planos conectados del stack */}
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 pt-10 sm:pt-12 pb-2">
        <EcosystemLayerDiagram2D
          activeId={heroProjectId}
          onSelectId={setHeroProjectId}
        />
      </div>

      {/* EXHIBICIONES EDITORIALES ALTERNADAS — Presentación abierta sin cajas repetitivas */}
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 divide-y divide-[var(--border)]">
        {ECOSYSTEM_PROJECTS.map((proj, idx) => {
          const isFlipped = idx % 2 === 1;
          const activeBandFrame = bandFrames[proj.id] ?? 0;

          return (
            <motion.section
              key={proj.id}
              id={`ecosystem-band-${proj.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={DEFAULT_VIEWPORT}
              transition={{ duration: 0.5, ease: PRECISION_EASE }}
              className="scroll-mt-20 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              {/* Columna Visual Multi-Imagen */}
              <div className={`lg:col-span-6 ${isFlipped ? 'lg:order-2' : 'lg:order-1'}`}>
                <ProjectVisualExhibition
                  project={proj}
                  locale={locale}
                  flipped={isFlipped}
                  activeFrame={activeBandFrame}
                  onSelectFrame={(nextIdx) =>
                    setBandFrames((prev) => ({ ...prev, [proj.id]: nextIdx }))
                  }
                  onOpenModal={() => setModalProjectId(proj.id)}
                />
              </div>

              {/* Columna Narrativa Abierta + Estado Animado + Repositorio & Redes */}
              <div className={`lg:col-span-6 space-y-6 ${isFlipped ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]/75">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[var(--violet)] tabular-nums">0{idx + 1}</span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">{proj.layer[locale]}</span>
                  </div>

                  <div className="inline-flex items-center gap-2">
                    <AnimatedStageCue status={proj.status} />
                    <StatusBadge status={proj.status} />
                  </div>
                </div>

                <div className="space-y-3">
                  <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-[-0.03em] text-[var(--text)]">
                    {proj.name}
                  </h2>
                  <p className="text-base sm:text-lg font-medium text-[var(--text)] leading-snug">
                    {proj.tagline[locale]}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[var(--text-2)] leading-relaxed max-w-[54ch]">
                    {proj.summary[locale]} {proj.detail[locale]}
                  </p>
                </div>

                {/* Mini galería seleccionable de vistas de este proyecto */}
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  {proj.gallery.map((frame, frameIdx) => {
                    const active = activeBandFrame % proj.gallery.length === frameIdx;
                    return (
                      <button
                        key={frame.src}
                        type="button"
                        onClick={() => {
                          playCue('tap');
                          setBandFrames((prev) => ({ ...prev, [proj.id]: frameIdx }));
                        }}
                        className={`group/thumb relative aspect-[16/10] overflow-hidden rounded-[9px] border transition-all cursor-pointer ${
                          active
                            ? 'border-[var(--violet)] ring-1 ring-[var(--violet)]/40'
                            : 'border-[var(--border)] opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={frame.src}
                loading="lazy"
                decoding="async"
                          alt={locale === 'es' ? frame.altEs : frame.altEn}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                        />
                        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <span className="absolute bottom-1 left-2 font-mono text-[9.5px] text-white/95">
                          0{frameIdx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-[var(--border)]/75">
                  <ProjectChannelLinks project={proj} locale={locale} t={t} />
                </div>
              </div>
            </motion.section>
          );
        })}
      </div>

      {/* Cierre sobrio hacia arquitectura técnica */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-elevated)]/65">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-mono text-xs text-[var(--violet)]">
              {t('Interconexión técnica', 'Technical interconnection')}
            </p>
            <h2 className="font-display font-semibold text-2xl text-[var(--text)]">
              {t(
                '¿Quieres ver cómo se comunican estas capas por dentro?',
                'Want to see how these three layers interconnect under the hood?'
              )}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button variant="primary" to="/technology">
              <span>{t('Explorar Tecnología', 'Explore Technology')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button variant="secondary" to="/contact">
              <span>{t('Contactar', 'Contact')}</span>
            </Button>
          </div>
        </div>
      </section>

      <ProductDetailModal
        projectId={modalProjectId}
        onClose={() => setModalProjectId(null)}
        onSelectProject={setModalProjectId}
      />
    </div>
  );
}
