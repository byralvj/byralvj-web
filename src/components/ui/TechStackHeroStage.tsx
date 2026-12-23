import { ArrowDownRight, Cpu, Globe, Layers } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE } from './Reveal';

export type TechLayerId = 'nexo' | 'byle' | 'byos';

interface TechStackHeroStageProps {
  onJumpLayer?: (sectionId: string) => void;
}

/**
 * Escenario isométrico interactivo de 3 capas para el Hero de Tecnología:
 * - Permite inspeccionar NEXO (Capa humana), byle (Memoria y Silicio) y BYOS (Espacio 3D).
 * - Al pasar el cursor o seleccionar una capa, la pila se expande en profundidad Z con trazos de interconexión.
 */
export function TechStackHeroStage({ onJumpLayer }: TechStackHeroStageProps) {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState<TechLayerId>('byle');
  const [expanded, setExpanded] = useState(false);

  const layers: Array<{
    id: TechLayerId;
    num: string;
    name: string;
    roleEs: string;
    roleEn: string;
    specEs: string;
    specEn: string;
    targetId: string;
    icon: typeof Layers;
  }> = [
    {
      id: 'byos',
      num: '03',
      name: 'BYOS',
      roleEs: 'Espacio tridimensional y continuidad',
      roleEn: '3D spatial continuity',
      specEs: 'Objetos con intención fuera de ventanas aisladas',
      specEn: 'Intent-bearing spatial objects beyond isolated windows',
      targetId: 'byos-layer',
      icon: Globe,
    },
    {
      id: 'nexo',
      num: '01',
      name: 'NEXO',
      roleEs: 'Capa cotidiana centrada en personas',
      roleEn: 'Everyday human layer',
      specEs: 'Flujo sereno, bajo consumo y cero retención adictiva',
      specEn: 'Calm flow, low footprint, zero addictive traps',
      targetId: 'nexo-layer',
      icon: Layers,
    },
    {
      id: 'byle',
      num: '02',
      name: 'byle',
      roleEs: 'Lenguaje de memoria explícita y silicio',
      roleEn: 'Explicit memory & silicon foundations',
      specEs: 'Regiones deterministas sin pausas ocultas ni derroche',
      specEn: 'Deterministic regions without hidden pauses or waste',
      targetId: 'byle-layer',
      icon: Cpu,
    },
  ];

  const current = layers.find((l) => l.id === activeLayer) || layers[2];

  return (
    <div
      onMouseEnter={() => {
        setExpanded(true);
        playCue('hover');
      }}
      onMouseLeave={() => setExpanded(false)}
      className="relative overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-5"
    >
      {/* Cabecera del visor */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]/75">
        <span className="font-mono text-[11px] text-[var(--violet)]">
          {t('Pila técnica interconectada', 'Interconnected architecture stack')}
        </span>
        <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
          {expanded ? t('Vista expandida', 'Expanded view') : t('Pasa el cursor para separar', 'Hover to inspect layers')}
        </span>
      </div>

      {/* Escenario Isométrico 3D CSS de los 3 Planos */}
      <div className="relative h-[220px] flex items-center justify-center overflow-hidden rounded-[10px] border border-[var(--border)]/70 bg-[var(--bg-inset)] byral-dot-grid">
        {/* Haz vertical de bus interconexión */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-1/2 -translate-x-1/2 w-[1.5px] bg-gradient-to-b from-transparent via-[var(--violet)]/60 to-transparent"
        />

        <div className="relative w-[220px] h-[160px] flex items-center justify-center" style={{ perspective: '900px' }}>
          {layers.map((layer, i) => {
            const isActive = activeLayer === layer.id;
            const spread = expanded ? (1 - i) * 46 : (1 - i) * 32;
            const Icon = layer.icon;
            return (
              <motion.button
                key={layer.id}
                type="button"
                onClick={() => {
                  playCue('tap');
                  setActiveLayer(layer.id);
                }}
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        y: -spread,
                        scale: isActive ? 1.04 : 0.96,
                      }
                }
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                style={{
                  transform: 'rotateX(54deg) rotateZ(-26deg)',
                  zIndex: 10 - i + (isActive ? 5 : 0),
                }}
                className={`absolute w-[176px] h-[94px] rounded-[10px] border px-3.5 py-2.5 text-left transition-colors cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'border-[var(--violet)] bg-[#141620]/95 text-white shadow-[0_18px_40px_rgba(98,70,234,0.28)]'
                    : 'border-[var(--border-strong)] bg-[var(--surface)]/92 text-[var(--text-2)] hover:border-[var(--violet)]/60'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className={isActive ? 'text-[#B5A7FF]' : 'text-[var(--violet)]'}>{layer.num}</span>
                  <Icon className="w-3.5 h-3.5 opacity-85" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm leading-tight">{layer.name}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Selector horizontal y ficha sincronizada */}
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {layers.map((layer) => {
            const active = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => {
                  playCue('tap');
                  setActiveLayer(layer.id);
                }}
                className={`px-3 py-2 rounded-[8px] border text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[var(--violet)] bg-[var(--violet)]/[0.08]'
                    : 'border-[var(--border)] bg-[var(--bg-inset)]/60 hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="block font-mono text-[10px] text-[var(--violet)]">{layer.num}</span>
                <span className="font-display font-medium text-xs text-[var(--text)]">{layer.name}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={prefersReduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: PRECISION_EASE }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[var(--border)]/75"
          >
            <div className="space-y-0.5 min-w-0">
              <p className="text-xs font-medium text-[var(--text)]">
                {locale === 'es' ? current.roleEs : current.roleEn}
              </p>
              <p className="text-[11.5px] text-[var(--text-2)] truncate">
                {locale === 'es' ? current.specEs : current.specEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                playCue('tap');
                onJumpLayer?.(current.targetId);
              }}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--violet)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t('Ir al módulo', 'Inspect layer')}</span>
              <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
