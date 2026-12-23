import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';

const CIPHER_GLYPHS = '01·:/-_+x';

export interface ScrambleTextProps {
  text: string;
  mode?: 'scramble' | 'typewriter';
  trigger?: 'mount' | 'inView';
  replayOnHover?: boolean;
  duration?: number;
  delay?: number;
  className?: string;
  textClassName?: string;
  showCaret?: boolean;
}

function deterministicGlyph(seed: number, step: number): string {
  const index = Math.abs((seed * 7 + step * 3) % CIPHER_GLYPHS.length);
  return CIPHER_GLYPHS[index] ?? '·';
}

export function ScrambleText({
  text,
  mode = 'scramble',
  trigger = 'inView',
  replayOnHover = false,
  duration,
  delay = 0,
  className = '',
  textClassName = '',
  showCaret = true,
}: ScrambleTextProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.3 });
  const shouldStart = trigger === 'mount' || inView;

  const [hoverNonce, setHoverNonce] = useState(0);

  const effectiveDuration = useMemo(() => {
    if (duration !== undefined) return duration;
    return mode === 'scramble' ? Math.min(560, Math.max(320, text.length * 14)) : Math.min(760, Math.max(420, text.length * 13));
  }, [duration, mode, text.length]);

  const [progress, setProgress] = useState<number>(() => (prefersReduced ? 1 : 0));
  const [tick, setTick] = useState<number>(0);

  useEffect(() => {
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    if (!shouldStart) {
      setProgress(0);
      return;
    }

    let rafId = 0;
    let lastTickTime = 0;
    const startDelay = hoverNonce > 0 ? 0 : delay;
    const startTime = performance.now() + startDelay;

    setProgress(0);
    setTick(0);

    const frame = (now: number) => {
      if (now < startTime) {
        rafId = requestAnimationFrame(frame);
        return;
      }

      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / effectiveDuration);
      // Slight ease-out cubic for natural deceleration as text finishes resolving
      const eased = 1 - Math.pow(1 - linear, 2.2);

      if (now - lastTickTime >= 32 || linear >= 1) {
        lastTickTime = now;
        setProgress(eased);
        setTick((t) => t + 1);
      }

      if (linear < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        setProgress(1);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [text, shouldStart, prefersReduced, effectiveDuration, delay, hoverNonce]);

  const isDone = prefersReduced || progress >= 1;
  const resolvedCount = isDone ? text.length : Math.floor(progress * text.length);

  const handleMouseEnter = () => {
    if (replayOnHover && !prefersReduced && isDone) {
      setHoverNonce((n) => n + 1);
    }
  };

  if (isDone) {
    return (
      <span
        ref={containerRef}
        onMouseEnter={handleMouseEnter}
        className={`relative ${mode === 'typewriter' ? 'block' : 'inline-block'} ${className}`}
      >
        <span className={textClassName}>{text}</span>
      </span>
    );
  }

  const resolvedSlice = text.slice(0, resolvedCount);
  const activeChar = text[resolvedCount] ?? '';
  const remainingSlice = text.slice(resolvedCount + (activeChar ? 1 : 0));

  if (mode === 'scramble') {
    const frontierWidth = Math.min(4, text.length - resolvedCount);
    const frontierChars = Array.from({ length: frontierWidth }, (_, i) => {
      const ch = text[resolvedCount + i];
      if (!ch || ch === ' ') return ' ';
      return deterministicGlyph(resolvedCount + i, tick);
    }).join('');
    const tail = text
      .slice(resolvedCount + frontierWidth)
      .replace(/[^\s]/g, '·');

    return (
      <span ref={containerRef} className={`relative inline-block ${className}`}>
        <span className="sr-only">{text}</span>
        {/* Hidden final string locks exact width/height to prevent layout shift */}
        <span className="invisible select-none" aria-hidden="true">
          {text}
        </span>
        <span className="absolute inset-0 whitespace-pre-wrap" aria-hidden="true">
          <span className={textClassName}>{resolvedSlice}</span>
          <span className="text-[var(--violet)]/90">{frontierChars}</span>
          <span className="text-[var(--text-muted)]/45">{tail}</span>
        </span>
      </span>
    );
  }

  // mode === 'typewriter' (preserves exact proportional word boundaries for display headlines)
  const cipherPreview =
    activeChar && activeChar !== ' ' ? deterministicGlyph(resolvedCount, tick) : activeChar;

  return (
    <span ref={containerRef} className={`relative block ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="invisible select-none" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        <span className={textClassName}>{resolvedSlice}</span>
        {activeChar && (
          <span className="text-[var(--violet)]/90">
            {cipherPreview}
          </span>
        )}
        {showCaret && shouldStart && (
          <span className="relative inline-block w-0 h-[0.78em] align-[-0.06em]" aria-hidden="true">
            <span className="absolute left-[1px] top-0 bottom-0 w-[2px] rounded-full bg-[var(--violet)]/85" />
          </span>
        )}
        <span className="text-[var(--text)]/15">{remainingSlice}</span>
      </span>
    </span>
  );
}
