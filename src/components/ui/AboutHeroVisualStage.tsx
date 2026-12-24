import { ChevronLeft, ChevronRight, Laptop, Layers, Pause, Play, Smartphone } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE } from './Reveal';

type DeviceMode = 'both' | 'laptop' | 'mobile';

interface StudioSlide {
  id: string;
  src: string;
  mobileSrc?: string;
  tagEs: string;
  tagEn: string;
  titleEs: string;
  titleEn: string;
  coord: string;
  altEs: string;
  altEn: string;
}

const STUDIO_SLIDES: StudioSlide[] = [
  {
    id: 'studio-twilight',
    src: '/src/assets/images/about_studio_architecture_1796571563495.avif',
    mobileSrc: '/src/assets/images/about_mobile_ecology_1796571566657.avif',
    tagEs: '01 · Raíz en Cochabamba',
    tagEn: '01 · Rooted in Cochabamba',
    titleEs: 'Trabajo con raíz en Cochabamba',
    titleEn: 'Work rooted in Cochabamba',
    coord: '17°23′S · 2.570 m',
    altEs: 'Interior minimalista de ByralVJ en Cochabamba frente a montañas al atardecer',
    altEn: 'Minimalist ByralVJ interior in Cochabamba facing Andean mountains at twilight',
  },
  {
    id: 'craft-desk',
    src: '/src/assets/images/about_craft_workspace_1796571563897.avif',
    mobileSrc: '/src/assets/images/journal_people_cover_1795730339430.avif',
    tagEs: '02 · Mesa de oficio',
    tagEn: '02 · Craft & prototyping',
    titleEs: 'Software, prototipos físicos y trazos sin ruido',
    titleEn: 'Software, physical prototypes, and focused craft',
    coord: 'COCHABAMBA · BO',
    altEs: 'Mesa de ingeniería en piedra oscura con portátil negro, calibrador y cuaderno técnico',
    altEn: 'Dark slate engineering desk with matte black laptop, calipers, and technical notebook',
  },
  {
    id: 'mobile-valley',
    src: '/src/assets/images/about_mobile_ecology_1796571566657.avif',
    mobileSrc: '/src/assets/images/about_mobile_ecology_1796571566657.avif',
    tagEs: '03 · Entorno vivo',
    tagEn: '03 · Living environment',
    titleEs: 'Tecnología conectada con el mundo real',
    titleEn: 'Technology connected to the real world',
    coord: 'VALLE ALTO · 05:48',
    altEs: 'Manos sosteniendo un teléfono discreto frente a montañas con neblina matinal',
    altEn: 'Hands holding a minimalist black smartphone overlooking misty mountain ridges at dawn',
  },
  {
    id: 'tunari-dawn',
    src: '/src/assets/images/journal_cochabamba_cover_1795730338228.avif',
    mobileSrc: '/src/assets/images/about_studio_architecture_1796571563495.avif',
    tagEs: '04 · Raíz local',
    tagEn: '04 · Local roots',
    titleEs: 'Construir con estándar global desde los Andes bolivianos',
    titleEn: 'Global technical rigor anchored in the Bolivian Andes',
    coord: 'TUNARI · 66°09′W',
    altEs: 'Vista panorámica del amanecer entre nubes sobre la cordillera del Tunari',
    altEn: 'Dawn clouds rising across the Tunari mountain ridge in Cochabamba',
  },
  {
    id: 'byle-lattice',
    src: '/src/assets/images/journal_byle_cover_1795730338262.avif',
    mobileSrc: '/src/assets/images/journal_nexo_cover_1795730338109.avif',
    tagEs: '05 · Investigación BYLE',
    tagEn: '05 · BYLE research',
    titleEs: 'Exploración de lenguaje, herramientas y sistemas',
    titleEn: 'Exploring language, tooling, and systems',
    coord: 'SISTEMAS · R&D',
    altEs: 'Composición arquitectónica oscura de bloques metálicos y retículas de sistema',
    altEn: 'Dark architectural composition of metallic blocks and system lattices',
  },
  {
    id: 'byos-space',
    src: '/src/assets/images/journal_byos_cover_1795730338815.avif',
    mobileSrc: '/src/assets/images/about_craft_workspace_1796571563897.avif',
    tagEs: '06 · Horizonte BYOS',
    tagEn: '06 · BYOS horizon',
    titleEs: 'Visión de entorno computacional centrado en personas',
    titleEn: 'A computational environment vision centered on people',
    coord: 'VISIÓN · 3D',
    altEs: 'Monolitos oscuros y planos translúcidos iluminados en equilibrio espacial',
    altEn: 'Dark monoliths and translucent planes balanced in spatial equilibrium',
  },
];

