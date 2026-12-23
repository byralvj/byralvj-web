import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ByralMark } from './ByralMark';

interface ArticleCoverParallaxProps {
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Low-intensity organic scroll-linked parallax cover figure for Journal articles
 * using Framer Motion's useScroll and useTransform (compositor-only translateY).
 */
export function ArticleCoverParallax({ src, alt, caption }: ArticleCoverParallaxProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  // Low-intensity +/-18px vertical travel across viewport traversal
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <figure className="mt-8 sm:mt-10 space-y-2.5">
      <div
        ref={frameRef}
        className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg-inset)] shadow-[var(--surface-shadow)]"
      >
        {imageError ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-br from-[var(--surface)] via-[var(--bg-inset)] to-[var(--surface-2)]">
            <ByralMark size={28} />
            <p className="font-mono text-xs text-[var(--text-2)] max-w-md">{alt}</p>
          </div>
        ) : (
          <motion.div
            style={prefersReduced ? undefined : { y }}
            className="w-full h-full will-change-transform scale-[1.09]"
          >
            <img
              src={src}
              alt={alt}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover select-none"
            />
          </motion.div>
        )}

        {/* Measured editorial edge scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-black/10"
        />
      </div>

      {caption && (
        <figcaption className="font-mono text-[11px] text-[var(--text-muted)] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
