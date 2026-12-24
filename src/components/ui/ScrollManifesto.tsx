import { MotionValue, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ScrambleText } from './ScrambleText';

interface ScrollManifestoProps {
  kicker: string;
  text: string;
  subtext: string;
  className?: string;
}

const ACCENT_TERMS = new Set([
  'personas,',
  'humanidad,',
  'seres',
  'vivos',
  'planeta.',
  'people,',
  'humanity,',
  'living',
  'beings,',
  'planet.',
]);

function ManifestoWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const y = useTransform(progress, range, [14, 0]);
  const scale = useTransform(progress, range, [0.95, 1]);
  const rotateX = useTransform(progress, range, [26, 0]);
  const blur = useTransform(progress, range, [8, 0]);
  const filter = useTransform(blur, (value) => `blur(${value}px)`);
  const isAccent = ACCENT_TERMS.has(word.toLowerCase());

  return (
    <motion.span
      style={{ opacity, y, scale, rotateX, filter, transformPerspective: 700 }}
      className={`inline-block mr-[0.26em] will-change-transform origin-bottom ${
        isAccent ? 'text-[var(--violet)] dark:text-[var(--violet-soft)]' : 'text-[var(--text)]'
      }`}
    >
      {word}
    </motion.span>
  );
}

export function ScrollManifesto({ kicker, text, subtext, className = '' }: ScrollManifestoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'center 0.45'],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const glowY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.16, 0.42, 0.24]);
  const words = text.split(' ');

  return (
    <section ref={containerRef} className={`relative bg-[var(--bg)] overflow-hidden ${className}`}>
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? { opacity: 0.28 } : { y: glowY, opacity: glowOpacity }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-72 blur-3xl will-change-transform"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 62% 66% at 50% 50%, rgba(140, 124, 255, 0.28), rgba(98, 70, 234, 0.08) 52%, transparent 76%)',
          }}
        />
      </motion.div>

      <div className="relative max-w-[1040px] mx-auto px-5 sm:px-8 py-24 sm:py-36">
        <div className="mb-7 space-y-2.5">
          <p className="font-mono text-xs text-[var(--violet)]">
            <ScrambleText text={kicker} mode="scramble" trigger="inView" duration={450} />
          </p>
          {!prefersReduced && (
            <div className="h-[1px] w-32 bg-[var(--border)] overflow-hidden">
              <motion.div
                style={{ scaleX: barScaleX }}
                className="h-full w-full origin-left bg-gradient-to-r from-[var(--violet-deep)] via-[var(--violet)] to-[var(--violet-soft)]"
              />
            </div>
          )}
        </div>

        {prefersReduced ? (
          <p className="font-display font-medium text-[clamp(1.85rem,4vw,3.5rem)] leading-[1.15] tracking-[-0.03em] text-[var(--text)]">
            {text}
          </p>
        ) : (
          <p className="font-display font-medium text-[clamp(1.85rem,4vw,3.5rem)] leading-[1.15] tracking-[-0.03em]">
            {words.map((word, idx) => {
              const start = idx / words.length;
              const end = Math.min(1, start + 1.4 / words.length);
              return <ManifestoWord key={`${word}-${idx}`} word={word} progress={scrollYProgress} range={[start, end]} />;
            })}
          </p>
        )}

        <p className="mt-8 text-sm sm:text-base text-[var(--text-2)] max-w-[54ch] leading-relaxed">{subtext}</p>
      </div>

      <div className="byral-hairline-divider" aria-hidden="true" />
    </section>
  );
}
