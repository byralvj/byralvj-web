import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Instagram,
  MessageCircle,
  X,
  Youtube,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ECOSYSTEM_PROJECTS, STATUS_LABELS, type ProjectSocialPlatform } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { ByleMockup } from '../mockups/ByleMockup';
import { ByosSpatialMockup } from '../mockups/ByosSpatialMockup';
import { Button } from './Button';
import { PRECISION_EASE } from './Reveal';
import { StatusBadge } from './StatusBadge';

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

function ModalSocialIcon({ platform }: { platform: ProjectSocialPlatform }) {
  if (platform === 'x') return <XBrandMark className="w-3 h-3" />;
  if (platform === 'instagram') return <Instagram className="w-3.5 h-3.5" aria-hidden="true" />;
  if (platform === 'youtube') return <Youtube className="w-3.5 h-3.5" aria-hidden="true" />;
  if (platform === 'tiktok') return <TikTokMark className="w-3.5 h-3.5" />;
  if (platform === 'facebook') return <FacebookMark className="w-3.5 h-3.5" />;
  return <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />;
}

export type ProductModalId = 'nexo' | 'byle' | 'byos';

interface ProductDetailModalProps {
  projectId: ProductModalId | null;
  onClose: () => void;
  onSelectProject?: (id: ProductModalId) => void;
}

interface TechnicalSpec {
  label: { es: string; en: string };
  value: { es: string; en: string };
}

interface BriefContent {
  specs: TechnicalSpec[];
  pillars: { es: string[]; en: string[] };
}

const BRIEF_SPECS: Record<ProductModalId, BriefContent> = {
  nexo: {
    specs: [
      { label: { es: 'Etapa', en: 'Stage' }, value: { es: 'En desarrollo activo', en: 'Active development' } },
      { label: { es: 'Enfoque', en: 'Focus' }, value: { es: 'Consumer + Business', en: 'Consumer + Business' } },
      { label: { es: 'Base', en: 'Core' }, value: { es: 'Mapa Vivo (concepto)', en: 'Living Map (concept)' } },
      { label: { es: 'Origen', en: 'Origin' }, value: { es: 'Cochabamba, Bolivia', en: 'Cochabamba, Bolivia' } },
    ],
    pillars: {
      es: [
        'Dos entornos —Consumer y Business— sobre un núcleo compartido de identidad, mapas y mensajería.',
        'Pensado para conectar personas, comercios, oportunidades y espacios reales.',
        'Sin lanzamiento público ni pantallas simuladas; se presentará completo al estar listo.',
      ],
      en: [
        'Two environments —Consumer and Business— sharing identity, maps, and messaging.',
        'Designed to connect people, local businesses, opportunities, and real places.',
        'No public launch or simulated screens; revealed in full once ready.',
      ],
    },
  },
  byle: {
    specs: [
      { label: { es: 'Categoría', en: 'Category' }, value: { es: 'Lenguaje de programación', en: 'Programming language' } },
      { label: { es: 'Foco', en: 'Focus' }, value: { es: 'Sintaxis, semántica y ejecución', en: 'Syntax, semantics & runtime' } },
      { label: { es: 'Criterio', en: 'Criterion' }, value: { es: 'Pruebas reproducibles', en: 'Reproducible benchmarks' } },
      { label: { es: 'Estado', en: 'Status' }, value: { es: 'Sin compilador público', en: 'No public compiler' } },
    ],
    pillars: {
      es: [
        'Investigación de sintaxis, semántica, modelo de ejecución y herramientas.',
        'Sin afirmaciones de rendimiento o seguridad sin benchmarks verificables.',
        'Las vistas de código son ilustrativas y no representan un lenguaje finalizado.',
      ],
      en: [
        'Researching syntax, semantics, execution model, and developer tooling.',
        'No performance or safety claims made without verifiable benchmarks.',
        'Code previews are illustrative and do not represent a finished language.',
      ],
    },
  },
  byos: {
    specs: [
      { label: { es: 'Horizonte', en: 'Horizon' }, value: { es: 'Entorno computacional propio', en: 'Original OS environment' } },
      { label: { es: 'Organización', en: 'Structure' }, value: { es: 'Contexto humano y espacios', en: 'Human context & spaces' } },
      { label: { es: 'Unidad base', en: 'Primitive' }, value: { es: 'Objetos digitales con permisos', en: 'Digital objects w/ permissions' } },
      { label: { es: 'Vistas', en: 'Views' }, value: { es: '2D, 2.5D y 3D útiles', en: 'Useful 2D, 2.5D & 3D' } },
    ],
    pillars: {
      es: [
        'Cada herramienta o archivo vive como objeto digital con propiedades, permisos y acciones.',
        'Puente natural a largo plazo con hardware, sensores e interfaces materiales.',
        'Profundidad espacial utilizada solo cuando aporta claridad real.',
      ],
      en: [
        'Every tool or file lives as a digital object with clear properties, permissions, and actions.',
        'Long-term bridge to hardware, sensors, and tangible interfaces.',
        'Spatial depth used strictly when it adds real clarity.',
      ],
    },
  },
};

