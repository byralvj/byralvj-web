import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE } from './Reveal';

/**
 * Retícula arquitectónica 2D en plano SVG para el fondo sutil del Hero visual.
 * Aporta precisión geométrica sin competir con las fotografías ni añadir cajas.
 */
export function HeroBlueprintReticle2D({ activeId }: { activeId: 'nexo' | 'byle' | 'byos' }) {
  const prefersReduced = useReducedMotion();
  const angleByProject = activeId === 'nexo' ? 0 : activeId === 'byle' ? 24 : -18;

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 360 360"
      animate={prefersReduced ? undefined : { rotate: angleByProject }}
      transition={{ duration: 0.7, ease: PRECISION_EASE }}
      className="pointer-events-none absolute -top-8 -right-8 w-[240px] sm:w-[320px] h-[240px] sm:h-[320px] text-[var(--violet)] opacity-[0.22] dark:opacity-[0.26]"
      fill="none"
    >
      <circle cx="180" cy="180" r="144" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 6" />
      <circle cx="180" cy="180" r="102" stroke="var(--border-strong)" strokeWidth="0.8" />
      <line x1="180" y1="16" x2="180" y2="344" stroke="var(--border-strong)" strokeWidth="0.7" strokeDasharray="2 5" />
      <line x1="16" y1="180" x2="344" y2="180" stroke="var(--border-strong)" strokeWidth="0.7" strokeDasharray="2 5" />
      <path d="M 180 36 L 185 46 L 175 46 Z" fill="currentColor" fillOpacity="0.65" />
      <circle cx="282" cy="180" r="3" fill="currentColor" />
      <circle cx="78" cy="180" r="2.5" stroke="currentColor" strokeWidth="1.2" />
    </motion.svg>
  );
}

/**
 * Objeto vectorial 2D interactivo para la sección 03. Filosofía:
 * cambia dinámicamente según el principio activo (01 Personas, 02 Planeta, 03 Cochabamba).
 */
