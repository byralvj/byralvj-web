import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Link2, Minimize2, Printer, Search, WifiOff } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArticleCoverParallax } from '../components/ui/ArticleCoverParallax';
import { Breadcrumbs, SegmentedTabs } from '../components/ui/Primitives';
import { JournalShareControl } from '../components/ui/JournalShareControl';
import { NewsletterSignup } from '../components/ui/NewsletterSignup';
import { ReadingProgress } from '../components/ui/ReadingProgress';
import { PRECISION_EASE, StaggerGroup, StaggerItem } from '../components/ui/Reveal';
import { ScrambleText } from '../components/ui/ScrambleText';
import { JOURNAL_ARTICLES, type JournalArticle } from '../content/journal';
import { useI18n } from '../lib/i18n';
import {
  cacheJournalArticle,
  readCachedJournalArticle,
  useCachedJournalSlugs,
  useOnlineStatus,
} from '../lib/pwa';
import { Link } from '../lib/router';
import { useSound } from '../lib/sound';
import { useToast } from '../lib/toast';

type JournalCategory = 'all' | 'philosophy' | 'product' | 'engineering' | 'design';

export function JournalPage() {
  const { locale, t } = useI18n();
  const prefersReduced = useReducedMotion();
  const isOnline = useOnlineStatus();
  const cachedSlugs = useCachedJournalSlugs();
  const [category, setCategory] = useState<JournalCategory>('all');
  const [query, setQuery] = useState('');
  const hasInteractedRef = useRef(false);

  const counts = useMemo(() => {
    const map: Record<JournalCategory, number> = {
      all: JOURNAL_ARTICLES.length,
      philosophy: 0,
      product: 0,
      engineering: 0,
      design: 0,
    };
    for (const art of JOURNAL_ARTICLES) {
      map[art.category.id] += 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOURNAL_ARTICLES.filter((art) => {
      const catMatch = category === 'all' || art.category.id === category;
      const textMatch =
        !q ||
        art.title[locale].toLowerCase().includes(q) ||
        art.excerpt[locale].toLowerCase().includes(q) ||
        art.category[locale].toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, locale, query]);

  const handleCategoryChange = (next: JournalCategory) => {
    hasInteractedRef.current = true;
    setCategory(next);
  };

  const handleQueryChange = (val: string) => {
    hasInteractedRef.current = true;
    setQuery(val);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
      <Breadcrumbs />

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[var(--border)]">
        <div className="max-w-xl">
          <p className="font-mono text-xs text-[var(--violet)] mb-2">
            <ScrambleText text="Journal" mode="scramble" trigger="mount" duration={360} />
          </p>
          <h1 className="font-display font-semibold text-3xl sm:text-5xl leading-[1.08]">
            <ScrambleText
              text={t('Notas sobre diseño, sistemas y criterio.', 'Notes on design, systems, and craft.')}
              mode="typewriter"
              trigger="mount"
              delay={50}
              duration={650}
              textClassName="byral-text-metallic"
            />
          </h1>
        </div>

        <div className="w-full lg:w-72 relative">
          <Search className="w-4 h-4 text-[var(--text-2)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder={t('Buscar artículos...', 'Search articles...')}
            aria-label={t('Buscar en el Journal', 'Search Journal')}
            className="w-full h-10 pl-9 pr-3 rounded-[8px] border border-[var(--border)] bg-[var(--surface)]/80 byral-glass-nav text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--violet)] transition-colors"
          />
        </div>
      </div>

      {/* Category Filter Tabs + Result Counter */}
      <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="overflow-x-auto">
          <SegmentedTabs
            ariaLabel={t('Filtrar artículos por categoría', 'Filter articles by category')}
            value={category}
            onChange={handleCategoryChange}
            options={[
              { id: 'all', label: t('Todos', 'All'), count: counts.all },
              { id: 'philosophy', label: t('Filosofía', 'Philosophy'), count: counts.philosophy },
              { id: 'product', label: t('Producto', 'Product'), count: counts.product },
              { id: 'engineering', label: t('Ingeniería', 'Engineering'), count: counts.engineering },
              { id: 'design', label: t('Diseño', 'Design'), count: counts.design },
            ]}
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-2)] shrink-0" aria-live="polite">
          {cachedSlugs.length > 0 && (
            <>
              <span className="inline-flex items-center gap-1.5 text-[var(--mint)] tabular-nums">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {t(
                    `${cachedSlugs.length}/${JOURNAL_ARTICLES.length} en caché sin conexión`,
                    `${cachedSlugs.length}/${JOURNAL_ARTICLES.length} cached offline`
                  )}
                </span>
              </span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            </>
          )}
          <span className="tabular-nums">
            {filtered.length === 1
              ? t('1 ensayo', '1 essay')
              : t(`${filtered.length} ensayos`, `${filtered.length} essays`)}
          </span>
          {(category !== 'all' || query.trim() !== '') && (
            <button
              type="button"
              onClick={() => {
                hasInteractedRef.current = true;
                setCategory('all');
                setQuery('');
              }}
              className="text-[var(--violet)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              {t('Limpiar', 'Clear')}
            </button>
          )}
        </div>
      </div>

      {!isOnline && (
        <div className="mb-6 rounded-[10px] border border-[var(--mint)]/40 bg-[var(--surface)] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-2)]">
          <span className="inline-flex items-center gap-2 font-mono text-[var(--mint)]">
            <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t('Conexión interrumpida', 'Connection offline')}</span>
          </span>
          <span>
            {t(
              'Los artículos visitados anteriormente siguen disponibles desde el caché del Service Worker.',
              'Previously visited articles remain readable from the Service Worker cache.'
            )}
          </span>
        </div>
      )}

      {/* Articles List with Framer Motion layout & enter/exit transitions */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.div
            key="journal-empty"
            initial={prefersReduced ? false : { opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: prefersReduced ? 0 : 0.24, ease: PRECISION_EASE }}
            className="byral-surface rounded-[12px] p-12 text-center space-y-3"
          >
            <p className="text-base text-[var(--text)]">
              {t('No hay artículos que coincidan con tu búsqueda.', 'No articles match your search.')}
            </p>
            <button
              type="button"
              onClick={() => {
                hasInteractedRef.current = true;
                setQuery('');
                setCategory('all');
              }}
              className="font-mono text-xs text-[var(--violet)] hover:underline cursor-pointer"
            >
              {t('Restablecer filtros', 'Reset filters')}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="journal-list"
            layout={!prefersReduced}
            className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]"
          >
            <AnimatePresence mode="popLayout" initial={!prefersReduced}>
              {filtered.map((art, idx) => (
                <motion.div
                  key={art.slug}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.985 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : {
                          opacity: { duration: 0.22, delay: hasInteractedRef.current ? 0 : idx * 0.055 },
                          y: { duration: 0.28, delay: hasInteractedRef.current ? 0 : idx * 0.055, ease: PRECISION_EASE },
                          scale: { duration: 0.26, delay: hasInteractedRef.current ? 0 : idx * 0.055, ease: PRECISION_EASE },
                          layout: { duration: 0.3, ease: PRECISION_EASE },
                        }
                  }
                >
                  <Link
                    to={`/journal/${art.slug}`}
                    className="group grid grid-cols-1 lg:grid-cols-12 gap-4 py-7 hover:bg-black/[0.025] dark:hover:bg-white/[0.015] transition-colors px-2 -mx-2 rounded-[8px]"
                  >
                    <div className="lg:col-span-3 flex flex-wrap items-center lg:flex-col lg:items-start gap-2 lg:gap-1 font-mono text-xs text-[var(--text-2)]">
                      <div className="flex items-center gap-2">
                        <span className="text-[var(--violet)]">{art.category[locale]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{art.readTime[locale]}</span>
                      </div>
                      {cachedSlugs.includes(art.slug) && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--mint)]">
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                          <span>{t('Disponible sin conexión', 'Available offline')}</span>
                        </span>
                      )}
                    </div>
                    <div className="lg:col-span-7 space-y-2">
                      <h2 className="font-display font-medium text-xl text-[var(--text)] group-hover:text-[var(--violet)] transition-colors">
                        {art.title[locale]}
                      </h2>
                      <p className="text-sm text-[var(--text-2)] leading-relaxed">{art.excerpt[locale]}</p>
                    </div>
                    <div className="lg:col-span-2 flex items-center lg:justify-end">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-2)] group-hover:text-[var(--text)] transition-colors">
                        <span>{t('Leer', 'Read')}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <NewsletterSignup />
    </div>
  );
}

