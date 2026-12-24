import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE } from './Reveal';

interface SecretBandTriggerProps {
  variant?: 'inline-whisper' | 'studio-peek';
}

/**
 * Guiño reservado en Sobre Nosotros:
 * - Cero detalles ni revelaciones anticipadas; mantiene intacto el misterio ("Pronto.").
 */
export function SecretBandTrigger({ variant = 'studio-peek' }: SecretBandTriggerProps) {
  const { t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [revealed, setRevealed] = useState(false);

  if (variant === 'inline-whisper') {
    return (
      <div className="pt-2">
        <button
          type="button"
          onClick={() => {
            playCue('switch');
            setRevealed((r) => !r);
          }}
          onMouseEnter={() => playCue('hover')}
          aria-expanded={revealed}
          className="group inline-flex items-center gap-3 px-3.5 py-2 rounded-[10px] border border-[var(--border)] bg-[#0A0B0F] text-left hover:border-[var(--violet)]/60 transition-all cursor-pointer shadow-sm"
        >
          <span className="font-mono text-[11px] text-[#E9EAF0] group-hover:text-[#B5A7FF] transition-colors">
            {revealed ? t('En investigación.', 'In research.') : t('Investigación · 00', 'Research · 00')}
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#8C7CFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={() => {
        playCue('switch');
        setRevealed((r) => !r);
      }}
      onMouseEnter={() => playCue('hover')}
      aria-expanded={revealed}
      whileHover={prefersReduced ? undefined : { y: -2 }}
      className="group relative w-full overflow-hidden rounded-[14px] border border-white/12 bg-[#08090C] p-6 sm:p-8 text-left transition-colors hover:border-[#8C7CFF]/55 cursor-pointer"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 group-hover:opacity-90 transition-opacity duration-500"
        style={{
          background: 'radial-gradient(480px circle at 88% 50%, rgba(140, 124, 255, 0.14), transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="font-mono text-[11px] text-[#A99DFF]">
            {t('Investigación de hardware · 00', 'Hardware research · 00')}
          </p>
          <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#F4F5F7] text-balance">
            {revealed ? t('En investigación.', 'In research.') : t('Exploración en curso.', 'Exploration underway.')}
          </h3>
          <AnimatePresence initial={false}>
            {revealed && (
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: PRECISION_EASE }}
                className="font-mono text-[11px] text-[#9BA1B2]"
              >
                {t('Sin producto anunciado.', 'No product announced.')}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <span className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F5F7] group-hover:text-[#B5A7FF] transition-colors">
          <span>¿?</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#8C7CFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
    </motion.button>
  );
}
