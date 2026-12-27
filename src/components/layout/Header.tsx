import { ArrowRight, ArrowUpRight, ChevronDown, Globe, Menu, Moon, Search, Sun, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { ECOSYSTEM_PROJECTS } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link, useRouter } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { useTheme } from '../../lib/theme';
import { Button } from '../ui/Button';
import { PRECISION_EASE } from '../ui/Reveal';
import { StatusBadge } from '../ui/StatusBadge';
import { ByralMark } from './ByralMarkWrapper';
import { LanguageSelector } from './LanguageSelector';
import { SiteAnnouncementBar } from './SiteAnnouncementBar';

interface HeaderProps {
  onOpenCommandPalette: () => void;
}

function LiveSoundBars({ active }: { active: boolean }) {
  const prefersReduced = useReducedMotion();
  if (!active) {
    return <VolumeX className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />;
  }
  return (
    <span className="inline-flex items-end gap-[2px] h-3.5 w-4 justify-center" aria-hidden="true">
      {[0.55, 1, 0.72].map((height, i) => (
        <motion.span
          key={i}
          className="w-[2px] rounded-full bg-[var(--violet-bright)]"
          animate={
            prefersReduced
              ? { height: `${height * 12}px` }
              : {
                  height: [`${height * 5}px`, `${height * 13}px`, `${height * 5}px`],
                }
          }
          transition={{
            duration: 0.9 + i * 0.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.14,
          }}
        />
      ))}
    </span>
  );
}

/**
 * Enlace tipográfico sereno y nítido (sin salto letra por letra ni vibraciones).
 */
function NavTypographyLabel({
  label,
  active,
  hovered,
}: {
  label: string;
  active: boolean;
  hovered: boolean;
}) {
  return (
    <span
      className={`font-sans text-[13.5px] tracking-[-0.01em] whitespace-nowrap select-none transition-colors duration-200 ${
        active || hovered ? 'text-[var(--text)] font-medium' : 'text-[var(--text-2)]'
      }`}
    >
      {label}
    </span>
  );
}

const MEGA_PREVIEWS: Record<'nexo' | 'byle' | 'byos', string> = {
  nexo: '/src/assets/images/nexo_hero_terrain.avif',
  byle: '/src/assets/images/byle_core_crystal.avif',
  byos: '/src/assets/images/byos_optic_bezel.avif',
};

