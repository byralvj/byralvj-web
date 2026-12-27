import { ArrowRight, ArrowUpRight, Box, Cpu, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { ByleMockup } from '../components/mockups/ByleMockup';
import { ByosSpatialMockup } from '../components/mockups/ByosSpatialMockup';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/ui/Primitives';
import { ReadingProgress } from '../components/ui/ReadingProgress';
import { DEFAULT_VIEWPORT, PRECISION_EASE, Reveal } from '../components/ui/Reveal';
import { ScrambleText } from '../components/ui/ScrambleText';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { TechStackHeroStage } from '../components/ui/TechStackHeroStage';
import { useI18n } from '../lib/i18n';
import { Link } from '../lib/router';
import { useSound } from '../lib/sound';

const EcosystemNetworkD3 = lazy(() =>
  import('../components/ui/EcosystemNetworkD3').then((m) => ({ default: m.EcosystemNetworkD3 }))
);

type PipelineId = 'silicon' | 'runtime' | 'nexo' | 'byos';
type NexoTabId = 'clarity' | 'quiet' | 'modest';
type ByleStepId = 'syntax' | 'arena' | 'execution';
type ByosPrincipleId = 'purpose' | 'continuity' | 'degradation';

export function TechnologyPage() {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const [activeId, setActiveId] = useState('nexo-layer');
  const [activePipeline, setActivePipeline] = useState<PipelineId>('silicon');
  const [nexoTab, setNexoTab] = useState<NexoTabId>('clarity');
  const [byleStep, setByleStep] = useState<ByleStepId>('arena');
  const [byosPrinciple, setByosPrinciple] = useState<ByosPrincipleId>('purpose');

  const scrollToSection = (id: string) => {
    playCue('tap');
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navChapters = [
    { id: 'nexo-layer', num: '01', label: t('NEXO · Conexión', 'NEXO · Connection') },
    { id: 'byle-layer', num: '02', label: t('BYLE · Investigación', 'BYLE · Research') },
    { id: 'byos-layer', num: '03', label: t('BYOS · Visión futura', 'BYOS · Future vision') },
    { id: 'craft-layer', num: '04', label: t('Criterio y evidencia', 'Craft & evidence') },
  ];

  const pipelineStages: Array<{
    id: PipelineId;
    step: string;
    label: string;
    domain: string;
    summary: string;
    metricLabel: string;
    targetSection: string;
  }> = [
    {
      id: 'silicon',
      step: '01',
      label: t('Fundamentos de lenguaje (BYLE)', 'Language foundations (BYLE)'),
      domain: t('Investigación', 'Research'),
      summary: t(
        'Exploración de sintaxis, semántica, modelo de ejecución, compiladores y herramientas para un lenguaje de programación propio.',
        'Exploring syntax, semantics, execution model, compilers, and tooling for an original programming language.'
      ),
      metricLabel: t('En investigación', 'In research'),
      targetSection: 'byle-layer',
    },
    {
      id: 'runtime',
      step: '02',
      label: t('Integración y automatización', 'Integration & automation'),
      domain: t('Servicios aplicados', 'Applied services'),
      summary: t(
        'Desarrollo de software, integración de sistemas, automatización de procesos y soluciones para operaciones reales.',
        'Software development, systems integration, process automation, and solutions for real operations.'
      ),
      metricLabel: t('Línea aplicada', 'Applied track'),
      targetSection: 'craft-layer',
    },
    {
      id: 'nexo',
      step: '03',
      label: t('Conexión (NEXO)', 'Connection (NEXO)'),
      domain: t('Consumer + Business', 'Consumer + Business'),
      summary: t(
        'Plataforma que conecta personas, empresas, actividades, oportunidades, productos, servicios y lugares.',
        'Platform connecting people, businesses, activities, opportunities, products, services, and places.'
      ),
      metricLabel: t('En desarrollo', 'In development'),
      targetSection: 'nexo-layer',
    },
    {
      id: 'byos',
      step: '04',
      label: t('Entorno computacional (BYOS)', 'Computational environment (BYOS)'),
      domain: t('Personas y contexto', 'People & context'),
      summary: t(
        'Visión de largo plazo de un sistema operativo propio, con espacios de trabajo, componentes y objetos digitales.',
        'Long-term vision for an operating system of our own, with workspaces, components, and digital objects.'
      ),
      metricLabel: t('Visión futura', 'Future vision'),
      targetSection: 'byos-layer',
    },
  ];

  const nexoViews: Record<
    NexoTabId,
    {
      label: string;
      image: string;
      alt: string;
      caption: string;
      heading: string;
      detail: string;
      specA: string;
      specB: string;
    }
  > = {
    clarity: {
      label: t('Conexión cotidiana', 'Everyday connection'),
      image: '/src/assets/images/nexo_workspace_glass.avif',
      alt: t('Escritorio oscuro con portátil y paneles de vidrio conectados por luz violeta', 'Dark desk with laptop and glass panels connected by violet light'),
      caption: t('Personas y oficios reales', 'Real people & local craft'),
      heading: t('Una capa para que las personas conecten', 'A layer for people to connect'),
      detail: t(
        'NEXO busca relacionar personas, empresas, actividades, oportunidades, productos, servicios y lugares con menos fricción y más contexto.',
        'NEXO aims to connect people, businesses, activities, opportunities, products, services, and places with less friction and more context.'
      ),
      specA: t('Enfoque: conexión útil', 'Focus: useful connection'),
      specB: t('En desarrollo', 'In development'),
    },
    quiet: {
      label: t('Consumer + Business', 'Consumer + Business'),
      image: '/src/assets/images/tech_fiber_hub.avif',
      alt: t('Procesador oscuro conectado a paneles de vidrio por fibras de luz violeta', 'Dark processor linked to glass panels by violet fiber light'),
      caption: t('Dos entornos · Un mismo núcleo', 'Two environments · One shared core'),
      heading: t('Identidad, relaciones, búsqueda y mensajería', 'Identity, relationships, search & messaging'),
      detail: t(
        'Consumer y Business comparten identidad, relaciones, búsqueda, mensajería, mapas y notificaciones, con experiencias adaptadas a cada necesidad.',
        'Consumer and Business share identity, relationships, search, messaging, maps, and notifications, with experiences tailored to each need.'
      ),
      specA: t('Núcleo compartido', 'Shared core'),
      specB: t('Privacidad y control', 'Privacy & control'),
    },
    modest: {
      label: t('Mapa Vivo', 'Living Map'),
      image: '/src/assets/images/nexo_hero_terrain.avif',
      alt: t('Mapa isométrico del territorio con flujos de datos luminosos hacia la ciudad', 'Isometric terrain map with luminous data streams flowing toward the city'),
      caption: t('Tiempo real · Geografía · Intención', 'Real time · Geography · Intent'),
      heading: t('El territorio como parte de la experiencia', 'Territory as part of the experience'),
      detail: t(
        'El Mapa Vivo busca relacionar tiempo real, geografía e intención. Comenzará con una vertical y una geografía acotadas antes de ampliar cobertura.',
        'The Living Map aims to connect real time, geography, and intent. It will start with one focused vertical and geography before expanding coverage.'
      ),
      specA: t('Base conceptual', 'Conceptual core'),
      specB: t('Sin lanzamiento público', 'No public release'),
    },
  };

  const byleSteps: Array<{
    id: ByleStepId;
    num: string;
    title: string;
    summary: string;
    codeNote: string;
  }> = [
    {
      id: 'syntax',
      num: '01',
      title: t('Sintaxis y semántica', 'Syntax & semantics'),
      summary: t(
        'Exploración de reglas y formas de expresión que resulten comprensibles y consistentes.',
        'Exploring rules and forms of expression that are understandable and consistent.'
      ),
      codeNote: t('Objetivos y límites del lenguaje en definición', 'Language goals and limits under definition'),
    },
    {
      id: 'arena',
      num: '02',
      title: t('Modelo de ejecución', 'Execution model'),
      summary: t(
        'Estudio de alternativas de ejecución y gestión de recursos sin afirmar ventajas no demostradas.',
        'Studying execution and resource-management alternatives without claiming unproven advantages.'
      ),
      codeNote: t('Hipótesis de diseño sujetas a verificación', 'Design hypotheses subject to verification'),
    },
    {
      id: 'execution',
      num: '03',
      title: t('Compiladores y herramientas', 'Compilers & tooling'),
      summary: t(
        'Investigación sobre analizadores, traductores y utilidades que acompañen la construcción del lenguaje.',
        'Researching analyzers, translators, and utilities supporting the language’s development.'
      ),
      codeNote: t('Sin compilador ni especificación pública aún', 'No public compiler or specification yet'),
    },
  ];

  const byosPrinciples: Array<{
    id: ByosPrincipleId;
    title: string;
    tag: string;
    detail: string;
  }> = [
    {
      id: 'purpose',
      title: t('Objetos digitales con identidad', 'Digital objects with identity'),
      tag: t('Propiedades y acciones', 'Properties & actions'),
      detail: t(
        'Cada objeto digital puede tener identidad, propiedades, permisos y acciones, y organizarse en espacios de trabajo por contexto.',
        'Each digital object can carry identity, properties, permissions, and actions, organized into workspaces by context.'
      ),
    },
    {
      id: 'continuity',
      title: t('Espacios de trabajo y componentes', 'Workspaces & components'),
      tag: t('Contexto compartido', 'Shared context'),
      detail: t(
        'BYOS explora componentes combinables y continuidad entre tareas, sin fragmentar la experiencia en aplicaciones aisladas.',
        'BYOS explores combinable components and continuity across tasks, without fragmenting experience into isolated apps.'
      ),
    },
    {
      id: 'degradation',
      title: t('2D, 2.5D y 3D cuando son útiles', '2D, 2.5D & 3D when useful'),
      tag: t('Físico-digital', 'Physical-digital'),
      detail: t(
        'Explora representaciones espaciales cuando aportan claridad, además de la conexión entre objetos físicos y digitales.',
        'Explores spatial representations when they add clarity, plus connections between physical and digital objects.'
      ),
    },
  ];

  const activePipelineData = pipelineStages.find((s) => s.id === activePipeline) || pipelineStages[0];
  const currentNexoView = nexoViews[nexoTab];
  const currentByleStep = byleSteps.find((s) => s.id === byleStep) || byleSteps[1];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-22% 0px -62% 0px' }
    );

    ['nexo-layer', 'byle-layer', 'byos-layer', 'craft-layer'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
      <ReadingProgress />
      <Breadcrumbs />

      {/* Interactive 12-Col Architectural Technology Hero */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[var(--border)] items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3.5">
            <p className="font-mono text-xs text-[var(--violet)]">
              <ScrambleText
                text={t('Arquitectura tecnológica · ByralVJ', 'Technology architecture · ByralVJ')}
                mode="scramble"
                trigger="mount"
                duration={440}
              />
            </p>
            <h1 className="font-display font-semibold text-3xl sm:text-5xl lg:text-[52px] leading-[1.04] tracking-[-0.035em] text-balance">
              <ScrambleText
                text={t(
                  'De las soluciones aplicadas a la tecnología propia.',
                  'From applied solutions to technology of our own.'
                )}
                mode="typewriter"
                trigger="mount"
                delay={50}
                duration={680}
                textClassName="byral-text-metallic"
              />
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed max-w-[54ch]">
              {t(
                'En ByralVJ combinamos servicios de software, automatización y sistemas con investigación y productos propios: NEXO (en desarrollo), BYLE (en investigación) y BYOS (visión futura).',
                'At ByralVJ we combine software, automation, and systems services with research and our own products: NEXO (in development), BYLE (in research), and BYOS (future vision).'
              )}
            </p>
          </div>

          {/* Quick-Jump Architectural Rail */}
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            {[
              { id: 'nexo-layer', num: '01', name: 'NEXO', sub: t('Producto', 'Product') },
              { id: 'byle-layer', num: '02', name: 'BYLE', sub: t('Investigación', 'Research') },
              { id: 'byos-layer', num: '03', name: 'BYOS', sub: t('Visión futura', 'Future vision') },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="group text-left rounded-[10px] border border-[var(--border)] bg-[var(--surface)]/75 hover:border-[var(--violet)]/60 hover:bg-[var(--violet)]/[0.04] px-3 py-2.5 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-[var(--violet)] tabular-nums">{item.num}</span>
                  <ArrowUpRight className="w-3 h-3 text-[var(--text-muted)] group-hover:text-[var(--violet)] transition-colors" aria-hidden="true" />
                </div>
                <p className="font-display font-semibold text-sm text-[var(--text)] mt-1">{item.name}</p>
                <p className="font-mono text-[10px] text-[var(--text-2)] truncate">{item.sub}</p>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button variant="primary" size="md" to="/ecosystem">
              <span>{t('Explorar el ecosistema', 'Explore ecosystem')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button variant="secondary" size="md" to="/contact?topic=byle">
              <span>{t('Contactar ingeniería', 'Contact engineering')}</span>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <TechStackHeroStage onJumpLayer={scrollToSection} />
        </div>
      </header>

      {/* Interactive End-to-End Signal Flow Pipeline */}
      <section aria-label={t('Flujo de señal entre capas', 'Cross-layer signal pipeline')} className="py-10 border-b border-[var(--border)] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[var(--violet)]">
              {t('Canal continuo de ingeniería', 'Continuous engineering pipeline')}
            </p>
            <h2 className="font-display font-semibold text-xl sm:text-2xl text-[var(--text)]">
              {t('De los servicios aplicados a la investigación y la visión', 'From applied services to research and vision')}
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {t('Selecciona una etapa para inspeccionar', 'Select a stage to inspect')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {pipelineStages.map((stage, idx) => {
            const isSelected = activePipeline === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  playCue('tap');
                  setActivePipeline(stage.id);
                }}
                onMouseEnter={() => setActivePipeline(stage.id)}
                className={`relative text-left rounded-[11px] border p-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[var(--violet)] bg-[var(--violet)]/[0.06] shadow-[0_12px_28px_-16px_rgba(98,70,234,0.35)]'
                    : 'border-[var(--border)] bg-[var(--surface)]/75 hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] mb-2">
                  <span className={isSelected ? 'text-[var(--violet)] font-medium' : 'text-[var(--text-muted)]'}>
                    {stage.step} · {stage.domain}
                  </span>
                  {idx < pipelineStages.length - 1 && (
                    <ArrowRight
                      className={`hidden lg:block w-3.5 h-3.5 transition-transform ${
                        isSelected ? 'text-[var(--violet)] translate-x-0.5' : 'text-[var(--border-strong)]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="font-display font-semibold text-[15px] text-[var(--text)]">{stage.label}</p>
                <p className="font-mono text-[10px] text-[var(--text-2)] mt-1">{stage.metricLabel}</p>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePipelineData.id}
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: PRECISION_EASE }}
            className="rounded-[11px] border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1 max-w-3xl">
              <span className="font-mono text-[11px] text-[var(--violet)]">
                {activePipelineData.step} · {activePipelineData.label}
              </span>
              <p className="text-sm text-[var(--text-body)] leading-relaxed">{activePipelineData.summary}</p>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection(activePipelineData.targetSection)}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--violet)] hover:text-[var(--text)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t('Ir a especificación', 'Inspect specification')}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Interactive Ecosystem Force Graph */}
      <section aria-label={t('Mapa interactivo de conexiones técnicas', 'Interactive technical connections map')} className="py-12 border-b border-[var(--border)] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[var(--violet)]">{t('Grafo vivo del ecosistema', 'Live ecosystem graph')}</p>
            <h2 className="font-display font-semibold text-2xl text-[var(--text)]">
              {t('Cómo se relacionan nuestras áreas de investigación y producto', 'How our research and product tracks connect')}
            </h2>
          </div>
          <p className="text-xs font-mono text-[var(--text-muted)]">
            {t('Filtra por iniciativa o arrastra cualquier nodo', 'Filter by initiative or drag any node')}
          </p>
        </div>
        <Suspense fallback={<div aria-hidden="true" className="w-full min-h-[420px] rounded-[18px] byral-surface" />}>
          <EcosystemNetworkD3 />
        </Suspense>
      </section>

      {/* Deep Architectural Chapters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-14 items-start">
        {/* Sticky Chapter Index */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-[var(--text-muted)]">{t('Arquitectura detallada', 'Detailed architecture')}</p>
            <nav aria-label={t('Índice de tecnología', 'Technology index')} className="divide-y divide-[var(--border)]/65 border-t border-b border-[var(--border)]">
              {navChapters.map((sec) => {
                const active = activeId === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(sec.id);
                    }}
                    className={`flex items-center justify-between gap-3 py-3 text-sm transition-colors ${
                      active ? 'text-[var(--text)] font-medium' : 'text-[var(--text-2)] hover:text-[var(--text)]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className={`font-mono text-xs tabular-nums ${active ? 'text-[var(--violet)]' : 'text-[var(--text-muted)]'}`}>
                        {sec.num}
                      </span>
                      <span>{sec.label}</span>
                    </span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[var(--violet)]" aria-hidden="true" />}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="space-y-2.5 text-xs text-[var(--text-2)]">
            <p className="leading-relaxed">
              {t(
                '¿Quieres revisar la filosofía completa del ecosistema o conversar con el equipo de ingeniería?',
                'Want to review the full ecosystem thesis or speak directly with our engineering team?'
              )}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link to="/ecosystem" className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[var(--violet)] hover:underline">
                <span>{t('Ver ecosistema', 'View ecosystem')}</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </Link>
              <Link to="/contact?topic=byle" className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[var(--text)] hover:text-[var(--violet)] transition-colors">
                <span>{t('Contactar ingeniería', 'Contact engineering')}</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Right Detailed Chapters */}
        <div className="lg:col-span-8 space-y-16">
          {/* 01 NEXO Interactive Multi-Image Architectural Showcase */}
          <motion.section
            id="nexo-layer"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={DEFAULT_VIEWPORT}
            transition={{ duration: 0.45, ease: PRECISION_EASE }}
            className="scroll-mt-24 pb-14 border-b border-[var(--border)] space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[var(--violet)] tabular-nums">01</span>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
                  {t('NEXO — Plataforma de conexión', 'NEXO — Connection platform')}
                </h2>
              </div>
              <StatusBadge status="development" compact />
            </div>

            <p className="text-base text-[var(--text-body)] leading-relaxed max-w-[64ch]">
              {t(
                'NEXO es la iniciativa principal de ByralVJ, actualmente en desarrollo. Conectará personas, empresas, actividades, oportunidades, productos, servicios y lugares mediante dos entornos —Consumer y Business— y el Mapa Vivo.',
                'NEXO is ByralVJ’s flagship initiative, currently in development. It will connect people, businesses, activities, opportunities, products, services, and places through two environments —Consumer and Business— and the Living Map.'
              )}
            </p>

            {/* 3-Tab Architectural Selector */}
            <div
              role="tablist"
              aria-label={t('Prioridades técnicas de NEXO', 'NEXO technical priorities')}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2"
            >
              {(['clarity', 'quiet', 'modest'] as NexoTabId[]).map((tabId, index) => {
                const active = nexoTab === tabId;
                return (
                  <button
                    key={tabId}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      playCue('tap');
                      setNexoTab(tabId);
                    }}
                    className={`rounded-[9px] border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--violet)] bg-[var(--violet)]/[0.08] text-[var(--text)]'
                        : 'border-[var(--border)] bg-[var(--surface)]/70 text-[var(--text-2)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span className="block font-mono text-[10px] text-[var(--violet)]">0{index + 1}</span>
                    <span className="font-display font-medium text-xs sm:text-[13px]">{nexoViews[tabId].label}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-6 relative aspect-[4/3] overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg-elevated)] group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={nexoTab}
                    initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: PRECISION_EASE }}
                    className="absolute inset-0"
                  >
                    <img
                      src={currentNexoView.image}
                loading="lazy"
                decoding="async"
                      alt={currentNexoView.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <span className="absolute bottom-3 left-3.5 font-mono text-[11px] text-white/95">
                      {currentNexoView.caption}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="md:col-span-6 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={nexoTab}
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: PRECISION_EASE }}
                    className="space-y-3"
                  >
                    <span className="font-mono text-[11px] text-[var(--violet)]">{currentNexoView.label}</span>
                    <h3 className="font-display font-semibold text-lg text-[var(--text)] leading-snug">
                      {currentNexoView.heading}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[var(--text-2)] leading-relaxed">
                      {currentNexoView.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-3 border-t border-[var(--border)] grid grid-cols-2 gap-2 font-mono text-[10.5px] text-[var(--text-muted)]">
                  <span>{currentNexoView.specA}</span>
                  <span className="text-right text-[var(--violet)]">{currentNexoView.specB}</span>
                </div>
              </div>
            </div>

            <div>
              <Link to="/products/nexo" className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text)] hover:text-[var(--violet)] transition-colors">
                <span>{t('Ver estado de NEXO', 'View NEXO status')}</span>
                <ArrowRight className="w-4 h-4 text-[var(--violet)]" aria-hidden="true" />
              </Link>
            </div>
          </motion.section>

          {/* 02 BYLE Language Research + Systems Visual */}
          <motion.section
            id="byle-layer"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={DEFAULT_VIEWPORT}
            transition={{ duration: 0.45, ease: PRECISION_EASE }}
            className="scroll-mt-24 pb-14 border-b border-[var(--border)] space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[var(--violet)] tabular-nums">02</span>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
                  {t('BYLE — Investigación de lenguaje propio', 'BYLE — Original language research')}
                </h2>
              </div>
              <StatusBadge status="research" compact />
            </div>

            <p className="text-base text-[var(--text-body)] leading-relaxed max-w-[64ch]">
              {t(
                'BYLE es una iniciativa de investigación y construcción para explorar sintaxis, semántica, modelo de ejecución, compiladores y herramientas. No se anuncian ventajas de rendimiento, seguridad o eficiencia sin pruebas comparables y reproducibles; aún no existe un compilador público.',
                'BYLE is a research and build initiative exploring syntax, semantics, execution model, compilers, and tooling. No performance, safety, or efficiency advantages are claimed without comparable, reproducible benchmarks; there is no public compiler yet.'
              )}
            </p>

            {/* 3-Step Execution Pipeline + Anodized Hardware Cover */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              <div className="md:col-span-7 flex flex-col justify-between gap-2.5">
                {byleSteps.map((step) => {
                  const selected = byleStep === step.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => {
                        playCue('tap');
                        setByleStep(step.id);
                      }}
                      className={`text-left rounded-[10px] border p-4 transition-colors cursor-pointer ${
                        selected
                          ? 'border-[var(--violet)] bg-[var(--violet)]/[0.06]'
                          : 'border-[var(--border)] bg-[var(--surface)]/75 hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-semibold text-sm text-[var(--text)]">
                          <span className="font-mono text-xs text-[var(--violet)] mr-2">{step.num}</span>
                          {step.title}
                        </span>
                        <Cpu className={`w-3.5 h-3.5 ${selected ? 'text-[var(--violet)]' : 'text-[var(--text-muted)]'}`} aria-hidden="true" />
                      </div>
                      <p className="text-xs text-[var(--text-2)] mt-1.5 leading-relaxed">{step.summary}</p>
                    </button>
                  );
                })}
              </div>

              <div className="md:col-span-5 relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg-elevated)] min-h-[220px] group">
                <img
                  src="/src/assets/images/byle_core_crystal.avif"
                loading="lazy"
                decoding="async"
                  alt={t('Núcleo de cristal con módulos hexagonales y anillos violeta representando BYLE', 'Glass crystal core with hexagonal modules and violet rings representing BYLE')}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 space-y-1">
                  <span className="font-mono text-[10px] text-[#B5A7FF] block">
                    {currentByleStep.num} · {currentByleStep.title}
                  </span>
                  <p className="text-xs text-white/90 font-medium">{currentByleStep.codeNote}</p>
                </div>
              </div>
            </div>

            <ByleMockup embedded />

            <div>
              <Link to="/projects/byle" className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text)] hover:text-[var(--violet)] transition-colors">
                <span>{t('Explorar investigación BYLE', 'Explore BYLE research')}</span>
                <ArrowRight className="w-4 h-4 text-[var(--violet)]" aria-hidden="true" />
              </Link>
            </div>
          </motion.section>

          {/* 03 BYOS Spatial Layer + Cards */}
          <motion.section
            id="byos-layer"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={DEFAULT_VIEWPORT}
            transition={{ duration: 0.45, ease: PRECISION_EASE }}
            className="scroll-mt-24 pb-14 border-b border-[var(--border)] space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[var(--violet)] tabular-nums">03</span>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
                  {t('BYOS — Visión de entorno computacional', 'BYOS — Computational environment vision')}
                </h2>
              </div>
              <StatusBadge status="future" compact />
            </div>

            <p className="text-base text-[var(--text-body)] leading-relaxed max-w-[64ch]">
              {t(
                'BYOS es la visión de largo plazo de un sistema operativo o entorno computacional propio, organizado alrededor de las personas y su contexto. No es un producto disponible: avanzará mediante investigación y prototipos verificables.',
                'BYOS is the long-term vision for an operating system or computational environment of our own, organized around people and their context. It is not an available product: it will advance through research and verifiable prototypes.'
              )}
            </p>

            {/* Clickable Spatial Architecture Principles + Monolith Cover */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              <div className="md:col-span-5 relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg-elevated)] min-h-[210px] group">
                <img
                  src="/src/assets/images/byos_spatial_portal.avif"
                loading="lazy"
                decoding="async"
                  alt={t('Persona con visor frente a un muro espacial de hexágonos violeta para BYOS', 'Person wearing a visor facing a violet hexagonal spatial wall for BYOS')}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between font-mono text-[10.5px] text-white/90">
                  <span>{t('Espacio tridimensional', 'Spatial architecture')}</span>
                  <Box className="w-3.5 h-3.5 text-[#B5A7FF]" aria-hidden="true" />
                </div>
              </div>

              <div className="md:col-span-7 grid grid-cols-1 gap-2.5">
                {byosPrinciples.map((card) => {
                  const selected = byosPrinciple === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        playCue('tap');
                        setByosPrinciple(card.id);
                      }}
                      className={`text-left rounded-[10px] border px-4 py-3 transition-colors cursor-pointer ${
                        selected
                          ? 'border-[var(--violet)] bg-[var(--violet)]/[0.06]'
                          : 'border-[var(--border)] bg-[var(--surface)]/75 hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-semibold text-sm text-[var(--text)]">{card.title}</span>
                        <span className="font-mono text-[10px] text-[var(--violet)]">{card.tag}</span>
                      </div>
                      <p className="text-xs text-[var(--text-2)] mt-1 leading-relaxed">{card.detail}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <ByosSpatialMockup interactive embedded />

            <div>
              <Link to="/vision/byos" className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text)] hover:text-[var(--violet)] transition-colors">
                <span>{t('Conocer la visión BYOS', 'Read BYOS vision')}</span>
                <ArrowRight className="w-4 h-4 text-[var(--violet)]" aria-hidden="true" />
              </Link>
            </div>
          </motion.section>

          {/* 04 Craft & Sustainability Interactive Spotlight Cards */}
          <Reveal className="scroll-mt-24 space-y-6">
            <section id="craft-layer" className="space-y-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[var(--violet)] tabular-nums">04</span>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
                  {t('Criterios de ingeniería aplicada', 'Applied engineering criteria')}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    index: 'A',
                    icon: Zap,
                    title: t('Ética ecológica', 'Ecological ethics'),
                    detail: t(
                      'Procuramos que el software aproveche mejor el hardware disponible y reduzca consumo innecesario, sin sacrificar claridad ni accesibilidad.',
                      'We aim for software that makes better use of available hardware and reduces unnecessary consumption, without sacrificing clarity or accessibility.'
                    ),
                  },
                  {
                    index: 'B',
                    icon: Sparkles,
                    title: t('Asistencia honesta', 'Honest assistance'),
                    detail: t(
                      'Cuando incorporamos automatización o IA, debe clarificar el juicio humano sin ocultar cómo opera ni exagerar capacidades.',
                      'When automation assists, it must clarify human judgment rather than hiding behind opaque behavior or hype.'
                    ),
                  },
                  {
                    index: 'C',
                    icon: ShieldCheck,
                    title: t('Contraste y teclado', 'Contrast & keyboard'),
                    detail: t(
                      'Modos Alabastro y Nocturno verificados, atajo global ⌘K y respeto estricto a prefers-reduced-motion.',
                      'Verified Alabastro and Nocturno modes, global ⌘K command flows, and strict prefers-reduced-motion compliance.'
                    ),
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <SpotlightCard key={card.index} className="p-5 flex flex-col justify-between gap-4">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="text-[var(--violet)]">{card.index}</span>
                        <Icon className="w-4 h-4 text-[var(--violet)]" aria-hidden="true" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="font-display font-semibold text-base text-[var(--text)]">{card.title}</h3>
                        <p className="text-xs text-[var(--text-2)] leading-relaxed">{card.detail}</p>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <Button variant="primary" to="/ecosystem">
                  <span>{t('Explorar el ecosistema', 'Explore ecosystem')}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button variant="secondary" to="/journal">
                  <span>{t('Leer ensayos en Journal', 'Read Journal essays')}</span>
                </Button>
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
