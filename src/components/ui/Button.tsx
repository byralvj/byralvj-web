import React from 'react';
import { Loader2 } from 'lucide-react';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'subtle';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { to?: never };
type LinkButtonProps = BaseProps & { to: string; title?: string; 'aria-label'?: string; onClick?: () => void };

/**
 * Sistema de botones arquitectónicos de ByralVJ:
 * - Borde luminoso reactivo al puntero (maskComposite) que recorre el perímetro al acercar el cursor.
 * - Desplazamiento magnético suave, foco radial violeta y barrido especular diagonal.
 */
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'relative overflow-hidden bg-[#141413] text-[#F4F3EF] border border-[#141413] hover:bg-[#1E1D1B] hover:border-[var(--violet)] shadow-[0_12px_28px_-12px_rgba(20,20,19,0.34)] hover:shadow-[0_18px_40px_-10px_rgba(98,70,234,0.45)] dark:bg-[#F4F3F0] dark:text-[#0B0C0E] dark:border-[#F4F3F0]/90 dark:hover:bg-[#FFFFFF] dark:hover:border-[var(--violet-bright)] dark:shadow-[0_14px_34px_-12px_rgba(140,124,255,0.32)] dark:hover:shadow-[0_20px_46px_-10px_rgba(140,124,255,0.58)]',
  secondary:
    'relative overflow-hidden bg-transparent text-[var(--text)] border border-[var(--border-strong)] hover:border-[var(--violet)]/85 hover:bg-[var(--violet)]/[0.06] hover:shadow-[0_12px_32px_-14px_rgba(98,70,234,0.3)] dark:bg-white/[0.025] dark:hover:bg-[var(--violet)]/[0.11]',
  subtle:
    'relative overflow-hidden bg-[var(--violet)]/10 text-[var(--text)] border border-[var(--violet)]/30 hover:bg-[var(--violet)]/16 hover:border-[var(--violet)]/60',
  ghost:
    'bg-transparent text-[var(--text-2)] border border-transparent hover:text-[var(--text)] hover:bg-black/[0.04] dark:hover:bg-white/[0.05]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs gap-2 rounded-[7px]',
  md: 'h-10 px-4.5 text-[13px] gap-2 rounded-[8px]',
  lg: 'h-11 px-5.5 text-[13px] tracking-[-0.01em] gap-2.5 rounded-[8px]',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center font-medium whitespace-nowrap shrink-0 select-none transition-[background-color,border-color,box-shadow,transform,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.965] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-[3px] focus-visible:shadow-[0_0_0_5px_var(--focus-halo)] cursor-pointer will-change-transform';

function ButtonEffects({ variant }: { variant: ButtonVariant }) {
  if (variant !== 'primary' && variant !== 'secondary' && variant !== 'subtle') return null;
  return (
    <>
      {/* Máscara de borde perimetral luminoso seguidora del puntero */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{
          padding: '1.5px',
          background:
            'radial-gradient(96px circle at var(--mx, 50%) var(--my, 50%), rgba(181, 167, 255, 0.95), rgba(140, 124, 255, 0.35) 50%, transparent 78%)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Foco luminoso interior siguiendo al cursor */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{
          background:
            variant === 'primary'
              ? 'radial-gradient(120px circle at var(--mx, 50%) var(--my, 50%), rgba(169, 157, 255, 0.36), transparent 72%)'
              : 'radial-gradient(130px circle at var(--mx, 50%) var(--my, 50%), rgba(140, 124, 255, 0.22), transparent 72%)',
        }}
      />

      {/* Barrido especular diagonal al pasar */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] bg-gradient-to-r from-transparent via-[var(--violet)]/28 to-transparent"
      />

      {/* Destello automático periódico para señalar la acción principal */}
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <span className="byral-btn-shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[var(--violet-bright)]/35 to-transparent" />
        </span>
      )}
    </>
  );
}

export function Button(props: ButtonProps | LinkButtonProps) {
  const { playCue } = useSound();

  const {
    variant = 'primary',
    size = 'md',
    loading = false,
    magnetic = variant === 'primary' || variant === 'secondary',
    className = '',
    children,
    ...rest
  } = props;

  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;
  const cursorTag = variant === 'primary' || variant === 'secondary' ? 'cta' : undefined;

  const wrapperWidthClass = className.includes('w-full')
    ? className.includes('sm:w-auto')
      ? 'w-full sm:w-auto'
      : 'w-full'
    : '';

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    el.style.setProperty('--mx', `${px.toFixed(1)}px`);
    el.style.setProperty('--my', `${py.toFixed(1)}px`);

    if (magnetic && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const dx = (px / rect.width - 0.5) * 8;
      const dy = (py / rect.height - 0.5) * 5.5;
      el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    }
  };

  const handlePointerLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'translate3d(0px, 0px, 0px)';
  };

  if ('to' in props && props.to !== undefined) {
    const { to, onClick, title, 'aria-label': ariaLabel } = props;
    return (
      <span className={`inline-flex ${wrapperWidthClass}`.trim()}>
        <Link
          to={to}
          data-cursor={cursorTag}
          onClick={() => {
            playCue('tap');
            onClick?.();
          }}
          onMouseEnter={() => playCue('hover')}
          onPointerMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          title={title}
          aria-label={ariaLabel}
          className={classes}
        >
          <ButtonEffects variant={variant} />
          <span className="relative z-10 inline-flex items-center gap-[inherit] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]">
            {children}
          </span>
        </Link>
      </span>
    );
  }

  const { disabled, type = 'button', onClick, ...buttonRest } = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <span className={`inline-flex ${wrapperWidthClass}`.trim()}>
      <button
        type={type}
        data-cursor={cursorTag}
        disabled={disabled || loading}
        onClick={(e) => {
          playCue('tap');
          onClick?.(e);
        }}
        onMouseEnter={() => playCue('hover')}
        onPointerMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className={classes}
        {...buttonRest}
      >
        <ButtonEffects variant={variant} />
        <span className="relative z-10 inline-flex items-center gap-[inherit] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]">
          {loading && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" aria-hidden="true" />}
          {children}
        </span>
      </button>
    </span>
  );
}
