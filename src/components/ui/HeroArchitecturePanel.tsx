import { ArrowRight, ArrowUpRight, Box, ChevronLeft, ChevronRight, Globe, Maximize2, Pause, Play, RefreshCw } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import React, { useEffect, useRef, useState } from 'react';
import { ECOSYSTEM_PROJECTS, type EcosystemItem } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { HeroBlueprintReticle2D } from './ArchitecturalSvgObjects';
import { ByralMark } from './ByralMark';
import { ProductModalId } from './ProductDetailModal';
import { PRECISION_EASE } from './Reveal';
import { StatusBadge } from './StatusBadge';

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

/**
 * Objeto escultórico 3D/2D suspendido libremente sobre el borde de la composición abierta
 * (cero cajas envolventes).
 */
function FloatingSpatialSculpture({
  activeId,
  locale,
  prefersReduced,
}: {
  activeId: ProductModalId;
  locale: 'es' | 'en';
  prefersReduced: boolean | null;
}) {
  return (
    <AnimatePresence mode="wait">
      {activeId === 'nexo' && (
        <motion.div
          key="sculpture-nexo"
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94, y: -6 }}
          transition={{ duration: 0.36, ease: PRECISION_EASE }}
          className="pointer-events-none relative w-[200px] sm:w-[235px] h-[145px] flex items-center justify-center"
          style={{ perspective: '860px' }}
        >
          <div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
            <motion.div
              animate={prefersReduced ? undefined : { rotateZ: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
              style={{ transform: 'rotateX(64deg) rotateY(-14deg)' }}
              className="absolute w-[178px] h-[178px] rounded-full border border-dashed border-[var(--violet)]/65"
            />
            <motion.div
              animate={prefersReduced ? undefined : { rotateZ: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
              style={{ transform: 'rotateX(52deg) rotateY(16deg)' }}
              className="absolute w-[132px] h-[132px] rounded-full border border-[var(--text)]/28"
            />
            <motion.div
              animate={prefersReduced ? undefined : { y: [-3.5, 3.5, -3.5] }}
              transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex items-center gap-3"
            >
              <div className="w-[74px] h-[52px] rounded-[9px] border border-[var(--border-strong)] bg-[var(--surface)]/95 p-2 flex flex-col justify-between shadow-[0_16px_32px_-12px_rgba(0,0,0,0.45)]">
                <div className="flex items-center justify-between">
                  <span className="h-1 w-4 rounded-full bg-[var(--violet)]" />
                  <span className="font-mono text-[7px] text-[var(--text-muted)]">WEB</span>
                </div>
                <div className="h-4 rounded-[4px] bg-[var(--violet)]/15 border border-[var(--violet)]/35" />
              </div>

              <div className="w-11 h-11 rounded-full border border-[var(--violet)]/75 bg-[var(--surface)] flex items-center justify-center shadow-[0_0_24px_rgba(140,124,255,0.3)]">
                <ByralMark size={18} />
              </div>

              <div className="w-[40px] h-[68px] rounded-[9px] border border-[var(--border-strong)] bg-[var(--surface)]/95 p-1.5 flex flex-col justify-between shadow-[0_16px_32px_-12px_rgba(0,0,0,0.5)]">
                <div className="mx-auto h-0.5 w-3 rounded-full bg-[var(--text)]/30" />
                <div className="h-5 rounded-[4px] bg-[var(--violet)]/18 border border-[var(--violet)]/40" />
                <div className="mx-auto h-0.5 w-4 rounded-full bg-[var(--violet)]/75" />
              </div>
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
          transition={{ duration: 0.36, ease: PRECISION_EASE }}
          className="pointer-events-none relative w-[200px] sm:w-[235px] h-[155px] flex items-center justify-center"
          style={{ perspective: '900px' }}
        >
          <div
            className="relative w-[170px] h-[130px] flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d', transform: 'rotateX(52deg) rotateZ(-26deg)' }}
          >
            {[
              { z: -18, label: locale === 'es' ? 'NATIVO' : 'NATIVE', accent: false },
              { z: 12, label: locale === 'es' ? 'REGIONES' : 'REGIONS', accent: true },
              { z: 42, label: 'AST', accent: false },
            ].map((slab, idx) => (
              <motion.div
                key={slab.label}
                animate={prefersReduced ? undefined : { translateZ: [slab.z - 3, slab.z + 3, slab.z - 3] }}
                transition={{ duration: 4.5 + idx * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transform: `translateZ(${slab.z}px)` }}
                className={`absolute w-[144px] h-[84px] rounded-[10px] border p-2.5 flex flex-col justify-between shadow-[0_18px_36px_-14px_rgba(0,0,0,0.5)] ${
                  slab.accent
                    ? 'border-[var(--violet)] bg-[var(--surface)]/95'
                    : 'border-[var(--border-strong)] bg-[var(--surface)]/90'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[8px] text-[var(--text-2)]">
                  <span>{slab.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--violet)]" />
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {[0, 1, 2, 3].map((c) => (
                    <div
                      key={c}
                      className={`h-4 rounded-[3px] border ${
                        slab.accent && (c === 1 || c === 2)
                          ? 'border-[var(--violet)]/70 bg-[var(--violet)]/22'
                          : 'border-[var(--border)] bg-[var(--bg-inset)]/75'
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
          initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.36, ease: PRECISION_EASE }}
          className="pointer-events-none relative w-[210px] sm:w-[240px] h-[150px] flex items-center justify-center"
          style={{ perspective: '920px' }}
        >
          <div className="relative w-full h-full flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
            <svg viewBox="0 0 220 140" className="absolute inset-0 w-full h-full opacity-75" fill="none">
              <ellipse cx="110" cy="70" rx="92" ry="34" stroke="var(--violet)" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="4 4" />
            </svg>

            <motion.div
              animate={prefersReduced ? undefined : { y: [-3, 3, -3] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transform: 'translate(-52px, -10px) rotateY(16deg) translateZ(16px)' }}
              className="w-[56px] h-[72px] rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)]/92 p-2 flex flex-col justify-between shadow-lg"
            >
              <span className="font-mono text-[7px] text-[var(--text-muted)]">01</span>
              <div className="h-6 rounded-[4px] border border-[var(--border)] bg-[var(--bg-inset)]/75" />
            </motion.div>

            <motion.div
              animate={prefersReduced ? undefined : { y: [3, -4, 3] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
              style={{ transform: 'translate(0px, -2px) translateZ(40px)' }}
              className="w-[76px] h-[94px] rounded-[12px] border border-[var(--violet)]/75 bg-[var(--surface)]/95 p-2.5 flex flex-col justify-between shadow-[0_20px_40px_-14px_rgba(98,70,234,0.4)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] text-[var(--violet)]">BYOS</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--violet)]" />
              </div>
              <div className="flex-1 my-1.5 rounded-[6px] border border-[var(--violet)]/40 bg-[var(--violet)]/14 flex items-center justify-center">
                <Box className="w-4 h-4 text-[var(--violet)]" strokeWidth={1.6} />
              </div>
            </motion.div>

            <motion.div
              animate={prefersReduced ? undefined : { y: [-2, 4, -2] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              style={{ transform: 'translate(54px, 10px) rotateY(-18deg) translateZ(20px)' }}
              className="w-[56px] h-[72px] rounded-[10px] border border-[var(--border-strong)] bg-[var(--surface)]/92 p-2 flex flex-col justify-between shadow-lg"
            >
              <span className="font-mono text-[7px] text-[var(--text-muted)]">03</span>
              <div className="space-y-1 my-auto">
                <div className="h-1 w-4/5 rounded-full bg-[var(--violet)]/55" />
                <div className="h-1 w-3/5 rounded-full bg-[var(--text)]/25" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Exhibición arquitectónica abierta sin encierro de tarjeta:
 * - Paralaje multi-capa real al mover el puntero (fondo fotográfico, escultura flotante y segunda toma).
 * - Transición cinematográfica por cortina/escala al alternar escenas o proyectos + deriva sutil Ken Burns.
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
  const primaryFrame = project.gallery[frameIdx % project.gallery.length];
  const secondaryFrame = project.gallery[(frameIdx + 1) % project.gallery.length];

  useEffect(() => {
    setFrameIdx(0);
  }, [activeId]);

  useEffect(() => {
    if (stagePaused || prefersReduced || project.gallery.length <= 1) return;
    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % project.gallery.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activeId, frameIdx, project.gallery.length, stagePaused, prefersReduced]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 155, damping: 24, mass: 0.7 });
  const springY = useSpring(rawY, { stiffness: 155, damping: 24, mass: 0.7 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [4.5, -4.5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5.5, 5.5]);
  const bgParallaxX = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const bgParallaxY = useTransform(springY, [-0.5, 0.5], [-6, 6]);
  const midParallaxX = useTransform(springX, [-0.5, 0.5], [12, -12]);
  const midParallaxY = useTransform(springY, [-0.5, 0.5], [8, -8]);
  const fgParallaxX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const fgParallaxY = useTransform(springY, [-0.5, 0.5], [11, -11]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx);
    rawY.set(ny);

    if (photoCardRef.current) {
      const cardRect = photoCardRef.current.getBoundingClientRect();
      photoCardRef.current.style.setProperty('--pmx', `${e.clientX - cardRect.left}px`);
      photoCardRef.current.style.setProperty('--pmy', `${e.clientY - cardRect.top}px`);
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

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.16, ease: PRECISION_EASE }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label={t('Exhibición abierta del ecosistema ByralVJ', 'Open ByralVJ ecosystem exhibition')}
      className="relative w-full flex flex-col gap-3 sm:gap-5 focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] rounded-[12px]"
    >
      {/* Escenario visual abierto de capas con paralaje espacial */}
      <motion.div
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        style={
          prefersReduced
            ? undefined
            : {
                transformPerspective: 1200,
                rotateX,
                rotateY,
              }
        }
        className="group/stage relative pt-1 sm:pt-3 pb-4 sm:pb-8 will-change-transform"
      >
        <HeroBlueprintReticle2D activeId={project.id} />

        {/* Escultura 3D flotando en plano medio (visible en mobile escalada con elegancia) */}
        <motion.div
          style={prefersReduced ? undefined : { x: midParallaxX, y: midParallaxY }}
          className="block absolute -top-3 -left-3 sm:-top-3 sm:left-0 z-20 pointer-events-none origin-top-left scale-[0.68] sm:scale-100 will-change-transform"
        >
          <FloatingSpatialSculpture
            activeId={project.id}
            locale={locale}
            prefersReduced={prefersReduced}
          />
        </motion.div>

        {/* Toma fotográfica principal panorámica con revelación cinematográfica y deriva Ken Burns */}
        <motion.div
          ref={photoCardRef}
          data-cursor="photo"
          style={prefersReduced ? undefined : { x: bgParallaxX, y: bgParallaxY }}
          onPanEnd={(_e, info) => {
            if (Math.abs(info.offset.x) > 36) {
              playCue('switch');
              setFrameIdx((prev) =>
                info.offset.x < 0
                  ? (prev + 1) % project.gallery.length
                  : (prev - 1 + project.gallery.length) % project.gallery.length
              );
            }
          }}
          className="relative ml-auto w-[93%] sm:w-[90%] aspect-[16/9.4] sm:aspect-[16/9.8] overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[var(--bg-inset)] shadow-[0_28px_72px_-24px_rgba(15,17,23,0.34)] dark:shadow-[0_32px_84px_-22px_rgba(0,0,0,0.92)] ring-1 ring-black/[0.06] dark:ring-white/[0.08] hover:ring-[var(--violet)]/45 transition-[box-shadow,border-color] duration-300 will-change-transform touch-pan-y"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${project.id}-${primaryFrame.src}`}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0.25, scale: 1.07, clipPath: 'inset(0% 0% 0% 10%)' }
              }
              animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              exit={prefersReduced ? undefined : { opacity: 0.15, scale: 0.99 }}
              transition={{ duration: 0.52, ease: PRECISION_EASE }}
              className="w-full h-full"
            >
              <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/stage:scale-[1.04]">
                <motion.img
                  src={primaryFrame.src}
                  alt={locale === 'es' ? primaryFrame.altEs : primaryFrame.altEn}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  animate={prefersReduced ? undefined : { scale: [1, 1.045, 1] }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-full object-cover will-change-transform"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Destello especular vivo que sigue al puntero sobre el cristal fotográfico */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover/stage:opacity-100 transition-opacity duration-300 mix-blend-screen"
            style={{
              background:
                'radial-gradient(380px circle at var(--pmx, 50%) var(--pmy, 50%), rgba(169, 157, 255, 0.2), rgba(255, 255, 255, 0.06) 34%, transparent 66%)',
            }}
          />

          {/* Reflejo óptico diagonal suave al hacer hover sobre la fotografía */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full group-hover/stage:translate-x-full transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] bg-gradient-to-r from-transparent via-white/14 to-transparent -skew-x-12"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/78 via-black/14 to-black/15"
          />

          {/* Controles rápidos prev/next en desktop + selector minimalista de escenas */}
          <div className="hidden sm:flex absolute top-3.5 left-4 z-10 items-center gap-1 opacity-0 group-hover/stage:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
            <button
              type="button"
              onClick={() => {
                playCue('switch');
                setFrameIdx((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
              }}
              aria-label={t('Escena anterior', 'Previous scene')}
              className="w-6 h-6 rounded-full bg-black/55 hover:bg-[var(--violet)] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                playCue('switch');
                setFrameIdx((prev) => (prev + 1) % project.gallery.length);
              }}
              aria-label={t('Siguiente escena', 'Next scene')}
              className="w-6 h-6 rounded-full bg-black/55 hover:bg-[var(--violet)] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                playCue('switch');
                setUserPaused((prev) => !prev);
              }}
              aria-label={userPaused ? t('Reanudar rotación automática', 'Resume automatic rotation') : t('Pausar rotación automática', 'Pause automatic rotation')}
              aria-pressed={userPaused}
              title={userPaused ? t('Reanudar rotación', 'Resume rotation') : t('Pausar rotación', 'Pause rotation')}
              className="ml-1 w-6 h-6 rounded-full bg-black/55 hover:bg-[var(--violet)] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {userPaused ? <Play className="w-3 h-3" aria-hidden="true" /> : <Pause className="w-3 h-3" aria-hidden="true" />}
            </button>
          </div>

          <div className="absolute top-3 right-3.5 sm:top-3.5 sm:right-4 z-10 flex items-center gap-1.5">
            {project.gallery.map((frame, idx) => {
              const selected = idx === frameIdx;
              return (
                <button
                  key={frame.src}
                  type="button"
                  onClick={() => {
                    playCue('tap');
                    setFrameIdx(idx);
                  }}
                  aria-label={locale === 'es' ? frame.captionEs : frame.captionEn}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    selected
                      ? 'w-7 sm:w-8 bg-white/30 shadow-[0_0_8px_rgba(255,255,255,0.45)]'
                      : 'w-2 bg-white/45 hover:bg-white/85'
                  }`}
                >
                  {selected && (
                    stagePaused || prefersReduced ? (
                      <span className="absolute inset-0 rounded-full bg-white" />
                    ) : (
                      <motion.span
                        key={`progress-${project.id}-${frameIdx}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 6.5, ease: 'linear' }}
                        className="absolute inset-0 rounded-full bg-white origin-left"
                      />
                    )
                  )}
                </button>
              );
            })}
          </div>

          {/* Lectura breve animada al pie derecho */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${project.id}-${frameIdx}-caption`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease: PRECISION_EASE }}
              className="pointer-events-none absolute bottom-3 right-3.5 left-36 sm:bottom-3.5 sm:right-4 sm:left-44 flex items-baseline justify-end gap-2 text-right"
            >
              <span className="font-mono text-[10px] sm:text-[10.5px] text-white/75 tabular-nums shrink-0">
                0{frameIdx + 1} / 0{project.gallery.length}
              </span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="text-[11px] sm:text-xs text-white/95 font-medium truncate">
                {locale === 'es' ? primaryFrame.captionEs : primaryFrame.captionEn}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Botón de acción directa sobre la fotografía: abre la ficha técnica completa */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playCue('tap');
              onOpenTechnicalModal(project.id);
            }}
            aria-label={t('Abrir ficha técnica completa', 'Open full technical brief')}
            className="group/img-cta hidden sm:inline-flex items-center gap-2 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 px-4 py-2.5 rounded-full border border-white/25 bg-black/55 backdrop-blur-md text-white text-[12px] font-medium tracking-[-0.01em] opacity-0 invisible scale-95 group-hover/stage:opacity-100 group-hover/stage:visible group-hover/stage:scale-100 focus-visible:opacity-100 focus-visible:visible focus-visible:scale-100 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[var(--violet)] hover:border-[var(--violet-bright)] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6)] cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 transition-transform duration-200 group-hover/img-cta:scale-110" aria-hidden="true" />
            <span>{t('Ver ficha completa', 'View full brief')}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/img-cta:translate-x-0.5 group-hover/img-cta:-translate-y-0.5" aria-hidden="true" />
          </button>
        </motion.div>

        {/* Segunda toma interactiva en primer plano con paralaje acentuado e intercambio táctil */}
        <motion.button
          type="button"
          data-cursor="photo"
          style={prefersReduced ? undefined : { x: fgParallaxX, y: fgParallaxY }}
          onClick={() => {
            playCue('switch');
            setFrameIdx((prev) => (prev + 1) % project.gallery.length);
          }}
          aria-label={
            locale === 'es'
              ? `Cambiar a escena de ${project.name}: ${secondaryFrame.captionEs}`
              : `Switch to ${project.name} scene: ${secondaryFrame.captionEn}`
          }
          className="block group/slice absolute bottom-0 left-0 z-20 w-[126px] sm:w-[168px] md:w-[196px] aspect-[4/3] overflow-hidden rounded-[12px] sm:rounded-[14px] bg-[var(--bg-inset)] shadow-[0_22px_50px_-14px_rgba(0,0,0,0.72)] ring-1 ring-white/25 hover:ring-[var(--violet-bright)]/80 -rotate-2 sm:-rotate-3 hover:rotate-0 hover:-translate-y-2 transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer will-change-transform"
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
              initial={prefersReduced ? false : { opacity: 0.2, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0.2 }}
              transition={{ duration: 0.36, ease: PRECISION_EASE }}
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/slice:scale-108"
            />
          </AnimatePresence>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent"
          />
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-black/60 border border-white/25 flex items-center justify-center sm:opacity-0 sm:group-hover/slice:opacity-100 transition-opacity duration-200"
          >
            <RefreshCw className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white transition-transform duration-300 group-hover/slice:rotate-90" />
          </span>
          <span className="absolute bottom-1.5 left-2 right-2 sm:bottom-2 sm:left-2.5 sm:right-2.5 text-left font-mono text-[9px] sm:text-[9.5px] text-white/95 truncate">
            {locale === 'es' ? secondaryFrame.captionEs : secondaryFrame.captionEn}
          </span>
        </motion.button>
      </motion.div>

      {/* Ficha técnica viva y accesos directos (condensada en mobile para mostrar el carrusel al pie) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`caption-${project.id}`}
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.26, ease: PRECISION_EASE }}
          className="pt-3 sm:pt-4 border-t border-[var(--border)]/80 space-y-2.5 sm:space-y-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h2 className="font-display font-semibold text-lg sm:text-2xl text-[var(--text)] tracking-[-0.03em]">
                {project.name}
              </h2>
              <StatusBadge status={project.status} compact />
              <span className="hidden sm:inline font-mono text-[11px] text-[var(--text-muted)]">
                · {project.layer[locale]}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                playCue('tap');
                onOpenTechnicalModal(project.id);
              }}
              className="group/brief inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--violet)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Maximize2 className="w-3.5 h-3.5 transition-transform duration-200 group-hover/brief:scale-110" aria-hidden="true" />
              <span>{t('Ficha completa', 'Full brief')}</span>
            </button>
          </div>

          <p className="hidden sm:block text-[14.5px] text-[var(--text-body)] leading-relaxed max-w-[56ch]">
            {project.tagline[locale]}
          </p>

          {/* Ficha técnica en vivo (visible en sm+, accesible en móvil vía Ficha completa) */}
          <dl className="hidden sm:grid grid-cols-3 border-t border-b border-[var(--border)]/75 divide-x divide-[var(--border)]/75 py-2.5">
            {project.techSpecs[locale].map((spec) => (
              <div
                key={spec.label}
                className="px-2.5 first:pl-0 last:pr-0 min-w-0"
              >
                <dt className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                  {spec.label}
                </dt>
                <dd className="mt-0.5 text-[12px] font-medium text-[var(--text)] truncate">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Web propia prominente + accesos directos concisos (en una fila compacta en mobile) */}
          <div className="flex items-center justify-between gap-2 sm:gap-3 pt-0.5">
            <Link
              to={project.route}
              onClick={() => playCue('tap')}
              data-cursor="cta"
              className="group/web relative overflow-hidden flex-1 sm:flex-none inline-flex items-center justify-between sm:justify-start gap-2 sm:gap-2.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-[9px] sm:rounded-[10px] border border-[var(--violet)]/45 bg-[var(--violet)]/10 hover:bg-[var(--violet)] hover:border-[var(--violet)] text-[var(--text)] hover:text-white transition-all duration-200 hover:-translate-y-0.5 shadow-[0_6px_20px_-10px_rgba(98,70,234,0.45)] whitespace-nowrap min-w-0"
            >
              <span className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0">
                <Globe
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--violet)] group-hover/web:text-white group-hover/web:rotate-12 transition-all duration-200 shrink-0"
                  aria-hidden="true"
                />
                <span className="font-display font-medium text-[12px] sm:text-[13px] tracking-[-0.01em] truncate">
                  {t(`Ir a ${project.websiteLabel}`, `Visit ${project.websiteLabel}`)}
                </span>
              </span>
              <ArrowRight
                className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/web:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playCue('tap')}
                className="group/gh inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-[9px] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--violet)]/50 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--text)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <GithubMark className="w-3.5 h-3.5 transition-transform duration-200 group-hover/gh:scale-110" />
                <span>GitHub</span>
                <ArrowUpRight className="hidden sm:inline w-3 h-3 opacity-60 transition-transform duration-200 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" aria-hidden="true" />
              </a>

              {project.socials[0] && (
                <a
                  href={project.socials[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playCue('tap')}
                  className="hidden sm:inline-flex group/social items-center justify-center gap-1.5 px-3 py-2 rounded-[9px] border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--violet)]/50 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--violet)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <span>{project.socials[0].handle}</span>
                  <ArrowUpRight className="w-3 h-3 opacity-60 shrink-0 transition-transform duration-200 group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