/**
 * Panel lateral de ficha rápida (Quick-View Sheet):
 * - No duplica la página completa del proyecto; se desliza en milisegundos desde la derecha.
 * - Incluye cambio rápido entre NEXO / BYLE / BYOS, mini-galería, especificaciones compactas
 *   y pestaña integrada para probar el prototipo (BYLE / BYOS) sin salir del Hero.
 */
export function ProductDetailModal({
  projectId,
  onClose,
  onSelectProject,
}: ProductDetailModalProps) {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [tab, setTab] = useState<'summary' | 'preview'>('summary');

  const projectIdx = projectId
    ? ECOSYSTEM_PROJECTS.findIndex((p) => p.id === projectId)
    : -1;
  const project = projectIdx >= 0 ? ECOSYSTEM_PROJECTS[projectIdx] : null;
  const prevProject =
    projectIdx >= 0
      ? ECOSYSTEM_PROJECTS[(projectIdx - 1 + ECOSYSTEM_PROJECTS.length) % ECOSYSTEM_PROJECTS.length]
      : null;
  const nextProject =
    projectIdx >= 0
      ? ECOSYSTEM_PROJECTS[(projectIdx + 1) % ECOSYSTEM_PROJECTS.length]
      : null;

  const content = project ? BRIEF_SPECS[project.id] : null;
  const stageMeta = project ? STATUS_LABELS[project.status] : null;
  const hasInteractivePreview = project ? project.id === 'byle' || project.id === 'byos' : false;

  useEffect(() => {
    setGalleryIdx(0);
    setTab('summary');
  }, [projectId]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && onSelectProject && nextProject) {
        onSelectProject(nextProject.id);
      } else if (e.key === 'ArrowLeft' && onSelectProject && prevProject) {
        onSelectProject(prevProject.id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose, onSelectProject, prevProject, nextProject]);

  const activePhoto = project
    ? project.gallery[galleryIdx % project.gallery.length]
    : null;

  const sheetTree = (
    <AnimatePresence>
      {project && content && stageMeta && activePhoto && (
        <motion.div
          key="quick-brief-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.2 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-[100] flex justify-end bg-black/48 dark:bg-black/68 backdrop-blur-[6px]"
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-brief-title"
            initial={prefersReduced ? { opacity: 1 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: prefersReduced ? 0 : 0.3, ease: PRECISION_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col w-full sm:w-[min(92vw,540px)] h-full sm:h-[calc(100%-24px)] sm:my-3 sm:mr-3 sm:rounded-[18px] bg-[var(--surface)]/98 border-l sm:border border-[var(--border-strong)]/80 shadow-[-24px_0_72px_-20px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.09)] overflow-hidden"
          >
            {/* Filo luminoso superior sutil para sensación de instrumento físico */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--violet-bright)]/65 to-transparent"
            />
            {/* Cabecera compacta con selector deslizante */}
            <div className="shrink-0 h-14 px-4 sm:px-5 border-b border-[var(--border)]/80 flex items-center justify-between gap-3 bg-[var(--bg)]/60">
              {onSelectProject ? (
                <div
                  role="tablist"
                  aria-label={t('Cambiar iniciativa', 'Switch initiative')}
                  className="inline-flex items-center gap-0.5 rounded-[8px] border border-[var(--border)]/80 bg-[var(--bg-inset)] p-0.5"
                >
                  {ECOSYSTEM_PROJECTS.map((item) => {
                    const active = item.id === project.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          if (!active) {
                            playCue('tap');
                            onSelectProject(item.id);
                          }
                        }}
                        className={`relative px-2.5 py-1 rounded-[6px] font-mono text-[11px] transition-colors cursor-pointer ${
                          active ? 'text-[var(--text)] font-medium' : 'text-[var(--text-muted)] hover:text-[var(--text-2)]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="quick-brief-switcher"
                            transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 36 }}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-[6px] bg-[var(--surface)] border border-[var(--border-strong)]/70 shadow-xs"
                          />
                        )}
                        <span className="relative z-10">{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {project.layer[locale]}
                </span>
              )}

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  playCue('tap');
                  onClose();
                }}
                aria-label={t('Cerrar ficha rápida', 'Close quick brief')}
                className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-[8px] border border-[var(--border)] hover:border-[var(--border-strong)] text-xs text-[var(--text-2)] hover:text-[var(--text)] transition-colors cursor-pointer"
              >
                <span className="font-mono text-[10px] hidden sm:inline">ESC</span>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Contenido compacto con scroll interno limpio */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              {/* Identidad */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <h2
                      id="quick-brief-title"
                      className="font-display font-semibold text-2xl tracking-[-0.03em] text-[var(--text)]"
                    >
                      {project.name}
                    </h2>
                    <StatusBadge status={project.status} compact />
                  </div>
                  <Link
                    to={project.route}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--violet)] hover:text-[var(--text)] transition-colors"
                  >
                    <Globe className="w-3 h-3" aria-hidden="true" />
                    <span>{project.websiteLabel}</span>
                  </Link>
                </div>
                <p className="text-[13.5px] text-[var(--text-2)] leading-relaxed">
                  {project.tagline[locale]}
                </p>
              </div>

              {/* Pestañas Resumen / Prototipo (solo cuando el proyecto tiene demo interactiva) */}
              {hasInteractivePreview && (
                <div className="flex items-center gap-4 border-b border-[var(--border)]/75 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => {
                      playCue('tap');
                      setTab('summary');
                    }}
                    className={`relative pb-2.5 transition-colors cursor-pointer ${
                      tab === 'summary' ? 'text-[var(--text)] font-medium' : 'text-[var(--text-muted)] hover:text-[var(--text-2)]'
                    }`}
                  >
                    {t('Resumen', 'Overview')}
                    {tab === 'summary' && (
                      <motion.span
                        layoutId="quick-brief-tab-line"
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--violet)]"
                      />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playCue('tap');
                      setTab('preview');
                    }}
                    className={`relative pb-2.5 transition-colors cursor-pointer ${
                      tab === 'preview' ? 'text-[var(--text)] font-medium' : 'text-[var(--text-muted)] hover:text-[var(--text-2)]'
                    }`}
                  >
                    {t('Prototipo interactivo', 'Interactive preview')}
                    {tab === 'preview' && (
                      <motion.span
                        layoutId="quick-brief-tab-line"
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--violet)]"
                      />
                    )}
                  </button>
                </div>
              )}

              <AnimatePresence mode="wait">
                {tab === 'preview' && hasInteractivePreview ? (
                  <motion.div
                    key={`preview-${project.id}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: PRECISION_EASE }}
                  >
                    {project.id === 'byle' && <ByleMockup />}
                    {project.id === 'byos' && <ByosSpatialMockup />}
                  </motion.div>
                ) : (
                  <motion.div
                    key={`summary-${project.id}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: PRECISION_EASE }}
                    className="space-y-5"
                  >
                    {/* Mini-galería integrada 16:9.5 */}
                    <div className="relative aspect-[16/9.5] overflow-hidden rounded-[12px] border border-[var(--border)]/80 bg-[var(--bg-inset)]">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activePhoto.src}
                          src={activePhoto.src}
                          alt={locale === 'es' ? activePhoto.altEs : activePhoto.altEn}
                          referrerPolicy="no-referrer"
                          initial={prefersReduced ? false : { opacity: 0.25, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={prefersReduced ? undefined : { opacity: 0.2 }}
                          transition={{ duration: 0.28, ease: PRECISION_EASE }}
                          className="w-full h-full object-cover"
                        />
                      </AnimatePresence>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent"
                      />
                      <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 text-white">
                        <span className="text-[11.5px] font-medium truncate">
                          <span className="font-mono text-[10px] text-white/65 mr-1.5 tabular-nums">
                            0{galleryIdx + 1}/0{project.gallery.length}
                          </span>
                          {locale === 'es' ? activePhoto.captionEs : activePhoto.captionEn}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              playCue('switch');
                              setGalleryIdx((p) => (p - 1 + project.gallery.length) % project.gallery.length);
                            }}
                            aria-label={t('Anterior', 'Previous')}
                            className="w-6 h-6 rounded-full bg-black/50 hover:bg-[var(--violet)] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              playCue('switch');
                              setGalleryIdx((p) => (p + 1) % project.gallery.length);
                            }}
                            aria-label={t('Siguiente', 'Next')}
                            className="w-6 h-6 rounded-full bg-black/50 hover:bg-[var(--violet)] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Matriz 2x2 de especificaciones */}
                    <dl className="grid grid-cols-2 border border-[var(--border)]/80 rounded-[12px] overflow-hidden bg-[var(--bg)]/55">
                      {content.specs.map((row, i) => (
                        <div
                          key={row.label.en}
                          className={`p-3 ${i < 2 ? 'border-b border-[var(--border)]/75' : ''} ${
                            i % 2 === 0 ? 'border-r border-[var(--border)]/75' : ''
                          }`}
                        >
                          <dt className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                            {row.label[locale]}
                          </dt>
                          <dd className="mt-1 text-[12.5px] font-medium text-[var(--text)] leading-snug">
                            {row.value[locale]}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {/* Puntos clave concisos */}
                    <div className="space-y-2.5">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.07em] text-[var(--violet)]">
                        {t('Claves del frente', 'Key notes')}
                      </p>
                      <ul className="space-y-2">
                        {content.pillars[locale].map((line) => (
                          <li key={line} className="flex items-start gap-2.5 text-[13px] text-[var(--text-2)] leading-relaxed">
                            <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[var(--violet)]/80 shrink-0" aria-hidden="true" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Enlaces oficiales en fila compacta */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] border border-[var(--border)] hover:border-[var(--violet)]/50 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--text)] transition-colors"
                      >
                        <GithubMark className="w-3.5 h-3.5" />
                        <span>{project.githubRepo}</span>
                        <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                      </a>
                      {project.socials.slice(0, 2).map((social) => (
                        <a
                          key={social.url}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] border border-[var(--border)] hover:border-[var(--violet)]/50 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--text)] transition-colors"
                        >
                          <ModalSocialIcon platform={social.platform} />
                          <span>{social.handle}</span>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pie fijo con acción principal hacia la página real */}
            <div className="shrink-0 px-5 py-3.5 border-t border-[var(--border)]/80 bg-[var(--bg)]/70 flex items-center justify-between gap-3">
              <p className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                {locale === 'es' ? stageMeta.es : stageMeta.en}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="ghost" size="sm" onClick={onClose}>
                  <span>{t('Cerrar', 'Close')}</span>
                </Button>
                <Button variant="primary" size="sm" to={project.route} onClick={onClose}>
                  <span>{t('Página completa', 'Full page')}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(sheetTree, document.body);
}
