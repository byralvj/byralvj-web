import React, { useRef } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

/**
 * Superficie oscura insignia con borde especular reactivo al puntero (border beam),
 * spotlight ambiental y micro-inclinación espacial 3D vía CSS/DOM (cero re-renders).
 */
export function SpotlightCard({ children, className = '', id }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mx', `${px}px`);
    cardRef.current.style.setProperty('--my', `${py}px`);

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rx = ((py / rect.height) - 0.5) * -2.2;
      const ry = ((px / rect.width) - 0.5) * 2.2;
      cardRef.current.style.transform = `perspective(960px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
    }
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = '';
  };

  return (
    <div
      id={id}
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`byral-card group/spot relative rounded-[14px] hover:border-[var(--border-strong)] overflow-hidden transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
    >
      {/* Pointer-tracked luminous rim border mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[14px] opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300"
        style={{
          padding: '1px',
          background:
            'radial-gradient(320px circle at var(--mx, 50%) var(--my, 0%), rgba(140, 124, 255, 0.72), rgba(181, 167, 255, 0.34) 45%, transparent 76%)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Pointer-tracked inner ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(460px circle at var(--mx, 50%) var(--my, 0%), rgba(140, 124, 255, 0.11), transparent 64%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
