import { ArrowRight, ArrowUpRight, Globe, Instagram, Layers, MessageCircle, Sparkles, X, Youtube } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { ECOSYSTEM_PROJECTS, STATUS_LABELS, type ProjectSocialPlatform } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { ByleMockup } from '../mockups/ByleMockup';
import { ByosSpatialMockup } from '../mockups/ByosSpatialMockup';
import { Button } from './Button';
import { ByralMark } from './ByralMark';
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

interface DeepDiveContent {
  accent: string;
  specs: TechnicalSpec[];
  pillars: { es: string[]; en: string[] };
}

const DEEP_DIVE_SPECS: Record<ProductModalId, DeepDiveContent> = {
  nexo: {
    accent: 'var(--mint)',
    specs: [
      {
        label: { es: 'Etapa actual', en: 'Current stage' },
        value: { es: 'En desarrollo', en: 'In development' },
      },
      {
        label: { es: 'Enfoque', en: 'Focus' },
        value: { es: 'Conexión · Consumer + Business', en: 'Connection · Consumer + Business' },
      },
      {
        label: { es: 'Concepto central', en: 'Core concept' },
        value: { es: 'Mapa Vivo: tiempo real, geografía e intención', en: 'Living Map: real time, geography, and intent' },
      },
      {
        label: { es: 'Presentación', en: 'Presentation' },
        value: { es: 'Sin lanzamiento público; avances demostrables', en: 'No public release; demonstrable progress only' },
      },
    ],
    pillars: {
      es: [
        'Plataforma que conecta personas, empresas, actividades, oportunidades, productos, servicios y lugares.',
        'Dos entornos —Consumer y Business— sobre un núcleo compartido.',
        'Una capa para que los humanos conecten, no desconecten. En desarrollo en Cochabamba.',
      ],
      en: [
        'A platform connecting people, businesses, activities, opportunities, products, services, and places.',
        'Two environments —Consumer and Business— on a shared core.',
        'A layer for humans to connect, not disconnect. In development in Cochabamba.',
      ],
    },
  },
  byle: {
    accent: 'var(--violet)',
    specs: [
      {
        label: { es: 'Categoría', en: 'Category' },
        value: { es: 'Iniciativa de lenguaje de programación propio', en: 'Original programming language initiative' },
      },
      {
        label: { es: 'Foco técnico', en: 'Technical focus' },
        value: { es: 'Sintaxis, semántica y modelo de ejecución', en: 'Syntax, semantics & execution model' },
      },
      {
        label: { es: 'Criterio', en: 'Criterion' },
        value: { es: 'Evidencia antes que afirmaciones; pruebas reproducibles', en: 'Evidence before claims; reproducible tests' },
      },
      {
        label: { es: 'Estado actual', en: 'Current stage' },
        value: { es: 'En investigación · sin compilador público', en: 'In research · no public compiler' },
      },
    ],
    pillars: {
      es: [
        'Exploración de sintaxis, semántica, modelo de ejecución, compiladores y herramientas.',
        'Sin ventajas de rendimiento, seguridad o eficiencia anunciadas sin benchmarks reproducibles.',
        'Los ejemplos mostrados son ilustrativos y no representan un lenguaje terminado.',
      ],
      en: [
        'Exploring syntax, semantics, execution model, compilers, and tooling.',
        'No performance, safety, or efficiency advantages claimed without reproducible benchmarks.',
        'Shown examples are illustrative and do not represent a finished language.',
      ],
    },
  },
  byos: {
    accent: 'var(--violet)',
    specs: [
      {
        label: { es: 'Horizonte', en: 'Horizon' },
        value: { es: 'Sistema operativo o entorno computacional propio', en: 'An operating system or computational environment of our own' },
      },
      {
        label: { es: 'Organización', en: 'Organization' },
        value: { es: 'Alrededor de las personas y su contexto', en: 'Around people and their context' },
      },
      {
        label: { es: 'Componentes', en: 'Components' },
        value: { es: 'Espacios de trabajo y objetos digitales', en: 'Workspaces and digital objects' },
      },
      {
        label: { es: 'Representación', en: 'Representation' },
        value: { es: '2D, 2.5D y 3D cuando aportan utilidad', en: '2D, 2.5D, and 3D when useful' },
      },
    ],
    pillars: {
      es: [
        'Objetos digitales con identidad, propiedades, permisos y acciones.',
        'Conexión entre lo físico y lo digital, incluyendo hardware, sensores e interfaces materiales.',
        'Visión futura: no es un sistema operativo terminado ni un producto disponible.',
      ],
      en: [
        'Digital objects with identity, properties, permissions, and actions.',
        'Connection between physical and digital, including hardware, sensors, and material interfaces.',
        'Future vision: not a finished operating system or an available product.',
      ],
    },
  },
};

