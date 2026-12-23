import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Layers } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { AboutHeroVisualStage } from '../components/ui/AboutHeroVisualStage';
import { AndeanHorizonBlueprint2D } from '../components/ui/ArchitecturalSvgObjects';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/ui/Primitives';
import { DEFAULT_VIEWPORT, PRECISION_EASE, Reveal } from '../components/ui/Reveal';
import { ScrambleText } from '../components/ui/ScrambleText';
import { SecretBandTrigger } from '../components/ui/SecretBandTrigger';
import { StatusBadge } from '../components/ui/StatusBadge';
import { useI18n } from '../lib/i18n';
import { Link } from '../lib/router';
import { useSound } from '../lib/sound';

export function AboutPage() {
  const { t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const pillarsContext = [
    {
      code: '01 · ORIGEN',
      title: t('Raíz en Cochabamba', 'Rooted in Cochabamba'),
      body: t(
        'Trabajar frente al Tunari nos aleja de la prisa artificial y mantiene cada decisión técnica conectada con la vida cotidiana real.',
        'Working facing the Tunari range keeps us clear of artificial hype and grounded in everyday human realities.'
      ),
    },
    {
      code: '02 · RITMO',
      title: t('Maduración honesta', 'Honest pacing'),
      body: t(
        'Diferenciamos sin ambigüedades lo que está en construcción (NEXO), lo que investigamos (byle) y lo que proyectamos (BYOS).',
        'We distinguish clearly between active engineering (NEXO), foundational R&D (byle), and long-term vision (BYOS).'
      ),
    },
    {
      code: '03 · MATERIA',
      title: t('Software y forma física', 'Software & tactile form'),
      body: t(
        'Pensamos la interacción más allá de la pantalla tradicional: ergonomía serena, bajo consumo y respeto por los sentidos.',
        'We explore interaction beyond conventional screens: calm ergonomics, low footprint, and respect for human senses.'
      ),
    },
  ];

  const stages = [
    {
      index: '01',
      phase: t('Origen en Cochabamba', 'Origin in Cochabamba'),
      tag: t('Fundación y propósito', 'Foundation & purpose'),
      status: 'development' as const,
      summary: t(
        'Definición del criterio central de byral: diseñar tecnología que cuide a las personas, a los seres vivos y al entorno natural, superando la lógica de extracción de atención.',
        'Establishing byral’s core judgment: building technology that respects people, living beings, and our natural world rather than extracting attention.'
      ),
      detail: t(
        'Trabajar desde el valle de Cochabamba frente a la cordillera del Tunari mantiene cada proyecto anclado en necesidades reales y escala humana.',
        'Working from the Cochabamba valley facing the Tunari range keeps every initiative grounded in real human scale and local context.'
      ),
      image: '/src/assets/images/about_studio_architecture_1796571563495.jpg',
      alt: t('Estudio byral frente a la cordillera del Tunari al anochecer', 'byral studio facing the Tunari mountains at twilight'),
      route: '/journal/por-que-construimos-desde-cochabamba',
      cta: t('Leer ensayo fundacional', 'Read foundational essay'),
    },
    {
      index: '02',
      phase: t('Construcción del ecosistema', 'Ecosystem in progress'),
      tag: t('NEXO & byle', 'NEXO & byle'),
      status: 'research' as const,
      summary: t(
        'Desarrollo silencioso de NEXO junto a la investigación temprana de byle, un lenguaje de bajo nivel pensado para reducir complejidad accidental y desperdicio energético.',
        'Quiet active engineering on NEXO alongside foundational research for byle, a low-level language exploring low waste and predictable control.'
      ),
      detail: t(
        'Evitamos publicar maquetas artificiales o fechas inventadas. Compartimos el propósito arquitectónico mientras maduramos sus cimientos.',
        'We refuse to publish fake screenshots or invented launch dates, sharing architectural purpose while maturing core foundations.'
      ),
      image: '/src/assets/images/journal_byle_cover_1795730338262.jpg',
      alt: t('Estudio estructural de bloques metálicos y retículas para byle', 'Structural study of metallic blocks and precision lattices for byle'),
      route: '/ecosystem',
      cta: t('Explorar el ecosistema', 'Explore ecosystem'),
    },
    {
      index: '03',
      phase: t('Horizonte espacial y físico', 'Spatial & tactile horizon'),
      tag: 'BYOS',
      status: 'future' as const,
      summary: t(
        'Exploración conceptual de largo plazo sobre entornos operativos articulados alrededor de objetos tridimensionales funcionales y continuidad real entre tareas.',
        'Long-term conceptual exploration toward operating environments organized around purposeful 3D spatial objects and seamless task continuity.'
      ),
      detail: t(
        'Aunque BYOS es una visión futura y no un producto en venta, orienta hoy nuestra exigencia visual, ergonómica y espacial en todo el estudio.',
        'Although BYOS is a future vision rather than an announced product, it guides our ergonomic, visual, and spatial craft today.'
      ),
      image: '/src/assets/images/journal_byos_cover_1795730338815.jpg',
      alt: t('Planos translúcidos y monolitos oscuros en equilibrio espacial para BYOS', 'Translucent glass planes and dark monoliths balanced for BYOS'),
      route: '/vision/byos',
      cta: t('Conocer la visión BYOS', 'Explore BYOS vision'),
    },
  ];

  const ethosContrast = [
    {
      topic: t('Atención humana', 'Human attention'),
      weReject: t('Notificaciones urgentes, bucles de adicción y diseño oscuro.', 'Urgency traps, addictive loops, and dark patterns.'),
      weBuild: t('Interfaces serenas, legibles y respetuosas con el tiempo.', 'Calm, legible interfaces that respect personal pace.'),
    },
    {
      topic: t('Eficiencia y planeta', 'Efficiency & planet'),
      weReject: t('Software pesado que vuelve obsoleto hardware funcional.', 'Bloated bundles making capable hardware feel obsolete.'),
      weBuild: t('Arquitectura ligera y estudio de bajo nivel en byle.', 'Lean execution and low-level efficiency research via byle.'),
    },
    {
      topic: t('Honestidad de etapa', 'Stage honesty'),
      weReject: t('Hype comercial, métricas inventadas y promesas infladas.', 'Commercial hype, fabricated telemetry, and inflated claims.'),
      weBuild: t('Comunicación clara entre desarrollo, investigación y visión.', 'Clear boundaries between active build, research, and vision.'),
    },
    {
      topic: t('Criterio artesanal', 'Craft precision'),
      weReject: t('Plantillas genéricas y capas acumuladas sin propósito.', 'Generic templates and layers stacked without purpose.'),
      weBuild: t('Tipografía, jerarquía espacial y código cuidados al detalle.', 'Typography, spatial hierarchy, and deliberate architecture.'),
    },
  ];

  const principles = [
    {
      num: '01',
      title: t('Las personas primero', 'People first'),
      text: t('Cada producto se mide por su utilidad real en la vida cotidiana, no por métricas artificiales de retención.', 'Every product is judged by daily usefulness, not artificial engagement metrics.'),
    },
    {
      num: '02',
      title: t('Seres vivos y planeta', 'Living beings & planet'),
      text: t('Software eficiente, liviano y duradero reduce consumo innecesario y respeta la realidad material del mundo.', 'Efficient, lightweight, enduring software reduces waste and respects the physical world.'),
    },
    {
      num: '03',
      title: t('Raíz local, rigor global', 'Local roots, global rigor'),
      text: t('Construir desde Cochabamba nos conecta con necesidades cotidianas reales sin renunciar al máximo estándar internacional.', 'Building from Cochabamba keeps work grounded in everyday reality while matching international standards.'),
    },
    {
      num: '04',
      title: t('Precisión silenciosa', 'Quiet precision'),
      text: t('Desde la tipografía hasta los fundamentos de memoria, cada trazo cumple una función clara y verificable.', 'From typography to memory models, every decision serves a clear, verifiable role.'),
    },
  ];

  const activeStage = stages[activeStageIdx];

  return (
    <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <Breadcrumbs />

      {/* Hero Renovado: Tesis Editorial (Izquierda) + Escenario Multi-Dispositivo & Carrusel Vivo (Derecha) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-[var(--border)] items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--violet)]">
              <ScrambleText
                text={t('Sobre byral · Cochabamba, Bolivia', 'About byral · Cochabamba, Bolivia')}
                mode="scramble"
                trigger="mount"
                duration={440}
              />
              <span className="text-[var(--border-strong)]" aria-hidden="true">/</span>
              <span className="text-[var(--text-muted)] tabular-nums">17°23′S</span>
            </div>

            <h1 className="font-display font-semibold text-3xl sm:text-5xl lg:text-[48px] leading-[1.05] tracking-[-0.032em] text-balance">
              <ScrambleText
                text={t(
                  'Tecnología construida desde Bolivia con vocación humana y criterio propio.',
                  'Technology built from Bolivia with human vocation and independent rigor.'
                )}
                mode="typewriter"
                trigger="mount"
                delay={40}
                duration={680}
                textClassName="byral-text-metallic"
              />
            </h1>
          </div>

          <p className="text-base text-[var(--text-body)] leading-relaxed max-w-[46ch]">
            {t(
              'byral nace con la convicción de que el software y los futuros dispositivos no deben competir por secuestrar la atención. Diseñamos herramientas serenas desde la cordillera del Tunari en tres frentes: NEXO, byle y BYOS.',
              'byral began with the conviction that software and future devices should never compete to capture attention. We build calm tools from Cochabamba across NEXO, byle, and BYOS.'
            )}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="md" to="/ecosystem">
              <span>{t('Explorar ecosistema', 'Explore ecosystem')}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => document.getElementById('about-trajectory')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span>{t('Ver trayectoria', 'Studio stages')}</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[var(--border)]/80">
            <div>
              <span className="font-mono text-lg sm:text-xl font-semibold text-[var(--text)] tabular-nums">03</span>
              <p className="font-mono text-[11px] text-[var(--text-muted)] mt-0.5">{t('Frentes activos', 'Active tracks')}</p>
            </div>
            <div>
              <span className="font-mono text-lg sm:text-xl font-semibold text-[var(--violet)] tabular-nums">2.570 m</span>
              <p className="font-mono text-[11px] text-[var(--text-muted)] mt-0.5">Cochabamba, BO</p>
            </div>
            <div>
              <span className="font-mono text-lg sm:text-xl font-semibold text-[var(--text)] tabular-nums">06</span>
              <p className="font-mono text-[11px] text-[var(--text-muted)] mt-0.5">{t('Escenas de estudio', 'Studio scenes')}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AboutHeroVisualStage />
        </div>
      </section>

      {/* Bloque 01: Raíz, Ritmo y Materia (Franja Arquitectónica 3 Columnas + Perfil Topográfico 2D) */}
      <Reveal className="py-14 border-b border-[var(--border)] space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
          {pillarsContext.map((item) => (
            <div key={item.code} className="py-5 md:py-0 md:px-7 first:md:pl-0 last:md:pr-0 space-y-2">
              <p className="font-mono text-[11px] text-[var(--violet)]">{item.code}</p>
              <h2 className="font-display font-medium text-lg text-[var(--text)]">{item.title}</h2>
              <p className="text-sm text-[var(--text-2)] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <AndeanHorizonBlueprint2D />
      </Reveal>

      {/* Bloque 02: Trayectoria Interactiva por Etapas Reales */}
      <section id="about-trajectory" className="py-16 border-b border-[var(--border)] space-y-8 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-xs text-[var(--violet)] inline-flex items-center gap-2">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('Trayectoria por etapas reales', 'Trajectory through honest stages')}</span>
            </p>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
              {t('Cómo evoluciona el estudio sin fechas ficticias', 'How the studio evolves without fabricated milestones')}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)] border border-[var(--border)] rounded-[12px] overflow-hidden bg-[var(--surface)]/60">
          {stages.map((st, idx) => {
            const active = activeStageIdx === idx;
            return (
              <button
                key={st.index}
                type="button"
                onClick={() => {
                  playCue('tap');
                  setActiveStageIdx(idx);
                }}
                onMouseEnter={() => playCue('hover')}
                className={`relative text-left p-5 transition-colors cursor-pointer ${
                  active ? 'bg-[var(--violet)]/[0.065]' : 'hover:bg-[var(--bg-elevated)]/65'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="about-stage-bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[var(--violet)]"
                  />
                )}
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className={`font-mono text-xs tabular-nums ${active ? 'text-[var(--violet)] font-medium' : 'text-[var(--text-muted)]'}`}>
                    {st.index}
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--text-muted)]">{st.tag}</span>
                </div>
                <h3 className={`font-display font-medium text-base ${active ? 'text-[var(--text)]' : 'text-[var(--text-2)]'}`}>
                  {st.phase}
                </h3>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.index}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: PRECISION_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2"
          >
            <div className="lg:col-span-5 relative aspect-[16/10] overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg-elevated)]">
              <img
                src={activeStage.image}
                alt={activeStage.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                <span className="font-mono text-[11px]">{activeStage.index} · {activeStage.tag}</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <StatusBadge status={activeStage.status} />
                <span className="font-mono text-xs text-[var(--text-muted)]">{activeStage.phase}</span>
              </div>
              <p className="font-display font-medium text-xl sm:text-2xl text-[var(--text)] leading-snug text-balance">
                {activeStage.summary}
              </p>
              <p className="text-sm text-[var(--text-2)] leading-relaxed max-w-[58ch]">
                {activeStage.detail}
              </p>
              <div className="pt-1">
                <Link
                  to={activeStage.route}
                  onClick={() => playCue('tap')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text)] hover:text-[var(--violet)] transition-colors"
                >
                  <span>{activeStage.cta}</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--violet)]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Bloque 03: Postura de Diseño e Ingeniería (Tabla de Contraste) */}
      <Reveal className="py-16 border-b border-[var(--border)] space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-2">
            <p className="font-mono text-xs text-[var(--violet)] inline-flex items-center gap-2">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('Postura de diseño e ingeniería', 'Design & engineering posture')}</span>
            </p>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
              {t('Lo que evitamos y lo que elegimos construir', 'What we refuse vs. what we deliberately build')}
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-[var(--text-2)]">
            {t(
              'Cada elección técnica en byral responde a una ética explícita sobre lo que la tecnología le debe a las personas.',
              'Every technical choice inside byral reflects an explicit stance on what technology owes humanity.'
            )}
          </p>
        </div>

        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          <div className="hidden md:grid grid-cols-12 gap-6 py-3 font-mono text-[11px] text-[var(--text-muted)]">
            <span className="col-span-3">{t('Criterio', 'Dimension')}</span>
            <span className="col-span-4">{t('Práctica que rechazamos', 'What we leave behind')}</span>
            <span className="col-span-5 text-[var(--violet)]">{t('Estándar byral', 'The byral standard')}</span>
          </div>

          {ethosContrast.map((row) => (
            <div
              key={row.topic}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-5 items-baseline hover:bg-[var(--violet)]/[0.025] transition-colors px-1"
            >
              <h3 className="md:col-span-3 font-display font-medium text-base text-[var(--text)]">
                {row.topic}
              </h3>
              <p className="md:col-span-4 text-sm text-[var(--text-muted)] leading-relaxed">
                {row.weReject}
              </p>
              <p className="md:col-span-5 text-sm text-[var(--text-body)] font-medium leading-relaxed">
                {row.weBuild}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Bloque 04: Cuatro Principios Rectores */}
      <section className="py-16 border-b border-[var(--border)] space-y-10">
        <div className="space-y-2">
          <p className="font-mono text-xs text-[var(--text-2)]">{t('Cuatro principios rectores', 'Four guiding principles')}</p>
          <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
            {t('Lo que sostiene cada decisión en el tiempo.', 'What anchors every decision over time.')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 border-t border-b border-[var(--border)]">
          {principles.map((p, idx) => (
            <motion.div
              key={p.num}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={DEFAULT_VIEWPORT}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: PRECISION_EASE }}
              className={`py-7 md:px-7 space-y-2 ${
                idx % 2 === 0 ? 'md:pl-0 md:border-r md:border-[var(--border)]' : 'md:pr-0'
              } ${idx < 2 ? 'md:border-b md:border-[var(--border)]' : ''}`}
            >
              <span className="font-mono text-xs text-[var(--violet)] tabular-nums">{p.num}</span>
              <h3 className="font-display font-medium text-lg text-[var(--text)]">{p.title}</h3>
              <p className="text-sm text-[var(--text-2)] leading-relaxed max-w-[48ch]">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bloque 05: Sorpresa discreta en reserva (Manilla negra en 3D) + Salida de Navegación */}
      <section className="pt-14 pb-4 space-y-10">
        <SecretBandTrigger variant="studio-peek" />

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3.5">
            <Button variant="primary" size="lg" to="/ecosystem">
              <span>{t('Explorar el ecosistema', 'Explore ecosystem')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button variant="secondary" size="lg" to="/technology">
              <span>{t('Arquitectura tecnológica', 'Technology architecture')}</span>
            </Button>
            <Button variant="ghost" size="lg" to="/contact">
              <span>{t('Conversar con nosotros', 'Contact us')}</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
