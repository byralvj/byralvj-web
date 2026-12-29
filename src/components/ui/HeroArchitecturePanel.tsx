import {
  ArrowRight,
  ArrowUpRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Globe,
  Maximize2,
  Pause,
  Play,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import React, { useEffect, useRef, useState } from 'react';
import { ECOSYSTEM_PROJECTS, STATUS_LABELS, type EcosystemItem } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { HeroBlueprintReticle2D } from './ArchitecturalSvgObjects';
import { ByralMark } from './ByralMark';
import { ProductModalId } from './ProductDetailModal';
import { PRECISION_EASE } from './Reveal';

interface HeroArchitecturePanelProps {
  activeId: ProductModalId;
  onSelectId: (id: ProductModalId) => void;
  onOpenTechnicalModal: (id: ProductModalId) => void;
}

function GithubMark({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

/** Etiquetas cortas y limpias (cero truncamiento con "...") */
const SHORT_SCENE_LABELS: Record<ProductModalId, { es: string[]; en: string[] }> = {
  nexo: {
    es: ['Escala humana', 'Oficios reales', 'Uso cotidiano'],
    en: ['Human scale', 'Real craft', 'Everyday flow'],
  },
  byle: {
    es: ['Núcleo formal', 'Sintaxis y tipos', 'Banco técnico'],
    en: ['Formal core', 'Syntax & types', 'Engineering bench'],
  },
  byos: {
    es: ['Planos 3D', 'Entorno vivo', 'Arquitectura'],
    en: ['3D planes', 'Living space', 'Architecture'],
  },
};

const AMBIENT_BACKDROP: Record<ProductModalId, string> = {
  nexo: 'radial-gradient(ellipse 66% 58% at 62% 44%, rgba(124, 152, 214, 0.24) 0%, rgba(98, 70, 234, 0.09) 54%, transparent 78%)',
  byle: 'radial-gradient(ellipse 66% 58% at 62% 44%, rgba(140, 124, 255, 0.30) 0%, rgba(91, 70, 232, 0.12) 54%, transparent 78%)',
  byos: 'radial-gradient(ellipse 66% 58% at 62% 44%, rgba(178, 138, 255, 0.32) 0%, rgba(120, 95, 247, 0.12) 54%, transparent 78%)',
};

const SCULPTURE_META: Record<ProductModalId, { code: string; captionEs: string; captionEn: string }> = {
  nexo: {
    code: 'NODE·01',
    captionEs: 'Núcleo compartido',
    captionEn: 'Shared core',
  },
  byle: {
    code: 'PIPE·02',
    captionEs: 'Capas de lenguaje',
    captionEn: 'Language pipeline',
  },
  byos: {
    code: 'SPACE·03',
    captionEs: 'Objetos en contexto',
    captionEn: 'Objects in context',
  },
};

/**
 * Escultura espacial 3D suspendida libremente sobre el ángulo superior izquierdo.
 * Incluye pulsos de datos reales, brillo especular y paralaje amplificado.
 */
function FloatingSpatialSculpture({
  activeId,
  prefersReduced,
}: {
  activeId: ProductModalId;
  prefersReduced: boolean | null;
}) {
  return (
    <AnimatePresence mode="wait">
      {activeId === 'nexo' && (
        <motion.div
          key="sculpture-nexo"
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.9, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94, y: -8 }}
          transition={{ duration: 0.4, ease: PRECISION_EASE }}
          className="pointer-events-none relative w-[206px] h-[126px] flex items-center justify-center"
          style={{ perspective: '900px' }}
        >
          <div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
            <motion.div
              animate={prefersReduced ? undefined : { rotateZ: 360 }}
              transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
              style={{ transform: 'rotateX(66deg) rotateY(-12deg)' }}
              className="absolute w-[184px] h-[184px] rounded-full border border-dashed border-[var(--violet)]/65"
            />
            <motion.div
              animate={prefersReduced ? undefined : { rotateZ: -360 }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              style={{ transform: 'rotateX(56deg) rotateY(14deg)' }}
              className="absolute w-[128px] h-[128px] rounded-full border border-white/25 dark:border-white/22"
            />
            <motion.div
              animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex items-center gap-2.5 px-3.5 py-2.5 rounded-full border border-[var(--border-strong)]/85 bg-[#121319]/92 backdrop-blur-xl shadow-[0_22px_48px_-14px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.16)]"
            >
              <span className="font-mono text-[8.5px] tracking-[0.08em] text-[#D8D6D0]">USR</span>
              <span className="relative h-px w-5 bg-white/18 overflow-hidden rounded-full">
                {!prefersReduced && (
                  <motion.span
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                    className="block h-full w-2.5 bg-gradient-to-r from-transparent via-[var(--violet-bright)] to-transparent"
                  />
                )}
              </span>
              <span className="relative w-8.5 h-8.5 rounded-full border border-[var(--violet)]/80 bg-[#0B0C0E] flex items-center justify-center shadow-[0_0_24px_rgba(140,124,255,0.45)]">
                {!prefersReduced && (
                  <motion.span
                    animate={{ scale: [1, 1.32, 1], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full border border-[var(--violet-bright)]/60"
                  />
                )}
                <ByralMark size={15} className="relative z-10" />
              </span>
              <span className="relative h-px w-5 bg-white/18 overflow-hidden rounded-full">
                {!prefersReduced && (
                  <motion.span
                    animate={{ x: ['200%', '-100%'] }}
                    transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
                    className="block h-full w-2.5 bg-gradient-to-r from-transparent via-[var(--violet-bright)] to-transparent"
                  />
                )}
              </span>
              <span className="font-mono text-[8.5px] tracking-[0.08em] text-[#D8D6D0]">BIZ</span>
            </motion.div>
          </div>
        </motion.div>
      )}

      {activeId === 'byle' && (
        <motion.div
          key="sculpture-byle"
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: PRECISION_EASE }}
          className="pointer-events-none relative w-[190px] h-[132px] flex items-center justify-center"
          style={{ perspective: '940px' }}
        >
          <div
            className="relative w-[156px] h-[112px] flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d', transform: 'rotateX(52deg) rotateZ(-26deg)' }}
          >
            {[
              { z: -22, label: 'RUN', accent: false },
              { z: 6, label: 'IR', accent: true },
              { z: 34, label: 'AST', accent: false },
            ].map((slab, idx) => (
              <motion.div
                key={slab.label}
                animate={prefersReduced ? undefined : { translateZ: [slab.z - 3, slab.z + 3, slab.z - 3] }}
                transition={{ duration: 4.8 + idx * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transform: `translateZ(${slab.z}px)` }}
                className={`absolute overflow-hidden w-[128px] h-[74px] rounded-[11px] border px-2.5 py-2 flex flex-col justify-between backdrop-blur-md shadow-[0_22px_40px_-14px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.14)] ${
                  slab.accent
                    ? 'border-[var(--violet-bright)]/90 bg-[#1B1730]/94'
                    : 'border-white/22 bg-[#14151B]/88'
                }`}
              >
                {slab.accent && !prefersReduced && (
                  <motion.span
                    animate={{ x: ['-120%', '220%'] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[var(--violet-bright)]/28 to-transparent"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between font-mono text-[8px] tracking-[0.1em] text-[#F4F3F0]">
                  <span>{slab.label}</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      slab.accent ? 'bg-[var(--violet-bright)] shadow-[0_0_8px_var(--violet-bright)]' : 'bg-white/40'
                    }`}
                  />
                </div>
                <div className="relative z-10 flex items-center gap-1">
                  {[0, 1, 2, 3].map((c) => (
                    <span
                      key={c}
                      className={`h-1.5 flex-1 rounded-full ${
                        slab.accent && (c === 1 || c === 2)
                          ? 'bg-[var(--violet-bright)]/80'
                          : 'bg-white/14'
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {activeId === 'byos' && (
        <motion.div
          key="sculpture-byos"
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.4, ease: PRECISION_EASE }}
          className="pointer-events-none relative w-[206px] h-[130px] flex items-center justify-center"
          style={{ perspective: '920px' }}
        >
          <div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
            <svg viewBox="0 0 206 124" className="absolute inset-0 w-full h-full opacity-80" fill="none">
              <ellipse cx="103" cy="62" rx="88" ry="31" stroke="var(--violet)" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="3 5" />
            </svg>

            <motion.div
              animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transform: 'translate(-50px, -6px) rotateY(18deg) translateZ(12px)' }}
              className="w-[46px] h-[62px] rounded-[9px] border border-white/22 bg-[#14151B]/90 backdrop-blur-md p-2 flex flex-col justify-between shadow-lg"
            >
              <span className="font-mono text-[7px] text-white/55">01</span>
              <span className="h-5 rounded-[4px] border border-white/15 bg-white/[0.06]" />
            </motion.div>

            <motion.div
              animate={prefersReduced ? undefined : { y: [3, -3.5, 3] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              style={{ transform: 'translate(0px, -2px) translateZ(38px)' }}
              className="relative overflow-hidden w-[70px] h-[84px] rounded-[12px] border border-[var(--violet-bright)]/85 bg-[#18152C]/94 backdrop-blur-md p-2.5 flex flex-col justify-between shadow-[0_24px_48px_-14px_rgba(98,70,234,0.55),inset_0_1px_0_rgba(255,255,255,0.2)]"
            >
              {!prefersReduced && (
                <motion.span
                  animate={{ y: ['-120%', '220%'] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[var(--violet-bright)]/22 to-transparent"
                />
              )}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[7.5px] tracking-[0.08em] text-[var(--violet-soft)]">BYOS</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--violet-bright)] shadow-[0_0_8px_var(--violet-bright)]" />
              </div>
              <div className="relative z-10 flex-1 my-1.5 rounded-[6px] border border-[var(--violet)]/50 bg-[var(--violet)]/18 flex items-center justify-center">
                <Box className="w-4 h-4 text-[var(--violet-bright)]" strokeWidth={1.6} />
              </div>
            </motion.div>

            <motion.div
              animate={prefersReduced ? undefined : { y: [-2, 3.5, -2] }}
              transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
              style={{ transform: 'translate(52px, 6px) rotateY(-18deg) translateZ(16px)' }}
              className="w-[46px] h-[62px] rounded-[9px] border border-white/22 bg-[#14151B]/90 backdrop-blur-md p-2 flex flex-col justify-between shadow-lg"
            >
              <span className="font-mono text-[7px] text-white/55">03</span>
              <span className="space-y-1 my-auto block">
                <span className="block h-1 w-4/5 rounded-full bg-[var(--violet-bright)]/70" />
                <span className="block h-1 w-3/5 rounded-full bg-white/25" />
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Exhibición espacial abierta de nivel flagship:
 * - Cero caja envolvente tipo tarjeta SaaS.
 * - Líneas guía SVG animadas conectando la escultura 3D, la foto protagonista y la segunda toma.
 * - 3 profundidades con paralaje independiente + escultura viva con pulsos reales.
 * - Clic directo en la imagen principal para abrir la Ficha rápida lateral.
 * - Índice horizontal discreto `01 / 02 / 03` para saltar a cualquier vista con un clic.
 */
export function HeroArchitecturePanel({
  activeId,
  onSelectId,
  onOpenTechnicalModal,
}: HeroArchitecturePanelProps) {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [frameIdx, setFrameIdx] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const stagePaused = hoverPaused || userPaused;
  const photoCardRef = useRef<HTMLDivElement>(null);

  const project: EcosystemItem =
    ECOSYSTEM_PROJECTS.find((p) => p.id === activeId) ?? ECOSYSTEM_PROJECTS[0];
  const count = project.gallery.length;
  const primaryFrame = project.gallery[frameIdx % count];
  const secondaryIdx = (frameIdx + 1) % count;
  const secondaryFrame = project.gallery[secondaryIdx];
  const shortLabels = SHORT_SCENE_LABELS[project.id][locale];
  const sculptureInfo = SCULPTURE_META[project.id];
  const uniqueSpecs = project.techSpecs[locale].slice(1);

  useEffect(() => {
    setFrameIdx(0);
  }, [activeId]);

  useEffect(() => {
    if (stagePaused || prefersReduced || count <= 1) return;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % count);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [activeId, frameIdx, count, stagePaused, prefersReduced]);

  // Paralaje multi-capa real (retícula, foto principal, escultura y foto secundaria)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 145, damping: 24, mass: 0.7 });
  const springY = useSpring(rawY, { stiffness: 145, damping: 24, mass: 0.7 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [3.6, -3.6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.2, 4.2]);
  const reticleX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const reticleY = useTransform(springY, [-0.5, 0.5], [-8, 8]);
  const bgX = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const bgY = useTransform(springY, [-0.5, 0.5], [-5, 5]);
  const midX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const midY = useTransform(springY, [-0.5, 0.5], [10, -10]);
  const fgX = useTransform(springX, [-0.5, 0.5], [22, -22]);
  const fgY = useTransform(springY, [-0.5, 0.5], [13, -13]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);

    if (photoCardRef.current) {
      const cRect = photoCardRef.current.getBoundingClientRect();
      photoCardRef.current.style.setProperty('--pmx', `${(e.clientX - cRect.left).toFixed(1)}px`);
      photoCardRef.current.style.setProperty('--pmy', `${(e.clientY - cRect.top).toFixed(1)}px`);
    }
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setHoverPaused(false);
    if (photoCardRef.current) {
      photoCardRef.current.style.removeProperty('--pmx');
      photoCardRef.current.style.removeProperty('--pmy');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const ids: ProductModalId[] = ['nexo', 'byle', 'byos'];
    const idx = ids.indexOf(activeId);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      onSelectId(ids[(idx + 1) % ids.length]);
      playCue('hover');
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      onSelectId(ids[(idx - 1 + ids.length) % ids.length]);
      playCue('hover');
    }
  };

  const stepFrame = (delta: number) => {
    playCue('switch');
    setFrameIdx((prev) => (prev + delta + count) % count);
  };

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.12, ease: PRECISION_EASE }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label={t('Exhibición abierta del ecosistema ByralVJ', 'Open ByralVJ ecosystem exhibition')}
      className="relative w-full flex flex-col gap-5 focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] rounded-[14px]"
    >
      {/* Escenario abierto de 3 planos flotantes + líneas guía SVG */}
      <motion.div
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        style={
          prefersReduced
            ? undefined
            : {
                transformPerspective: 1300,
                rotateX,
                rotateY,
              }
        }
        className="group/stage relative pt-5 sm:pt-8 pb-7 sm:pb-10 will-change-transform"
      >
        {/* Halo cromático detrás de la escena */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`aura-${project.id}`}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            style={{ background: AMBIENT_BACKDROP[project.id] }}
            className="pointer-events-none absolute -inset-4 blur-2xl"
          />
        </AnimatePresence>

        {/* Retícula arquitectónica SVG con paralaje opuesto */}
        <motion.div
          style={prefersReduced ? undefined : { x: reticleX, y: reticleY }}
          className="pointer-events-none absolute inset-0"
        >
          <HeroBlueprintReticle2D activeId={project.id} />
        </motion.div>

        {/* Conectores Retina 1px sin distorsión (reemplaza el SVG estirado) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`guides-${project.id}`}
            aria-hidden="true"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none hidden sm:block"
          >
            {/* Conector superior: escultura -> esquina superior de la foto principal */}
            <div className="absolute top-[52px] left-[162px] z-20 flex items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--violet-bright)] shadow-[0_0_8px_var(--violet-bright)]" />
              <motion.span
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, ease: PRECISION_EASE }}
                className="block h-px w-12 origin-left border-t border-dashed border-[var(--violet-bright)]/55"
              />
              <span className="h-1 w-1 rounded-full bg-[var(--violet-bright)]/70" />
            </div>

            {/* Conector inferior: toma secundaria -> referencia de pie */}
            <div className="absolute bottom-[18px] left-[204px] z-20 flex items-center">
              <span className="h-1 w-1 rounded-full bg-[var(--violet)]/75" />
              <motion.span
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: PRECISION_EASE }}
                className="block h-px w-14 origin-left bg-gradient-to-r from-[var(--violet)]/55 to-transparent"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Etiqueta micro-técnica flotando arriba a la derecha alineada con la escena */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`sc-tag-${project.id}`}
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.24, ease: PRECISION_EASE }}
            className="pointer-events-none hidden sm:flex items-center gap-2 absolute top-0.5 right-0 z-20 font-mono text-[10px] tracking-[0.06em] text-[var(--text-muted)]"
          >
            <span className="h-1 w-1 rounded-full bg-[var(--violet)]" aria-hidden="true" />
            <span className="text-[var(--text-2)]">{sculptureInfo.code}</span>
            <span className="text-[var(--border-strong)]">·</span>
            <span>{locale === 'es' ? sculptureInfo.captionEs : sculptureInfo.captionEn}</span>
          </motion.div>
        </AnimatePresence>

        {/* Escultura 3D viva suspendida en plano medio */}
        <motion.div
          style={prefersReduced ? undefined : { x: midX, y: midY }}
          className="absolute -top-2 -left-2 sm:-top-1 sm:-left-4 z-30 pointer-events-none origin-top-left scale-[0.72] sm:scale-100 will-change-transform"
        >
          <FloatingSpatialSculpture activeId={project.id} prefersReduced={prefersReduced} />
        </motion.div>

        {/* Fotografía principal panorámica clicable (abre Ficha rápida) */}
        <motion.div
          ref={photoCardRef}
          role="button"
          tabIndex={0}
          data-cursor="photo"
          aria-label={t(`Abrir ficha rápida de ${project.name}`, `Open ${project.name} quick brief`)}
          style={prefersReduced ? undefined : { x: bgX, y: bgY }}
          onClick={() => {
            playCue('tap');
            onOpenTechnicalModal(project.id);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              playCue('tap');
              onOpenTechnicalModal(project.id);
            }
          }}
          onPanEnd={(_e, info) => {
            if (Math.abs(info.offset.x) > 36) {
              stepFrame(info.offset.x < 0 ? 1 : -1);
            }
          }}
          className="relative ml-auto w-[94%] sm:w-[90%] aspect-[16/9.6] overflow-hidden rounded-[18px] sm:rounded-[20px] bg-[var(--bg-inset)] shadow-[0_38px_90px_-24px_rgba(20,20,19,0.36)] dark:shadow-[0_46px_104px_-22px_rgba(0,0,0,0.94)] ring-1 ring-black/[0.08] dark:ring-white/[0.12] group-hover/stage:ring-[var(--violet)]/55 transition-[box-shadow,ring-color] duration-300 will-change-transform cursor-pointer touch-pan-y"
        >
          {/* Estado honesto de la iniciativa, visible sobre la toma principal */}
          <div
            title={
              locale === 'es'
                ? STATUS_LABELS[project.status].meaningEs
                : STATUS_LABELS[project.status].meaningEn
            }
            className="pointer-events-none absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/52 backdrop-blur-md px-2.5 py-1 font-mono text-[10px] leading-none text-white/95 shadow-[0_8px_22px_-10px_rgba(0,0,0,0.6)]"
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--violet-soft)]/60" />
              )}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--violet-soft)]" />
            </span>
            <span>
              {locale === 'es' ? STATUS_LABELS[project.status].es : STATUS_LABELS[project.status].en}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${project.id}-${primaryFrame.src}`}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0.2, scale: 1.06, clipPath: 'inset(0% 0% 0% 7%)' }
              }
              animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              exit={prefersReduced ? undefined : { opacity: 0.12, scale: 0.99 }}
              transition={{ duration: 0.5, ease: PRECISION_EASE }}
              className="w-full h-full"
            >
              <motion.img
                src={primaryFrame.src}
                alt={locale === 'es' ? primaryFrame.altEs : primaryFrame.altEn}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                animate={prefersReduced ? undefined : { scale: [1, 1.045, 1] }}
                transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full h-full object-cover dark:brightness-[0.96] dark:contrast-[1.03] will-change-transform"
              />
            </motion.div>
          </AnimatePresence>

          {/* Reflejo especular cristalino siguiendo al cursor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover/stage:opacity-100 transition-opacity duration-300 mix-blend-screen"
            style={{
              background:
                'radial-gradient(360px circle at var(--pmx, 50%) var(--pmy, 50%), rgba(181, 167, 255, 0.2), rgba(255, 255, 255, 0.05) 35%, transparent 66%)',
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/14 to-black/12"
          />

          {/* Indicador elegante al hover para abrir ficha rápida */}
          <div className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 px-4 py-2 rounded-full border border-white/25 bg-black/58 backdrop-blur-md text-white text-[12px] font-medium opacity-0 scale-95 group-hover/stage:opacity-100 group-hover/stage:scale-100 transition-all duration-250 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.65)]">
            <Maximize2 className="w-3.5 h-3.5 text-[var(--violet-soft)]" aria-hidden="true" />
            <span>{t('Abrir ficha rápida', 'Open quick brief')}</span>
          </div>

          {/* Controles compactos arriba a la derecha */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 flex items-center gap-2"
          >
            <div className="hidden sm:flex items-center gap-1 opacity-0 group-hover/stage:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
              <button
                type="button"
                onClick={() => stepFrame(-1)}
                aria-label={t('Escena anterior', 'Previous scene')}
                className="w-6 h-6 rounded-full bg-black/55 hover:bg-[var(--violet)] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  playCue('switch');
                  setUserPaused((p) => !p);
                }}
                aria-label={userPaused ? t('Reanudar', 'Resume') : t('Pausar', 'Pause')}
                aria-pressed={userPaused}
                className="w-6 h-6 rounded-full bg-black/55 hover:bg-[var(--violet)] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {userPaused ? <Play className="w-2.5 h-2.5" aria-hidden="true" /> : <Pause className="w-2.5 h-2.5" aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={() => stepFrame(1)}
                aria-label={t('Siguiente escena', 'Next scene')}
                className="w-6 h-6 rounded-full bg-black/55 hover:bg-[var(--violet)] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-full bg-black/48 backdrop-blur-md border border-white/15">
              {project.gallery.map((gItem, idx) => {
                const selected = idx === frameIdx;
                return (
                  <button
                    key={gItem.src}
                    type="button"
                    onClick={() => {
                      playCue('tap');
                      setFrameIdx(idx);
                    }}
                    aria-label={shortLabels[idx] ?? ''}
                    className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                      selected ? 'w-7 bg-white/30' : 'w-1.5 bg-white/45 hover:bg-white/85'
                    }`}
                  >
                    {selected &&
                      (stagePaused || prefersReduced ? (
                        <span className="absolute inset-0 rounded-full bg-white" />
                      ) : (
                        <motion.span
                          key={`dot-prog-${project.id}-${frameIdx}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 6.2, ease: 'linear' }}
                          className="absolute inset-0 rounded-full bg-white origin-left"
                        />
                      ))}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Leyenda editorial limpia abajo a la derecha */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`${project.id}-${frameIdx}-cap`}
              initial={prefersReduced ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -3 }}
              transition={{ duration: 0.24, ease: PRECISION_EASE }}
              className="pointer-events-none absolute bottom-3.5 right-4 left-40 sm:left-48 flex items-baseline justify-end gap-2 text-right text-white"
            >
              <span className="font-mono text-[10px] text-white/65 tabular-nums shrink-0">
                0{frameIdx + 1}/0{count}
              </span>
              <span className="text-[11.5px] sm:text-[12.5px] font-medium text-white/95 truncate">
                {shortLabels[frameIdx]}
              </span>
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Segunda toma arquitectónica flotando en primer plano (ortogonal, sin truncamiento) */}
        <motion.button
          type="button"
          data-cursor="photo"
          style={prefersReduced ? undefined : { x: fgX, y: fgY }}
          onClick={() => stepFrame(1)}
          aria-label={t('Cambiar a la siguiente vista', 'Switch to next scene')}
          className="group/slice absolute bottom-0 left-0 z-30 w-[138px] sm:w-[178px] md:w-[198px] aspect-[16/10.4] overflow-hidden rounded-[13px] sm:rounded-[15px] bg-[var(--bg-inset)] shadow-[0_28px_58px_-14px_rgba(0,0,0,0.82)] ring-1 ring-white/25 hover:ring-[var(--violet-bright)]/85 hover:-translate-y-1.5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer will-change-transform"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={`slice-${project.id}-${secondaryFrame.src}`}
              src={secondaryFrame.src}
              alt=""
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              aria-hidden="true"
              initial={prefersReduced ? false : { opacity: 0.2, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0.2 }}
              transition={{ duration: 0.36, ease: PRECISION_EASE }}
              className="w-full h-full object-cover transition-transform duration-500 group-hover/slice:scale-108"
            />
          </AnimatePresence>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/84 via-black/18 to-transparent"
          />
          <span
            aria-hidden="true"
            className="absolute top-2 right-2 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-black/60 backdrop-blur-md border border-white/25 flex items-center justify-center sm:opacity-0 sm:group-hover/slice:opacity-100 transition-opacity duration-200"
          >
            <RefreshCw className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white transition-transform duration-300 group-hover/slice:rotate-90" />
          </span>
          <span className="absolute bottom-2 left-2.5 right-2.5 flex items-baseline gap-1.5 text-left text-white">
            <span className="font-mono text-[9.5px] text-[var(--violet-soft)] tabular-nums shrink-0">
              0{secondaryIdx + 1}
            </span>
            <span className="text-[10.5px] sm:text-[11px] font-medium whitespace-nowrap">
              {shortLabels[secondaryIdx]}
            </span>
          </span>
        </motion.button>
      </motion.div>

      {/* Índice horizontal directo de las 3 escenas + ficha abierta */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`caption-${project.id}`}
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: 0.24, ease: PRECISION_EASE }}
          className="space-y-3"
        >
          {/* Selector directo de escenas sin caja pesada */}
          <div className="flex items-center gap-4 border-t border-[var(--border)]/75 pt-2.5 overflow-x-auto">
            {shortLabels.map((lbl, idx) => {
              const selected = idx === frameIdx;
              return (
                <button
                  key={`${project.id}-${lbl}`}
                  type="button"
                  onClick={() => {
                    playCue('tap');
                    setFrameIdx(idx);
                  }}
                  className={`relative pb-1 font-mono text-[10.5px] whitespace-nowrap transition-colors cursor-pointer ${
                    selected ? 'text-[var(--text)] font-medium' : 'text-[var(--text-muted)] hover:text-[var(--text-2)]'
                  }`}
                >
                  <span className={selected ? 'text-[var(--violet)] mr-1.5' : 'opacity-65 mr-1.5'}>
                    0{idx + 1}
                  </span>
                  <span>{lbl}</span>
                  {selected && (
                    <motion.span
                      layoutId={`scene-index-underline-${project.id}`}
                      transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--violet)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
            <div className="flex items-baseline gap-3 min-w-0">
              <h2 className="font-display font-semibold text-xl sm:text-[24px] text-[var(--text)] tracking-[-0.03em]">
                {project.name}
              </h2>
              <span className="hidden sm:inline font-mono text-[11px] text-[var(--text-muted)]">
                {project.layer[locale]}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                playCue('tap');
                onOpenTechnicalModal(project.id);
              }}
              className="group/brief inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-[var(--border-strong)]/80 hover:border-[var(--violet)]/75 bg-[var(--surface)]/65 hover:bg-[var(--violet)]/[0.11] font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--violet)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-3 h-3" aria-hidden="true" />
              <span>{t('Ficha rápida', 'Quick brief')}</span>
            </button>
          </div>

          <p className="hidden sm:block text-[13.5px] text-[var(--text-2)] leading-relaxed max-w-[56ch]">
            {project.tagline[locale]}
          </p>

          {uniqueSpecs.length > 0 && (
            <div className="hidden sm:flex items-center gap-6 text-xs">
              {uniqueSpecs.map((spec) => (
                <div key={spec.label} className="min-w-0">
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    {spec.label}
                  </span>
                  <span className="block mt-0.5 text-[12px] font-medium text-[var(--text)]">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-1">
            <Link
              to={project.route}
              onClick={() => playCue('tap')}
              data-cursor="cta"
              className="group/web inline-flex items-center gap-2 px-3.5 py-2 rounded-[9px] border border-[var(--violet)]/45 bg-[var(--violet)]/[0.09] hover:bg-[var(--violet)] hover:border-[var(--violet)] text-[var(--text)] hover:text-white transition-all duration-200 whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5 text-[var(--violet)] group-hover/web:text-white shrink-0 transition-colors" aria-hidden="true" />
              <span className="font-display font-medium text-[12.5px] tracking-[-0.01em]">
                {t(`Ir a ${project.websiteLabel}`, `Visit ${project.websiteLabel}`)}
              </span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/web:translate-x-0.5" aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--text-muted)]">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playCue('tap')}
                className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors whitespace-nowrap"
              >
                <GithubMark className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              {project.socials[0] && (
                <a
                  href={project.socials[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playCue('tap')}
                  className="hidden sm:inline-flex items-center gap-1 hover:text-[var(--violet)] transition-colors whitespace-nowrap"
                >
                  <span>{project.socials[0].handle}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
