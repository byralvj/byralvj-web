import { ArrowDown, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { DirectContactSection } from '../components/home/DirectContactSection';
import { HomeSectionCompass } from '../components/home/HomeSectionCompass';
import { InteractiveDemosSection } from '../components/home/InteractiveDemosSection';
import { JournalPreviewSection } from '../components/home/JournalPreviewSection';
import { RoadmapSection } from '../components/home/RoadmapSection';
import { CapabilitySvgGlyph2D, PhilosophyVectorObject2D } from '../components/ui/ArchitecturalSvgObjects';
import { Button } from '../components/ui/Button';
import { ByralMark } from '../components/ui/ByralMark';
import { HeroArchitecturePanel } from '../components/ui/HeroArchitecturePanel';
import { HeroKineticBackdrop } from '../components/ui/HeroKineticBackdrop';
import { HorizonEmblem } from '../components/ui/HorizonEmblem';
import { InteractiveHeroHeadline, KineticLeadText } from '../components/ui/InteractiveHeroHeadline';
import type { ProductModalId } from '../components/ui/ProductDetailModal';
import { DEFAULT_VIEWPORT, PRECISION_EASE, StaggerGroup, StaggerItem } from '../components/ui/Reveal';
import { ScrambleText } from '../components/ui/ScrambleText';
import { ScrollManifesto } from '../components/ui/ScrollManifesto';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import {
  CircuitTraceDivider2D,
  SiliconPinMicro2D,
} from '../components/ui/TechSvgDetails';
import {
  CAPABILITIES_LIST,
  ECOSYSTEM_PROJECTS,
  PHILOSOPHY_STATEMENTS,
  STATUS_LABELS,
} from '../content/site';
import { useI18n } from '../lib/i18n';
import { Link } from '../lib/router';
import { useSound } from '../lib/sound';

const ProductDetailModal = lazy(() =>
  import('../components/ui/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }))
);

function PhilosophyRow({
  item,
  index,
  onActivate,
}: {
  item: { index: string; statement: string; note: string };
  index: number;
  onActivate?: (idx: '01' | '02' | '03') => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const inFocus = useInView(ref, { margin: '-28% 0px -32% 0px' });
  const [hovered, setHovered] = useState(false);
  const active = inFocus || hovered;

  useEffect(() => {
    if (inFocus && onActivate && (item.index === '01' || item.index === '02' || item.index === '03')) {
      onActivate(item.index);
    }
  }, [inFocus, item.index, onActivate]);

  return (
    <motion.div
      ref={ref}
      initial={
        prefersReduced
          ? false
          : { opacity: 0, y: 24, scale: 0.98, filter: 'blur(8px)' }
      }
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      whileHover={prefersReduced ? undefined : { x: 4 }}
      onMouseEnter={() => {
        setHovered(true);
        if (onActivate && (item.index === '01' || item.index === '02' || item.index === '03')) {
          onActivate(item.index);
        }
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={() => {
        if (onActivate && (item.index === '01' || item.index === '02' || item.index === '03')) {
          onActivate(item.index);
        }
      }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.62, delay: index * 0.06, ease: PRECISION_EASE }}
      className={`group relative py-10 sm:py-12 transition-opacity duration-300 space-y-3 ${
        active ? 'opacity-100' : 'opacity-45 hover:opacity-100'
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 bottom-0 h-px w-full origin-left bg-gradient-to-r from-[var(--violet)] via-[var(--violet-soft)] to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
      <div className="flex items-center gap-3">
        <span
          className={`font-mono text-xs tabular-nums transition-colors duration-300 ${
            active ? 'text-[var(--violet)]' : 'text-[var(--text-muted)]'
          }`}
        >
          {item.index}
        </span>
        <span
          className={`h-[1px] transition-all duration-300 ${
            active ? 'w-8 bg-[var(--violet)]' : 'w-4 bg-[var(--border-strong)]'
          }`}
          aria-hidden="true"
        />
      </div>
      <p className="font-display font-medium text-xl sm:text-2xl lg:text-[27px] text-[var(--text)] leading-snug text-balance">
        {item.statement}
      </p>
      <p className="text-sm text-[var(--text-2)] leading-relaxed max-w-[56ch]">{item.note}</p>
    </motion.div>
  );
}

function BrandEntityGlyph({ id }: { id: 'ByralVJ' | 'nexo' | 'byle' | 'byos' | 'research' | 'spatial' }) {
  if (id === 'ByralVJ') {
    return <ByralMark size={18} />;
  }
  if (id === 'nexo') {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
        <circle cx="8.5" cy="12" r="5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="15.5" cy="12" r="5" stroke="var(--violet)" strokeWidth="1.6" />
      </svg>
    );
  }
  if (id === 'byle') {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
        <rect x="3.5" y="5" width="7" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="13.5" y="5" width="7" height="14" rx="1.5" stroke="var(--violet)" strokeWidth="1.5" />
      </svg>
    );
  }
  if (id === 'byos') {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
        <path d="M12 3.5L20 8V16L12 20.5L4 16V8L12 3.5Z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 12L20 8M12 12V20.5M12 12L4 8" stroke="var(--violet)" strokeWidth="1.4" />
      </svg>
    );
  }
  if (id === 'research') {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
        <path d="M4 12H8L10.5 6.5L13.5 17.5L16 12H20" stroke="var(--violet)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" aria-hidden="true">
      <rect x="4" y="6" width="12" height="9" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="8" y="9" width="12" height="9" rx="2" stroke="var(--violet)" strokeWidth="1.4" />
    </svg>
  );
}

function EcosystemBrandMarquee({
  onSelectProject,
  activeProject,
  manualPaused = false,
}: {
  onSelectProject: (id: ProductModalId) => void;
  activeProject?: ProductModalId;
  manualPaused?: boolean;
}) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const entities: {
    id: 'ByralVJ' | 'nexo' | 'byle' | 'byos' | 'research' | 'spatial';
    name: string;
    role: string;
    route: string;
    projectId?: ProductModalId;
  }[] = [
    { id: 'ByralVJ', name: 'ByralVJ', role: t('Marca matriz · Cochabamba', 'Parent brand · Cochabamba'), route: '/about' },
    { id: 'nexo', name: 'NEXO', role: 'nexo.byralvj.com', route: '/products/nexo', projectId: 'nexo' },
    { id: 'byle', name: 'BYLE', role: 'byle-lang.org', route: '/projects/byle', projectId: 'byle' },
    { id: 'byos', name: 'BYOS', role: 'byos.byralvj.com', route: '/vision/byos', projectId: 'byos' },
    { id: 'research', name: 'ByralVJ Research', role: t('Lenguajes y sistemas', 'Languages & systems'), route: '/technology', projectId: 'byle' },
    { id: 'spatial', name: 'ByralVJ Spatial', role: t('Objetos digitales y contexto', 'Digital objects & context'), route: '/ecosystem', projectId: 'byos' },
  ];

  const renderTrack = (copyPrefix: string) => (
    <div className="flex items-stretch gap-3 sm:gap-4 pr-3 sm:pr-4 shrink-0">
      {entities.map((entity) => {
        const isActive = Boolean(entity.projectId && entity.projectId === activeProject);
        return (
          <Link
            key={`${copyPrefix}-${entity.id}`}
            to={entity.route}
            onMouseEnter={() => {
              playCue('hover');
              if (entity.projectId) onSelectProject(entity.projectId);
            }}
            onClick={() => playCue('tap')}
            className={`group/brand relative inline-flex items-center gap-3 sm:gap-4 overflow-hidden rounded-[13px] border px-3.5 py-3 sm:px-4.5 sm:py-3.5 text-[var(--text-2)] hover:text-[var(--text)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 whitespace-nowrap shrink-0 ${
              isActive
                ? 'border-[var(--violet)]/50 bg-[var(--violet)]/[0.07] shadow-[0_18px_38px_-24px_rgba(98,70,234,0.6)]'
                : 'border-[var(--border)]/85 bg-[var(--surface)]/75 hover:border-[var(--violet)]/50 hover:bg-[var(--surface)] hover:shadow-[0_18px_38px_-24px_rgba(98,70,234,0.45)]'
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[var(--violet)]/[0.09] to-transparent -skew-x-12 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/brand:translate-x-full"
            />
            <span className="relative z-10 flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] border border-[var(--border)] bg-[var(--bg-inset)]/80 text-[var(--text)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/brand:border-[var(--violet)]/55 group-hover/brand:bg-[var(--violet)]/[0.12] group-hover/brand:text-[var(--violet)] group-hover/brand:-rotate-6 group-hover/brand:scale-105">
              <BrandEntityGlyph id={entity.id} />
            </span>
            <span className="relative z-10 flex flex-col leading-tight min-w-0">
              <span className="flex items-center gap-2 font-display font-semibold text-[14px] sm:text-[16px] tracking-[-0.02em] text-[var(--text)] group-hover/brand:text-[var(--violet)] transition-colors">
                {entity.name}
                {isActive && (
                  <span className="relative inline-flex h-1.5 w-1.5" aria-hidden="true">
                    {!prefersReduced && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--violet)]/50" />
                    )}
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--violet)]" />
                  </span>
                )}
              </span>
              <span className="font-mono text-[9.5px] sm:text-[10px] text-[var(--text-muted)] transition-colors group-hover/brand:text-[var(--text-2)]">
                {entity.role}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="relative z-10 ml-0.5 inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] opacity-0 -translate-x-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/brand:opacity-100 group-hover/brand:translate-x-0 group-hover/brand:border-[var(--violet)]/50 group-hover/brand:bg-[var(--violet)] group-hover/brand:text-white"
            >
              <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </span>
          </Link>
        );
      })}
    </div>
  );

  return (
    <div
      aria-label={t('Empresas e iniciativas del ecosistema ByralVJ', 'Companies and initiatives in the ByralVJ ecosystem')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative overflow-hidden py-3 sm:py-4 select-none"
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
      }}
    >
      {prefersReduced ? (
        <div className="overflow-x-auto px-1">{renderTrack('static')}</div>
      ) : (
        <motion.div
          className="flex w-max will-change-transform"
          animate={paused || manualPaused ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
        >
          {renderTrack('a')}
          {renderTrack('b')}
        </motion.div>
      )}
    </div>
  );
}

