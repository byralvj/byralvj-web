import React, { useEffect, useRef, useState } from 'react';
import { FolderKanban, Globe, MessageCircle, RotateCcw } from 'lucide-react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';

export type ByosObjectId = 'files' | 'comms' | 'map';

interface ByosSpatialMockupProps {
  interactive?: boolean;
  embedded?: boolean;
  selectedObject?: ByosObjectId;
  onSelectObject?: (id: ByosObjectId) => void;
}

export function ByosSpatialMockup({
  interactive = false,
  embedded = false,
  selectedObject: controlledObj,
  onSelectObject,
}: ByosSpatialMockupProps) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const stageRef = useRef<HTMLDivElement>(null);
  const [internalObj, setInternalObj] = useState<ByosObjectId>('comms');
  const [tilt, setTilt] = useState({ x: 8, y: -12 });
  const [dragging, setDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const activeObj = controlledObj ?? internalObj;
  const selectObj = (id: ByosObjectId) => {
    playCue('tap');
    setInternalObj(id);
    onSelectObject?.(id);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || reducedMotion) return;
    setDragging(true);
    setStartPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;

    if (dragging && interactive) {
      const dx = e.clientX - startPos.x;
      const dy = e.clientY - startPos.y;
      setTilt((prev) => ({
        x: Math.max(-18, Math.min(18, prev.x - dy * 0.15)),
        y: Math.max(-24, Math.min(24, prev.y + dx * 0.15)),
      }));
      setStartPos({ x: e.clientX, y: e.clientY });
      return;
    }

    if (!interactive && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x: 8 - ny * 10, y: -12 + nx * 16 });
    }
  };

  const handlePointerUp = () => setDragging(false);

  const handlePointerLeave = () => {
    setDragging(false);
    if (!interactive) setTilt({ x: 8, y: -12 });
  };

  const objects: {
    id: ByosObjectId;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    depth: string;
    offset: string;
  }[] = [
    {
      id: 'files',
      title: t('Objeto · Memoria', 'Object · Memory'),
      subtitle: t('Archivos con contexto espacial', 'Context-aware spatial files'),
      icon: <FolderKanban className="w-4 h-4 text-[var(--violet)]" strokeWidth={1.5} />,
      depth: 'translateZ(14px)',
      offset: '-translate-x-2',
    },
    {
      id: 'comms',
      title: t('Objeto · Vínculo', 'Object · Link'),
      subtitle: t('Comunicación directa sin ventanas', 'Direct windowless communication'),
      icon: <MessageCircle className="w-4 h-4 text-[var(--mint)]" strokeWidth={1.5} />,
      depth: 'translateZ(42px)',
      offset: 'translate-x-3',
    },
    {
      id: 'map',
      title: t('Objeto · Entorno', 'Object · Space'),
      subtitle: t('Orientación geográfica y nodos', 'Geographic & spatial orientation'),
      icon: <Globe className="w-4 h-4 text-[var(--text)]" strokeWidth={1.5} />,
      depth: 'translateZ(24px)',
      offset: '-translate-x-1',
    },
  ];

  return (
    <div
      className={
        embedded
          ? 'border-t border-b border-[var(--border)] overflow-hidden flex flex-col h-full'
          : 'rounded-[12px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-[inset_0_1px_0_var(--glass-specular)] flex flex-col h-full'
      }
    >
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-[var(--border)] bg-[var(--surface-chrome)]/60">
        <span className="font-mono text-[11px] text-[var(--text)]">BYOS · Spatial Concept</span>
        <div className="flex items-center gap-2">
          {interactive && !reducedMotion && (
            <button
              type="button"
              onClick={() => setTilt({ x: 10, y: -14 })}
              aria-label={t('Restablecer ángulo espacial', 'Reset spatial angle')}
              className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-2)] hover:text-[var(--text)] px-1.5 py-0.5 rounded-[4px] border border-[var(--border)] cursor-pointer"
            >
              <RotateCcw className="w-2.5 h-2.5" aria-hidden="true" />
              <span>{t('Centrar', 'Reset')}</span>
            </button>
          )}
          <span className="font-mono text-[10px] text-[var(--text-2)]">{t('Visión futura', 'Future vision')}</span>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        data-cursor={interactive ? '3d' : undefined}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className={`relative flex-1 min-h-[240px] p-5 bg-[var(--bg-inset)] byral-dot-grid flex items-center justify-center overflow-hidden ${
          interactive && !reducedMotion ? 'cursor-grab active:cursor-grabbing select-none' : ''
        }`}
        style={{ perspective: '920px' }}
      >
        {/* Ambient radial depth light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 55% 45%, color-mix(in srgb, var(--violet) 14%, transparent), transparent 62%)',
          }}
        />

        <div
          className="relative w-full max-w-[330px] transition-transform duration-150 ease-out"
          style={
            reducedMotion
              ? undefined
              : {
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }
          }
        >
          {/* SVG orbital thread behind floating planes */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 200"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
          >
            <path d="M40 35 C 140 50, 180 80, 270 100" stroke="var(--violet)" strokeWidth="1" strokeDasharray="3 3" fill="none" />
            <path d="M270 100 C 180 120, 120 145, 50 170" stroke="var(--mint)" strokeWidth="1" strokeDasharray="3 3" fill="none" />
          </svg>

          <div className="relative grid grid-cols-1 gap-3" style={{ transformStyle: 'preserve-3d' }}>
            {objects.map((obj) => {
              const selected = activeObj === obj.id;
              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => selectObj(obj.id)}
                  style={reducedMotion ? undefined : { transform: selected ? obj.depth : 'translateZ(6px)' }}
                  className={`w-full text-left rounded-[10px] border p-3 transition-all duration-200 cursor-pointer flex items-center gap-3 backdrop-blur-md ${
                    obj.offset
                  } ${
                    selected
                      ? 'bg-[var(--card)]/95 border-[var(--violet)]/65 shadow-[0_18px_36px_rgba(0,0,0,0.16),inset_0_1px_0_var(--glass-specular)] dark:shadow-[0_18px_36px_rgba(0,0,0,0.6),inset_0_1px_0_var(--glass-specular)]'
                      : 'bg-[var(--surface)]/90 border-[var(--border)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="w-8 h-8 rounded-[7px] border border-[var(--border)] bg-[var(--bg-inset)] flex items-center justify-center shrink-0">
                    {obj.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-xs text-[var(--text)] truncate">{obj.title}</div>
                    <div className="text-[11px] text-[var(--text-2)] truncate">{obj.subtitle}</div>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--violet)] shrink-0">
                    {selected ? 'Z+' : '·'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="flex items-center justify-between px-3.5 py-2 border-t border-[var(--border)] bg-[var(--surface-chrome)] font-mono text-[10px] text-[var(--text-2)]">
        <span>
          {interactive && !reducedMotion
            ? t('Arrastra para rotar · Selecciona un objeto', 'Drag to rotate · Select an object')
            : t('No es un producto disponible', 'Not an available product')}
        </span>
        {interactive && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setTilt((p) => ({ ...p, y: Math.max(-24, p.y - 6) }))}
              aria-label={t('Rotar izquierda', 'Rotate left')}
              className="px-1.5 py-0.5 border border-[var(--border)] rounded-[4px] hover:text-[var(--text)] cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => setTilt((p) => ({ ...p, y: Math.min(24, p.y + 6) }))}
              aria-label={t('Rotar derecha', 'Rotate right')}
              className="px-1.5 py-0.5 border border-[var(--border)] rounded-[4px] hover:text-[var(--text)] cursor-pointer"
            >
              →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