export function Header({ onOpenCommandPalette }: HeaderProps) {
  const { pathname, navigate } = useRouter();
  const { locale, t } = useI18n();
  const { theme, toggleTheme, isDark } = useTheme();
  const { enabled: soundEnabled, volume, toggleSound, setVolume, playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const [megaOpen, setMegaOpen] = useState(false);
  const [hoveredMegaProject, setHoveredMegaProject] = useState<'nexo' | 'byle' | 'byos'>('nexo');
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileEcoOpen, setMobileEcoOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const megaCloseTimerRef = useRef<number | null>(null);
  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, { stiffness: 170, damping: 30, restDelta: 0.001 });

  const volumePct = Math.round(volume * 100);
  const trackActiveStart = isDark ? '#A99DFF' : '#785FF7';
  const trackActiveEnd = isDark ? '#8C7CFF' : '#6246EA';
  const trackBg = isDark ? '#282D37' : '#D4D8E0';
  const trackMuted = isDark ? '#555C69' : '#9AA1AF';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setMobileEcoOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const navItems = [
    { label: t('Ecosistema', 'Ecosystem'), to: '/ecosystem', hasMega: true },
    { label: t('Tecnología', 'Technology'), to: '/technology' },
    { label: t('Nosotros', 'About'), to: '/about' },
    { label: 'Journal', to: '/journal' },
    { label: t('Contacto', 'Contact'), to: '/contact' },
  ];

  const isActive = (to: string) =>
    to === '/ecosystem'
      ? pathname === '/ecosystem' ||
        pathname.startsWith('/products/') ||
        pathname.startsWith('/projects/') ||
        pathname.startsWith('/vision/')
      : pathname === to || (to === '/journal' && pathname.startsWith('/journal/'));

  const openMegaMenu = () => {
    if (megaCloseTimerRef.current) {
      window.clearTimeout(megaCloseTimerRef.current);
      megaCloseTimerRef.current = null;
    }
    setMegaOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    if (megaCloseTimerRef.current) window.clearTimeout(megaCloseTimerRef.current);
    megaCloseTimerRef.current = window.setTimeout(() => {
      setMegaOpen(false);
    }, 170);
  };

  const navigateHomeAnchor = (sectionId: string) => {
    playCue('tap');
    setMegaOpen(false);
    setMobileOpen(false);
    if (pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    } else {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }, 280);
    }
  };

  const isHeroTop = pathname === '/' && !scrolled && !megaOpen && !mobileOpen;
  const activeMegaProj = ECOSYSTEM_PROJECTS.find((p) => p.id === hoveredMegaProject) ?? ECOSYSTEM_PROJECTS[0];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-3.5 focus:py-2 focus:rounded-[8px] focus:bg-[var(--text)] focus:text-[var(--bg)] focus:text-xs focus:font-medium"
      >
        {t('Saltar al contenido principal', 'Skip to main content')}
      </a>

      {/* Barra superior arquitectónica armonizada con Basalto / Piedra Caliza */}
      <header
        ref={megaRef}
        className={`byral-site-header sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
          isHeroTop
            ? 'bg-gradient-to-b from-[var(--bg)]/84 via-[var(--bg)]/38 to-transparent'
            : 'byral-glass-nav bg-[var(--bg)]/84 shadow-[0_12px_34px_-22px_rgba(20,20,19,0.16)] dark:shadow-[0_16px_42px_-18px_rgba(0,0,0,0.88)]'
        }`}
      >
        <div className="max-w-[1340px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zona 1: Marca limpia y precisa */}
          <Link
            to="/"
            onMouseEnter={() => playCue('hover')}
            onClick={() => playCue('tap')}
            data-cursor="nav"
            aria-label={t('ByralVJ · Inicio', 'ByralVJ · Home')}
            className="group relative inline-flex h-16 items-center gap-2.5 text-[var(--text)] whitespace-nowrap shrink-0 leading-none"
          >
            <span className="relative inline-flex h-6 w-6 items-center justify-center self-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-[var(--violet)]/0 blur-md transition-all duration-400 group-hover:bg-[var(--violet)]/30 group-hover:scale-115"
              />
              <ByralMark
                size={21}
                className="relative block text-[var(--violet)] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-[1.08]"
              />
            </span>
            <span className="font-display font-semibold text-[15.5px] leading-none tracking-[-0.02em] transition-colors duration-200 group-hover:text-[var(--violet)]">
              ByralVJ
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3.5 left-0 right-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--violet)]/80 via-[var(--violet-soft)]/50 to-transparent transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
            />
          </Link>

          {/* Zona 2: Enlaces limpios con cápsula deslizante serena (layoutId) */}
          <nav
            aria-label={t('Navegación principal', 'Primary navigation')}
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const active = isActive(item.to);
              const hovered = hoveredNav === item.to;
              const pillVisible = hovered || (hoveredNav === null && (active || (item.hasMega && megaOpen)));

              if (item.hasMega) {
                return (
                  <div
                    key={item.to}
                    data-cursor="nav"
                    className="relative flex items-center"
                    onMouseEnter={() => {
                      setHoveredNav(item.to);
                      openMegaMenu();
                    }}
                    onMouseLeave={() => {
                      setHoveredNav(null);
                      scheduleCloseMegaMenu();
                    }}
                  >
                    {pillVisible && (
                      <motion.span
                        layoutId="header-nav-pill"
                        transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[8px] border border-[var(--border)]/65 bg-[var(--text)]/[0.048] dark:bg-[var(--text)]/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      />
                    )}
                    <div className="relative z-10 inline-flex items-center h-8 px-3 gap-1">
                      <Link
                        to={item.to}
                        onMouseEnter={() => playCue('hover')}
                        onClick={() => {
                          playCue('tap');
                          setMegaOpen(false);
                        }}
                        className="inline-flex items-center whitespace-nowrap shrink-0"
                      >
                        <NavTypographyLabel
                          label={item.label}
                          active={active || megaOpen}
                          hovered={hovered || megaOpen}
                        />
                      </Link>
                      <button
                        type="button"
                        aria-expanded={megaOpen}
                        aria-controls="ecosystem-mega-shelf"
                        aria-label={t('Mostrar menú del ecosistema', 'Toggle ecosystem menu')}
                        onMouseEnter={() => playCue('hover')}
                        onClick={() => {
                          playCue('tap');
                          setMegaOpen((prev) => !prev);
                        }}
                        className="inline-flex items-center justify-center w-4 h-4 cursor-pointer shrink-0 transition-colors"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            megaOpen
                              ? 'rotate-180 text-[var(--violet)]'
                              : hovered
                                ? 'text-[var(--text)]'
                                : 'text-[var(--text-muted)]'
                          }`}
                          strokeWidth={1.65}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  data-cursor="nav"
                  onMouseEnter={() => {
                    setHoveredNav(item.to);
                    setMegaOpen(false);
                    playCue('hover');
                  }}
                  onClick={() => playCue('tap')}
                  className="relative inline-flex items-center h-8 px-3.5 whitespace-nowrap shrink-0"
                >
                  {pillVisible && (
                    <motion.span
                      layoutId="header-nav-pill"
                      transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[8px] border border-[var(--border)]/65 bg-[var(--text)]/[0.048] dark:bg-[var(--text)]/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center">
                    <NavTypographyLabel
                      label={item.label}
                      active={active}
                      hovered={hovered}
                    />
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Zona 3: Utilidades con ritmo uniforme + búsqueda rápida ⌘K + CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:flex items-center gap-1">
              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { scale: 1.06 }}
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                onClick={(e) => {
                  playCue('switch');
                  toggleTheme(e);
                }}
                onMouseEnter={() => playCue('hover')}
                aria-label={
                  isDark
                    ? t('Cambiar a Modo Alabastro (claro)', 'Switch to Alabastro Mode (light)')
                    : t('Cambiar a Modo Nocturno (oscuro)', 'Switch to Nocturno Mode (dark)')
                }
                title={isDark ? t('Modo Nocturno · Clic para Alabastro', 'Nocturno · Click for Alabastro') : t('Modo Alabastro · Clic para Nocturno', 'Alabastro · Click for Nocturno')}
                className="inline-flex items-center justify-center w-8 h-8 rounded-[7px] text-[var(--text-2)] hover:text-[var(--violet)] hover:bg-[var(--text)]/[0.045] transition-colors cursor-pointer shrink-0"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isDark ? (
                    <motion.span
                      key="moon"
                      initial={prefersReduced ? false : { rotate: -35, scale: 0.72, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      exit={prefersReduced ? undefined : { rotate: 35, scale: 0.72, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center justify-center"
                    >
                      <Moon className="w-[15.5px] h-[15.5px]" strokeWidth={1.65} aria-hidden="true" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="sun"
                      initial={prefersReduced ? false : { rotate: 35, scale: 0.72, opacity: 0 }}
                      animate={{ rotate: 0, scale: 1, opacity: 1 }}
                      exit={prefersReduced ? undefined : { rotate: -35, scale: 0.72, opacity: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-flex items-center justify-center"
                    >
                      <Sun className="w-[15.5px] h-[15.5px]" strokeWidth={1.65} aria-hidden="true" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { scale: 1.06 }}
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                aria-pressed={soundEnabled}
                onClick={toggleSound}
                onMouseEnter={() => playCue('hover')}
                aria-label={
                  soundEnabled
                    ? t('Silenciar atmósfera sonora', 'Mute ambient audio')
                    : t('Activar atmósfera sonora', 'Enable ambient audio')
                }
                title={
                  soundEnabled
                    ? t('Audio activo · Clic para silenciar', 'Audio on · Click to mute')
                    : t('Audio desactivado · Clic para activar', 'Audio muted · Click to enable')
                }
                className={`inline-flex items-center justify-center w-8 h-8 rounded-[7px] hover:bg-[var(--text)]/[0.045] transition-colors cursor-pointer shrink-0 ${
                  soundEnabled ? 'text-[var(--violet-bright)]' : 'text-[var(--text-2)] hover:text-[var(--text)]'
                }`}
              >
                <LiveSoundBars active={soundEnabled} />
              </motion.button>

              <LanguageSelector variant="compact" placement="down" />

              <span className="mx-1 h-4 w-px bg-[var(--border)]/80" aria-hidden="true" />

              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onMouseEnter={() => playCue('hover')}
                onClick={() => {
                  playCue('tap');
                  onOpenCommandPalette();
                }}
                aria-label={t('Abrir búsqueda rápida (Cmd+K)', 'Open quick search (Cmd+K)')}
                title={t('Buscar (⌘K)', 'Search (⌘K)')}
                className="inline-flex items-center justify-center gap-2 h-8 px-2 lg:px-2.5 rounded-[7px] text-[var(--text-2)] hover:text-[var(--text)] bg-transparent lg:bg-[var(--surface)]/55 hover:bg-[var(--surface)] border border-transparent lg:border-[var(--border)]/75 hover:border-[var(--border-strong)] transition-colors cursor-pointer shrink-0"
              >
                <Search className="w-[14px] h-[14px]" strokeWidth={1.7} aria-hidden="true" />
                <kbd className="hidden lg:inline-flex font-mono text-[10px] leading-none text-[var(--text-muted)] tracking-tight">
                  ⌘K
                </kbd>
              </motion.button>
            </div>

            {/* Mobile Quick Controls */}
            <div className="flex sm:hidden items-center gap-0.5">
              <button
                type="button"
                onClick={(e) => {
                  playCue('switch');
                  toggleTheme(e);
                }}
                aria-label={isDark ? t('Modo Alabastro', 'Light mode') : t('Modo Nocturno', 'Dark mode')}
                className="inline-flex items-center justify-center w-9 h-9 text-[var(--violet)]"
              >
                {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
              <LanguageSelector variant="compact" placement="down" />
            </div>

            <div className="hidden sm:block pl-1">
              <Button variant="secondary" size="sm" to="/ecosystem" className="!h-8 !px-3.5 !text-[12.5px]">
                <span>{t('Explorar', 'Explore')}</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[var(--violet)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t('Cerrar menú', 'Close menu') : t('Abrir menú', 'Open menu')}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[var(--text)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Filete inferior sutil con desvanecimiento lateral (sustituye la línea dura) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 inset-x-0 h-px transition-opacity duration-300 ${
            isHeroTop ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, var(--border) 14%, var(--border-strong) 50%, var(--border) 86%, transparent 100%)',
          }}
        />

        {/* Progreso de lectura global: hilo vivo bajo el header en páginas interiores */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothScrollProgress }}
          className={`pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-[1.5px] origin-left bg-gradient-to-r from-[var(--violet-deep)] via-[var(--violet-bright)] to-[var(--violet-soft)] transition-opacity duration-300 ${
            scrolled && pathname !== '/' && !megaOpen && !mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Franja editorial de avisos acoplada sin saltos al borde del header */}
        <SiteAnnouncementBar hidden={megaOpen || mobileOpen} />

        {/* Architectural Full-Width Ecosystem Curtain (Índice vivo + escenario sincronizado) */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id="ecosystem-mega-shelf"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: PRECISION_EASE }}
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleCloseMegaMenu}
              className="hidden md:block border-t border-[var(--border)]/80 bg-[var(--surface)]/95 byral-glass-nav shadow-[0_32px_72px_-20px_rgba(20,20,19,0.18)] dark:shadow-[0_36px_80px_-20px_rgba(0,0,0,0.9)]"
            >
              <div className="max-w-[1340px] mx-auto px-5 sm:px-8 py-7">
                <div className="grid grid-cols-12 gap-0 divide-x divide-[var(--border)]/80 items-stretch">
                  {/* Columna 1: Rutas del ecosistema y navegación directa */}
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.03, ease: PRECISION_EASE }}
                    className="col-span-3 pr-7 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-2">
                      <p className="font-mono text-[11px] text-[var(--violet)]">
                        {t('Arquitectura ByralVJ', 'ByralVJ Architecture')}
                      </p>
                      <p className="text-sm text-[var(--text)] font-medium leading-snug">
                        {t(
                          'Tres frentes diferenciados con transparencia real sobre su etapa.',
                          'Three distinct fronts communicated with honest stage clarity.'
                        )}
                      </p>
                    </div>

                    <div className="space-y-1.5 border-t border-[var(--border)]/70 pt-4">
                      <Link
                        to="/ecosystem"
                        onClick={() => setMegaOpen(false)}
                        className="group flex items-center justify-between py-1 font-mono text-xs text-[var(--violet)] hover:text-[var(--text)] transition-all duration-200 hover:translate-x-0.5"
                      >
                        <span>{t('Mapa del ecosistema', 'Ecosystem map')}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => navigateHomeAnchor('live-demos')}
                        className="w-full group flex items-center justify-between py-1 font-mono text-xs text-[var(--text-2)] hover:text-[var(--text)] transition-all duration-200 hover:translate-x-0.5 cursor-pointer text-left"
                      >
                        <span>{t('Demos interactivas', 'Live system demos')}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--violet)] transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateHomeAnchor('roadmap')}
                        className="w-full group flex items-center justify-between py-1 font-mono text-xs text-[var(--text-2)] hover:text-[var(--text)] transition-all duration-200 hover:translate-x-0.5 cursor-pointer text-left"
                      >
                        <span>{t('Hoja de ruta', 'Stage roadmap')}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--violet)] transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                      <Link
                        to="/technology"
                        onClick={() => setMegaOpen(false)}
                        className="group flex items-center justify-between py-1 font-mono text-xs text-[var(--text-2)] hover:text-[var(--text)] transition-all duration-200 hover:translate-x-0.5"
                      >
                        <span>{t('Áreas tecnológicas', 'Technology stack')}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--violet)] transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                      <Link
                        to="/journal"
                        onClick={() => setMegaOpen(false)}
                        className="group flex items-center justify-between py-1 font-mono text-xs text-[var(--text-2)] hover:text-[var(--text)] transition-all duration-200 hover:translate-x-0.5"
                      >
                        <span>{t('Bitácora de ingeniería', 'Engineering journal')}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--violet)] transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>

                  {/* Columna 2: Índice editorial interactivo de iniciativas (cero cajas repetitivas) */}
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.07, ease: PRECISION_EASE }}
                    className="col-span-5 px-7 flex flex-col justify-between divide-y divide-[var(--border)]/70"
                  >
                    {ECOSYSTEM_PROJECTS.map((proj, idx) => {
                      const isHovered = activeMegaProj.id === proj.id;
                      return (
                        <motion.div
                          key={proj.id}
                          initial={prefersReduced ? false : { opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.28, delay: 0.08 + idx * 0.045, ease: PRECISION_EASE }}
                          onMouseEnter={() => {
                            if (hoveredMegaProject !== proj.id) {
                              playCue('hover');
                              setHoveredMegaProject(proj.id);
                            }
                          }}
                          className={`group/megarow relative py-3.5 first:pt-1 last:pb-1 px-3 -mx-3 rounded-[9px] transition-colors ${
                            isHovered ? 'bg-[var(--violet)]/[0.06]' : 'hover:bg-[var(--bg-inset)]/45'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <Link
                              to={proj.route}
                              onClick={() => {
                                playCue('tap');
                                setMegaOpen(false);
                              }}
                              className="inline-flex items-baseline gap-2.5 group/row"
                            >
                              <span
                                className={`font-mono text-[11px] tabular-nums ${
                                  isHovered ? 'text-[var(--violet)] font-medium' : 'text-[var(--text-muted)]'
                                }`}
                              >
                                0{idx + 1}
                              </span>
                              <span
                                className={`font-display font-semibold text-base tracking-[-0.02em] transition-colors ${
                                  isHovered ? 'text-[var(--text)]' : 'text-[var(--text-2)] group-hover/row:text-[var(--text)]'
                                }`}
                              >
                                {proj.name}
                              </span>
                              <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                                · {proj.layer[locale]}
                              </span>
                              <ArrowUpRight
                                className={`w-3.5 h-3.5 transition-all duration-200 ${
                                  isHovered
                                    ? 'text-[var(--violet)] opacity-100 translate-x-0 translate-y-0'
                                    : 'opacity-0 -translate-x-1 translate-y-1'
                                }`}
                                aria-hidden="true"
                              />
                            </Link>
                            <StatusBadge status={proj.status} compact />
                          </div>

                          <p className="mt-1 text-xs text-[var(--text-2)] leading-relaxed line-clamp-1">
                            {proj.tagline[locale]}
                          </p>

                          <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[10.5px]">
                            <Link
                              to={proj.route}
                              onClick={() => {
                                playCue('tap');
                                setMegaOpen(false);
                              }}
                              className="inline-flex items-center gap-1 text-[var(--violet)] hover:text-[var(--text)] transition-colors"
                            >
                              <Globe className="w-3 h-3" aria-hidden="true" />
                              <span>{proj.websiteLabel}</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </Link>
                            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => playCue('tap')}
                              className="inline-flex items-center gap-0.5 text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight className="w-2.5 h-2.5" aria-hidden="true" />
                            </a>
                            {proj.socials[0] && (
                              <>
                                <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
                                <a
                                  href={proj.socials[0].url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => playCue('tap')}
                                  className="inline-flex items-center gap-0.5 text-[var(--text-muted)] hover:text-[var(--violet)] transition-colors"
                                >
                                  <span>{proj.socials[0].handle}</span>
                                  <ArrowUpRight className="w-2.5 h-2.5" aria-hidden="true" />
                                </a>
                              </>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>

                  {/* Columna 3: Vista fotográfica en vivo + especificaciones técnicas sincronizadas */}
                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.11, ease: PRECISION_EASE }}
                    className="col-span-4 pl-7 flex flex-col justify-between gap-3.5"
                  >
                    <Link
                      to={activeMegaProj.route}
                      onClick={() => {
                        playCue('tap');
                        setMegaOpen(false);
                      }}
                      className="group/preview relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg-inset)] block"
                    >
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeMegaProj.id}
                          src={MEGA_PREVIEWS[activeMegaProj.id]}
                          alt={activeMegaProj.gallery[0]?.altEs ?? activeMegaProj.name}
                          referrerPolicy="no-referrer"
                          initial={prefersReduced ? false : { opacity: 0.2, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={prefersReduced ? undefined : { opacity: 0.2 }}
                          transition={{ duration: 0.24, ease: PRECISION_EASE }}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/preview:scale-105"
                        />
                      </AnimatePresence>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/18 to-transparent"
                      />
                      <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/45 backdrop-blur-md px-2.5 py-1 font-mono text-[9.5px] text-white opacity-0 translate-y-1 transition-all duration-300 group-hover/preview:opacity-100 group-hover/preview:translate-y-0">
                        {t('Abrir', 'Open')}
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-baseline justify-between gap-2 text-white">
                        <span className="font-display font-semibold text-sm">{activeMegaProj.name}</span>
                        <span className="font-mono text-[10px] text-white/80 truncate">{activeMegaProj.websiteLabel}</span>
                      </div>
                    </Link>

                    <dl className="divide-y divide-[var(--border)]/70 border-t border-b border-[var(--border)]/70">
                      {activeMegaProj.techSpecs[locale].map((spec) => (
                        <div key={spec.label} className="py-1.5 flex items-baseline justify-between gap-3">
                          <dt className="font-mono text-[10px] text-[var(--text-muted)] shrink-0">{spec.label}</dt>
                          <dd className="text-[11.5px] font-medium text-[var(--text)] truncate">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('Menú de navegación', 'Navigation menu')}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
            className="md:hidden fixed inset-0 top-16 z-50 bg-[var(--bg)]/96 byral-glass-nav border-t border-[var(--border)] flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="space-y-6">
              <div className="divide-y divide-[var(--border)]/60">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  style={{ animationDelay: '20ms' }}
                  className={`byral-drawer-item group/mob relative flex items-center justify-between py-3.5 text-lg font-display font-medium transition-all duration-200 active:scale-[0.99] ${
                    pathname === '/' ? 'text-[var(--violet)]' : 'text-[var(--text)] hover:text-[var(--violet)]'
                  }`}
                >
                  <span className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/mob:translate-x-1">
                    {t('Inicio', 'Home')}
                  </span>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 group-hover/mob:border-[var(--violet)]/50 group-hover/mob:bg-[var(--violet)] group-hover/mob:text-white">
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/mob:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>

                {/* Opción desglosable real de Ecosistema en Mobile */}
                <div className="py-1 byral-drawer-item" style={{ animationDelay: '65ms' }}>
                  <button
                    type="button"
                    aria-expanded={mobileEcoOpen}
                    onClick={() => {
                      playCue('switch');
                      setMobileEcoOpen((prev) => !prev);
                    }}
                    className={`group/mob w-full flex items-center justify-between py-3 text-lg font-display font-medium transition-colors cursor-pointer ${
                      isActive('/ecosystem') || mobileEcoOpen
                        ? 'text-[var(--violet)]'
                        : 'text-[var(--text)] hover:text-[var(--violet)]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/mob:translate-x-1">
                      <span>{t('Ecosistema', 'Ecosystem')}</span>
                      <span className="font-mono text-[10.5px] text-[var(--text-muted)]">03</span>
                    </span>
                    <ChevronDown
                      className={`w-4.5 h-4.5 transition-transform duration-200 ${
                        mobileEcoOpen ? 'rotate-180 text-[var(--violet)]' : 'opacity-60'
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileEcoOpen && (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: PRECISION_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-4 pt-1 pl-2 space-y-2">
                          <Link
                            to="/ecosystem"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between rounded-[9px] border border-[var(--violet)]/35 bg-[var(--violet)]/8 px-3 py-2.5 font-mono text-xs text-[var(--violet)]"
                          >
                            <span>{t('Mapa completo del ecosistema', 'Full ecosystem overview')}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>

                          <div className="divide-y divide-[var(--border)]/65 border-t border-b border-[var(--border)]/65">
                            {ECOSYSTEM_PROJECTS.map((proj, idx) => (
                              <Link
                                key={proj.id}
                                to={proj.route}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between gap-3 py-2.5 px-1"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-baseline gap-2">
                                    <span className="font-mono text-[10px] text-[var(--violet)]">0{idx + 1}</span>
                                    <span className="font-display font-medium text-sm text-[var(--text)]">{proj.name}</span>
                                    <span className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                                      {proj.websiteLabel}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-[var(--text-2)] truncate mt-0.5">
                                    {proj.layer[locale]}
                                  </p>
                                </div>
                                <StatusBadge status={proj.status} compact />
                              </Link>
                            ))}
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                            <button
                              type="button"
                              onClick={() => navigateHomeAnchor('live-demos')}
                              className="py-2 px-2.5 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] text-center cursor-pointer"
                            >
                              {t('Demos en vivo', 'Live demos')}
                            </button>
                            <button
                              type="button"
                              onClick={() => navigateHomeAnchor('roadmap')}
                              className="py-2 px-2.5 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] text-center cursor-pointer"
                            >
                              {t('Hoja de ruta', 'Roadmap')}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {[
                  { label: t('Tecnología', 'Technology'), to: '/technology' },
                  { label: t('Nosotros', 'About'), to: '/about' },
                  { label: 'Journal', to: '/journal' },
                  { label: t('Carreras', 'Careers'), to: '/careers' },
                  { label: t('Contacto', 'Contact'), to: '/contact' },
                ].map((link, idx) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    style={{ animationDelay: `${110 + idx * 38}ms` }}
                    className={`byral-drawer-item group/mob relative flex items-center justify-between py-3.5 text-lg font-display font-medium transition-all duration-200 active:scale-[0.99] ${
                      pathname === link.to ? 'text-[var(--violet)]' : 'text-[var(--text)] hover:text-[var(--violet)]'
                    }`}
                  >
                    <span className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/mob:translate-x-1">
                      {link.label}
                    </span>
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 group-hover/mob:border-[var(--violet)]/50 group-hover/mob:bg-[var(--violet)] group-hover/mob:text-white">
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/mob:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>

              <div className="byral-drawer-item pt-4 border-t border-[var(--border)] space-y-3" style={{ animationDelay: '330ms' }}>
                <p className="font-mono text-[11px] text-[var(--text-2)]">
                  {t('Tema, idioma y sonido', 'Theme, language & audio')}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    playCue('switch');
                    toggleTheme(e);
                  }}
                  className="w-full flex items-center justify-between rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 font-mono text-xs text-[var(--text)] hover:border-[var(--violet)]/45 hover:bg-[var(--violet)]/[0.05] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    {isDark ? (
                      <Moon className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
                    ) : (
                      <Sun className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
                    )}
                    <span>{theme === 'dark' ? t('Modo Nocturno', 'Nocturno Mode') : t('Modo Alabastro', 'Alabastro Mode')}</span>
                  </span>
                  <span className="text-[11px] text-[var(--violet)]">{t('Cambiar', 'Switch')}</span>
                </button>

                <LanguageSelector variant="drawer" />

                <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={toggleSound}
                    className={`inline-flex items-center gap-2 font-mono text-xs cursor-pointer ${
                      soundEnabled ? 'text-[var(--violet)]' : 'text-[var(--text-2)]'
                    }`}
                  >
                    <LiveSoundBars active={soundEnabled} />
                    <span>{soundEnabled ? t('Audio activo', 'Audio on') : t('Audio desactivado', 'Audio off')}</span>
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={soundEnabled ? volumePct : 0}
                    onChange={(e) => setVolume(Number(e.target.value) / 100)}
                    aria-label={t('Volumen de atmósfera sonora', 'Ambient soundscape volume')}
                    className="byral-range w-24 cursor-pointer"
                    style={{
                      background: `linear-gradient(90deg, ${
                        soundEnabled ? trackActiveStart : trackMuted
                      } 0%, ${soundEnabled ? trackActiveEnd : trackMuted} ${soundEnabled ? volumePct : 0}%, ${trackBg} ${
                        soundEnabled ? volumePct : 0
                      }%, ${trackBg} 100%)`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="byral-drawer-item pt-6 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--text-2)]" style={{ animationDelay: '390ms' }}>
              <span>Cochabamba, Bolivia</span>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommandPalette();
                }}
                className="font-mono text-[var(--violet)] py-2 px-3 rounded-[8px] border border-[var(--border)] bg-[var(--surface)]"
              >
                ⌘K {t('Buscar', 'Search')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