export function JournalArticlePage({ slug }: { slug: string }) {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const { showToast } = useToast();
  const prefersReduced = useReducedMotion();
  const isOnline = useOnlineStatus();
  const articleRef = useRef<HTMLElement>(null);
  const [readingMode, setReadingMode] = useState(false);
  const [cachedArticle, setCachedArticle] = useState<JournalArticle | null>(null);
  const [isCachedCopy, setIsCachedCopy] = useState(false);

  const staticArticle = JOURNAL_ARTICLES.find((a) => a.slug === slug) ?? null;
  const article = (!isOnline && cachedArticle) ? cachedArticle : staticArticle ?? cachedArticle;

  useEffect(() => {
    setReadingMode(false);
  }, [slug]);

  useEffect(() => {
    let active = true;

    readCachedJournalArticle(slug).then((cached) => {
      if (!active) return;
      if (cached?.article) {
        setCachedArticle(cached.article);
        setIsCachedCopy(true);
      } else {
        setCachedArticle(null);
        setIsCachedCopy(false);
      }
    });

    if (staticArticle && isOnline) {
      cacheJournalArticle(staticArticle).then((saved) => {
        if (active && saved) {
          setIsCachedCopy(true);
        }
      });
    }

    return () => {
      active = false;
    };
  }, [isOnline, slug, staticArticle]);

  useEffect(() => {
    const root = document.documentElement;
    if (readingMode) {
      root.dataset.readingMode = 'true';
    } else {
      delete root.dataset.readingMode;
    }

    return () => {
      delete root.dataset.readingMode;
    };
  }, [readingMode]);

  useEffect(() => {
    if (!readingMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setReadingMode(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readingMode]);

  const toggleReadingMode = () => {
    playCue('switch');
    setReadingMode((prev) => !prev);
  };

  if (!article) {
    return (
      <div className="max-w-[780px] mx-auto px-5 sm:px-8 py-24 space-y-4">
        <Breadcrumbs />
        <p className="font-mono text-xs text-[var(--violet)]">404</p>
        <h1 className="font-display font-semibold text-3xl text-[var(--text)]">
          {t('Artículo no encontrado', 'Article not found')}
        </h1>
        <Link to="/journal" className="inline-flex items-center gap-2 text-sm text-[var(--text-2)] hover:text-[var(--text)]">
          <ArrowLeft className="w-4 h-4" />
          <span>{t('Volver al Journal', 'Back to Journal')}</span>
        </Link>
      </div>
    );
  }

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  const handleCopyUrl = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    showToast(t('Enlace copiado', 'Link copied'), article.title[locale], 'success');
  };

  return (
    <article
      ref={articleRef}
      className={`mx-auto px-5 sm:px-8 transition-[max-width,padding] duration-300 ${
        readingMode
          ? 'max-w-[740px] py-12 sm:py-20'
          : 'max-w-[1200px] py-14 sm:py-20'
      }`}
    >
      <ReadingProgress target={articleRef} />

      {/* Quiet floating exit control while scrolled inside Reading Mode */}
      <AnimatePresence>
        {readingMode && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0 : 0.18, ease: PRECISION_EASE }}
            className="no-print fixed top-4 right-4 sm:right-6 z-40"
          >
            <button
              type="button"
              onClick={toggleReadingMode}
              aria-label={t('Salir del Modo Lectura', 'Exit Reading Mode')}
              className="inline-flex items-center gap-2 h-8 px-3 rounded-[7px] border border-[var(--border)] bg-[var(--surface)]/92 byral-glass-nav font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/55 shadow-[var(--surface-shadow)] transition-colors cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
              <span>{t('Salir', 'Exit')}</span>
              <kbd className="hidden sm:inline byral-kbd px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">ESC</kbd>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {!readingMode && <Breadcrumbs />}

      <header
        className={`pb-10 sm:pb-12 border-b border-[var(--border)] space-y-5 ${
          readingMode ? 'max-w-full' : 'max-w-3xl'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-2)]">
            <span className="text-[var(--violet)]">{article.category[locale]}</span>
            <span aria-hidden="true">·</span>
            <span>{article.stageLabel[locale]}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime[locale]}</span>
            {(!isOnline || isCachedCopy) && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[var(--mint)]">
                  {!isOnline ? (
                    <>
                      <WifiOff className="w-3 h-3" aria-hidden="true" />
                      <span>
                        {isCachedCopy
                          ? t('Leyendo desde caché', 'Reading from cache')
                          : t('Copia local sin conexión', 'Offline local copy')}
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      <span>{t('Guardado sin conexión', 'Cached offline')}</span>
                    </>
                  )}
                </span>
              </>
            )}
          </div>

          <div className="no-print flex items-center gap-2 shrink-0">
            <JournalShareControl
              title={article.title[locale]}
              excerpt={article.excerpt[locale]}
              variant="header"
            />

            <button
              type="button"
              onClick={toggleReadingMode}
              aria-pressed={readingMode}
              className={`inline-flex items-center gap-2 h-8 px-3 rounded-[7px] border font-mono text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                readingMode
                  ? 'border-[var(--violet)]/55 bg-[var(--violet)]/12 text-[var(--text)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/50'
              }`}
            >
              {readingMode ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
                  <span>{t('Salir del Modo Lectura', 'Exit Reading Mode')}</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
                  <span>{t('Modo Lectura', 'Reading Mode')}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <h1
          className={`font-display font-semibold text-[var(--text)] leading-[1.1] text-balance ${
            readingMode ? 'text-3xl sm:text-[2.75rem]' : 'text-3xl sm:text-5xl'
          }`}
        >
          {article.title[locale]}
        </h1>
        <p
          className={`text-[var(--text-2)] leading-relaxed ${
            readingMode ? 'font-reading text-lg sm:text-[1.2rem]' : 'text-base sm:text-lg'
          }`}
        >
          {article.excerpt[locale]}
        </p>
      </header>

      <ArticleCoverParallax
        src={article.coverImage}
        alt={article.coverAlt[locale]}
        caption={article.coverCaption[locale]}
      />

      <div
        className={`pt-10 sm:pt-12 ${
          readingMode ? 'block' : 'grid grid-cols-1 lg:grid-cols-12 gap-12 items-start'
        }`}
      >
        {/* Sticky Table of Contents (hidden in Reading Mode to eliminate distractions) */}
        {!readingMode && (
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-6">
            <div>
              <p className="font-mono text-[11px] text-[var(--text-2)] mb-3">{t('Contenido', 'Contents')}</p>
              <ul className="space-y-2 border-l border-[var(--border)] pl-4">
                {article.sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs text-[var(--text-2)] hover:text-[var(--text)] transition-colors"
                    >
                      {sec.heading[locale]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="no-print flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-2 font-mono text-xs px-3 py-2 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/45 transition-colors cursor-pointer"
              >
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('Copiar enlace', 'Copy link')}</span>
              </button>
              <JournalShareControl
                title={article.title[locale]}
                excerpt={article.excerpt[locale]}
                variant="sidebar"
              />
              <button
                type="button"
                onClick={() => window.print()}
                aria-label={t('Imprimir artículo', 'Print article')}
                className="inline-flex items-center gap-2 font-mono text-xs px-3 py-2 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/45 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </aside>
        )}

        {/* Article Body */}
        <motion.div
          layout={!prefersReduced}
          transition={{ duration: prefersReduced ? 0 : 0.28, ease: PRECISION_EASE }}
          className={
            readingMode
              ? 'mx-auto max-w-[66ch] space-y-12'
              : 'lg:col-span-8 space-y-10 max-w-[65ch]'
          }
        >
          {article.sections.map((sec, secIdx) => (
            <section
              key={sec.id}
              id={sec.id}
              className={`scroll-mt-24 ${readingMode ? 'space-y-5' : 'space-y-4'}`}
            >
              <h2
                className={`font-display font-semibold text-[var(--text)] ${
                  readingMode ? 'text-2xl sm:text-[1.75rem]' : 'text-2xl'
                }`}
              >
                {sec.heading[locale]}
              </h2>
              <div className={readingMode ? 'space-y-6' : 'space-y-4'}>
                {sec.paragraphs[locale].map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      readingMode
                        ? `font-reading text-[18px] sm:text-[19.5px] text-[var(--text)] leading-[1.82] tracking-[0.004em] ${
                            secIdx === 0 && idx === 0
                              ? 'first-letter:font-display first-letter:text-[3.1rem] first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.84] first-letter:text-[var(--violet)]'
                              : ''
                          }`
                        : 'text-[15.5px] text-[var(--text-body)] leading-[1.72]'
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {readingMode ? (
            <div className="no-print pt-10 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-[var(--text-2)]">
                {t('Fin del ensayo · Modo Lectura activo', 'End of essay · Reading Mode active')}
              </span>
              <button
                type="button"
                onClick={toggleReadingMode}
                className="inline-flex items-center gap-2 font-mono text-xs px-3.5 py-2 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--violet)]/55 transition-colors cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
                <span>{t('Volver a la vista completa', 'Return to full article view')}</span>
              </button>
            </div>
          ) : (
            /* Related articles */
            <div className="pt-12 border-t border-[var(--border)] space-y-4">
              <p className="font-mono text-xs text-[var(--text-2)]">{t('Seguir leyendo', 'Related reading')}</p>
              <StaggerGroup key={article.slug} stagger={0.09} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((rel) => (
                  <StaggerItem key={rel.slug} y={12} className="h-full">
                    <Link
                      to={`/journal/${rel.slug}`}
                      className="block h-full byral-surface rounded-[10px] p-4 hover:border-[var(--violet)]/45 transition-colors space-y-1.5"
                    >
                      <span className="font-mono text-[11px] text-[var(--violet)]">{rel.category[locale]}</span>
                      <h3 className="font-display font-medium text-sm text-[var(--text)]">{rel.title[locale]}</h3>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          )}
        </motion.div>
      </div>
    </article>
  );
}
