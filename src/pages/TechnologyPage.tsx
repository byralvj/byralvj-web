import { ArrowRight, ArrowUpRight, Box, Cpu, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { ByleMockup } from '../components/mockups/ByleMockup';
import { ByosSpatialMockup } from '../components/mockups/ByosSpatialMockup';
import { Button } from '../components/ui/Button';
import { EcosystemNetworkD3 } from '../components/ui/EcosystemNetworkD3';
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
    { id: 'nexo-layer', num: '01', label: t('NEXO · Capa humana', 'NEXO · Human layer') },
    { id: 'byle-layer', num: '02', label: t('byle · Bajo nivel', 'byle · Low-level') },
    { id: 'byos-layer', num: '03', label: t('BYOS · Espacio 3D', 'BYOS · 3D space') },
    { id: 'craft-layer', num: '04', label: t('Criterio y eficiencia', 'Craft & efficiency') },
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
      label: t('Silicio & Memoria (byle)', 'Silicon & Memory (byle)'),
      domain: t('Fundamento determinista', 'Deterministic base'),
      summary: t(
        'Regiones de vida explícitas sin recolección de basura oculta ni pausas erráticas en el procesador.',
        'Explicit memory regions with zero hidden garbage collection or erratic CPU stalls.'
      ),
      metricLabel: t('Control estático', 'Static guarantees'),
      targetSection: 'byle-layer',
    },
    {
      id: 'runtime',
      step: '02',
      label: t('Runtime ligero', 'Lightweight Runtime'),
      domain: t('Transporte y estado', 'Transport & state'),
      summary: t(
        'Estructuras compactas optimizadas para redes intermitentes, menor consumo energético y arranque inmediato.',
        'Compact structures tuned for intermittent networks, lower battery draw, and instant startup.'
      ),
      metricLabel: t('Bajo impacto eléctrico', 'Low thermal budget'),
      targetSection: 'byle-layer',
    },
    {
      id: 'nexo',
      step: '03',
      label: t('Experiencia cotidiana (NEXO)', 'Everyday Layer (NEXO)'),
      domain: t('Escala humana', 'Human scale'),
      summary: t(
        'Interfaz serena pensada para fortalecer el vínculo con el mundo físico sin métricas adictivas ni ruido.',
        'Calm interface shaped to strengthen real-world human connection without addictive loops.'
      ),
      metricLabel: t('En desarrollo activo', 'Active development'),
      targetSection: 'nexo-layer',
    },
    {
      id: 'byos',
      step: '04',
      label: t('Espacio 3D (BYOS)', '3D Space (BYOS)'),
      domain: t('Continuidad espacial', 'Spatial continuity'),
      summary: t(
        'Objetos funcionales en profundidad que unifican contexto y degradan suavemente según el dispositivo.',
        'Functional objects in depth unifying context and degrading gracefully per device class.'
      ),
      metricLabel: t('Visión futura', 'Future horizon'),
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
      label: t('Claridad cotidiana', 'Everyday clarity'),
      image: '/src/assets/images/journal_nexo_cover_1795730338109.jpg',
      alt: t('Taller artesanal local que inspira la cercanía humana dentro de NEXO', 'Local artisan workshop inspiring human connection in NEXO'),
      caption: t('Oficios reales · Escala humana', 'Real craft · Human scale'),
      heading: t('Jerarquía limpia sin pantallas saturadas', 'Clean hierarchy without cluttered screens'),
      detail: t(
        'Cada acción en NEXO responde a un motivo práctico de la vida real, evitando menús ornamentales o flujos que secuestren el tiempo.',
        'Every action inside NEXO serves a practical real-world need, avoiding ornamental menus or time-draining loops.'
      ),
      specA: t('Foco: Intención directa', 'Focus: Direct intent'),
      specB: t('WCAG AA verificado', 'Verified WCAG AA'),
    },
    quiet: {
      label: t('Cero ruido', 'Zero noise'),
      image: '/src/assets/images/about_studio_architecture_1796571563495.jpg',
      alt: t('Estudio byral al atardecer frente a las montañas como símbolo de calma digital', 'byral studio facing the mountains at twilight representing digital calm'),
      caption: t('Atención respetada · Ritmo sereno', 'Respected attention · Calm rhythm'),
      heading: t('Arquitectura sin algoritmos de retención', 'Architecture free of retention traps'),
      detail: t(
        'Diseñamos para que el usuario resuelva lo que necesita y vuelva a su entorno físico. Cero notificaciones artificiales ni feeds infinitos.',
        'Designed so people accomplish what matters and return to their physical world. Zero artificial urgencies or infinite feeds.'
      ),
      specA: t('Sin venta de atención', 'Zero attention brokering'),
      specB: t('Privacidad por diseño', 'Privacy by design'),
    },
    modest: {
      label: t('Hardware modesto', 'Modest hardware'),
      image: '/src/assets/images/about_mobile_ecology_1796571566657.jpg',
      alt: t('Manos sosteniendo dispositivo móvil oscuro frente a paisaje andino en Cochabamba', 'Hands holding dark mobile device overlooking Andean valley in Cochabamba'),
      caption: t('Rendimiento en teléfonos reales', 'Performance on real devices'),
      heading: t('Pensado para redes y dispositivos reales', 'Built for real-world networks and phones'),
      detail: t(
        'Priorizamos pesos mínimos, almacenamiento local prudente y renderizado fluido en teléfonos de gama media y conexiones variables.',
        'We prioritize tiny payloads, prudent local caching, and fluid rendering on everyday mid-range phones and variable networks.'
      ),
      specA: t('Consumo moderado', 'Low battery footprint'),
      specB: t('Tolerante a latencia', 'Latency resilient'),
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
      title: t('Sintaxis legible', 'Readable syntax'),
      summary: t(
        'Expresividad directa sin jeroglíficos innecesarios, para leer módulos críticos con serenidad.',
        'Direct expressiveness without cryptic syntax noise so critical modules remain calm to read.'
      ),
      codeNote: t('Declaración explícita de propiedad y alcance', 'Explicit ownership and scope declarations'),
    },
    {
      id: 'arena',
      num: '02',
      title: t('Arena determinista', 'Deterministic arena'),
      summary: t(
        'Regiones de vida acotadas donde la memoria se libera en bloque al cerrar la fase operativa.',
        'Scoped lifetime regions freeing memory predictably as each operational phase concludes.'
      ),
      codeNote: t('Cero fragmentación imprevista en tiempo real', 'Zero unpredictable runtime fragmentation'),
    },
    {
      id: 'execution',
      num: '03',
      title: t('Ejecución sin GC', 'GC-free execution'),
      summary: t(
        'Menor uso eléctrico, menor temperatura en silicio y latencias constantes para sistemas y motores.',
        'Lower electrical draw, cooler silicon operation, and steady latencies for foundational engines.'
      ),
      codeNote: t('Base futura para servicios y motor BYOS', 'Future foundation for services and BYOS runtime'),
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
      title: t('Objetos con propósito', 'Purposeful objects'),
      tag: t('Geometría funcional', 'Functional geometry'),
      detail: t(
        'En lugar de íconos mudos, cada objeto espacial representa una intención viva: dialogar, preservar archivo o situarse.',
        'Instead of static icons, each spatial object carries active intent: conversing, keeping shared files, or orienting.'
      ),
    },
    {
      id: 'continuity',
      title: t('Continuidad sin silos', 'Continuity beyond silos'),
      tag: t('Contexto compartido', 'Shared context'),
      detail: t(
        'Rompe el aislamiento de decenas de pestañas superpuestas agrupando herramientas afines en planos legibles.',
        'Breaks the fragmentation of dozens of overlapping tabs by organizing related tools across legible planes.'
      ),
    },
    {
      id: 'degradation',
      title: t('Degradación ligera', 'Graceful degradation'),
      tag: t('Universalidad real', 'True accessibility'),
      detail: t(
        'Escala desde escenas WebGL/Three.js completas hasta perspectiva CSS liviana o vista accesible de teclado.',
        'Scales smoothly from full Three.js spatial scenes down to lightweight CSS depth or keyboard-first views.'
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
                text={t('Arquitectura tecnológica · byral', 'Technology architecture · byral')}
                mode="scramble"
                trigger="mount"
                duration={440}
              />
            </p>
            <h1 className="font-display font-semibold text-3xl sm:text-5xl lg:text-[52px] leading-[1.04] tracking-[-0.035em] text-balance">
              <ScrambleText
                text={t(
                  'De la vida cotidiana al silicio y al espacio.',
                  'From everyday human life down to silicon and space.'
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
                'En byral conectamos tres niveles reales de ingeniería sin capas superfluas: software humano (NEXO), fundamentos deterministas de memoria (byle) e interacción espacial funcional (BYOS).',
                'At byral we connect three concrete engineering layers without bloat: everyday human software (NEXO), deterministic memory foundations (byle), and functional spatial interaction (BYOS).'
              )}
            </p>
          </div>

          {/* Quick-Jump Architectural Rail */}
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            {[
              { id: 'nexo-layer', num: '01', name: 'NEXO', sub: t('Producto', 'Product') },
              { id: 'byle-layer', num: '02', name: 'byle', sub: t('Sistemas', 'Systems') },
              { id: 'byos-layer', num: '03', name: 'BYOS', sub: t('Espacial', 'Spatial') },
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
              {t('De la memoria explícita hasta la interacción espacial', 'From explicit memory up to spatial interaction')}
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
        <EcosystemNetworkD3 />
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
                  {t('NEXO — Software para la vida cotidiana', 'NEXO — Software for everyday life')}
                </h2>
              </div>
              <StatusBadge status="development" compact />
            </div>

            <p className="text-base text-[var(--text-body)] leading-relaxed max-w-[64ch]">
              {t(
                'NEXO es la iniciativa principal que estamos construyendo activamente en byral. Trabajamos su arquitectura desde tres prioridades técnicas reales que puedes explorar a continuación.',
                'NEXO is our primary initiative in active construction at byral. We engineer its core around three concrete priorities you can explore below.'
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

          {/* 02 byle Low-Level Pipeline + Silicon Visual */}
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
                  {t('byle — Lenguaje de sistemas y bajo nivel', 'byle — Low-level systems language')}
                </h2>
              </div>
              <StatusBadge status="research" compact />
            </div>

            <p className="text-base text-[var(--text-body)] leading-relaxed max-w-[64ch]">
              {t(
                'Cada capa superflua de abstracción desperdicia procesador, memoria y energía eléctrica. byle estudia cómo dar control explícito sobre regiones de memoria y concurrencia manteniendo una sintaxis legible.',
                'Every unnecessary abstraction layer wastes CPU cycles, RAM, and electrical energy. byle studies explicit control over memory regions and concurrency while preserving readable syntax.'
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
                  src="/src/assets/images/journal_byle_cover_1795730338262.jpg"
                  alt={t('Arquitectura metálica y retícula de silicio representando byle', 'Anodized structural blocks and silicon grid representing byle')}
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
                <span>{t('Explorar investigación byle', 'Explore byle research')}</span>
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
                  {t('BYOS — Computación espacial sin silos', 'BYOS — Spatial computing beyond silos')}
                </h2>
              </div>
              <StatusBadge status="future" compact />
            </div>

            <p className="text-base text-[var(--text-body)] leading-relaxed max-w-[64ch]">
              {t(
                'El escritorio clásico fragmenta la atención humana en decenas de ventanas aisladas. BYOS explora un horizonte conceptual donde cada intención vive como un objeto tridimensional funcional.',
                'Classic desktops split human attention across dozens of isolated app windows. BYOS explores a conceptual horizon where intent lives as a functional 3D object.'
              )}
            </p>

            {/* Clickable Spatial Architecture Principles + Monolith Cover */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              <div className="md:col-span-5 relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg-elevated)] min-h-[210px] group">
                <img
                  src="/src/assets/images/journal_byos_cover_1795730338815.jpg"
                  alt={t('Planos de vidrio translúcido y monolitos espaciales de BYOS', 'Translucent glass planes and architectural monoliths for BYOS')}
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
                  {t('Principios de ingeniería en producción', 'Production engineering criteria')}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    index: 'A',
                    icon: Zap,
                    title: t('Ética ecológica', 'Ecological ethics'),
                    detail: t(
                      'Software ligero consume menos batería, alarga la vida útil de los equipos y evita gasto energético innecesario en la nube.',
                      'Lightweight software extends current hardware lifespan, saves battery, and avoids wasted cloud energy.'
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