export function HomePage() {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [hoveredCapIdx, setHoveredCapIdx] = useState<string | null>(null);
  const [autoCapIdx, setAutoCapIdx] = useState('03');
  const [activePhilosophyIdx, setActivePhilosophyIdx] = useState<'01' | '02' | '03'>('01');
  const [activeHeroProject, setActiveHeroProject] = useState<ProductModalId>('nexo');
  const [modalProjectId, setModalProjectId] = useState<ProductModalId | null>(null);
  const [marqueeManualPaused, setMarqueeManualPaused] = useState(false);
  const [coordsAlt, setCoordsAlt] = useState(false);
  const [studioTime, setStudioTime] = useState(() => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone: 'America/La_Paz',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
    } catch {
      return '';
    }
  });
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : false
  );

  useEffect(() => {
    const syncClock = () => {
      try {
        setStudioTime(
          new Intl.DateTimeFormat('en-GB', {
            timeZone: 'America/La_Paz',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }).format(new Date())
        );
      } catch {
        // Ignore unsupported Intl timezone
      }
    };
    const id = window.setInterval(syncClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  const capabilityPreviews: Record<
    string,
    { src: string; tagEs: string; tagEn: string; altEs: string; altEn: string }
  > = {
    '01': {
      src: '/src/assets/images/people_holo_companion.avif',
      tagEs: '01 · Interfaces humanas con contexto',
      tagEn: '01 · Human interfaces with context',
      altEs: 'Persona contemplando el horizonte junto a una presencia holográfica violeta',
      altEn: 'Person overlooking dark mountains beside a luminous violet holographic companion',
    },
    '02': {
      src: '/src/assets/images/craft_machined_stack.avif',
      tagEs: '02 · Plataformas conectadas y hardware de precisión',
      tagEn: '02 · Connected platforms & precision hardware',
      altEs: 'Capas mecanizadas oscuras con circuito luminoso violeta en cristal',
      altEn: 'Machined dark anodized hardware layers sandwiching a glowing violet etched circuit',
    },
    '03': {
      src: '/src/assets/images/byle_holo_desk.avif',
      tagEs: '03 · Investigación en lenguajes y sistemas',
      tagEn: '03 · Language & systems research',
      altEs: 'Investigadora rodeada de paneles holográficos violeta en un estudio oscuro',
      altEn: 'Researcher surrounded by floating violet holographic panels in a dark studio',
    },
    '04': {
      src: '/src/assets/images/tech_layered_planes.avif',
      tagEs: '04 · Planos espaciales 3D en BYOS',
      tagEn: '04 · 3D spatial planes in BYOS',
      altEs: 'Planos de cristal suspendidos unidos por rutas luminosas violeta en profundidad espacial',
      altEn: 'Floating glass planes connected by glowing violet data paths in spatial depth',
    },
  };

  const previewCapIdx = hoveredCapIdx ?? autoCapIdx;
  const activeCapPreview = capabilityPreviews[previewCapIdx] ?? capabilityPreviews['01'];

  const heroSectionRef = useRef<HTMLElement>(null);
  const philosophyRef = useRef<HTMLElement>(null);
  const capabilitiesRef = useRef<HTMLElement>(null);
  const capabilitiesInView = useInView(capabilitiesRef, { amount: 0.22 });

  // Rotación serena de la vista previa de capacidades cuando el usuario no está enfocando una fila
  useEffect(() => {
    if (!capabilitiesInView || prefersReduced || hoveredCapIdx) return;
    const order = ['01', '02', '03', '04'];
    const timer = window.setInterval(() => {
      setAutoCapIdx((curr) => order[(order.indexOf(curr) + 1) % order.length]);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [capabilitiesInView, prefersReduced, hoveredCapIdx]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const syncDesktop = () => setIsDesktop(mq.matches);
    syncDesktop();
    mq.addEventListener('change', syncDesktop);
    return () => {
      mq.removeEventListener('change', syncDesktop);
    };
  }, []);

  const { scrollYProgress: pageScrollProgress } = useScroll();
  const smoothPageProgress = useSpring(pageScrollProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const { scrollYProgress: heroParallax } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });

  const { scrollYProgress: philosophyProgress } = useScroll({
    target: philosophyRef,
    offset: ['start 0.7', 'end 0.7'],
  });
  const philosophyScaleY = useSpring(philosophyProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  const glowParallaxY = useTransform(heroParallax, [0, 1], [0, 120]);
  const heroHeadlineY = useTransform(heroParallax, [0, 1], [0, -28]);
  const heroStageScale = useTransform(heroParallax, [0, 1], [1, 0.972]);
  const heroContentOpacity = useTransform(heroParallax, [0, 0.68, 1], [1, 1, 0.38]);
  const scrollCueOpacity = useTransform(heroParallax, [0, 0.14], [1, 0]);
  const backdropScrollOpacity = useTransform(heroParallax, [0, 0.85], [1, 0.08]);

  const scrollToSection = (id: string) => {
    playCue('tap');
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const renderProjectTabs = (scope: 'mobile' | 'desktop') => (
    <div
      role="tablist"
      aria-label={t('Selector de iniciativas en el Hero', 'Hero ecosystem selector')}
      onKeyDown={(e) => {
        const ids: ProductModalId[] = ['nexo', 'byle', 'byos'];
        const cur = ids.indexOf(activeHeroProject);
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          playCue('tap');
          setActiveHeroProject(ids[(cur + 1) % ids.length]);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          playCue('tap');
          setActiveHeroProject(ids[(cur - 1 + ids.length) % ids.length]);
        }
      }}
      className="grid grid-cols-3 gap-3 sm:gap-6 border-t border-[var(--border)]/75 pt-3.5"
    >
      {ECOSYSTEM_PROJECTS.map((item, idx) => {
        const selected = activeHeroProject === item.id;
        const statusLabel =
          locale === 'es' ? STATUS_LABELS[item.status].es : STATUS_LABELS[item.status].en;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => {
              if (activeHeroProject !== item.id) {
                playCue('tap');
                setActiveHeroProject(item.id);
              }
            }}
            onMouseEnter={() => playCue('hover')}
            className="relative pb-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] group/tab"
          >
            {/* Línea base común + indicador deslizante monolítico */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 bottom-0 h-px bg-[var(--border)]/70"
            />
            {selected && (
              <motion.span
                layoutId={`home-hero-chapter-bar-${scope}`}
                transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 440, damping: 36 }}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] bg-gradient-to-r from-[var(--violet)] to-[var(--violet-bright)]"
              />
            )}
            <div className="flex items-center gap-2">
              <span
                className={`font-mono text-[10px] sm:text-[10.5px] tabular-nums transition-colors ${
                  selected ? 'text-[var(--violet)] font-medium' : 'text-[var(--text-muted)]'
                }`}
              >
                0{idx + 1}
              </span>
              <span
                className={`font-display font-semibold text-[14px] sm:text-[15.5px] tracking-[-0.02em] transition-colors ${
                  selected ? 'text-[var(--text)]' : 'text-[var(--text-2)] group-hover/tab:text-[var(--text)]'
                }`}
              >
                {item.name}
              </span>
              {selected && (
                <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                  {!prefersReduced && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--violet)]/45" />
                  )}
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--violet)]" />
                </span>
              )}
            </div>
            <p
              className={`mt-1 font-mono text-[10px] sm:text-[10.5px] transition-colors truncate ${
                selected ? 'text-[var(--text-2)]' : 'text-[var(--text-muted)] group-hover/tab:text-[var(--text-2)]'
              }`}
            >
              {statusLabel}
            </p>
          </button>
        );
      })}
    </div>
  );

  return (
    <div>
      {/* Top Viewport Kinetic Scroll Thread */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothPageProgress }}
          className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none bg-gradient-to-r from-[var(--violet-deep)] via-[var(--violet)] to-[var(--violet-soft)]"
        />
      )}

      {/* Unified Full-Viewport Architectural Hero Stage + Pinned Ecosystem Marquee */}
      <section
        id="hero-stage"
        ref={heroSectionRef}
        className="relative -mt-16 pt-16 min-h-[100svh] lg:min-h-[100dvh] flex flex-col justify-between overflow-hidden"
      >
        {/* Fondo definitivo Signature · Edición Maestra (se desvanece al bajar) */}
        <motion.div
          style={prefersReduced ? undefined : { opacity: backdropScrollOpacity }}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <HeroKineticBackdrop
            containerRef={heroSectionRef}
            pulseTrigger={activeHeroProject}
            accentRgb={
              activeHeroProject === 'nexo'
                ? [120, 148, 224]
                : activeHeroProject === 'byos'
                  ? [172, 134, 255]
                  : [140, 124, 255]
            }
          />
        </motion.div>

        {/* Textura de malla hexagonal adaptada al tema */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 byral-hero-mesh" />

        {/* Retícula arquitectónica fina + auroras lentas + horizonte con pulso direccional */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block byral-hero-grid" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 byral-hero-aurora" />
        <div aria-hidden="true" className="pointer-events-none hidden lg:block byral-hero-horizon" />

        {/* Iluminación atmosférica calibrada (alejada del menú superior) */}
        <motion.div
          style={prefersReduced || !isDesktop ? undefined : { y: glowParallaxY }}
          className="absolute -inset-x-0 top-0 bottom-0 byral-violet-glow pointer-events-none will-change-transform"
          aria-hidden="true"
        />

        <div className="relative z-10 flex-1 flex items-center max-w-[1340px] w-full mx-auto px-4 sm:px-8 pt-10 pb-4 sm:pt-12 sm:pb-6">
          {/* Composición alineada en 12 columnas con respiración equilibrada entre ambas mitades */}
          <motion.div
            style={
              prefersReduced || !isDesktop
                ? undefined
                : { y: heroHeadlineY, scale: heroStageScale, opacity: heroContentOpacity }
            }
            className="w-full grid grid-cols-1 lg:grid-cols-12 gap-y-5 lg:gap-x-14 items-center will-change-transform"
          >
            {/* Columna izquierda: Origen limpio + Titular + Lead + CTAs + Tabs */}
            <motion.div
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: prefersReduced ? 0 : 0.06,
                    delayChildren: prefersReduced ? 0 : 0.04,
                  },
                },
              }}
              initial={prefersReduced ? 'visible' : 'hidden'}
              animate="visible"
              className="order-1 lg:col-span-6 flex flex-col gap-5 sm:gap-6"
            >
              {/* Eyebrow minimalista: origen + coordenadas sin duplicar la marca del header */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: PRECISION_EASE }}
                className="flex items-center justify-between gap-3"
              >
                <div className="inline-flex items-center gap-2 min-w-0 rounded-full border border-[var(--border)]/80 bg-[var(--surface)]/60 pl-2.5 pr-3 py-1 font-mono text-[10.5px] sm:text-[11px] text-[var(--text-2)] shadow-[inset_0_1px_0_var(--glass-specular)]">
                  <span className="relative flex h-1.5 w-1.5 shrink-0 items-center justify-center" aria-hidden="true">
                    <span
                      className={`absolute inline-flex h-2 w-2 rounded-full bg-[var(--violet)]/35 ${
                        prefersReduced ? 'opacity-0' : 'animate-ping'
                      }`}
                    />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--violet)]" />
                  </span>
                  <ScrambleText
                    text={t('Cochabamba, Bolivia', 'Cochabamba, Bolivia')}
                    mode="scramble"
                    trigger="mount"
                    duration={420}
                    replayOnHover
                  />
                </div>

                <div className="flex items-center gap-2.5 font-mono text-[10.5px] sm:text-[11px] tabular-nums text-[var(--text-muted)] whitespace-nowrap shrink-0">
                  {studioTime && (
                    <span className="hidden sm:inline text-[var(--text-muted)]/85">
                      {studioTime} BOT
                    </span>
                  )}
                  {studioTime && (
                    <span className="hidden sm:inline text-[var(--border-strong)]" aria-hidden="true">·</span>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => {
                      playCue('hover');
                      setCoordsAlt(true);
                    }}
                    onMouseLeave={() => setCoordsAlt(false)}
                    onClick={() => {
                      playCue('tap');
                      setCoordsAlt((prev) => !prev);
                    }}
                    aria-label={t('Alternar coordenadas y altitud de Cochabamba', 'Toggle Cochabamba coordinates and elevation')}
                    className="hover:text-[var(--violet)] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ScrambleText
                      key={coordsAlt ? 'elev' : 'geo'}
                      text={coordsAlt ? '2,558 m · Andes' : '17°23′S · 66°09′W'}
                      mode="scramble"
                      trigger="mount"
                      duration={320}
                      replayOnHover
                    />
                  </button>
                </div>
              </motion.div>

              <div className="space-y-4">
                <InteractiveHeroHeadline
                  align="left"
                  size="column"
                  text={t('Construir tu realidad. Hacer avanzar la vida.', 'Build Your Reality. Advance Life.')}
                />

                <KineticLeadText
                  text={t(
                    'Investigamos, diseñamos y construimos productos, plataformas y soluciones tecnológicas propias para ampliar capacidades y contribuir al avance de la vida.',
                    'We research, design, and build our own products, platforms, and technology solutions to expand human capability and contribute to the advancement of life.'
                  )}
                  accentWords={
                    locale === 'es'
                      ? ['productos', 'plataformas', 'capacidades', 'vida']
                      : ['products', 'platforms', 'capability', 'life']
                  }
                  className="block text-[13.5px] sm:text-[16px] text-[var(--text-2)] leading-relaxed max-w-[46ch] sm:max-w-[48ch]"
                />
              </div>

              {/* Fila única y limpia de acciones: solo 1 botón blanco sólido en toda la pantalla */}
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  to="/ecosystem"
                  className="!h-10 !px-4.5 !text-[13px] sm:!h-11 sm:!px-6 sm:!text-[13.5px]"
                >
                  <span>{t('Explorar ecosistema', 'Explore ecosystem')}</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  to="/about"
                  className="!h-10 !px-4 !text-[13px] sm:!h-11 sm:!px-5.5 sm:!text-[13.5px]"
                >
                  <span>{t('Conocer ByralVJ', 'About ByralVJ')}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[var(--violet)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Button>
                <button
                  type="button"
                  onClick={() => scrollToSection('live-demos')}
                  className="group/demos inline-flex items-center gap-1.5 h-10 sm:h-11 px-2 sm:px-3 font-mono text-[11.5px] sm:text-[12px] text-[var(--text-2)] hover:text-[var(--violet)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t('Ver demos', 'See demos')}</span>
                  <ArrowDown
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover/demos:translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Pestañas limpias de iniciativas en Desktop */}
              {isDesktop && (
                <div className="pt-2 space-y-2.5">
                  {renderProjectTabs('desktop')}
                  <div className="flex items-center justify-between gap-3 text-[11px] text-[var(--text-muted)] font-mono">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => scrollToSection('roadmap')}
                        className="inline-flex items-center gap-1 hover:text-[var(--violet)] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{t('Hoja de ruta', 'Roadmap')}</span>
                        <ArrowDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                      <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
                      <Link
                        to="/journal"
                        onClick={() => playCue('tap')}
                        className="inline-flex items-center gap-1 hover:text-[var(--violet)] transition-colors whitespace-nowrap"
                      >
                        <span>{t('Ensayos del Journal', 'Journal essays')}</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </div>
                    <span className="hidden xl:inline-flex items-center gap-1 text-[10px] text-[var(--text-muted)]/85">
                      <kbd className="byral-kbd px-1 py-0.5 text-[9px] leading-none">←</kbd>
                      <kbd className="byral-kbd px-1 py-0.5 text-[9px] leading-none">→</kbd>
                    </span>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Columna derecha: Exhibición arquitectónica limpia */}
            <div className="order-2 lg:col-span-6 space-y-3 lg:space-y-0">
              {!isDesktop && <div>{renderProjectTabs('mobile')}</div>}
              <HeroArchitecturePanel
                activeId={activeHeroProject}
                onSelectId={setActiveHeroProject}
                onOpenTechnicalModal={(id) => setModalProjectId(id)}
              />
            </div>
          </motion.div>
        </div>

        {/* Ancla inferior serena del Hero con filete arquitectónico */}
        <div className="relative z-10 mt-auto shrink-0 max-w-[1340px] w-full mx-auto px-4 sm:px-8 pb-4 sm:pb-6">
          <div className="byral-hairline-divider mb-3.5 opacity-60" aria-hidden="true" />
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('live-demos')}
              className="group/quick inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--violet)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {!prefersReduced ? (
                <motion.span
                  style={{ opacity: isDesktop ? scrollCueOpacity : 1 }}
                  className="relative h-3.5 w-[1.5px] bg-[var(--border-strong)] overflow-hidden rounded-full shrink-0"
                  aria-hidden="true"
                >
                  <motion.span
                    animate={{ y: ['-100%', '130%'] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="block h-2 w-full bg-[var(--violet-bright)]"
                  />
                </motion.span>
              ) : (
                <SiliconPinMicro2D className="w-3.5 h-3.5 text-[var(--violet)]" />
              )}
              <span>{t('Desliza para explorar', 'Scroll to explore')}</span>
              <ArrowDown className="w-3 h-3 transition-transform duration-200 group-hover/quick:translate-y-0.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                const order: ProductModalId[] = ['nexo', 'byle', 'byos'];
                playCue('switch');
                setActiveHeroProject((curr) => order[(order.indexOf(curr) + 1) % order.length]);
              }}
              aria-label={t('Siguiente iniciativa del ecosistema', 'Next ecosystem initiative')}
              className="hidden sm:inline-flex items-center gap-2 font-mono text-[10.5px] text-[var(--text-muted)] hover:text-[var(--text)] tabular-nums tracking-[0.03em] uppercase transition-colors cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--violet)]" aria-hidden="true" />
              <span className="inline-flex overflow-hidden h-[1.3em] leading-[1.3em] items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeHeroProject}
                    initial={prefersReduced ? false : { y: 6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReduced ? undefined : { y: -6, opacity: 0 }}
                    transition={{ duration: 0.18, ease: PRECISION_EASE }}
                    className="block"
                  >
                    0{ECOSYSTEM_PROJECTS.findIndex((p) => p.id === activeHeroProject) + 1}/03 · {activeHeroProject.toUpperCase()}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="hidden md:inline-flex items-center gap-1" aria-hidden="true">
                {ECOSYSTEM_PROJECTS.map((p) => (
                  <span
                    key={p.id}
                    className={`h-[2px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      p.id === activeHeroProject ? 'w-4 bg-[var(--violet)]' : 'w-1.5 bg-[var(--border-strong)]'
                    }`}
                  />
                ))}
              </span>
              <ArrowRight className="w-3 h-3 opacity-60" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <div className="bg-[var(--bg)]">
        <CircuitTraceDivider2D />
      </div>

      {/* Section 01: Live Interactive System Demos (NEXO, byle, BYOS) */}
      <InteractiveDemosSection
        activeProject={activeHeroProject}
        onSelectProject={setActiveHeroProject}
        onOpenTechnicalModal={(id) => setModalProjectId(id)}
      />

      {/* Ecosistema vivo: banda editorial + carrusel interactivo de entidades */}
      <motion.section
        aria-label={t('Empresas e iniciativas del ecosistema ByralVJ', 'Companies and initiatives in the ByralVJ ecosystem')}
        initial={prefersReduced ? false : { opacity: 0, y: 26, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.18 }}
        transition={{ duration: 0.62, ease: PRECISION_EASE }}
        className="relative overflow-hidden bg-[var(--bg)] border-y border-[var(--border)]/70 py-12 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 byral-dot-grid opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-[70%] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(140,124,255,0.14), transparent 70%)',
          }}
        />
        <div className="relative max-w-[1340px] mx-auto px-4 sm:px-8 space-y-7">
          <StaggerGroup
            stagger={0.09}
            replay
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          >
            <div className="max-w-2xl space-y-3">
              <StaggerItem>
                <p className="font-mono text-xs text-[var(--violet)] inline-flex items-center gap-2">
                  <SiliconPinMicro2D className="w-3.5 h-3.5 shrink-0" />
                  <ScrambleText
                    text={t('Ecosistema vivo · 06 entidades', 'Living ecosystem · 06 entities')}
                    mode="scramble"
                    trigger="inView"
                    duration={460}
                  />
                </p>
              </StaggerItem>
              <StaggerItem>
                <h2
                  data-cursor="headline"
                  className="font-display font-semibold text-2xl sm:text-4xl text-balance"
                >
                  <ScrambleText
                    text={t(
                      'Empresas e iniciativas del ecosistema.',
                      'Companies and initiatives across the ecosystem.'
                    )}
                    mode="typewriter"
                    trigger="inView"
                    delay={60}
                    duration={640}
                    textClassName="byral-text-metallic"
                  />
                </h2>
              </StaggerItem>
              <StaggerItem>
                <p className="text-sm sm:text-[15px] text-[var(--text-2)] leading-relaxed max-w-[58ch]">
                  {t(
                    'Una marca matriz y tres frentes de trabajo conectados por una misma visión. Pasa el cursor sobre cada entidad para enfocarla y abrir su contexto.',
                    'One parent brand and three connected work fronts shaped by a shared vision. Hover any entity to focus it and open its context.'
                  )}
                </p>
              </StaggerItem>
            </div>
            <StaggerItem className="shrink-0">
              <Button variant="secondary" size="md" to="/ecosystem">
                <span>{t('Ver mapa completo', 'View full ecosystem map')}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
            </StaggerItem>
          </StaggerGroup>

          <StaggerItem y={22} duration={0.64}>
            <div className="group/band relative overflow-hidden rounded-[18px] border border-[var(--border)]/85 bg-[var(--bg-elevated)]/55 byral-glass-nav shadow-[0_24px_60px_-38px_rgba(17,19,24,0.35)] dark:shadow-[0_26px_64px_-36px_rgba(0,0,0,0.85)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--violet)]/45 to-transparent"
              />
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 pt-4 pb-1 font-mono text-[10.5px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-2 text-[var(--text-2)]">
                  <span className="relative inline-flex h-1.5 w-1.5" aria-hidden="true">
                    {!prefersReduced && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--violet)]/45" />
                    )}
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--violet)]" />
                  </span>
                  {t('Red activa · en movimiento', 'Live network · in motion')}
                </span>
                <span className="flex items-center gap-3">
                  <span className="hidden md:inline tabular-nums">
                    NEXO · BYLE · BYOS · Research · Spatial
                  </span>
                  {!prefersReduced && (
                    <button
                      type="button"
                      onClick={() => {
                        setMarqueeManualPaused((prev) => !prev);
                        playCue('tap');
                      }}
                      aria-pressed={marqueeManualPaused}
                      aria-label={
                        marqueeManualPaused
                          ? t('Reanudar carrusel del ecosistema', 'Resume ecosystem carousel')
                          : t('Pausar carrusel del ecosistema', 'Pause ecosystem carousel')
                      }
                      className="inline-flex items-center gap-1.5 min-h-8 px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 text-[10px] text-[var(--text-2)] hover:border-[var(--violet)]/50 hover:text-[var(--violet)] transition-colors cursor-pointer"
                    >
                      {marqueeManualPaused ? (
                        <Play className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <Pause className="w-3 h-3" aria-hidden="true" />
                      )}
                      <span>{marqueeManualPaused ? t('Reanudar', 'Resume') : t('Pausar', 'Pause')}</span>
                    </button>
                  )}
                </span>
              </div>
              <EcosystemBrandMarquee
                onSelectProject={setActiveHeroProject}
                activeProject={activeHeroProject}
                manualPaused={marqueeManualPaused}
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)]/70 px-4 sm:px-5 py-3 font-mono text-[10px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <ArrowUpRight className="w-3 h-3 text-[var(--violet)]" aria-hidden="true" />
                  {t('Haz clic en una entidad para explorar', 'Click any entity to explore')}
                </span>
                <span className="text-[var(--text-2)]">
                  {t('06 entidades conectadas', '06 connected entities')}
                </span>
              </div>
            </div>
          </StaggerItem>
        </div>
      </motion.section>

      {/* Section 02: Honest Stage Roadmap */}
      <RoadmapSection />

      {/* Scroll-Illuminated Manifesto Pause */}
      <ScrollManifesto
        kicker={t('Manifiesto · Criterio', 'Manifesto · Craft')}
        text={t(
          'Construimos tecnología para construir nuevas posibilidades y hacer avanzar la vida.',
          'We build technology to create new possibilities and advance life.'
        )}
        subtext={t(
          'Nacida en Bolivia. Construida para el mundo. Comunicamos con honestidad la etapa real de cada iniciativa: NEXO en desarrollo, BYLE en investigación y BYOS como visión futura.',
          'Born in Bolivia. Built for the World. We communicate the real stage of each initiative honestly: NEXO in development, BYLE in research, and BYOS as a future vision.'
        )}
      />

      {/* Section 03: Sticky Split Philosophy Showcase with Scroll-Linked Thread */}
      <section id="philosophy" ref={philosophyRef} className="bg-[var(--bg)] scroll-mt-16">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="relative pl-0 lg:pl-5 space-y-5">
                {!prefersReduced && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block absolute left-0 top-1 bottom-1 w-[1.5px] bg-[var(--border)] overflow-hidden"
                  >
                    <motion.div
                      style={{ scaleY: philosophyScaleY }}
                      className="w-full h-full origin-top bg-gradient-to-b from-[var(--violet-deep)] via-[var(--violet)] to-[var(--violet-soft)]"
                    />
                  </div>
                )}
                <p className="font-mono text-xs text-[var(--violet)] inline-flex items-center gap-2">
                  <SiliconPinMicro2D className="w-3.5 h-3.5 shrink-0" />
                  <ScrambleText
                    text={t('03. Filosofía', '03. Philosophy')}
                    mode="scramble"
                    trigger="inView"
                    duration={420}
                  />
                </p>
                <h2 data-cursor="headline" className="font-display font-semibold text-2xl sm:text-4xl text-balance">
                  <ScrambleText
                    text={t('Criterio humano antes que inercia técnica.', 'Human judgment before technical inertia.')}
                    mode="typewriter"
                    trigger="inView"
                    delay={80}
                    duration={620}
                    textClassName="byral-text-metallic"
                  />
                </h2>
                <p className="text-sm text-[var(--text-2)] leading-relaxed">
                  {t(
                    'Principios que guían cómo decidimos qué construir, qué mantener en reserva y qué merece perdurar.',
                    'Principles that guide how we choose what to build, what to keep in reserve, and what deserves to endure.'
                  )}
                </p>

                <div className="flex items-center gap-2.5 font-mono text-[10.5px] text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--violet)] tabular-nums">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--violet)]" aria-hidden="true" />
                    {activePhilosophyIdx}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-[var(--violet)]/40 to-transparent" aria-hidden="true" />
                  <span className="tabular-nums">
                    {t('03 principios', '03 principles')}
                  </span>
                </div>

                <PhilosophyVectorObject2D
                  activeIndex={activePhilosophyIdx}
                  onSelectIndex={setActivePhilosophyIdx}
                />

                <Link
                  to="/about"
                  className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--violet)] hover:text-[var(--text)] transition-colors whitespace-nowrap"
                >
                  <span>{t('Leer sobre ByralVJ', 'Read about ByralVJ')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
              {PHILOSOPHY_STATEMENTS[locale].map((item, idx) => (
                <PhilosophyRow
                  key={item.index}
                  item={item}
                  index={idx}
                  onActivate={setActivePhilosophyIdx}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="byral-hairline-divider" aria-hidden="true" />
      </section>

      {/* Section 04: Interactive Capabilities Matrix */}
      <section id="capabilities" ref={capabilitiesRef} className="bg-[var(--bg-elevated)] scroll-mt-16">
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <StaggerGroup stagger={0.09} replay className="lg:col-span-4 space-y-4">
              <StaggerItem y={12} duration={0.44}>
                <p className="font-mono text-xs text-[var(--violet)] inline-flex items-center gap-2">
                  <SiliconPinMicro2D className="w-3.5 h-3.5 shrink-0" />
                  <ScrambleText
                    text={t('04. Capacidades', '04. Capabilities')}
                    mode="scramble"
                    trigger="inView"
                    duration={420}
                  />
                </p>
              </StaggerItem>
              <StaggerItem y={16} duration={0.5}>
                <h2 data-cursor="headline" className="font-display font-semibold text-2xl sm:text-3xl text-balance">
                  <ScrambleText
                    text={t('De las soluciones aplicadas a la tecnología propia.', 'From applied solutions to technology of our own.')}
                    mode="typewriter"
                    trigger="inView"
                    delay={80}
                    duration={640}
                    textClassName="byral-text-metallic"
                  />
                </h2>
              </StaggerItem>
              <StaggerItem y={14} duration={0.48}>
                <p className="text-sm text-[var(--text-2)] leading-relaxed">
                  {t(
                    'Combinamos servicios de software, automatización y sistemas con investigación y productos propios. No todas las líneas están comercializadas: cada una se comunica según su etapa real.',
                    'We combine software, automation, and systems services with research and our own products. Not every line is commercialized: each is communicated according to its real stage.'
                  )}
                </p>
              </StaggerItem>
              <StaggerItem y={12} duration={0.44}>
                <div className="pt-2">
                  <Button variant="secondary" size="sm" to="/technology">
                    <span>{t('Ver arquitectura tecnológica', 'View technology areas')}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Button>
                </div>
              </StaggerItem>

              {/* Hover-Synced Silicon & Interface Visual Showcase */}
              <StaggerItem y={14} duration={0.48}>
                <div className="mt-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-sm">
                  <Link
                    to="/technology"
                    onClick={() => playCue('tap')}
                    data-cursor="photo"
                    aria-label={t('Explorar área tecnológica', 'Explore technology area')}
                    className="group/preview relative block aspect-[16/10] overflow-hidden bg-[var(--bg-inset)]"
                  >
                    <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/preview:scale-[1.045]">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeCapPreview.src}
                          src={activeCapPreview.src}
                          alt={locale === 'es' ? activeCapPreview.altEs : activeCapPreview.altEn}
                          referrerPolicy="no-referrer"
                          initial={prefersReduced ? false : { opacity: 0.25, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={prefersReduced ? undefined : { opacity: 0.25 }}
                          transition={{ duration: 0.34, ease: PRECISION_EASE }}
                          className="w-full h-full object-cover"
                        />
                      </AnimatePresence>
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover/preview:from-black/88"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/16 to-transparent -skew-x-12 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/preview:translate-x-full"
                    />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10.5px] text-white/95">
                      <span className="truncate">
                        {locale === 'es' ? activeCapPreview.tagEs : activeCapPreview.tagEn}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/35 px-2 py-0.5 text-[10px] opacity-0 translate-y-1 transition-all duration-300 group-hover/preview:opacity-100 group-hover/preview:translate-y-0 shrink-0">
                        {t('Explorar', 'Explore')}
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                  <div className="px-3 py-2 flex items-center justify-between gap-2 border-t border-[var(--border)]/75 bg-[var(--bg-elevated)]/70">
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      {t('Vista previa · enfoca una capacidad', 'Preview · focus a capability')}
                    </span>
                    <div className="flex items-center gap-1">
                      {['01', '02', '03', '04'].map((idx) => {
                        const isCurrent = previewCapIdx === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              playCue('tap');
                              setAutoCapIdx(idx);
                              setHoveredCapIdx(null);
                            }}
                            aria-label={`${t('Vista', 'Preview')} ${idx}`}
                            aria-pressed={isCurrent}
                            className={`px-1.5 py-0.5 rounded-[4px] font-mono text-[10px] transition-colors cursor-pointer ${
                              isCurrent
                                ? 'bg-[var(--violet)] text-white'
                                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                            }`}
                          >
                            {idx}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>

            <StaggerGroup
              stagger={0.07}
              replay
              className="lg:col-span-8 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]"
            >
              {CAPABILITIES_LIST[locale].map((cap) => {
                const isRowHovered = hoveredCapIdx === cap.index;
                return (
                  <StaggerItem key={cap.index} y={10}>
                    <Link
                      to="/technology"
                      onClick={() => playCue('tap')}
                      onMouseEnter={() => {
                        setHoveredCapIdx(cap.index);
                        setAutoCapIdx(cap.index);
                        playCue('hover');
                      }}
                      onMouseLeave={() => setHoveredCapIdx((curr) => (curr === cap.index ? null : curr))}
                      onFocus={() => {
                        setHoveredCapIdx(cap.index);
                        setAutoCapIdx(cap.index);
                      }}
                      onBlur={() => setHoveredCapIdx((curr) => (curr === cap.index ? null : curr))}
                      className="group relative py-6 px-3.5 -mx-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-center rounded-[10px] block"
                    >
                      {isRowHovered && !prefersReduced && (
                        <motion.span
                          layoutId="home-cap-hover"
                          transition={{ type: 'spring', stiffness: 410, damping: 32 }}
                          className="pointer-events-none absolute inset-0 rounded-[10px] bg-[var(--violet)]/[0.065] border border-[var(--violet)]/26"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`relative sm:col-span-1 font-mono text-xs tabular-nums transition-colors duration-150 ${
                          isRowHovered ? 'text-[var(--violet-bright)]' : 'text-[var(--violet)]'
                        }`}
                      >
                        {cap.index}
                      </span>
                      <div className="relative sm:col-span-5 flex items-center gap-3 min-w-0">
                        <CapabilitySvgGlyph2D index={cap.index} active={isRowHovered} />
                        <h3
                          className={`font-display font-medium text-base text-[var(--text)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isRowHovered ? 'translate-x-1 text-[var(--violet)] dark:text-[var(--violet-soft)]' : 'translate-x-0'
                          }`}
                        >
                          {cap.title}
                        </h3>
                      </div>
                      <p className="relative sm:col-span-5 text-sm text-[var(--text-2)] leading-relaxed">{cap.detail}</p>
                      <span className="relative hidden sm:flex sm:col-span-1 justify-end items-center">
                        <ArrowUpRight
                          className={`w-4 h-4 transition-all duration-200 ${
                            isRowHovered
                              ? 'opacity-100 translate-x-0 translate-y-0 text-[var(--violet)]'
                              : 'opacity-0 -translate-x-1 translate-y-1 text-[var(--text-muted)]'
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
        <div className="byral-hairline-divider" aria-hidden="true" />
      </section>

      {/* Section 05: Engineering Journal & Recent Notes */}
      <JournalPreviewSection />

      {/* Section 06: Spatial Horizon Emblem + Direct Collaboration Contact */}
      <section id="direct-contact" className="bg-[var(--bg)] scroll-mt-16">
        <ScrollReveal
          scaleRange={[0.94, 1]}
          opacityRange={[0.35, 1]}
          yRange={[20, 0]}
          offset={['start 0.96', 'end 0.72']}
        >
          <HorizonEmblem />
        </ScrollReveal>

        <DirectContactSection />
      </section>

      <HomeSectionCompass />

      <Suspense fallback={null}>
        <ProductDetailModal
          projectId={modalProjectId}
          onClose={() => setModalProjectId(null)}
          onSelectProject={setModalProjectId}
        />
      </Suspense>
    </div>
  );
}
