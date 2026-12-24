import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { CommandPalette } from './components/layout/CommandPalette';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Preloader } from './components/layout/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { OfflineIndicator } from './components/ui/PWAControls';
import { JOURNAL_ARTICLES } from './content/journal';
import { I18nProvider, useI18n } from './lib/i18n';
import { RouterProvider, useRouter } from './lib/router';
import { SoundProvider, useSound } from './lib/sound';
import { ThemeProvider } from './lib/theme';
import { ToastProvider, useToast } from './lib/toast';
import { HomePage } from './pages/HomePage';

// Secondary routes are code-split so the landing page only ships what it needs.
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const BylePage = lazy(() => import('./pages/BylePage').then((m) => ({ default: m.BylePage })));
const ByosPage = lazy(() => import('./pages/ByosPage').then((m) => ({ default: m.ByosPage })));
const CareersPage = lazy(() => import('./pages/CareersPage').then((m) => ({ default: m.CareersPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const DesignSystemPage = lazy(() => import('./pages/DesignSystemPage').then((m) => ({ default: m.DesignSystemPage })));
const EcosystemPage = lazy(() => import('./pages/EcosystemPage').then((m) => ({ default: m.EcosystemPage })));
const JournalPage = lazy(() => import('./pages/JournalPage').then((m) => ({ default: m.JournalPage })));
const JournalArticlePage = lazy(() => import('./pages/JournalPage').then((m) => ({ default: m.JournalArticlePage })));
const NexoPage = lazy(() => import('./pages/NexoPage').then((m) => ({ default: m.NexoPage })));
const TechnologyPage = lazy(() => import('./pages/TechnologyPage').then((m) => ({ default: m.TechnologyPage })));
const NotFoundPage = lazy(() => import('./pages/UtilityPages').then((m) => ({ default: m.NotFoundPage })));
const PrivacyPage = lazy(() => import('./pages/UtilityPages').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/UtilityPages').then((m) => ({ default: m.TermsPage })));

function AppShell() {
  const { pathname, navigate, setDocumentMeta } = useRouter();
  const { locale, t } = useI18n();
  const { showToast } = useToast();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [shortcutsEnabled, setShortcutsEnabled] = useState(true);
  const [routeAnnouncement, setRouteAnnouncement] = useState('');
  const [shipFlyby, setShipFlyby] = useState(false);

  const gPressedAtRef = useRef<number>(0);
  const typedBufferRef = useRef<string>('');
  const mainRef = useRef<HTMLElement>(null);
  const isFirstMountRef = useRef(true);
  const savedTitleRef = useRef<string>('');

  // Subtle console greeting (M31)
  useEffect(() => {
    console.info(
      '%cByralVJ%c — Build Your Reality. Advance Life.\nNacida en Bolivia. Construida para el mundo. Desde Cochabamba, explora /ecosystem o /about.',
      'font-weight:700;color:#8C7CFF;font-size:14px;',
      'color:#979EAA;font-size:12px;'
    );
  }, []);

  // Per-route SEO metadata + aria-live focus management (M04, M07, M08)
  useEffect(() => {
    const descBase = t(
      'ByralVJ es una empresa tecnológica nacida en Bolivia con visión global. Desarrollamos tecnología para construir nuevas posibilidades, resolver problemas y hacer avanzar la vida.',
      'ByralVJ is a technology company born in Bolivia with a global vision. We build technology to create new possibilities, solve real problems, and advance life.'
    );

    let title = 'ByralVJ';
    if (pathname === '/') {
      title = t('ByralVJ — Build Your Reality. Advance Life.', 'ByralVJ — Build Your Reality. Advance Life.');
      setDocumentMeta(title, descBase);
    } else if (pathname === '/about') {
      title = `ByralVJ — ${t('Nosotros', 'About')}`;
      setDocumentMeta(title, descBase);
    } else if (pathname === '/ecosystem') {
      title = `ByralVJ — ${t('Ecosistema', 'Ecosystem')}`;
      setDocumentMeta(title, t('NEXO, BYLE y BYOS: el ecosistema de iniciativas de ByralVJ.', 'NEXO, BYLE, and BYOS: the ByralVJ ecosystem of initiatives.'));
    } else if (pathname === '/products/nexo') {
      title = 'NEXO — ByralVJ';
      setDocumentMeta(title, t('NEXO, plataforma de conexión entre personas y empresas, en desarrollo.', 'NEXO, a connection platform for people and businesses, in development.'));
    } else if (pathname === '/projects/byle') {
      title = 'BYLE — ByralVJ';
      setDocumentMeta(title, t('BYLE: iniciativa de investigación hacia un lenguaje de programación propio.', 'BYLE: research initiative toward an original programming language.'));
    } else if (pathname === '/vision/byos') {
      title = 'BYOS — ByralVJ';
      setDocumentMeta(title, t('BYOS: visión futura de un sistema operativo y entorno digital centrado en las personas.', 'BYOS: future vision for an operating system and digital environment centered on people.'));
    } else if (pathname === '/technology') {
      title = `ByralVJ — ${t('Tecnología', 'Technology')}`;
      setDocumentMeta(title, descBase);
    } else if (pathname === '/journal') {
      title = 'Journal — ByralVJ';
      setDocumentMeta(title, t('Ensayos sobre tecnología, ingeniería y criterio propio.', 'Essays on technology, engineering, and independent judgment.'));
    } else if (pathname.startsWith('/journal/')) {
      const slug = pathname.replace('/journal/', '');
      const found = JOURNAL_ARTICLES.find((a) => a.slug === slug);
      title = found ? `${found.title[locale]} — ByralVJ` : 'Journal — ByralVJ';
      setDocumentMeta(title, found ? found.excerpt[locale] : descBase);
    } else if (pathname === '/careers') {
      title = `ByralVJ — ${t('Carreras', 'Careers')}`;
      setDocumentMeta(title, descBase);
    } else if (pathname === '/contact') {
      title = `ByralVJ — ${t('Contacto', 'Contact')}`;
      setDocumentMeta(title, descBase);
    } else if (pathname === '/design') {
      title = `ByralVJ — ${t('Sistema de diseño', 'Design System')}`;
      setDocumentMeta(title, descBase, true);
    } else if (pathname === '/privacy') {
      title = `ByralVJ — ${t('Privacidad', 'Privacy')}`;
      setDocumentMeta(title, descBase);
    } else if (pathname === '/terms') {
      title = `ByralVJ — ${t('Términos', 'Terms')}`;
      setDocumentMeta(title, descBase);
    } else {
      title = '404 — ByralVJ';
      setDocumentMeta(title, descBase);
    }

    savedTitleRef.current = title;
    setRouteAnnouncement(title);

    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
    } else {
      playCue('navigate');
      mainRef.current?.focus({ preventScroll: true });
    }
  }, [locale, pathname, playCue, setDocumentMeta, t]);

  // Subtle visibility tab title cue without emojis (M31)
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        savedTitleRef.current = document.title;
        document.title = t('ByralVJ — La nave sigue en órbita', 'ByralVJ — Still in orbit');
      } else if (savedTitleRef.current) {
        document.title = savedTitleRef.current;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [t]);

  // Global keyboard-first navigation (Cmd+K, ?, G + key chords) + discreet "byle" Easter egg (M31)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShortcutsOpen(false);
        setPaletteOpen((prev) => !prev);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isTyping || paletteOpen) return;

      if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();

      // Secret "byle" typed sequence (M31)
      if (/^[a-z]$/.test(key)) {
        typedBufferRef.current = `${typedBufferRef.current}${key}`.slice(-4);
        if (typedBufferRef.current === 'byle') {
          typedBufferRef.current = '';
          if (!prefersReduced) {
            setShipFlyby(true);
            window.setTimeout(() => setShipFlyby(false), 1800);
          }
          showToast('BYLE · research track', t('Explorando sintaxis, semántica y ejecución.', 'Exploring syntax, semantics, and execution.'));
          return;
        }
      }

      if (!shortcutsEnabled) return;

      const now = Date.now();

      if (key === 'g') {
        gPressedAtRef.current = now;
        return;
      }

      if (now - gPressedAtRef.current < 900) {
        gPressedAtRef.current = 0;
        const chordMap: Record<string, string> = {
          h: '/',
          e: '/ecosystem',
          n: '/products/nexo',
          b: '/projects/byle',
          y: '/vision/byos',
          j: '/journal',
          c: '/contact',
        };
        if (chordMap[key]) {
          e.preventDefault();
          navigate(chordMap[key]);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, paletteOpen, prefersReduced, shortcutsEnabled, showToast, t]);

  const renderPage = () => {
    if (pathname === '/') return <HomePage />;
    if (pathname === '/about') return <AboutPage />;
    if (pathname === '/ecosystem') return <EcosystemPage />;
    if (pathname === '/products/nexo') return <NexoPage />;
    if (pathname === '/projects/byle') return <BylePage />;
    if (pathname === '/vision/byos') return <ByosPage />;
    if (pathname === '/technology') return <TechnologyPage />;
    if (pathname === '/journal') return <JournalPage />;
    if (pathname.startsWith('/journal/')) {
      return <JournalArticlePage slug={pathname.replace('/journal/', '')} />;
    }
    if (pathname === '/careers') return <CareersPage />;
    if (pathname === '/contact') return <ContactPage />;
    if (pathname === '/design') return <DesignSystemPage />;
    if (pathname === '/privacy') return <PrivacyPage />;
    if (pathname === '/terms') return <TermsPage />;
    return <NotFoundPage onOpenCommandPalette={() => setPaletteOpen(true)} />;
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
      <Preloader />
      <CustomCursor />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 byral-ambient-bg" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 byral-grain" />

      {/* Polite live announcement on SPA route transitions (M04 / M07) */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {routeAnnouncement}
      </div>

      {/* Discreet spacecraft fly-by when typing "byle" (M31) */}
      <AnimatePresence>
        {shipFlyby && !prefersReduced && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-10vw', y: '18vh', opacity: 0 }}
            animate={{ x: '110vw', y: '8vh', opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed top-0 left-0 z-[60]"
          >
            <svg width="36" height="36" viewBox="0 0 24 24" className="rotate-[76deg]">
              <path
                d="M12 3L16.5 14.5L12 12L7.5 14.5L12 3Z"
                fill="var(--violet)"
                fillOpacity="0.28"
                stroke="var(--text)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <line x1="12" y1="14" x2="12" y2="21" stroke="var(--mint)" strokeWidth="1" strokeDasharray="2 2" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      <Header onOpenCommandPalette={() => setPaletteOpen(true)} />

      <main ref={mainRef} id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Suspense fallback={<div aria-hidden="true" className="min-h-[70vh]" />}>
              {renderPage()}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onOpenShortcuts={() => setShortcutsOpen(true)} />
      <OfflineIndicator />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        shortcutsOpen={shortcutsOpen}
        onCloseShortcuts={() => setShortcutsOpen(false)}
        shortcutsEnabled={shortcutsEnabled}
        onToggleShortcuts={() => {
          setShortcutsEnabled((prev) => {
            const next = !prev;
            showToast(
              next ? t('Atajos activados', 'Shortcuts enabled') : t('Atajos desactivados', 'Shortcuts disabled')
            );
            return next;
          });
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <RouterProvider>
          <I18nProvider>
            <SoundProvider>
              <ToastProvider>
                <AppShell />
              </ToastProvider>
            </SoundProvider>
          </I18nProvider>
        </RouterProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