export function ProductDetailModal({
  projectId,
  onClose,
  onSelectProject,
}: ProductDetailModalProps) {
  const { locale, t } = useI18n();
  const prefersReduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const project = projectId
    ? ECOSYSTEM_PROJECTS.find((p) => p.id === projectId) ?? null
    : null;
  const specs = project ? DEEP_DIVE_SPECS[project.id] : null;
  const stageMeta = project ? STATUS_LABELS[project.status] : null;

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
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && specs && stageMeta && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.18 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/35 dark:bg-[#050608]/78 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0 : 0.24, ease: PRECISION_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[920px] my-auto rounded-[16px] border border-[var(--border)] bg-white/94 dark:bg-[#101216]/82 byral-glass-nav shadow-[0_30px_80px_rgba(17,19,24,0.22)] dark:shadow-[0_32px_90px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.1)] overflow-hidden"
          >
            {/* Subtle accent top glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[75%] h-44 blur-3xl opacity-25"
              style={{
                background: `radial-gradient(ellipse at center, ${specs.accent}, transparent 70%)`,
              }}
            />

            {/* Modal Header */}
            <div className="relative flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[var(--border)] bg-[var(--surface-chrome)]/85 dark:bg-[#0B0D10]/55">
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-[var(--violet)] shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs text-[var(--text-2)]">{project.layer[locale]}</span>
              </div>

              <div className="flex items-center gap-2">
                {onSelectProject && (
                  <div
                    role="group"
                    aria-label={t('Cambiar iniciativa', 'Switch initiative')}
                    className="hidden sm:inline-flex items-center gap-1 p-0.5 rounded-[7px] border border-[var(--border)] bg-[var(--bg-inset)]"
                  >
                    {ECOSYSTEM_PROJECTS.map((item) => {
                      const active = item.id === project.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onSelectProject(item.id)}
                          className={`px-2.5 py-1 rounded-[5px] font-mono text-[11px] transition-colors cursor-pointer ${
                            active
                              ? 'bg-[var(--card)] text-[var(--text)] border border-[var(--border)]'
                              : 'text-[var(--text-2)] hover:text-[var(--text)]'
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                )}

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={t('Cerrar vista técnica', 'Close technical view')}
                  className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-[7px] border border-[var(--border)] bg-[var(--card)] text-xs text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <span className="hidden sm:inline font-mono text-[10px]">ESC</span>
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="relative p-5 sm:p-7 space-y-6 max-h-[78vh] overflow-y-auto">
              {/* Identity + Honest Stage Statement */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2
                      id="product-modal-title"
                      className="font-display font-semibold text-2xl sm:text-3xl byral-text-metallic"
                    >
                      {project.name}
                    </h2>
                    <StatusBadge status={project.status} />
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
                    {project.tagline[locale]}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                    <Link
                      to={project.route}
                      onClick={onClose}
                      className="inline-flex items-center gap-1.5 font-mono text-[var(--text)] hover:text-[var(--violet)] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Globe className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
                      <span>{project.websiteLabel}</span>
                    </Link>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[var(--text-2)] hover:text-[var(--text)] transition-colors whitespace-nowrap shrink-0"
                    >
                      <GithubMark className="w-3.5 h-3.5" />
                      <span>{project.githubRepo}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                    </a>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.socials.map((social) => (
                        <a
                          key={social.url}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} · ${social.label}`}
                          className="inline-flex items-center gap-1.5 px-2 py-1 rounded-[6px] border border-[var(--border)] bg-[var(--bg-inset)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/45 transition-colors whitespace-nowrap shrink-0"
                        >
                          <ModalSocialIcon platform={social.platform} />
                          <span className="font-mono text-[11px]">{social.handle}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-inset)] px-3.5 py-2.5 max-w-xs shrink-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--violet)] mb-1">
                    {t('Estado verificado', 'Verified stage')}
                  </p>
                  <p className="text-xs text-[var(--text-2)] leading-relaxed">
                    {locale === 'es' ? stageMeta.meaningEs : stageMeta.meaningEn}
                  </p>
                </div>
              </div>

              {/* Two-column technical breakdown + live interactive preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left 6 cols: Technical Specification Matrix + Pillars */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-inset)]/70 divide-y divide-[var(--border)]">
                    {specs.specs.map((row) => (
                      <div key={row.label.en} className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-3 items-baseline">
                        <span className="sm:col-span-5 font-mono text-[11px] text-[var(--text-2)]">
                          {row.label[locale]}
                        </span>
                        <span className="sm:col-span-7 text-xs sm:text-[13px] text-[var(--text)] font-medium leading-snug">
                          {row.value[locale]}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--mint)]">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('Decisiones arquitectónicas', 'Architectural decisions')}</span>
                    </p>
                    <ul className="space-y-2">
                      {specs.pillars[locale].map((pillar) => (
                        <li
                          key={pillar}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[var(--text-body)] leading-relaxed"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--violet)] shrink-0" aria-hidden="true" />
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right 6 cols: Interactive Surface Preview or Reserved Stage */}
                <div className="lg:col-span-6 rounded-[12px] border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-2)] px-1">
                    <span>
                      {project.id === 'nexo'
                        ? t('Estado reservado', 'Reserved until ready')
                        : t('Prototipo interactivo', 'Interactive prototype')}
                    </span>
                    <span className="text-[var(--mint)]">{project.name}</span>
                  </div>
                  {project.id === 'nexo' && (
                    <div className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-inset)] byral-dot-grid min-h-[250px] p-6 flex flex-col items-center justify-center text-center gap-4">
                      <div className="w-14 h-14 rounded-full border border-[var(--mint)]/40 bg-[var(--surface)] flex items-center justify-center">
                        <ByralMark size={24} />
                      </div>
                      <div className="space-y-1.5 max-w-xs">
                        <p className="font-mono text-[11px] text-[var(--mint)]">
                          {t('NEXO · En desarrollo activo', 'NEXO · In active development')}
                        </p>
                        <p className="text-xs text-[var(--text-2)] leading-relaxed">
                          {t(
                            'Preferimos construir el sistema real antes de mostrar pantallas simuladas. Lo presentaremos completo cuando esté listo.',
                            'We prefer building the real system rather than showing simulated screens. It will be presented in full once ready.'
                          )}
                        </p>
                      </div>
                    </div>
                  )}
                  {project.id === 'byle' && <ByleMockup />}
                  {project.id === 'byos' && <ByosSpatialMockup />}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="relative flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t border-[var(--border)] bg-[var(--surface-chrome)]/85 dark:bg-[#0B0D10]/65">
              <p className="text-xs text-[var(--text-2)] max-w-md">{project.detail[locale]}</p>
              <div className="flex items-center gap-2.5 ml-auto">
                <Button variant="ghost" size="sm" onClick={onClose}>
                  <span>{t('Cerrar', 'Close')}</span>
                </Button>
                <Button variant="primary" size="sm" to={project.route} onClick={onClose}>
                  <span>{t('Abrir página completa', 'Open full page')}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
