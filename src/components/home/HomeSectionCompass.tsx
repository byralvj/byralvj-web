import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';

interface CompassStop {
  id: string;
  num: string;
  label: string;
}

/**
 * Brújula lateral discreta para pantallas anchas (`min-[1460px]`):
 * - Indica en qué capítulo de la portada te encuentras sin ocupar flujo ni invadir el lienzo central.
 * - Permite saltar suavemente entre Inicio, Demos, Ruta, Filosofía, Capacidades, Bitácora y Contacto.
 */
export function HomeSectionCompass() {
  const { t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const stops: CompassStop[] = [
    { id: 'hero-stage', num: '00', label: t('Inicio', 'Intro') },
    { id: 'live-demos', num: '01', label: t('Demos', 'Demos') },
    { id: 'roadmap', num: '02', label: t('Ruta', 'Roadmap') },
    { id: 'philosophy', num: '03', label: t('Filosofía', 'Philosophy') },
    { id: 'capabilities', num: '04', label: t('Capacidades', 'Capabilities') },
    { id: 'journal-preview', num: '05', label: t('Bitácora', 'Journal') },
    { id: 'direct-contact', num: '06', label: t('Contacto', 'Contact') },
  ];

  const [activeId, setActiveId] = useState<string>('hero-stage');
  const [visibleAfterScroll, setVisibleAfterScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisibleAfterScroll(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: 0.01 }
    );

    stops.forEach((stop) => {
      const el = document.getElementById(stop.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    playCue('tap');
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <nav
      aria-label={t('Navegación por secciones de la portada', 'Homepage section index')}
      className={`no-print hidden min-[1460px]:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-1.5 transition-opacity duration-300 ${
        visibleAfterScroll ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {stops.map((stop) => {
        const active = activeId === stop.id;
        return (
          <button
            key={stop.id}
            type="button"
            onClick={() => jumpTo(stop.id)}
            aria-label={`${stop.num} ${stop.label}`}
            aria-current={active ? 'location' : undefined}
            className="group relative flex items-center gap-2 py-1 pl-3 pr-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] rounded"
          >
            <span
              className={`font-mono text-[10px] tracking-[0.04em] transition-all duration-200 whitespace-nowrap ${
                active
                  ? 'opacity-100 translate-x-0 text-[var(--violet)] font-medium'
                  : 'opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 text-[var(--text-2)]'
              }`}
            >
              {stop.num} · {stop.label}
            </span>

            <span className="relative flex items-center justify-end w-4 h-3">
              <span
                className={`block h-[1.5px] rounded-full transition-all duration-200 ${
                  active
                    ? 'w-4 bg-[var(--violet)]'
                    : 'w-2 bg-[var(--border-strong)] group-hover:w-3.5 group-hover:bg-[var(--text-2)]'
                }`}
              />
              {active && !prefersReduced && (
                <motion.span
                  layoutId="home-compass-glow"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute right-0 w-4 h-[1.5px] bg-[var(--violet-bright)] shadow-[0_0_8px_var(--violet)]"
                  aria-hidden="true"
                />
              )}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
