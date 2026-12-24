import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { JOURNAL_ARTICLES } from '../../content/journal';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE, StaggerGroup, StaggerItem } from '../ui/Reveal';
import { ScrambleText } from '../ui/ScrambleText';

export function JournalPreviewSection() {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const entries = JOURNAL_ARTICLES.slice(0, 4);
  const [activeSlug, setActiveSlug] = useState<string>(entries[0]?.slug ?? '');
  const featured = entries.find((entry) => entry.slug === activeSlug) ?? entries[0];

  return (
    <section id="journal-preview" className="bg-[var(--bg)] scroll-mt-16">
      <div className="max-w-[1340px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <StaggerGroup
          stagger={0.08}
          replay
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8"
        >
          <div className="max-w-2xl space-y-2.5">
            <StaggerItem y={10} duration={0.42}>
              <p className="font-mono text-xs text-[var(--violet)]">
                <ScrambleText
                  text={t('05. Bitácora de ingeniería y avances', '05. Engineering journal & notes')}
                  mode="scramble"
                  trigger="inView"
                  duration={440}
                />
              </p>
            </StaggerItem>
            <StaggerItem y={14} duration={0.48}>
              <h2 data-cursor="headline" className="font-display font-semibold text-2xl sm:text-4xl text-balance">
                <ScrambleText
                  text={t(
                    'Decisiones técnicas, contexto local y apuntes abiertos.',
                    'Technical decisions, local context, and open engineering notes.'
                  )}
                  mode="typewriter"
                  trigger="inView"
                  delay={60}
                  duration={580}
                  textClassName="byral-text-metallic"
                />
              </h2>
            </StaggerItem>
          </div>

          <StaggerItem y={10} duration={0.42}>
            <Link
              to="/journal"
              onClick={() => playCue('tap')}
              className="group inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-2)] hover:text-[var(--violet)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t('Abrir todo el Journal', 'Browse full Journal')}</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </StaggerItem>
        </StaggerGroup>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Hover-Synced Featured Journal Stage */}
          {featured && (
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={featured.slug}
                  initial={prefersReduced ? false : { opacity: 0.25, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0.25, y: -4 }}
                  transition={{ duration: 0.24, ease: PRECISION_EASE }}
                >
                  <Link
                    to={`/journal/${featured.slug}`}
                    onClick={() => playCue('tap')}
                    data-cursor="photo"
                    className="group block space-y-4"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[var(--bg-inset)] border border-[var(--border)] transition-[border-color,box-shadow] duration-300 group-hover:border-[var(--violet)]/45 group-hover:shadow-[0_24px_56px_-28px_rgba(98,70,234,0.5)]">
                      <img
                        src={featured.coverImage}
                loading="lazy"
                decoding="async"
                        alt={featured.coverAlt[locale]}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/18 to-transparent group-hover:from-black/88 transition-colors duration-300"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/13 to-transparent -skew-x-12 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full"
                      />
                      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/50 backdrop-blur-md px-3.5 py-2 text-[11.5px] font-medium text-white opacity-0 scale-95 translate-y-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-[-50%]">
                        {t('Leer ensayo', 'Read essay')}
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 font-mono text-[11px] text-white/95">
                        <span>{featured.stageLabel[locale]}</span>
                        <span>{featured.readTime[locale]}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                        <span className="text-[var(--violet)]">{featured.category[locale]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featured.readTime[locale]}</span>
                      </div>
                      <h3 className="font-display font-semibold text-xl sm:text-2xl text-[var(--text)] group-hover:text-[var(--violet)] transition-colors text-balance">
                        {featured.title[locale]}
                      </h3>
                      <p className="text-sm text-[var(--text-2)] leading-relaxed max-w-[56ch]">
                        {featured.excerpt[locale]}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* Editorial Journal List synced on hover/focus */}
          <div className="lg:col-span-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {entries.map((article, idx) => {
              const isSelected = featured?.slug === article.slug;
              return (
                <motion.div
                  key={article.slug}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.36, delay: idx * 0.05, ease: PRECISION_EASE }}
                >
                  <Link
                    to={`/journal/${article.slug}`}
                    onClick={() => playCue('tap')}
                    onMouseEnter={() => {
                      if (activeSlug !== article.slug) {
                        playCue('hover');
                        setActiveSlug(article.slug);
                      }
                    }}
                    onFocus={() => setActiveSlug(article.slug)}
                    className={`group relative py-5 flex items-start justify-between gap-4 block px-3 -mx-3 rounded-[10px] overflow-hidden transition-colors ${
                      isSelected ? 'bg-[var(--violet)]/[0.045]' : 'hover:bg-[var(--surface)]/45'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-0 top-3 bottom-3 w-[2px] origin-top rounded-full bg-[var(--violet)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isSelected ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
                      }`}
                    />
                    <div className="space-y-1.5 min-w-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                        <span className="tabular-nums text-[var(--violet)]">0{idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span className={isSelected ? 'text-[var(--violet)] font-medium' : ''}>
                          {article.category[locale]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{article.stageLabel[locale]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime[locale]}</span>
                      </div>
                      <h3
                        className={`font-display font-medium text-base sm:text-lg transition-colors ${
                          isSelected
                            ? 'text-[var(--violet)]'
                            : 'text-[var(--text)] group-hover:text-[var(--violet)]'
                        }`}
                      >
                        {article.title[locale]}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed line-clamp-2">
                        {article.excerpt[locale]}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full border shrink-0 mt-1 transition-all duration-300 ${
                        isSelected
                          ? 'border-[var(--violet)]/50 bg-[var(--violet)]/12 text-[var(--violet)] rotate-0'
                          : 'border-[var(--border)] bg-[var(--surface)]/60 text-[var(--text-muted)] group-hover:border-[var(--violet)]/50 group-hover:bg-[var(--violet)] group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                      }`}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="byral-hairline-divider" aria-hidden="true" />
    </section>
  );
}
