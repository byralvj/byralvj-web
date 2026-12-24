import { ArrowRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import {
  ProjectHeroGallery,
  ProjectRoadmapAndJournal,
  ProjectSubsiteNav,
} from '../components/ecosystem/ProjectSubsiteChrome';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/ui/Primitives';
import { PRECISION_EASE, Reveal } from '../components/ui/Reveal';
import { ScrambleText } from '../components/ui/ScrambleText';
import { StatusBadge } from '../components/ui/StatusBadge';
import { ECOSYSTEM_PROJECTS } from '../content/site';
import { useI18n } from '../lib/i18n';
import { useSound } from '../lib/sound';

type NexoPriorityId = 'everyday' | 'quiet' | 'grounded';

export function NexoPage() {
  const { t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [priority, setPriority] = useState<NexoPriorityId>('everyday');

  const nexo = ECOSYSTEM_PROJECTS[0];

  const priorities: Record<
    NexoPriorityId,
    {
      index: string;
      label: string;
      heading: string;
      detail: string;
      note: string;
      pathD: string;
    }
  > = {
    everyday: {
      index: '01',
      label: t('Una capa para conectar', 'A layer to connect'),
      heading: t(
        'Un espacio digital donde personas, empresas, actividades y oportunidades se encuentran con menos fricción.',
        'A digital space where people, businesses, activities, and opportunities meet with less friction.'
      ),
      detail: t(
        'NEXO busca conectar personas, empresas, actividades, oportunidades, productos, servicios y lugares, manteniendo la tecnología como medio y no como fin.',
        'NEXO aims to connect people, businesses, activities, opportunities, products, services, and places, keeping technology as a means rather than an end.'
      ),
      note: t('Una capa para que los humanos conecten, no desconecten', 'A layer for humans to connect, not disconnect'),
      pathD: 'M 8 60 Q 105 18 205 60 T 402 60',
    },
    quiet: {
      index: '02',
      label: t('Dos entornos, un mismo núcleo', 'Two environments, one core'),
      heading: t(
        'Consumer y Business comparten identidad, relaciones, búsqueda y confianza.',
        'Consumer and Business share identity, relationships, search, and trust.'
      ),
      detail: t(
        'Ambos entornos parten de un núcleo común: identidad, relaciones, búsqueda, mensajería, mapas y notificaciones, con experiencias diferenciadas según quién las usa.',
        'Both environments build on a shared core: identity, relationships, search, messaging, maps, and notifications, with distinct experiences for each audience.'
      ),
      note: t('Diseño honesto · Privacidad y control del usuario', 'Honest design · Privacy and user control'),
      pathD: 'M 8 60 Q 135 42 205 60 T 402 60',
    },
    grounded: {
      index: '03',
      label: t('Mapa Vivo', 'Living Map'),
      heading: t(
        'Tiempo real, geografía e intención: una base para conectar lo digital con el territorio.',
        'Real time, geography, and intent: a foundation connecting digital life with the physical world.'
      ),
      detail: t(
        'El Mapa Vivo es el concepto central de NEXO. Comenzará con una vertical y una geografía acotadas, validadas con usuarios reales, antes de ampliar cobertura. Aún no hay lanzamiento público.',
        'The Living Map is NEXO’s core concept. It will start with one focused vertical and geography, validated with real users, before expanding coverage. There is no public release yet.'
      ),
      note: t('Etapa actual · En desarrollo', 'Current stage · In development'),
      pathD: 'M 8 60 Q 56 20 105 60 T 205 60 T 305 60 T 402 60',
    },
  };

  const activePriority = priorities[priority];

  const pillars = [
    {
      id: 'human',
      icon: <Compass className="w-4 h-4 text-[var(--violet)]" strokeWidth={1.5} />,
      title: t('Conexión con propósito', 'Connection with purpose'),
      desc: t(
        'NEXO se construye desde Cochabamba con foco en personas, empresas y territorio, sin convertir la atención en moneda de cambio.',
        'NEXO is being built from Cochabamba with focus on people, businesses, and territory, without turning attention into currency.'
      ),
    },
    {
      id: 'craft',
      icon: <Layers className="w-4 h-4 text-[var(--violet)]" strokeWidth={1.5} />,
      title: t('Consumer + Business', 'Consumer + Business'),
      desc: t(
        'Dos entornos diferenciados sobre una misma base: identidad, relaciones, búsqueda, mensajería, mapas y notificaciones.',
        'Two distinct environments on one shared foundation: identity, relationships, search, messaging, maps, and notifications.'
      ),
    },
    {
      id: 'honesty',
      icon: <ShieldCheck className="w-4 h-4 text-[var(--violet)]" strokeWidth={1.5} />,
      title: t('Transparencia de etapa', 'Stage transparency'),
      desc: t(
        'NEXO está en desarrollo. No hay lanzamiento público ni funciones disponibles; comunicaremos cada avance cuando pueda demostrarse.',
        'NEXO is in development. There is no public release or available feature set; we will share each advance once it can be demonstrated.'
      ),
    },
  ];

  return (
    <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <Breadcrumbs />
      <ProjectSubsiteNav activeId="nexo" />

      {/* Hero Editorial de NEXO */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[var(--border)]">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[var(--violet)]">
              <ScrambleText text="NEXO · nexo.byralvj.com" mode="scramble" trigger="mount" duration={360} />
            </span>
            <StatusBadge status="development" />
          </div>
          <h1 className="font-display font-semibold text-3xl sm:text-5xl leading-[1.06] text-balance">
            <ScrambleText
              text={t(
                'Una capa para que los humanos conecten, no desconecten.',
                'A layer for humans to connect, not disconnect.'
              )}
              mode="typewriter"
              trigger="mount"
              delay={50}
              duration={700}
              textClassName="byral-text-metallic"
            />
          </h1>
        </div>
        <div className="lg:col-span-4 space-y-4">
          <p className="text-sm text-[var(--text-body)] leading-relaxed">
            {t(
              'NEXO es la plataforma principal de BYRALVJ, actualmente en desarrollo. Conectará personas, empresas, actividades, oportunidades, productos, servicios y lugares a través de los entornos Consumer y Business.',
              'NEXO is BYRALVJ’s flagship platform, currently in development. It will connect people, businesses, activities, opportunities, products, services, and places across its Consumer and Business environments.'
            )}
          </p>
          <Button variant="primary" size="md" to="/contact?topic=nexo">
            <span>{t('Expresar interés en NEXO', 'Express interest in NEXO')}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      {/* Galería fotográfica y Ficha técnica */}
      <ProjectHeroGallery project={nexo} />

      {/* Explorador interactivo de prioridades de diseño */}
      <Reveal y={14}>
        <section className="py-12 sm:py-14 border-b border-[var(--border)] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-[var(--violet)]">
                {t('En desarrollo · Concepto y arquitectura', 'In development · Concept & architecture')}
              </p>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
                {t('Conectar personas, empresas y territorio.', 'Connecting people, businesses, and territory.')}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={t('Prioridades de NEXO', 'NEXO priorities')}
              className="flex flex-wrap gap-1.5"
            >
              {(['everyday', 'quiet', 'grounded'] as NexoPriorityId[]).map((key) => {
                const selected = priority === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      playCue('tap');
                      setPriority(key);
                    }}
                    className={`px-3 py-1.5 rounded-[8px] font-mono text-[11px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selected
                        ? 'border-[var(--violet)] bg-[var(--violet)]/12 text-[var(--violet)] font-medium'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)]'
                    }`}
                  >
                    {priorities[key].index} · {priorities[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[14px] border border-[var(--border)] bg-[var(--surface)]/75 p-6 sm:p-8">
            <div className="lg:col-span-5">
              <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg-inset)] p-5 space-y-4">
                <div className="flex items-center justify-between font-mono text-[10.5px] text-[var(--text-muted)]">
                  <span>{activePriority.index} · NEXO</span>
                  <span className="text-[var(--violet)]">{activePriority.label}</span>
                </div>

                <svg viewBox="0 0 410 120" className="w-full h-24 overflow-visible" fill="none" aria-hidden="true">
                  <line x1="8" y1="60" x2="402" y2="60" stroke="var(--border)" strokeDasharray="3 4" />
                  <motion.path
                    d={activePriority.pathD}
                    animate={{ d: activePriority.pathD }}
                    transition={prefersReduced ? { duration: 0 } : { duration: 0.45, ease: PRECISION_EASE }}
                    stroke="var(--violet)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>

                <p className="font-mono text-[10.5px] text-[var(--text-muted)] border-t border-[var(--border)]/75 pt-3">
                  {activePriority.note}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={priority}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: PRECISION_EASE }}
                  className="space-y-3"
                >
                  <span className="font-mono text-xs text-[var(--violet)]">
                    {activePriority.index} · {activePriority.label}
                  </span>
                  <h3 className="font-display font-semibold text-xl sm:text-2xl text-[var(--text)] leading-snug">
                    {activePriority.heading}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[var(--text-2)] leading-relaxed max-w-[60ch]">
                    {activePriority.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Postura arquitectónica abierta con divisores limpios */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)] border-t border-b border-[var(--border)]">
            {pillars.map((pillar) => (
              <div key={pillar.id} className="py-6 md:px-6 md:first:pl-0 md:last:pr-0 space-y-2.5">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--violet)]">
                  {pillar.icon}
                  <span>NEXO</span>
                </div>
                <h3 className="font-display font-medium text-base text-[var(--text)]">{pillar.title}</h3>
                <p className="text-sm text-[var(--text-2)] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <ProjectRoadmapAndJournal
        project={nexo}
        essayRoute="/journal/nexo-por-que-aun-no-mostramos-pantallas"
        essayTitle={t(
          'NEXO: qué es y qué todavía no es',
          'NEXO: what it is and what it is not yet'
        )}
      />
    </div>
  );
}