/**
 * Base realista de laptop vista de frente en perspectiva:
 * - El borde superior de la base coincide al 100% con el ancho exacto de la pantalla (bisagra alineada).
 * - Mediante rotateX con transform-origin en la bisagra superior, las esquinas frontales se abren hacia adelante
 *   dando la proporción física natural de una laptop abierta sobre escritorio, con teclado retroiluminado y trackpad.
 */
function RealisticLaptopDeck({ compact = false }: { compact?: boolean }) {
  const keyRows = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4],
    [1.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.2],
    [1.6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8],
    [2.0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.2],
    [1.1, 1.1, 1.2, 5.2, 1.2, 1.1, 1.1, 1.1],
  ];

  return (
    <div className="relative w-full" style={{ perspective: compact ? '460px' : '540px' }}>
      {/* Bisagra continua alineada al 100% con el ancho de la pantalla */}
      <div className="mx-auto w-[84%] h-[3px] bg-gradient-to-b from-[#040507] via-[#1C1F27] to-[#08090C] border-x border-white/10" />

      {/* Cuerpo inferior con perspectiva frontal abierta hacia el espectador */}
      <div
        className="w-full origin-top rounded-b-[14px] border border-white/16 bg-gradient-to-b from-[#1A1D24] via-[#14171D] to-[#0E1015] shadow-[0_24px_45px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)]"
        style={{
          transform: 'rotateX(52deg)',
          padding: compact ? '6px 14px 8px' : '8px 18px 10px',
        }}
      >
        {/* Pozo del teclado con teclas chiclet proporcionales */}
        <div className="rounded-[5px] bg-[#090A0E] border border-white/[0.06] p-[4px] sm:p-[5px] space-y-[2.5px] shadow-[inset_0_1px_4px_rgba(0,0,0,0.9)]">
          {keyRows.map((row, rIdx) => (
            <div key={rIdx} className="flex gap-[2.5px]">
              {row.map((grow, kIdx) => (
                <span
                  key={kIdx}
                  style={{ flexGrow: grow }}
                  className={`${
                    compact ? 'h-[4.5px]' : 'h-[5.5px] sm:h-[6.5px]'
                  } rounded-[1.5px] bg-gradient-to-b from-[#232630] to-[#171920] border-t border-white/[0.12] shadow-[0_1px_0_rgba(0,0,0,0.75)]`}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Trackpad de vidrio centrado debajo de la barra espaciadora */}
        <div
          className={`mx-auto mt-[5px] w-[34%] ${
            compact ? 'h-[20px]' : 'h-[25px] sm:h-[29px]'
          } rounded-[4px] border border-white/[0.11] bg-gradient-to-b from-[#171A22] to-[#111319] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]`}
        />

        {/* Muesca frontal de apertura */}
        <div className="mx-auto mt-[4px] w-[14%] h-[2.5px] rounded-full bg-[#07080B] border-b border-white/10" />
      </div>
    </div>
  );
}

/**
 * Escenario visual interactivo para el Hero de Sobre Nosotros:
 * - Selector de vista: Ambos (Laptop + Celular), Solo Laptop o Solo Celular.
 * - Laptop realista fotografiada de frente: ancho de bisagra idéntico a la pantalla y base abierta en perspectiva natural.
 * - Carrusel de 6 escenas del estudio con tarjetas emergentes al hover y tira inferior seleccionable.
 */
export function AboutHeroVisualStage() {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const [deviceMode, setDeviceMode] = useState<DeviceMode>('both');
  const [activeIdx, setActiveIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  const count = STUDIO_SLIDES.length;
  const activeSlide = STUDIO_SLIDES[activeIdx];
  const prevSlide = STUDIO_SLIDES[(activeIdx - 1 + count) % count];
  const nextSlide = STUDIO_SLIDES[(activeIdx + 1) % count];

  useEffect(() => {
    if (!autoPlay || hovered || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [autoPlay, hovered, prefersReduced, count]);

  const goTo = (index: number) => {
    playCue('tap');
    setActiveIdx((index + count) % count);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar superior: Selector Laptop / Celular / Ambos + controles de reproducción */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div
          role="group"
          aria-label={t('Modo de visualización', 'Viewport format')}
          className="inline-flex items-center gap-1 p-1 rounded-[9px] border border-[var(--border)] bg-[var(--surface)]"
        >
          {[
            { id: 'both' as const, label: t('Ambos', 'Both'), icon: Layers },
            { id: 'laptop' as const, label: 'Laptop', icon: Laptop },
            { id: 'mobile' as const, label: t('Celular', 'Mobile'), icon: Smartphone },
          ].map((mode) => {
            const Icon = mode.icon;
            const active = deviceMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  playCue('switch');
                  setDeviceMode(mode.id);
                }}
                className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active ? 'text-[var(--text)] font-medium' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="about-device-mode-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-[7px] bg-[var(--bg-inset)] border border-[var(--border-strong)]/60"
                    aria-hidden="true"
                  />
                )}
                <Icon className={`relative z-10 w-3.5 h-3.5 ${active ? 'text-[var(--violet)]' : ''}`} aria-hidden="true" />
                <span className="relative z-10">{mode.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums mr-1">
            {String(activeIdx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => {
              playCue('tap');
              setAutoPlay((p) => !p);
            }}
            aria-label={autoPlay ? t('Pausar carrusel', 'Pause carousel') : t('Reproducir carrusel', 'Play carousel')}
            className="w-8 h-8 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--text-2)] hover:text-[var(--violet)] hover:border-[var(--violet)]/45 transition-colors cursor-pointer"
          >
            {autoPlay ? <Pause className="w-3.5 h-3.5" aria-hidden="true" /> : <Play className="w-3.5 h-3.5" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIdx - 1)}
            aria-label={t('Imagen anterior', 'Previous slide')}
            className="w-8 h-8 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIdx + 1)}
            aria-label={t('Siguiente imagen', 'Next slide')}
            className="w-8 h-8 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Escenario principal */}
      <div
        onMouseEnter={() => {
          setHovered(true);
          playCue('hover');
        }}
        onMouseLeave={() => setHovered(false)}
        className="relative overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--bg-elevated)] px-5 pt-6 pb-4 sm:px-8 sm:pt-7 sm:pb-5 min-h-[395px] sm:min-h-[435px] flex flex-col justify-between"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 72% 20%, rgba(140, 124, 255, 0.14), transparent 55%), linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 44px 44px, 44px 44px',
          }}
        />

        {/* Tarjetas secundarias emergentes en los laterales al hover */}
        {!prefersReduced && (
          <>
            <motion.button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              aria-label={t(`Ver ${prevSlide.titleEs}`, `View ${prevSlide.titleEn}`)}
              initial={false}
              animate={{
                opacity: hovered ? 0.92 : 0.25,
                x: hovered ? 4 : -20,
                rotate: hovered ? -4 : -7,
                scale: hovered ? 1 : 0.92,
              }}
              transition={{ duration: 0.35, ease: PRECISION_EASE }}
              className="hidden sm:block absolute left-3 top-10 w-24 h-32 rounded-[8px] overflow-hidden border border-[var(--border-strong)] bg-[#0B0C10] shadow-lg z-0 cursor-pointer"
            >
              <img src={prevSlide.src}
                loading="lazy"
                decoding="async" alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-85 hover:opacity-100 transition-opacity" />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => goTo(activeIdx + 1)}
              aria-label={t(`Ver ${nextSlide.titleEs}`, `View ${nextSlide.titleEn}`)}
              initial={false}
              animate={{
                opacity: hovered ? 0.92 : 0.25,
                x: hovered ? -4 : 20,
                rotate: hovered ? 4 : 7,
                scale: hovered ? 1 : 0.92,
              }}
              transition={{ duration: 0.35, ease: PRECISION_EASE }}
              className="hidden sm:block absolute right-3 top-12 w-24 h-32 rounded-[8px] overflow-hidden border border-[var(--border-strong)] bg-[#0B0C10] shadow-lg z-0 cursor-pointer"
            >
              <img src={nextSlide.src}
                loading="lazy"
                decoding="async" alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover opacity-85 hover:opacity-100 transition-opacity" />
            </motion.button>
          </>
        )}

        {/* Escenario central de dispositivos */}
        <div className="relative z-10 flex-1 flex items-center justify-center py-1">
          <AnimatePresence mode="wait">
            {deviceMode === 'laptop' && (
              <motion.div
                key="device-laptop"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97, y: -6 }}
                transition={{ duration: 0.28, ease: PRECISION_EASE }}
                className="w-full max-w-[495px] px-3 sm:px-6"
              >
                {/* Pantalla rectangular con bisel limpio */}
                <div className="w-full rounded-t-[13px] border border-white/16 bg-[#0A0B0E] p-2 shadow-[0_14px_38px_rgba(0,0,0,0.45)]">
                  <div className="flex items-center justify-between px-2 pb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/10" aria-hidden="true" />
                    <span className="w-2 h-2 rounded-full bg-[#191C24] border border-white/15" aria-hidden="true" />
                    <span className="font-mono text-[9px] text-white/40">{activeSlide.coord}</span>
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#060709]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeSlide.id}
                        src={activeSlide.src}
                        alt={locale === 'es' ? activeSlide.altEs : activeSlide.altEn}
                        referrerPolicy="no-referrer"
                        initial={prefersReduced ? false : { opacity: 0.2, scale: 1.04 }}
                        animate={{ opacity: 1, scale: hovered && !prefersReduced ? 1.02 : 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.45, ease: PRECISION_EASE }}
                        className="w-full h-full object-cover"
                      />
                    </AnimatePresence>
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <p className="font-mono text-[10px] text-[var(--violet-soft)]">{locale === 'es' ? activeSlide.tagEs : activeSlide.tagEn}</p>
                      <p className="text-xs sm:text-sm font-medium leading-snug">{locale === 'es' ? activeSlide.titleEs : activeSlide.titleEn}</p>
                    </div>
                  </div>
                </div>

                {/* Base abierta en perspectiva frontal hacia el usuario (ancho de bisagra exacto, esquinas inferiores abiertas) */}
                <RealisticLaptopDeck />
              </motion.div>
            )}

            {deviceMode === 'mobile' && (
              <motion.div
                key="device-mobile"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.28, ease: PRECISION_EASE }}
                className="w-[195px] sm:w-[210px]"
              >
                <div className="rounded-[26px] border-2 border-white/18 bg-[#08090D] p-2 shadow-[0_26px_65px_rgba(0,0,0,0.52)]">
                  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[20px] bg-[#050608]">
                    <div aria-hidden="true" className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-14 h-3 rounded-full bg-black/90 border border-white/10" />
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={`${activeSlide.id}-mob`}
                        src={activeSlide.mobileSrc || activeSlide.src}
                        alt={locale === 'es' ? activeSlide.altEs : activeSlide.altEn}
                        referrerPolicy="no-referrer"
                        initial={prefersReduced ? false : { opacity: 0.2, scale: 1.05 }}
                        animate={{ opacity: 1, scale: hovered && !prefersReduced ? 1.02 : 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.45, ease: PRECISION_EASE }}
                        className="w-full h-full object-cover"
                      />
                    </AnimatePresence>
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                    <div className="absolute bottom-3.5 left-3 right-3 text-white space-y-1">
                      <p className="font-mono text-[9.5px] text-[var(--violet-soft)]">{activeSlide.coord}</p>
                      <p className="text-xs font-medium leading-snug">{locale === 'es' ? activeSlide.titleEs : activeSlide.titleEn}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {deviceMode === 'both' && (
              <motion.div
                key="device-both"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: PRECISION_EASE }}
                className="relative w-full max-w-[540px] flex items-end justify-center sm:justify-start"
              >
                {/* Laptop completa con teclado/trackpad en perspectiva natural */}
                <motion.div
                  animate={hovered && !prefersReduced ? { x: -5, y: -2 } : { x: 0, y: 0 }}
                  transition={{ duration: 0.32, ease: PRECISION_EASE }}
                  className="w-[88%] sm:w-[81%] px-2 sm:px-3"
                >
                  <div className="w-full rounded-t-[11px] border border-white/15 bg-[#0A0B0E] p-1.5 shadow-[0_16px_42px_rgba(0,0,0,0.45)]">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#060709]">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={`${activeSlide.id}-both-laptop`}
                          src={activeSlide.src}
                          alt={locale === 'es' ? activeSlide.altEs : activeSlide.altEn}
                          referrerPolicy="no-referrer"
                          initial={prefersReduced ? false : { opacity: 0.25, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={prefersReduced ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.42, ease: PRECISION_EASE }}
                          className="w-full h-full object-cover"
                        />
                      </AnimatePresence>
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-14 text-white">
                        <p className="font-mono text-[9.5px] text-[var(--violet-soft)]">{locale === 'es' ? activeSlide.tagEs : activeSlide.tagEn}</p>
                        <p className="text-xs font-medium line-clamp-1">{locale === 'es' ? activeSlide.titleEs : activeSlide.titleEn}</p>
                      </div>
                    </div>
                  </div>
                  <RealisticLaptopDeck compact />
                </motion.div>

                {/* Celular superpuesto a la derecha con separación cinética al hacer hover */}
                <motion.div
                  animate={hovered && !prefersReduced ? { x: 8, y: 2, rotate: 1.5 } : { x: 0, y: 0, rotate: 0 }}
                  transition={{ duration: 0.34, ease: PRECISION_EASE }}
                  className="hidden sm:block absolute right-1 bottom-1 w-[132px] md:w-[144px] z-20"
                >
                  <div className="rounded-[20px] border-[1.5px] border-white/22 bg-[#08090D] p-1.5 shadow-[0_24px_48px_rgba(0,0,0,0.65)]">
                    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[15px] bg-[#050608]">
                      <div aria-hidden="true" className="absolute top-1.5 left-1/2 -translate-x-1/2 z-20 w-9 h-2 rounded-full bg-black/90" />
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={`${activeSlide.id}-both-mob`}
                          src={activeSlide.mobileSrc || nextSlide.src}
                          alt={locale === 'es' ? nextSlide.altEs : nextSlide.altEn}
                          referrerPolicy="no-referrer"
                          initial={prefersReduced ? false : { opacity: 0.25 }}
                          animate={{ opacity: 1 }}
                          exit={prefersReduced ? undefined : { opacity: 0 }}
                          transition={{ duration: 0.42, ease: PRECISION_EASE }}
                          className="w-full h-full object-cover"
                        />
                      </AnimatePresence>
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2 right-2 font-mono text-[8.5px] text-white/90 truncate">
                        {nextSlide.coord}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Pie contextual del carrusel */}
        <div className="relative z-10 pt-3 mt-1 border-t border-[var(--border)]/70 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[var(--text-2)] font-medium truncate max-w-[36ch]">
            {locale === 'es' ? activeSlide.titleEs : activeSlide.titleEn}
          </span>
          <span className="font-mono text-[10.5px] text-[var(--violet)]">
            {hovered
              ? t('Elige cualquier escena abajo', 'Select any scene below')
              : activeSlide.coord}
          </span>
        </div>
      </div>

      {/* Tira interactiva de miniaturas (6 escenas seleccionables) */}
      <div className="grid grid-cols-6 gap-2">
        {STUDIO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={locale === 'es' ? slide.tagEs : slide.tagEn}
              aria-current={isActive ? 'true' : undefined}
              className={`group relative aspect-[16/10] rounded-[7px] overflow-hidden border transition-all cursor-pointer ${
                isActive
                  ? 'border-[var(--violet)] ring-2 ring-[var(--violet)]/25'
                  : 'border-[var(--border)] opacity-60 hover:opacity-100 hover:border-[var(--border-strong)]'
              }`}
            >
              <img
                src={slide.src}
                loading="lazy"
                decoding="async"
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {isActive && !prefersReduced && (
                <motion.span
                  layoutId="about-thumb-underline"
                  className="absolute bottom-0 inset-x-0 h-[2px] bg-[var(--violet)]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
