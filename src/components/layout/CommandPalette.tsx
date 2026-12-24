import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Compass, Copy, Globe, Keyboard, Layers, Mail, Moon, Search, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { JOURNAL_ARTICLES } from '../../content/journal';
import { CONTACT_EMAIL_PLACEHOLDER } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { useRouter } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { useTheme } from '../../lib/theme';
import { useToast } from '../../lib/toast';

export { ByralMark } from '../ui/ByralMark';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  shortcutsOpen: boolean;
  onCloseShortcuts: () => void;
  shortcutsEnabled: boolean;
  onToggleShortcuts: () => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  shortcut?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  shortcutsOpen,
  onCloseShortcuts,
  shortcutsEnabled,
  onToggleShortcuts,
}: CommandPaletteProps) {
  const { navigate } = useRouter();
  const { locale, toggleLocale, t } = useI18n();
  const { isDark, toggleTheme } = useTheme();
  const { enabled: soundEnabled, toggleSound } = useSound();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const actions: CommandAction[] = useMemo(() => {
    const navGroup = t('Navegación', 'Navigation');
    const ecoGroup = t('Ecosistema', 'Ecosystem');
    const journalGroup = 'Journal';
    const sysGroup = t('Acciones', 'Actions');

    return [
      {
        id: 'home',
        group: navGroup,
        label: t('Inicio', 'Home'),
        shortcut: 'G H',
        icon: <ArrowRight className="w-3.5 h-3.5" />,
        run: () => navigate('/'),
      },
      {
        id: 'ecosystem',
        group: ecoGroup,
        label: t('Ecosistema BYRALVJ', 'BYRALVJ Ecosystem'),
        shortcut: 'G E',
        icon: <Layers className="w-3.5 h-3.5 text-[var(--violet)]" />,
        run: () => navigate('/ecosystem'),
      },
      {
        id: 'nexo',
        group: ecoGroup,
        label: 'NEXO',
        hint: t('En desarrollo', 'In development'),
        shortcut: 'G N',
        icon: <Compass className="w-3.5 h-3.5 text-[var(--mint)]" />,
        run: () => navigate('/products/nexo'),
      },
      {
        id: 'byle',
        group: ecoGroup,
        label: 'BYLE',
        hint: t('En investigación', 'In research'),
        shortcut: 'G B',
        icon: <Compass className="w-3.5 h-3.5 text-[var(--violet)]" />,
        run: () => navigate('/projects/byle'),
      },
      {
        id: 'byos',
        group: ecoGroup,
        label: 'BYOS',
        hint: t('Visión futura', 'Future vision'),
        shortcut: 'G Y',
        icon: <Compass className="w-3.5 h-3.5 text-[var(--text-2)]" />,
        run: () => navigate('/vision/byos'),
      },
      {
        id: 'technology',
        group: navGroup,
        label: t('Tecnología', 'Technology'),
        icon: <ArrowRight className="w-3.5 h-3.5" />,
        run: () => navigate('/technology'),
      },
      {
        id: 'about',
        group: navGroup,
        label: t('Nosotros', 'About'),
        icon: <ArrowRight className="w-3.5 h-3.5" />,
        run: () => navigate('/about'),
      },
      {
        id: 'journal',
        group: navGroup,
        label: 'Journal',
        shortcut: 'G J',
        icon: <BookOpen className="w-3.5 h-3.5" />,
        run: () => navigate('/journal'),
      },
      {
        id: 'careers',
        group: navGroup,
        label: t('Carreras', 'Careers'),
        icon: <ArrowRight className="w-3.5 h-3.5" />,
        run: () => navigate('/careers'),
      },
      {
        id: 'contact',
        group: navGroup,
        label: t('Contacto', 'Contact'),
        shortcut: 'G C',
        icon: <Mail className="w-3.5 h-3.5" />,
        run: () => navigate('/contact'),
      },
      {
        id: 'design',
        group: navGroup,
        label: t('Catálogo de diseño (/design)', 'Design catalog (/design)'),
        icon: <Layers className="w-3.5 h-3.5" />,
        run: () => navigate('/design'),
      },
      ...JOURNAL_ARTICLES.map((art) => ({
        id: `art-${art.slug}`,
        group: journalGroup,
        label: art.title[locale],
        hint: art.category[locale],
        icon: <BookOpen className="w-3.5 h-3.5 text-[var(--text-2)]" />,
        run: () => navigate(`/journal/${art.slug}`),
      })),
      {
        id: 'theme',
        group: sysGroup,
        label: isDark
          ? t('Cambiar a Modo Alabastro (claro)', 'Switch to Alabastro Mode (light)')
          : t('Cambiar a Modo Nocturno (oscuro)', 'Switch to Nocturno Mode (dark)'),
        icon: isDark ? <Sun className="w-3.5 h-3.5 text-[var(--violet)]" /> : <Moon className="w-3.5 h-3.5 text-[var(--violet)]" />,
        run: () => {
          toggleTheme(
            typeof window !== 'undefined'
              ? { x: Math.round(window.innerWidth / 2), y: Math.round(window.innerHeight * 0.28) }
              : undefined
          );
          showToast(
            isDark ? 'Modo Alabastro' : 'Modo Nocturno',
            isDark
              ? t('Tonalidad clara activada.', 'Light alabaster palette enabled.')
              : t('Tonalidad nocturna activada.', 'Dark nocturnal palette enabled.')
          );
        },
      },
      {
        id: 'lang',
        group: sysGroup,
        label: locale === 'es' ? 'Switch language to English' : 'Cambiar idioma a Español',
        icon: <Globe className="w-3.5 h-3.5 text-[var(--mint)]" />,
        run: () => {
          toggleLocale();
          showToast(locale === 'es' ? 'Language switched to English' : 'Idioma cambiado a Español');
        },
      },
      {
        id: 'sound',
        group: sysGroup,
        label: soundEnabled
          ? t('Desactivar sonido de interfaz', 'Disable tactile UI sound')
          : t('Activar sonido de interfaz', 'Enable tactile UI sound'),
        icon: soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[var(--mint)]" /> : <VolumeX className="w-3.5 h-3.5" />,
        run: () => {
          toggleSound();
          showToast(
            soundEnabled ? t('Sonido desactivado', 'Sound off') : t('Sonido táctil activado', 'Tactile sound enabled')
          );
        },
      },
      {
        id: 'copy-email',
        group: sysGroup,
        label: t('Copiar correo de contacto', 'Copy contact email'),
        hint: CONTACT_EMAIL_PLACEHOLDER,
        icon: <Copy className="w-3.5 h-3.5" />,
        run: () => {
          navigator.clipboard?.writeText(CONTACT_EMAIL_PLACEHOLDER).catch(() => {});
          showToast(t('Correo copiado', 'Email copied'), CONTACT_EMAIL_PLACEHOLDER, 'success');
        },
      },
    ];
  }, [isDark, locale, navigate, showToast, soundEnabled, t, toggleLocale, toggleSound, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeItem = (item: CommandAction | undefined) => {
    if (!item) return;
    onClose();
    item.run();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(filtered[selectedIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('Paleta de comandos', 'Command palette')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/30 dark:bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          >
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={handleKeyDown}
              className="w-full max-w-[580px] rounded-[12px] border border-[var(--border)] bg-white/94 dark:bg-[#101216]/80 byral-glass-nav shadow-[0_24px_64px_rgba(17,19,24,0.18)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border)] focus-within:border-[var(--violet)]/70 focus-within:bg-[var(--surface-2)]/65 transition-colors">
                <Search className="w-4 h-4 text-[var(--violet)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('Ir a una página, proyecto o artículo...', 'Jump to a page, project, or article...')}
                  aria-label={t('Buscar comando o ruta', 'Search command or route')}
                  className="byral-frameless-input w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('Cerrar', 'Close')}
                  className="byral-kbd text-[10px] text-[var(--text-2)] px-1.5 py-0.5 cursor-pointer"
                >
                  ESC
                </button>
              </div>

              <div className="sr-only" aria-live="polite">
                {t(`${filtered.length} resultados disponibles`, `${filtered.length} results available`)}
              </div>

              <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
                {filtered.length === 0 ? (
                  <div className="py-10 text-center text-sm text-[var(--text-2)]">
                    {t('Sin coincidencias para esta búsqueda.', 'No matching commands found.')}
                  </div>
                ) : (
                  filtered.map((item, idx) => {
                    const selected = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={() => executeItem(item)}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[8px] text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[var(--surface-2)] dark:bg-[#191D24] text-[var(--text)]'
                            : 'text-[var(--text-2)] hover:text-[var(--text)]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="shrink-0">{item.icon}</span>
                          <div className="min-w-0">
                            <div className="text-sm font-medium truncate text-[var(--text)]">{item.label}</div>
                            <div className="font-mono text-[11px] text-[var(--text-2)] truncate">
                              {item.group}
                              {item.hint ? ` · ${item.hint}` : ''}
                            </div>
                          </div>
                        </div>
                        {item.shortcut && (
                          <kbd className="byral-kbd text-[10px] text-[var(--text-2)] px-1.5 py-0.5 shrink-0">
                            {item.shortcut}
                          </kbd>
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--border)] bg-[var(--bg-inset)]/75 font-mono text-[11px] text-[var(--text-2)]">
                <span>↑↓ {t('Navegar', 'Navigate')} · ↵ {t('Abrir', 'Open')}</span>
                <span>{t('Pulsa ? para atajos', 'Press ? for shortcuts')}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard Shortcuts Help Dialog */}
      <AnimatePresence>
        {shortcutsOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t('Atajos de teclado', 'Keyboard shortcuts')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/30 dark:bg-black/70 backdrop-blur-sm"
            onClick={onCloseShortcuts}
          >
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[460px] rounded-[12px] border border-[var(--border)] bg-white/94 dark:bg-[#101216]/80 byral-glass-nav p-5 shadow-[0_24px_64px_rgba(17,19,24,0.18)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.08)] space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-display font-medium text-[var(--text)]">
                  <Keyboard className="w-4 h-4 text-[var(--violet)]" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t('Navegación por teclado', 'Keyboard navigation')}</span>
                </div>
                <button
                  type="button"
                  onClick={onCloseShortcuts}
                  aria-label={t('Cerrar', 'Close')}
                  className="p-1 rounded-[6px] text-[var(--text-2)] hover:text-[var(--text)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] text-xs">
                {[
                  { desc: t('Abrir paleta de comandos', 'Open command palette'), keys: '⌘K / Ctrl+K' },
                  { desc: t('Ir a Inicio', 'Go to Home'), keys: 'G → H' },
                  { desc: t('Ir a Ecosistema', 'Go to Ecosystem'), keys: 'G → E' },
                  { desc: t('Ir a NEXO', 'Go to NEXO'), keys: 'G → N' },
                  { desc: t('Ir a BYLE', 'Go to BYLE'), keys: 'G → B' },
                  { desc: t('Ir a BYOS', 'Go to BYOS'), keys: 'G → Y' },
                  { desc: t('Ir a Journal', 'Go to Journal'), keys: 'G → J' },
                  { desc: t('Ir a Contacto', 'Go to Contact'), keys: 'G → C' },
                ].map((row) => (
                  <div key={row.keys} className="flex items-center justify-between py-2.5">
                    <span className="text-[var(--text-2)]">{row.desc}</span>
                    <kbd className="byral-kbd text-[11px] text-[var(--text)] px-2 py-0.5">{row.keys}</kbd>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-[var(--text-2)]">
                  {t('Atajos de una tecla (G + ...)', 'Single-key chord shortcuts')}
                </span>
                <button
                  type="button"
                  onClick={onToggleShortcuts}
                  className={`font-mono text-xs px-3 py-1.5 rounded-[6px] border cursor-pointer transition-colors ${
                    shortcutsEnabled
                      ? 'border-[var(--mint)]/45 bg-[var(--mint)]/10 text-[var(--mint)]'
                      : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-2)]'
                  }`}
                >
                  {shortcutsEnabled ? t('Activos', 'Enabled') : t('Desactivados', 'Disabled')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
