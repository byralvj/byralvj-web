import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';

const FILES = [
  {
    name: 'memoria.byle',
    lines: [
      { kw: '-- ', rest: 'Ejemplo ilustrativo de sintaxis (no definitiva)', tone: 'comment' },
      { kw: 'modelo ', rest: 'Modulo {', tone: 'normal' },
      { kw: '  entrada: ', rest: 'Fuente', tone: 'type' },
      { kw: '  salida: ', rest: 'Resultado', tone: 'type' },
      { kw: '}', tone: 'normal' },
      { kw: '', rest: '', tone: 'normal' },
      { kw: 'flujo ', rest: 'trazar_ruta(origen: Punto) {', tone: 'normal' },
      { kw: '  revisar ', rest: 'origen.estructura', tone: 'accent' },
      { kw: '  describir ', rest: 'intencion(origen)', tone: 'normal' },
      { kw: '}', tone: 'normal' },
    ],
  },
  {
    name: 'flujo.byle',
    lines: [
      { kw: '-- ', rest: 'Esquema ilustrativo de canal y tareas', tone: 'comment' },
      { kw: 'canal ', rest: 'Mensajes(limite: 64) -> EntregaOrdenada', tone: 'type' },
      { kw: '', rest: '', tone: 'normal' },
      { kw: 'tarea ', rest: 'procesar(entrada: Mensajes) {', tone: 'normal' },
      { kw: '  esperar ', rest: 'paquete <- entrada.siguiente()', tone: 'accent' },
      { kw: '  validar ', rest: 'paquete.integridad', tone: 'normal' },
      { kw: '}', tone: 'normal' },
    ],
  },
];

interface ByleMockupProps {
  embedded?: boolean;
}

