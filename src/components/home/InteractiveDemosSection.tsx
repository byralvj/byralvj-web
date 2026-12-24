import { ArrowRight, Compass, Layers, Maximize2, Terminal } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { ECOSYSTEM_PROJECTS } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { ByleMockup } from '../mockups/ByleMockup';
import { ByosSpatialMockup, type ByosObjectId } from '../mockups/ByosSpatialMockup';
import { Button } from '../ui/Button';
import { ProductMaskReveal } from '../ui/ProductMaskReveal';
import { type ProductModalId } from '../ui/ProductDetailModal';
import { PRECISION_EASE, StaggerGroup, StaggerItem } from '../ui/Reveal';
import { ScrambleText } from '../ui/ScrambleText';
import { StatusBadge } from '../ui/StatusBadge';
import { SiliconPinMicro2D } from '../ui/TechSvgDetails';

interface InteractiveDemosSectionProps {
  onOpenTechnicalModal: (id: ProductModalId) => void;
  activeProject?: ProductModalId;
  onSelectProject?: (id: ProductModalId) => void;
}

export function InteractiveDemosSection({
  onOpenTechnicalModal,
  activeProject,
  onSelectProject,
}: InteractiveDemosSectionProps) {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const [internalDemo, setInternalDemo] = useState<ProductModalId>('nexo');
  const activeDemo = activeProject ?? internalDemo;
  const setActiveDemo = (id: ProductModalId) => {
    setInternalDemo(id);
    onSelectProject?.(id);
  };
  const [nexoWaveMode, setNexoWaveMode] = useState<'calm' | 'pulse' | 'focus'>('calm');
  const [nexoPrincipleIdx, setNexoPrincipleIdx] = useState(0);
  const [byosObject, setByosObject] = useState<ByosObjectId>('comms');

  const nexo = ECOSYSTEM_PROJECTS[0];
  const byle = ECOSYSTEM_PROJECTS[1];
  const byos = ECOSYSTEM_PROJECTS[2];

  const nexoPrinciples =
    locale === 'es'
      ? [
          {
            title: 'Una capa para conectar',
            body: 'NEXO relaciona personas, empresas, actividades, oportunidades, productos, servicios y lugares con menos fricción.',
          },
          {
            title: 'Consumer + Business',
            body: 'Dos entornos diferenciados comparten identidad, relaciones, búsqueda, mensajería, mapas y notificaciones.',
          },
          {
            title: 'Mapa Vivo en desarrollo',
            body: 'Tiempo real, geografía e intención. Comenzará con una vertical y una geografía acotadas; aún no hay lanzamiento público.',
          },
        ]
      : [
          {
            title: 'A layer to connect',
            body: 'NEXO connects people, businesses, activities, opportunities, products, services, and places with less friction.',
          },
          {
            title: 'Consumer + Business',
            body: 'Two distinct environments share identity, relationships, search, messaging, maps, and notifications.',
          },
          {
            title: 'Living Map in development',
            body: 'Real time, geography, and intent. It will start with one focused vertical and geography; there is no public release yet.',
          },
        ];

  const byosObjectReadout: Record<ByosObjectId, { title: string; summary: string; depthNote: string }> = {
    files: {
      title: t('Objeto · Memoria contextual', 'Object · Contextual Memory'),
      summary: t(
        'Documentos y proyectos conservan su contexto espacial sin perderse dentro de carpetas anidadas ni pestañas sueltas.',
        'Documents and work retain their spatial context without getting buried inside nested folders or scattered tabs.'
      ),
      depthNote: t('Plano Z+14 · Persistencia directa', 'Z+14 Plane · Direct persistence'),
    },
    comms: {
      title: t('Objeto · Vínculo directo', 'Object · Direct Link'),
      summary: t(
        'Conversaciones y presencia compartida habitan el espacio junto al objeto de trabajo, sin saltar entre aplicaciones aisladas.',
        'Shared presence and conversations live right beside the artifact you are working on instead of isolated chat silos.'
      ),
      depthNote: t('Plano Z+42 · Foco principal', 'Z+42 Plane · Primary foreground'),
    },
    map: {
      title: t('Objeto · Orientación de entorno', 'Object · Spatial Orientation'),
      summary: t(
        'Representaciones del territorio que conectan la actividad digital con lugares y contexto físico.',
        'Territory representations connecting digital activity with places and physical context.'
      ),
      depthNote: t('Plano Z+24 · Referencia geográfica', 'Z+24 Plane · Geographic anchor'),
    },
  };

  const tabs: { id: ProductModalId; label: string; sub: string; icon: typeof Compass }[] = [
    {
      id: 'nexo',
      label: 'NEXO',
      sub: t('Conexión · En desarrollo', 'Connection · In development'),
      icon: Compass,
    },
    {
      id: 'byle',
      label: 'BYLE',
      sub: t('Lenguaje · Investigación', 'Language · Research'),
      icon: Terminal,
    },
    {
      id: 'byos',
      label: 'BYOS',
      sub: t('Entorno · Visión futura', 'Environment · Future vision'),
      icon: Layers,
    },
  ];

  const nexoPathD =
    nexoWaveMode === 'calm'
      ? 'M 12 72 Q 110 28 210 72 T 408 72'
      : nexoWaveMode === 'pulse'
        ? 'M 12 72 Q 62 18 112 72 T 212 72 T 312 72 T 408 72'
        : 'M 12 72 Q 145 50 210 72 T 408 72';

  const nexoPathAltD =
    nexoWaveMode === 'calm'
      ? 'M 12 72 Q 110 116 210 72 T 408 72'
      : nexoWaveMode === 'pulse'
        ? 'M 12 72 Q 62 126 112 72 T 212 72 T 312 72 T 408 72'
        : 'M 12 72 Q 145 94 210 72 T 408 72';

  return (
    <section id="live-demos" className="bg-[var(--bg-elevated)] scroll-mt-16">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-8 py-14 sm:py-24">
        <StaggerGroup
          stagger={0.08}
          replay
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border)]"
        >
          <div className="max-w-2xl space-y-2.5">
            <StaggerItem y={10} duration={0.42}>
              <p className="font-mono text-xs text-[var(--violet)] inline-flex items-center gap-2">
                <SiliconPinMicro2D className="w-3.5 h-3.5 shrink-0" />
                <ScrambleText
                  text={t('01. Demos interactivas reales', '01. Live system demos')}
                  mode="scramble"
                  trigger="inView"
                  duration={440}
                />
              </p>
            </StaggerItem>
            <StaggerItem y={14} duration={0.48}>
              <h2 data-cursor="headline" className="font-display font-semibold text-2xl sm:text-4xl text-balance">
                <ScrambleText
                  text={t(
                    'Explora cómo piensa cada sistema desde adentro.',
                    'Inspect how each system thinks from the inside.'
                  )}
                  mode="typewriter"
                  trigger="inView"
                  delay={60}
                  duration={580}
                  textClassName="byral-text-metallic"
                />
              </h2>
            </StaggerItem>
          </div>

          {/* Segmented interactive system switcher */}
          <div
            role="tablist"
            aria-label={t('Selector de demostración interactiva', 'Interactive system demo selector')}
            className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto items-center gap-1 sm:gap-1.5 p-1 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] self-start lg:self-auto"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const selected = activeDemo === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    playCue('switch');
                    setActiveDemo(tab.id);
                  }}
                  className={`relative flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-[9px] text-left transition-[color,transform] duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 ${
                    selected
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text-2)] hover:text-[var(--text)]'
                  }`}
                >
                  {selected && !prefersReduced && (
                    <motion.span
                      layoutId="home-demo-tab-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[9px] bg-[var(--bg-elevated)] shadow-sm ring-1 ring-[var(--violet)]/40"
                    />
                  )}
                  {selected && prefersReduced && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[9px] bg-[var(--bg-elevated)] shadow-sm ring-1 ring-[var(--violet)]/40"
                    />
                  )}
                  <Icon
                    className={`relative z-10 w-3.5 h-3.5 ${selected ? 'text-[var(--violet)]' : 'text-[var(--text-muted)]'}`}
                    aria-hidden="true"
                  />
                  <span className="relative z-10 font-display font-semibold text-sm tracking-[-0.02em]">{tab.label}</span>
                  <span className="relative z-10 hidden sm:inline font-mono text-[10px] text-[var(--text-muted)]">
                    · {tab.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </StaggerGroup>

        {/* Active interactive workbench */}
        <div className="pt-8">
          <AnimatePresence mode="wait">
            {activeDemo === 'nexo' && (
              <motion.div
                key="demo-nexo"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: PRECISION_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display font-semibold text-2xl text-[var(--text)]">{nexo.name}</h3>
                      <StatusBadge status={nexo.status} />
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        · {nexo.layer[locale]}
                      </span>
                    </div>
                    <p className="text-sm sm:text-[15px] text-[var(--text-2)] leading-relaxed">
                      {nexo.detail[locale]}
                    </p>

                    {/* Clickable NEXO focus points */}
                    <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                      {nexoPrinciples.map((item, idx) => {
                        const open = nexoPrincipleIdx === idx;
                        return (
                          <button
                            key={item.title}
                            type="button"
                            onClick={() => {
                              playCue('tap');
                              setNexoPrincipleIdx(idx);
                            }}
                            className="w-full py-3.5 text-left transition-colors cursor-pointer group"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <span
                                className={`font-display font-medium text-sm transition-colors ${
                                  open ? 'text-[var(--violet)]' : 'text-[var(--text)] group-hover:text-[var(--violet)]'
                                }`}
                              >
                                0{idx + 1}. {item.title}
                              </span>
                              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                                {open ? '−' : '+'}
                              </span>
                            </div>
                            {open && (
                              <p className="mt-1.5 text-xs sm:text-[13px] text-[var(--text-2)] leading-relaxed">
                                {item.body}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="sm" to={nexo.route}>
                      <span>{t('Abrir página de NEXO', 'Open NEXO page')}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Button>
                    <button
                      type="button"
                      onClick={() => {
                        playCue('tap');
                        onOpenTechnicalModal('nexo');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-xs font-mono text-[var(--text-2)] hover:text-[var(--violet)] hover:border-[var(--violet)]/45 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('Ver ficha técnica', 'View brief')}</span>
                    </button>
                  </div>
                </div>

                {/* Live NEXO Resonance Stage */}
                <div className="lg:col-span-7">
                  <div className="relative h-full min-h-[320px] rounded-[16px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden p-5 sm:p-6 flex flex-col justify-between">
                    <img
                      src="/src/assets/images/journal_nexo_cover_1795730338109.avif"
                loading="lazy"
                decoding="async"
                      alt=""
                      referrerPolicy="no-referrer"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-18"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--surface)]/95 via-[var(--surface)]/78 to-[var(--surface)]/88"
                    />

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-mono text-[11px] text-[var(--violet)]">
                          {t('Simulador de frecuencia humana · NEXO', 'Human-cadence simulator · NEXO')}
                        </p>
                        <p className="text-xs text-[var(--text-2)] mt-0.5">
                          {nexoWaveMode === 'calm'
                            ? t('Personas, empresas y actividades en una misma capa', 'People, businesses, and activities on one layer')
                            : nexoWaveMode === 'pulse'
                              ? t('Tiempo real, geografía e intención sobre el territorio', 'Real time, geography, and intent across territory')
                              : t('Contexto compartido entre los entornos Consumer y Business', 'Shared context across Consumer and Business')}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] p-1 font-mono text-[10.5px]">
                        {(
                          [
                            { id: 'calm', label: t('Conexión', 'Connection') },
                            { id: 'pulse', label: t('Territorio', 'Territory') },
                            { id: 'focus', label: t('Contexto', 'Context') },
                          ] as const
                        ).map((mode) => (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => {
                              playCue('tap');
                              setNexoWaveMode(mode.id);
                            }}
                            className={`px-2.5 py-1 rounded-[5px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              nexoWaveMode === mode.id
                                ? 'bg-[var(--violet)] text-white'
                                : 'text-[var(--text-2)] hover:text-[var(--text)]'
                            }`}
                          >
                            {mode.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="relative z-10 my-auto py-4">
                      <svg viewBox="0 0 420 144" className="w-full h-36 sm:h-44" aria-hidden="true">
                        <defs>
                          <linearGradient id="nexoDemoBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="var(--violet)" stopOpacity="0" />
                            <stop offset="50%" stopColor="var(--violet-bright)" stopOpacity="0.95" />
                            <stop offset="100%" stopColor="var(--violet)" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <line
                          x1="12"
                          y1="72"
                          x2="408"
                          y2="72"
                          stroke="var(--border-strong)"
                          strokeOpacity="0.6"
                          strokeWidth="1"
                          strokeDasharray="3 5"
                        />
                        <motion.path
                          d={nexoPathD}
                          fill="none"
                          stroke="url(#nexoDemoBeam)"
                          strokeWidth="2.2"
                          animate={
                            prefersReduced
                              ? undefined
                              : { d: [nexoPathD, nexoPathAltD, nexoPathD] }
                          }
                          transition={{
                            duration: nexoWaveMode === 'pulse' ? 3.2 : nexoWaveMode === 'focus' ? 8.2 : 5.6,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                        <motion.path
                          d={nexoPathAltD}
                          fill="none"
                          stroke="var(--violet)"
                          strokeOpacity="0.38"
                          strokeWidth="1.2"
                          animate={
                            prefersReduced
                              ? undefined
                              : { d: [nexoPathAltD, nexoPathD, nexoPathAltD] }
                          }
                          transition={{
                            duration: nexoWaveMode === 'pulse' ? 3.2 : nexoWaveMode === 'focus' ? 8.2 : 5.6,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                        />
                        <circle cx="210" cy="72" r="5.5" fill="var(--violet-bright)" />
                      </svg>
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border)]/80 font-mono text-[11px] text-[var(--text-muted)]">
                      <span>{t('Arquitectura interna · Cochabamba', 'Internal architecture · Cochabamba')}</span>
                      <span className="text-[var(--violet)]">nexo.byralvj.com</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeDemo === 'byle' && (
              <motion.div
                key="demo-byle"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: PRECISION_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display font-semibold text-2xl text-[var(--text)]">{byle.name}</h3>
                      <StatusBadge status={byle.status} />
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        · {byle.layer[locale]}
                      </span>
                    </div>
                    <p className="text-sm sm:text-[15px] text-[var(--text-2)] leading-relaxed">
                      {byle.summary[locale]}
                    </p>
                    <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed border-t border-[var(--border)] pt-3">
                      {t(
                        'Alterna entre los archivos de ejemplo y la pestaña Memoria para ver una visualización ilustrativa. No representa un compilador ni un modelo de memoria definitivo.',
                        'Switch between sample files and the Memory tab to view an illustrative visualization. It does not represent a compiler or a final memory model.'
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="sm" to={byle.route}>
                      <span>{t('Explorar proyecto BYLE', 'Explore BYLE project')}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Button>
                    <button
                      type="button"
                      onClick={() => {
                        playCue('tap');
                        onOpenTechnicalModal('byle');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-xs font-mono text-[var(--text-2)] hover:text-[var(--violet)] hover:border-[var(--violet)]/45 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('Ver ficha técnica', 'View brief')}</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 min-h-[340px]">
                  <ProductMaskReveal radius={12} delay={0.04} className="h-full">
                    <ByleMockup />
                  </ProductMaskReveal>
                </div>
              </motion.div>
            )}

            {activeDemo === 'byos' && (
              <motion.div
                key="demo-byos"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: PRECISION_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
              >
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display font-semibold text-2xl text-[var(--text)]">{byos.name}</h3>
                      <StatusBadge status={byos.status} />
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        · {byos.layer[locale]}
                      </span>
                    </div>
                    <p className="text-sm sm:text-[15px] text-[var(--text-2)] leading-relaxed">
                      {byos.summary[locale]}
                    </p>

                    {/* Synced readout for the selected 3D spatial object */}
                    <div className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[var(--violet)]">
                          {byosObjectReadout[byosObject].depthNote}
                        </span>
                        <div className="inline-flex items-center gap-1">
                          {(['files', 'comms', 'map'] as const).map((objKey) => (
                            <button
                              key={objKey}
                              type="button"
                              onClick={() => {
                                playCue('tap');
                                setByosObject(objKey);
                              }}
                              className={`px-2 py-0.5 rounded-[5px] font-mono text-[10px] transition-colors cursor-pointer ${
                                byosObject === objKey
                                  ? 'bg-[var(--violet)] text-white'
                                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                              }`}
                            >
                              {objKey}
                            </button>
                          ))}
                        </div>
                      </div>
                      <h4 className="font-display font-medium text-base text-[var(--text)]">
                        {byosObjectReadout[byosObject].title}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[var(--text-2)] leading-relaxed">
                        {byosObjectReadout[byosObject].summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="sm" to={byos.route}>
                      <span>{t('Explorar visión BYOS', 'Explore BYOS vision')}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Button>
                    <button
                      type="button"
                      onClick={() => {
                        playCue('tap');
                        onOpenTechnicalModal('byos');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-xs font-mono text-[var(--text-2)] hover:text-[var(--violet)] hover:border-[var(--violet)]/45 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('Ver ficha técnica', 'View brief')}</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 min-h-[340px]">
                  <ProductMaskReveal radius={12} delay={0.04} className="h-full">
                    <ByosSpatialMockup
                      interactive
                      selectedObject={byosObject}
                      onSelectObject={setByosObject}
                    />
                  </ProductMaskReveal>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="byral-hairline-divider" aria-hidden="true" />
    </section>
  );
}
