import { Check, ChevronLeft, ChevronRight, Layers, X } from 'lucide-react';
import { useState } from 'react';
import {
  HERO_BACKDROP_OPTIONS,
  type HeroBackdropOption,
  useHeroBackdropMode,
} from './heroBackdrop';

const GROUP_ORDER: Array<HeroBackdropOption['group']> = [
  'Byral Signature',
  'Hex Ultimate',
  'Hex Lab',
  'Innovación',
  'Tanda 4',
  'Tanda 3',
  'Fondos sutiles',
  'Tanda 2',
  'Tanda 1',
  'Base',
];

/**
 * Selector temporal de fondos visuales del Hero con todos los diseños conservados.
 */
export function BgTestSwitcher() {
  const [open, setOpen] = useState(true);
  const [mode, setMode] = useHeroBackdropMode();

  const currentIdx = Math.max(
    0,
    HERO_BACKDROP_OPTIONS.findIndex((o) => o.id === mode)
  );
  const activeOption = HERO_BACKDROP_OPTIONS[currentIdx] ?? HERO_BACKDROP_OPTIONS[0];

  const step = (delta: number) => {
    const nextIdx = (currentIdx + delta + HERO_BACKDROP_OPTIONS.length) % HERO_BACKDROP_OPTIONS.length;
    setMode(HERO_BACKDROP_OPTIONS[nextIdx].id);
  };

  return (
    <div className="no-print fixed bottom-4 left-4 z-[90] flex flex-col items-start gap-2">
      {open ? (
        <div
          role="dialog"
          aria-label="Selector temporal de fondos visuales"
          className="w-[280px] rounded-[14px] border border-[var(--border-strong)] bg-[var(--surface)]/95 p-3 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.45)] backdrop-blur-md"
        >
          <div className="mb-2 flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
            <div className="flex items-center gap-2 min-w-0">
              <Layers className="h-3.5 w-3.5 text-[var(--violet)] shrink-0" aria-hidden="true" />
              <div className="leading-tight min-w-0">
                <p className="font-display text-[12px] font-semibold text-[var(--text)] truncate">
                  Fondos ({currentIdx + 1}/{HERO_BACKDROP_OPTIONS.length})
                </p>
                <p className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                  {activeOption.label}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Fondo anterior"
                className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] border border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/60 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Siguiente fondo"
                className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] border border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/60 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Minimizar selector"
                className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] border border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/60 transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="max-h-[320px] space-y-2.5 overflow-y-auto pr-1">
            {GROUP_ORDER.map((group) => {
              const items = HERO_BACKDROP_OPTIONS.filter((o) => o.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="space-y-1">
                  <p className="px-1 font-mono text-[9.5px] uppercase tracking-wider text-[var(--text-muted)]">
                    {group} ({items.length})
                  </p>
                  {items.map((option) => {
                    const selected = option.id === mode;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setMode(option.id)}
                        className={`flex w-full items-center gap-2 rounded-[8px] border px-2.5 py-1.5 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'border-[var(--violet)] bg-[var(--violet)]/12'
                            : 'border-transparent hover:border-[var(--border)] hover:bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <span className="flex-1 min-w-0 leading-tight">
                          <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--text)]">
                            <span className="truncate">{option.label}</span>
                            {option.badge && (
                              <span className="rounded bg-[var(--violet)]/15 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-[var(--violet)] shrink-0">
                                {option.badge}
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block text-[10px] text-[var(--text-muted)] truncate">
                            {option.description}
                          </span>
                        </span>
                        {selected && (
                          <Check className="h-3.5 w-3.5 text-[var(--violet)] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 p-1 text-[11.5px] font-medium text-[var(--text)] shadow-lg backdrop-blur-md">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Fondo anterior"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-1.5 px-2 py-0.5 cursor-pointer"
          >
            <Layers className="h-3.5 w-3.5 text-[var(--violet)]" aria-hidden="true" />
            <span>{activeOption.label}</span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {currentIdx + 1}/{HERO_BACKDROP_OPTIONS.length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Siguiente fondo"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