export function ByleMockup({ embedded = false }: ByleMockupProps) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const [activeFile, setActiveFile] = useState(0);
  const [viewMode, setViewMode] = useState<'code' | 'memory'>('code');
  const [selectedSegment, setSelectedSegment] = useState<number>(0);
  const [compacted, setCompacted] = useState<boolean>(false);

  const current = FILES[activeFile];

  const segments = [
    {
      label: compacted ? 'bloque (64 B)' : 'bloque (128 B)',
      pct: compacted ? 'w-[14%]' : 'w-[22%]',
      color: 'bg-[var(--violet)]/25 border-[var(--violet)]/65',
      detail: compacted
        ? t('Bloque ilustrativo reorganizado en el editor.', 'Illustrative block reorganized in the editor.')
        : t('Bloque de ejemplo dentro de un esquema de sintaxis exploratorio.', 'Sample block inside an exploratory syntax schema.'),
    },
    {
      label: compacted ? 'estado (256 B)' : 'estado (384 B)',
      pct: compacted ? 'w-[22%]' : 'w-[30%]',
      color: 'bg-[var(--mint)]/22 border-[var(--mint)]/55',
      detail: t('Estructura de ejemplo sin implicar un modelo de memoria definitivo.', 'Sample structure without implying a final memory model.'),
    },
    {
      label: compacted ? 'libre (3776 B)' : 'libre (3584 B)',
      pct: compacted ? 'w-[64%]' : 'w-[48%]',
      color: 'bg-[var(--surface-2)] border-[var(--border)]',
      detail: t('Espacio reservado en la visualización ilustrativa.', 'Space reserved in the illustrative visualization.'),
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
      {/* Editor tabs & mode header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[var(--border)] bg-[var(--surface-chrome)]/60">
        <div className="flex items-center gap-1">
          {FILES.map((file, idx) => (
            <button
              key={file.name}
              type="button"
              onClick={() => {
                setActiveFile(idx);
                setViewMode('code');
              }}
              className={`px-2.5 py-1 rounded-[5px] font-mono text-[11px] transition-colors cursor-pointer ${
                activeFile === idx && viewMode === 'code'
                  ? 'bg-[var(--card)] text-[var(--text)] border border-[var(--border)]'
                  : 'text-[var(--text-2)] hover:text-[var(--text)] border border-transparent'
              }`}
            >
              {file.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-[var(--bg-inset)] border border-[var(--border)] rounded-[6px] p-0.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => {
              playCue('switch');
              setViewMode('code');
            }}
            className={`px-2 py-0.5 rounded-[4px] transition-colors cursor-pointer ${
              viewMode === 'code' ? 'bg-[var(--card)] text-[var(--text)]' : 'text-[var(--text-2)] hover:text-[var(--text)]'
            }`}
          >
            {t('Código', 'Code')}
          </button>
          <button
            type="button"
            onClick={() => {
              playCue('switch');
              setViewMode('memory');
            }}
            className={`px-2 py-0.5 rounded-[4px] transition-colors cursor-pointer ${
              viewMode === 'memory' ? 'bg-[var(--card)] text-[var(--mint)]' : 'text-[var(--text-2)] hover:text-[var(--text)]'
            }`}
          >
            {t('Memoria', 'Memory')}
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div className="flex-1 bg-[var(--bg-inset)] overflow-hidden">
        <AnimatePresence mode="wait">
          {viewMode === 'code' ? (
            <motion.div
              key={`code-${activeFile}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="p-3.5 font-mono text-[12px] leading-6 overflow-x-auto tabular-nums"
            >
              {current.lines.map((line, i) => (
                <div key={i} className="flex gap-3 hover:bg-black/[0.025] dark:hover:bg-white/[0.025] px-1 rounded-[3px]">
                  <span className="select-none w-5 text-right text-[11px] text-[var(--text-muted)] shrink-0">{i + 1}</span>
                  <span className="whitespace-pre">
                    {line.tone === 'comment' ? (
                      <span className="text-[var(--text-muted)] italic">
                        {line.kw}
                        {line.rest}
                      </span>
                    ) : (
                      <>
                        <span className="text-[var(--violet)]">{line.kw}</span>
                        <span
                          className={
                            line.tone === 'type'
                              ? 'text-[var(--mint)]'
                              : line.tone === 'accent'
                                ? 'text-[var(--text)]'
                                : 'text-[var(--text-2)]'
                          }
                        >
                          {line.rest}
                        </span>
                      </>
                    )}
                  </span>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="memory-map"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="p-4 space-y-4"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-2)]">
                <span>ArenaLocal · 4096 bytes</span>
                <button
                  type="button"
                  onClick={() => {
                    playCue('tap');
                    setCompacted((prev) => !prev);
                  }}
                  className="px-2 py-0.5 rounded-[5px] border border-[var(--border)] bg-[var(--surface)] text-[10px] text-[var(--mint)] hover:border-[var(--mint)]/50 transition-colors cursor-pointer"
                >
                  {compacted ? t('Restaurar', 'Reset') : 'buffer.compactar()'}
                </button>
              </div>

              {/* Contiguous Memory Bar */}
              <div className="flex gap-1.5 h-12">
                {segments.map((seg, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      playCue('tap');
                      setSelectedSegment(idx);
                    }}
                    className={`${seg.pct} rounded-[6px] border px-2 flex items-center justify-center font-mono text-[10px] text-[var(--text)] transition-all duration-300 cursor-pointer ${
                      seg.color
                    } ${selectedSegment === idx ? 'ring-1 ring-[var(--text)]/60' : 'opacity-80 hover:opacity-100'}`}
                  >
                    <span className="truncate">{seg.label}</span>
                  </button>
                ))}
              </div>

              <div className="rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-3 text-xs text-[var(--text-2)] leading-relaxed">
                <span className="font-mono text-[var(--text)] block mb-1">{segments[selectedSegment].label}</span>
                {segments[selectedSegment].detail}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom status bar */}
      <div className="flex items-center justify-between px-3.5 py-2 border-t border-[var(--border)] bg-[var(--surface-chrome)] font-mono text-[10px] text-[var(--text-2)]">
        <span>{t('Modelo conceptual · Sin sintaxis final', 'Conceptual model · Non-final syntax')}</span>
        <span className="text-[var(--violet)]">{t('Ilustrativo', 'Illustrative')}</span>
      </div>
    </div>
  );
}