export function PhilosophyVectorObject2D({
  activeIndex,
  onSelectIndex,
}: {
  activeIndex: '01' | '02' | '03';
  onSelectIndex: (idx: '01' | '02' | '03') => void;
}) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const captions: Record<'01' | '02' | '03', string> = {
    '01': t('Vínculo humano y dignidad', 'Human connection & dignity'),
    '02': t('Energía ligera y equilibrio', 'Low-footprint equilibrium'),
    '03': t('Cordillera del Tunari · 2,558 m', 'Tunari range · 2,558 m'),
  };

  return (
    <div className="pt-3 space-y-2.5 max-w-[320px]">
      <div className="relative rounded-[12px] border border-[var(--border)] bg-[var(--surface)]/80 p-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.svg
            key={activeIndex}
            viewBox="0 0 280 128"
            fill="none"
            aria-hidden="true"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28, ease: PRECISION_EASE }}
            className="w-full h-28"
          >
            {/* Base architectural coordinate grid */}
            <line x1="12" y1="108" x2="268" y2="108" stroke="var(--border)" strokeWidth="1" />
            <line x1="140" y1="12" x2="140" y2="114" stroke="var(--border)" strokeWidth="0.9" strokeDasharray="2 4" />

            {activeIndex === '01' && (
              <g>
                <circle cx="98" cy="64" r="34" stroke="var(--text)" strokeOpacity="0.35" strokeWidth="1.2" />
                <circle cx="182" cy="64" r="34" stroke="var(--violet)" strokeWidth="1.4" />
                <path
                  d="M 98 64 C 118 32, 162 32, 182 64 C 162 96, 118 96, 98 64 Z"
                  fill="var(--violet)"
                  fillOpacity="0.14"
                  stroke="var(--violet)"
                  strokeWidth="1.3"
                />
                <circle cx="98" cy="64" r="3.5" fill="var(--text)" />
                <circle cx="182" cy="64" r="3.5" fill="var(--violet)" />
                <circle cx="140" cy="64" r="4.5" fill="var(--violet)" fillOpacity="0.85" />
              </g>
            )}

            {activeIndex === '02' && (
              <g>
                <circle cx="140" cy="64" r="42" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="3 4" />
                <ellipse cx="140" cy="64" rx="76" ry="24" stroke="var(--violet)" strokeOpacity="0.6" strokeWidth="1.2" />
                <path
                  d="M 48 64 Q 94 28 140 64 T 232 64"
                  stroke="var(--violet)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M 48 64 Q 94 94 140 64 T 232 64"
                  stroke="var(--text)"
                  strokeOpacity="0.4"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                <circle cx="140" cy="64" r="4" fill="var(--violet)" />
              </g>
            )}

            {activeIndex === '03' && (
              <g>
                <path
                  d="M 18 108 L 76 58 L 114 78 L 154 34 L 204 74 L 236 56 L 264 108"
                  stroke="var(--text)"
                  strokeOpacity="0.6"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                />
                <path
                  d="M 114 78 L 154 34 L 204 74"
                  fill="var(--violet)"
                  fillOpacity="0.16"
                />
                <line x1="154" y1="18" x2="154" y2="108" stroke="var(--violet)" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="154" cy="34" r="3.5" fill="var(--violet)" />
                <circle cx="76" cy="58" r="2.5" fill="var(--text)" fillOpacity="0.7" />
              </g>
            )}
          </motion.svg>
        </AnimatePresence>

        <div className="pt-2 border-t border-[var(--border)]/75 flex items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] text-[var(--text-2)] truncate">
            {captions[activeIndex]}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            {(['01', '02', '03'] as const).map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  playCue('tap');
                  onSelectIndex(idx);
                }}
                aria-label={`${t('Principio', 'Principle')} ${idx}`}
                className={`px-1.5 py-0.5 rounded-[4px] font-mono text-[10px] transition-colors cursor-pointer ${
                  activeIndex === idx
                    ? 'bg-[var(--violet)] text-white'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {idx}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Icono geométrico 2D técnico para cada fila de 04. Capacidades en portada.
 */
export function CapabilitySvgGlyph2D({
  index,
  active,
}: {
  index: string;
  active: boolean;
}) {
  const strokeMain = active ? 'var(--violet)' : 'var(--text)';
  const strokeSub = active ? 'var(--violet-bright)' : 'var(--border-strong)';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="w-8 h-8 shrink-0 transition-transform duration-200"
    >
      {index === '01' && (
        <g>
          <rect x="4" y="6" width="28" height="24" rx="4" stroke={strokeSub} strokeWidth="1.2" />
          <line x1="4" y1="13" x2="32" y2="13" stroke={strokeSub} strokeWidth="1" />
          <rect x="8" y="17" width="9" height="9" rx="1.5" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="20" y1="19" x2="28" y2="19" stroke={strokeMain} strokeWidth="1.3" strokeLinecap="round" />
          <line x1="20" y1="24" x2="25" y2="24" stroke={strokeSub} strokeWidth="1.2" strokeLinecap="round" />
        </g>
      )}
      {index === '02' && (
        <g>
          <circle cx="9" cy="18" r="3" stroke={strokeMain} strokeWidth="1.4" />
          <circle cx="27" cy="10" r="3" stroke={strokeMain} strokeWidth="1.4" />
          <circle cx="27" cy="26" r="3" stroke={strokeSub} strokeWidth="1.3" />
          <line x1="12" y1="17" x2="24" y2="11" stroke={strokeMain} strokeWidth="1.2" />
          <line x1="12" y1="19" x2="24" y2="25" stroke={strokeSub} strokeWidth="1.2" />
          <line x1="27" y1="13" x2="27" y2="23" stroke={strokeSub} strokeWidth="1" strokeDasharray="2 2" />
        </g>
      )}
      {index === '03' && (
        <g>
          <rect x="5" y="7" width="11" height="9" rx="1.5" stroke={strokeMain} strokeWidth="1.4" />
          <rect x="20" y="7" width="11" height="9" rx="1.5" stroke={strokeSub} strokeWidth="1.2" />
          <rect x="5" y="20" width="26" height="9" rx="1.5" stroke={strokeMain} strokeWidth="1.3" fill={active ? 'var(--violet)' : 'none'} fillOpacity={active ? '0.12' : '0'} />
          <line x1="14" y1="20" x2="14" y2="29" stroke={strokeSub} strokeWidth="1.1" />
        </g>
      )}
      {index === '04' && (
        <g>
          <path d="M18 5L30 11.5V24.5L18 31L6 24.5V11.5L18 5Z" stroke={strokeSub} strokeWidth="1.2" />
          <path d="M18 18L30 11.5M18 18V31M18 18L6 11.5" stroke={strokeMain} strokeWidth="1.3" />
          <circle cx="18" cy="18" r="2.2" fill={strokeMain} />
        </g>
      )}
    </svg>
  );
}

/**
 * Esquema 2D interactivo en planos apilados para visualizar la relación entre byle, NEXO y BYOS.
 */
export function EcosystemLayerDiagram2D({
  activeId,
  onSelectId,
}: {
  activeId: 'nexo' | 'byle' | 'byos';
  onSelectId: (id: 'nexo' | 'byle' | 'byos') => void;
}) {
  const { t } = useI18n();
  const { playCue } = useSound();

  const layers: {
    id: 'byos' | 'nexo' | 'byle';
    num: string;
    name: string;
    role: string;
    yOffset: number;
  }[] = [
    { id: 'byos', num: '03', name: 'BYOS', role: t('Entorno computacional · Visión futura', 'Computational environment · Future vision'), yOffset: 38 },
    { id: 'nexo', num: '02', name: 'NEXO', role: t('Plataforma de conexión · En desarrollo', 'Connection platform · In development'), yOffset: 102 },
    { id: 'byle', num: '01', name: 'BYLE', role: t('Lenguaje propio · En investigación', 'Original language · In research'), yOffset: 166 },
  ];

  return (
    <div className="rounded-[16px] border border-[var(--border)] bg-[var(--surface)]/80 p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-5 space-y-3">
        <p className="font-mono text-xs text-[var(--violet)]">
          {t('Diagrama arquitectónico 2D · Stack conectado', '2D architectural map · Connected stack')}
        </p>
        <h2 className="font-display font-semibold text-xl sm:text-2xl text-[var(--text)] text-balance">
          {t('Tres planos distintos que responden a una misma raíz.', 'Three distinct layers sharing one foundation.')}
        </h2>
        <p className="text-sm text-[var(--text-2)] leading-relaxed">
          {t(
            'Selecciona cualquiera de los planos vectoriales para inspeccionar cómo se relacionan NEXO, BYLE y BYOS dentro del ecosistema.',
            'Select any vector layer to explore how NEXO, BYLE, and BYOS relate within the ecosystem.'
          )}
        </p>
      </div>

      <div className="lg:col-span-7">
        <svg viewBox="0 0 560 245" className="w-full h-auto" role="img" aria-label={t('Diagrama de capas 2D del ecosistema BYRALVJ', 'BYRALVJ ecosystem 2D layer diagram')} fill="none">
          {/* Vertical signal conduits */}
          <line x1="210" y1="62" x2="210" y2="205" stroke="var(--violet)" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 4" />
          <line x1="350" y1="62" x2="350" y2="205" stroke="var(--border-strong)" strokeWidth="1.1" strokeDasharray="3 4" />

          {layers.map((layer) => {
            const isSelected = activeId === layer.id;
            const y = layer.yOffset;
            return (
              <g
                key={layer.id}
                onClick={() => {
                  playCue('tap');
                  onSelectId(layer.id);
                }}
                onMouseEnter={() => onSelectId(layer.id)}
                className="cursor-pointer"
              >
                {/* Axonometric 2D plane */}
                <path
                  d={`M 95 ${y + 22} L 280 ${y - 6} L 465 ${y + 22} L 280 ${y + 50} Z`}
                  fill={isSelected ? 'var(--violet)' : 'var(--bg-inset)'}
                  fillOpacity={isSelected ? 0.16 : 0.9}
                  stroke={isSelected ? 'var(--violet)' : 'var(--border-strong)'}
                  strokeWidth={isSelected ? 1.8 : 1.1}
                />
                {/* Layer number & title */}
                <text
                  x="280"
                  y={y + 20}
                  textAnchor="middle"
                  fill={isSelected ? 'var(--violet)' : 'var(--text)'}
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="var(--font-display)"
                >
                  {layer.num} · {layer.name}
                </text>
                <text
                  x="280"
                  y={y + 35}
                  textAnchor="middle"
                  fill="var(--text-2)"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {layer.role}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/**
 * Plano arquitectónico 2D de la cordillera del Tunari y coordenadas de Cochabamba para AboutPage.
 */
export function AndeanHorizonBlueprint2D() {
  const { t } = useI18n();

  return (
    <div className="rounded-[14px] border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-5 sm:p-6 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
        <span className="text-[var(--violet)]">17°23′S · 66°09′W · 2,558 m</span>
        <span>{t('Perfil topográfico 2D · Valle de Cochabamba', '2D Topographic Profile · Cochabamba Valley')}</span>
      </div>

      <svg viewBox="0 0 840 150" className="w-full h-auto" fill="none" aria-hidden="true">
        <line x1="20" y1="128" x2="820" y2="128" stroke="var(--border)" strokeWidth="1" />
        <line x1="420" y1="18" x2="420" y2="128" stroke="var(--border-strong)" strokeWidth="0.9" strokeDasharray="3 4" />
        <path
          d="M 20 128 L 118 96 L 195 108 L 285 62 L 352 84 L 420 34 L 498 76 L 580 54 L 664 92 L 748 78 L 820 128"
          stroke="var(--text)"
          strokeOpacity="0.65"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M 285 62 L 352 84 L 420 34 L 498 76"
          fill="var(--violet)"
          fillOpacity="0.14"
        />
        <circle cx="420" cy="34" r="4" fill="var(--violet)" />
        <circle cx="285" cy="62" r="2.8" fill="var(--text)" fillOpacity="0.65" />
        <circle cx="580" cy="54" r="2.8" fill="var(--violet)" fillOpacity="0.7" />
      </svg>
    </div>
  );
}
