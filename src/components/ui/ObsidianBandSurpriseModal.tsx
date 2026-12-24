import { Box, Eye, EyeOff, Image as ImageIcon, Rotate3d, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import {
  type BandCameraPreset,
  type BandDisplayMode,
  ObsidianBand3DCanvas,
} from './ObsidianBand3DCanvas';
import { PRECISION_EASE } from './Reveal';

interface ObsidianBandSurpriseModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Bóveda discreta del objeto físico futuro ("Manilla 00" en negro mate):
 * - Combina visor 3D interactivo (Three.js) y fotografía macro de estudio.
 * - Controles consolidados en dock inferior colapsable para mantener despejado el centro.
 */
export function ObsidianBandSurpriseModal({ open, onClose }: ObsidianBandSurpriseModalProps) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('3d');
  const [cameraPreset, setCameraPreset] = useState<BandCameraPreset>('studio');
  const [displayMode, setDisplayMode] = useState<BandDisplayMode>('signal');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglFallback, setWebglFallback] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playCue('tap');
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, playCue]);

  const show3D = viewMode === '3d' && !webglFallback;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t('Concepto reservado · Manilla negra', 'Reserved concept · Black wristband')}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.24, ease: PRECISION_EASE }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/82"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              playCue('tap');
              onClose();
            }
          }}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: PRECISION_EASE }}
            className="relative w-full max-w-[1040px] h-[min(86vh,700px)] rounded-[16px] border border-white/14 bg-[#07080B] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.8)] flex flex-col"
          >
            {/* Cabecera mínima superior (cero obstrucción al centro) */}
            <div className="relative z-20 px-5 sm:px-6 py-4 flex items-start justify-between gap-4 pointer-events-none">
              <div className="pointer-events-auto space-y-1 max-w-md">
                <p className="font-mono text-[11px] text-[#A99DFF]">
                  {t('Investigación de hardware · Concepto 00', 'Hardware research · Concept 00')}
                </p>
                <h2 className="font-display font-semibold text-lg sm:text-xl text-[#F4F5F7]">
                  {t('Concepto de manilla ultra-delgada · Negro absoluto', 'Ultra-slim wristband concept · Obsidian black')}
                </h2>
                <p className="text-xs text-[#9EA4B4] leading-relaxed hidden sm:block">
                  {t(
                    'Exploración conceptual de una manilla física dentro de la línea de investigación en hardware e IoT de ByralVJ. No es un producto disponible ni una promesa de lanzamiento.',
                    'A conceptual exploration of a physical wristband within ByralVJ’s hardware and IoT research track. It is not an available product or a release promise.'
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  playCue('tap');
                  onClose();
                }}
                aria-label={t('Cerrar vista reservada', 'Close archive preview')}
                className="pointer-events-auto w-9 h-9 rounded-[9px] border border-white/14 bg-[#111319] text-[#D8DCE6] hover:text-white hover:border-[#8C7CFF]/60 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Centro despejado 100%: Canvas 3D o Fotografía Macro */}
            <div className="relative flex-1 w-full -mt-12">
              {show3D ? (
                <ObsidianBand3DCanvas
                  cameraPreset={cameraPreset}
                  displayMode={displayMode}
                  onWebglError={() => setWebglFallback(true)}
                />
              ) : (
                <div className="relative w-full h-full flex items-center justify-center bg-[#060709]">
                  <img
                    src="/src/assets/images/secret_obsidian_wristband_1796571565117.avif"
                loading="lazy"
                decoding="async"
                    alt={t(
                      'Fotografía macro de la manilla futurista en negro mate con perfil ergonómico y borde zafiro',
                      'Macro studio photo of the futuristic matte-black ergonomic wristband with sapphire edge'
                    )}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-92"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-transparent to-[#07080B]/70"
                  />
                </div>
              )}
            </div>

            {/* Dock inferior colapsable consolidado */}
            <div className="pointer-events-none absolute bottom-4 inset-x-0 z-20 flex flex-col items-center px-4">
              <button
                type="button"
                onClick={() => {
                  playCue('tap');
                  setDockCollapsed((c) => !c);
                }}
                className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-t-[8px] border border-white/12 bg-[#0F1117]/95 font-mono text-[10.5px] text-[#AEB4C4] hover:text-white transition-colors cursor-pointer"
              >
                {dockCollapsed ? <Eye className="w-3 h-3 text-[#A99DFF]" /> : <EyeOff className="w-3 h-3 text-[#A99DFF]" />}
                <span>{dockCollapsed ? t('Mostrar controles', 'Show controls') : t('Ocultar controles', 'Hide controls')}</span>
              </button>

              {!dockCollapsed && (
                <div className="pointer-events-auto w-full max-w-[820px] rounded-[12px] border border-white/14 bg-[#0D0F14]/95 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-2xl">
                  {/* Alternancia 3D Interactivo / Foto Macro */}
                  <div className="flex items-center gap-1 p-0.5 rounded-[8px] border border-white/10 bg-[#07080B]">
                    {!webglFallback && (
                      <button
                        type="button"
                        onClick={() => {
                          playCue('switch');
                          setViewMode('3d');
                        }}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] font-mono text-[11px] transition-colors cursor-pointer ${
                          viewMode === '3d' ? 'bg-[#1B1E28] text-white' : 'text-[#8890A4] hover:text-white'
                        }`}
                      >
                        <Box className="w-3.5 h-3.5 text-[#A99DFF]" aria-hidden="true" />
                        <span>3D</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        playCue('switch');
                        setViewMode('photo');
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] font-mono text-[11px] transition-colors cursor-pointer ${
                        viewMode === 'photo' || webglFallback ? 'bg-[#1B1E28] text-white' : 'text-[#8890A4] hover:text-white'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-[#A99DFF]" aria-hidden="true" />
                      <span>{t('Estudio', 'Studio')}</span>
                    </button>
                  </div>

                  {/* Controles específicos 3D */}
                  {show3D ? (
                    <>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {[
                          { id: 'studio' as const, label: t('3/4', '3/4') },
                          { id: 'profile' as const, label: t('Grosor', 'Profile') },
                          { id: 'sensors' as const, label: t('Sensores', 'Sensors') },
                        ].map((preset) => (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              playCue('tap');
                              setCameraPreset(preset.id);
                            }}
                            className={`px-2.5 py-1 rounded-[6px] border font-mono text-[11px] transition-colors cursor-pointer ${
                              cameraPreset === preset.id
                                ? 'border-[#8C7CFF]/70 bg-[#8C7CFF]/15 text-white'
                                : 'border-white/10 text-[#9EA4B4] hover:text-white'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            playCue('switch');
                            setDisplayMode((m) => (m === 'signal' ? 'silence' : 'signal'));
                          }}
                          className="px-2.5 py-1 rounded-[6px] border border-white/12 bg-[#141720] font-mono text-[11px] text-[#D8DCE6] hover:border-[#8C7CFF]/60 transition-colors cursor-pointer"
                        >
                          {displayMode === 'signal' ? t('Pantalla: Señal', 'Glass: Signal') : t('Pantalla: Silencio', 'Glass: Quiet')}
                        </button>
                        <span className="hidden md:inline-flex items-center gap-1 font-mono text-[10.5px] text-[#7D8496]">
                          <Rotate3d className="w-3.5 h-3.5 text-[#A99DFF]" aria-hidden="true" />
                          <span>{t('Arrastra para rotar', 'Drag to orbit')}</span>
                        </span>
                      </div>
                    </>
                  ) : (
                    <span className="font-mono text-[11px] text-[#8E95A8]">
                      {t('Negro mate DLC · Perfil fino tipo reloj inteligente · Concepto de investigación', 'Matte DLC obsidian · Ultra-slim smartwatch silhouette · Research concept')}
                    </span>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
