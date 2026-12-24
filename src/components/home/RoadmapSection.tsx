import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { ECOSYSTEM_PROJECTS, ROADMAP_MILESTONES } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE, StaggerGroup, StaggerItem } from '../ui/Reveal';
import { ScrambleText } from '../ui/ScrambleText';

type FilterId = 'all' | 'nexo' | 'byle' | 'byos';

export function RoadmapSection() {
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<FilterId>('all');

  const items =
    filter === 'all'
      ? ROADMAP_MILESTONES
      : ROADMAP_MILESTONES.filter((m) => m.projectId === filter);

  const filters: { id: FilterId; label: string }[] = [
    { id: 'all', label: t('Todo el ecosistema', 'All initiatives') },
    { id: 'nexo', label: 'NEXO' },
    { id: 'byle', label: 'BYLE' },
    { id: 'byos', label: 'BYOS' },
  ];

  const routeByProject = Object.fromEntries(
    ECOSYSTEM_PROJECTS.map((p) => [p.id, p.route])
  ) as Record<'nexo' | 'byle' | 'byos', string>;

  return (
    <section id="roadmap" className="bg-[var(--bg)] scroll-mt-16">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-8 py-14 sm:py-24">
        <StaggerGroup
          stagger={0.08}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8"
        >
          <div className="max-w-2xl space-y-2.5">
            <StaggerItem y={10} duration={0.42}>
              <p className="font-mono text-xs text-[var(--violet)]">
                <ScrambleText
                  text={t('02. Hoja de ruta real', '02. Honest stage roadmap')}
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
                    'Cada iniciativa avanza con criterio propio, sin fechas inventadas.',
                    'Each initiative moves forward on real milestones, never arbitrary dates.'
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

          {/* Interactive filter buttons */}
          <div
            role="tablist"
            aria-label={t('Filtrar hoja de ruta por iniciativa', 'Filter roadmap by initiative')}
            className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto items-center gap-1 p-1 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] self-start lg:self-auto"
          >
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    playCue('tap');
                    setFilter(f.id);
                  }}
                  className={`relative px-3 py-2 sm:py-1.5 rounded-[7px] font-mono text-[11px] text-center transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? 'text-[var(--violet)] font-medium' : 'text-[var(--text-2)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && !prefersReduced && (
                    <motion.span
                      layoutId="home-roadmap-filter-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[7px] bg-[var(--bg-elevated)] shadow-sm ring-1 ring-[var(--border-strong)]"
                    />
                  )}
                  {active && prefersReduced && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[7px] bg-[var(--bg-elevated)] shadow-sm ring-1 ring-[var(--border-strong)]"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </StaggerGroup>

        {/* Clean hairline table-like roadmap rows (zero fake percentages) */}
        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item, idx) => (
              <motion.div
                layout={!prefersReduced}
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, delay: idx * 0.03, ease: PRECISION_EASE }}
                className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline hover:bg-[var(--surface)]/45 transition-colors px-2 -mx-2 rounded-[8px]"
              >
                <div className="lg:col-span-3 flex items-baseline gap-2.5 font-mono text-xs">
                  <span className="text-[var(--violet)] font-medium tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
                  <span className="font-display font-semibold text-sm text-[var(--text)]">
                    {item.projectName}
                  </span>
                  <span className="text-[var(--border-strong)]" aria-hidden="true">/</span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {item.phaseLabel[locale]}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-1.5">
                  <h3 className="font-display font-medium text-base sm:text-[17px] text-[var(--text)]">
                    {item.title[locale]}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed">
                    {item.detail[locale]}
                  </p>
                </div>

                <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4 font-mono text-[11px]">
                  <span className="text-[var(--text-muted)]">{item.gate[locale]}</span>
                  <Link
                    to={routeByProject[item.projectId]}
                    onClick={() => playCue('tap')}
                    className="group inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--violet)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t('Detalles', 'Details')}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--violet)] transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="byral-hairline-divider" aria-hidden="true" />
    </section>
  );
}
