import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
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
import { AboutPage } from './pages/AboutPage';
import { BylePage } from './pages/BylePage';
import { ByosPage } from './pages/ByosPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { EcosystemPage } from './pages/EcosystemPage';
import { HomePage } from './pages/HomePage';
import { JournalArticlePage, JournalPage } from './pages/JournalPage';
import { NexoPage } from './pages/NexoPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { NotFoundPage, PrivacyPage, TermsPage } from './pages/UtilityPages';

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
      '%cbyral%c — Más allá de la tecnología. Hacia lo posible.\nConstruimos desde Cochabamba, Bolivia. Explora /careers o /ecosystem.',
      'font-weight:700;color:#8C7CFF;font-size:14px;',
      'color:#979EAA;font-size:12px;'
    );
  }, []);

  // Per-route SEO metadata + aria-live focus management (M04, M07, M08)
  useEffect(() => {
    const descBase = t(
      'byral desarrolla tecnología centrada en las personas, la humanidad y el planeta desde Cochabamba, Bolivia.',
      'byral builds technology centered on people, humanity, and the planet from Cochabamba, Bolivia.'
    );

    let title = 'byral';
    if (pathname === '/') {
      title = t('byral — Más allá de la tecnología. Hacia lo posible.', 'byral — Beyond technology. Towards possibility.');
      setDocumentMeta(title, descBase);
    } else if (pathname === '/about') {
      title = `byral — ${t('Nosotros', 'About')}`;
      setDocumentMeta(title, descBase);
    } else if (pathname === '/ecosystem') {
      title = `byral — ${t('Ecosistema', 'Ecosystem')}`;
      setDocumentMeta(title, t('NEXO, byle y BYOS: arquitectura de iniciativas de byral.', 'NEXO, byle, and BYOS: the byral ecosystem architecture.'));
    } else if (pathname === '/products/nexo') {
      title = 'NEXO — byral';
      setDocumentMeta(title, t('Iniciativa de byral en desarrollo activo. Se presentará cuando esté lista.', 'byral initiative in active development. Full details will be shared when ready.'));
    } else if (pathname === '/projects/byle') {
      title = 'byle — byral';
      setDocumentMeta(title, t('Investigación hacia un lenguaje de programación de bajo nivel.', 'Research toward a low-level programming language.'));
    } else if (pathname === '/vision/byos') {
      title = 'BYOS — byral';
      setDocumentMeta(title, t('Visión futura de sistema operativo con objetos espaciales funcionales.', 'Future vision for an operating system built around functional 3D objects.'));
    } else if (pathname === '/technology') {
      title = `byral — ${t('Tecnología', 'Technology')}`;
      setDocumentMeta(title, descBase);
    } else if (pathname === '/journal') {
      title = 'Journal — byral';
      setDocumentMeta(title, t('Ensayos sobre diseño, sistemas y criterio tecnológico.', 'Essays on design, systems, and technology craft.'));
    } else if (pathname.startsWith('/journal/')) {
      const slug = pathname.replace('/journal/', '');
      const found = JOURNAL_ARTICLES.find((a) => a.slug === slug);
      title = found ? `${found.title[locale]} — byral` : 'Journal — byral';
      setDocumentMeta(title, found ? found.excerpt[locale] : descBase);
    } else if (pathname === '/careers') {
      title = `byral — ${t('Carreras', 'Careers')}`;
      setDocumentMeta(title, descBase);
    } else if (pathname === '/contact') {
      title = `byral — ${t('Contacto', 'Contact')}`;
      setDocumentMeta(title, descBase);
    } else if (pathname === '/design') {
      title = `byral — ${t('Sistema de diseño', 'Design System')}`;
      setDocumentMeta(title, descBase, true);
    } else if (pathname === '/privacy') {
      title = `byral — ${t('Privacidad', 'Privacy')}`;
      setDocumentMeta(title, descBase);
    } else if (pathname === '/terms') {
      title = `byral — ${t('Términos', 'Terms')}`;
      setDocumentMeta(title, descBase);
    } else {
      title = '404 — byral';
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
        document.title = t('byral — La nave sigue en órbita', 'byral — Still in orbit');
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
          showToast('byle · research track', t('Explorando fundamentos de bajo nivel.', 'Exploring low-level foundations.'));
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

      <main ref={mainRef} id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {renderPage()}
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
