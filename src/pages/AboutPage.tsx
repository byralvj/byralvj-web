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
        'Cochabamba, Bolivia, es nuestro origen. Trabajar aquí mantiene cada decisión conectada con necesidades reales y una escala humana, sin limitar nuestra ambición internacional.',
        'Cochabamba, Bolivia is our origin. Working here keeps every decision grounded in real needs and human scale, without limiting our international ambition.'
      ),
    },
    {
      code: '02 · ETAPAS',
      title: t('Honestidad de etapa', 'Stage honesty'),
      body: t(
        'Diferenciamos con claridad lo que está en desarrollo (NEXO), lo que investigamos (BYLE) y lo que proyectamos como visión futura (BYOS).',
        'We clearly distinguish what is in development (NEXO), what we research (BYLE), and what we envision long term (BYOS).'
      ),
    },
    {
      code: '03 · PROPÓSITO',
      title: t('Tecnología y vida', 'Technology & life'),
      body: t(
        'La tecnología es un medio, no un fin. Evaluamos cada iniciativa por su contribución a las personas, los seres vivos y los ecosistemas.',
        'Technology is a means, not an end. We judge every initiative by its contribution to people, living beings, and ecosystems.'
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
        'Definición de la identidad y el propósito de ByralVJ: crear tecnología que amplíe posibilidades y contribuya al avance de la vida. BYRAL significa Build Your Reality. Advance Life.; VJ añade Vitality & Joy y homenajea a Vicente y Josefina.',
        'Defining ByralVJ’s identity and purpose: creating technology that expands possibilities and contributes to the advancement of life. BYRAL means Build Your Reality. Advance Life.; VJ adds Vitality & Joy and honors Vicente and Josefina.'
      ),
      detail: t(
        'El origen es Cochabamba, Bolivia. La ambición es global: construir una empresa tecnológica capaz de investigar, diseñar y desarrollar productos y soluciones propias.',
        'Our origin is Cochabamba, Bolivia. Our ambition is global: to build a technology company capable of researching, designing, and developing its own products and solutions.'
      ),
      image: '/src/assets/images/about_studio_architecture_1796571563495.avif',
      alt: t('ByralVJ en Cochabamba frente a la cordillera del Tunari al anochecer', 'ByralVJ in Cochabamba facing the Tunari mountains at twilight'),
      route: '/journal/por-que-construimos-desde-cochabamba',
      cta: t('Leer ensayo fundacional', 'Read foundational essay'),
    },
    {
      index: '02',
      phase: t('Construcción del ecosistema', 'Ecosystem in progress'),
      tag: 'NEXO & BYLE',
      status: 'research' as const,
      summary: t(
        'Desarrollo de NEXO como plataforma de conexión —Consumer y Business— junto a la investigación de BYLE sobre sintaxis, semántica y modelo de ejecución.',
        'Development of NEXO as a connection platform —Consumer and Business— alongside BYLE research into syntax, semantics, and execution model.'
      ),
      detail: t(
        'El Mapa Vivo y los entornos de NEXO se construyen por etapas. Los ejemplos de BYLE son ilustrativos y no se anuncian ventajas de rendimiento sin pruebas reproducibles.',
        'NEXO’s Mapa Vivo and environments are built in stages. BYLE examples are illustrative, and no performance advantages are claimed without reproducible benchmarks.'
      ),
      image: '/src/assets/images/journal_byle_cover_1795730338262.avif',
      alt: t('Composición estructural de bloques metálicos y retículas para BYLE', 'Structural composition of metallic blocks and precision lattices for BYLE'),
      route: '/ecosystem',
      cta: t('Explorar el ecosistema', 'Explore ecosystem'),
    },
    {
      index: '03',
      phase: t('Horizonte espacial y físico', 'Spatial & tactile horizon'),
      tag: 'BYOS',
      status: 'future' as const,
      summary: t(
        'Visión de largo plazo de un sistema operativo o entorno computacional propio, con espacios de trabajo, componentes combinables y objetos digitales con identidad, propiedades, permisos y acciones.',
        'Long-term vision for an operating system or computational environment of our own, with workspaces, combinable components, and digital objects carrying identity, properties, permissions, and actions.'
      ),
      detail: t(
        'BYOS no es un sistema terminado ni un producto disponible. Avanzará mediante investigación y prototipos verificables, con representaciones 2D, 2.5D y 3D cuando aporten utilidad.',
        'BYOS is not a finished system or an available product. It will advance through research and verifiable prototypes, using 2D, 2.5D, and 3D representations when they add utility.'
      ),
      image: '/src/assets/images/journal_byos_cover_1795730338815.avif',
      alt: t('Planos translúcidos y monolitos oscuros en equilibrio espacial para BYOS', 'Translucent glass planes and dark monoliths balanced for BYOS'),
      route: '/vision/byos',
      cta: t('Conocer la visión BYOS', 'Explore BYOS vision'),
    },
  ];

  const ethosContrast = [
    {
      topic: t('Personas y autonomía', 'People & autonomy'),
      weReject: t('Manipulación, diseño oscuro y recolección innecesaria de datos.', 'Manipulation, dark patterns, and unnecessary data collection.'),
      weBuild: t('Tecnología que ayuda a actuar, decidir, aprender y colaborar, con privacidad y control del usuario.', 'Technology that helps people act, decide, learn, and collaborate, with privacy and user control.'),
    },
    {
      topic: t('Vida y entorno', 'Life & environment'),
      weReject: t('Progreso que ignora sus efectos sobre las personas, los seres vivos y los ecosistemas.', 'Progress that ignores its effects on people, living beings, and ecosystems.'),
      weBuild: t('Una tecnología al servicio de la vida, evaluada por resultados que puedan demostrarse.', 'Technology in service of life, judged by results that can be demonstrated.'),
    },
    {
      topic: t('Honestidad de etapa', 'Stage honesty'),
      weReject: t('Presentar ideas, prototipos o visiones como productos terminados.', 'Presenting ideas, prototypes, or visions as finished products.'),
      weBuild: t('Comunicación clara entre desarrollo, investigación y visión.', 'Clear boundaries between development, research, and vision.'),
    },
    {
      topic: t('Evidencia y rigor', 'Evidence & rigor'),
      weReject: t('Afirmaciones sin pruebas, métricas inventadas y tendencias sin criterio.', 'Unproven claims, fabricated metrics, and trend-following without judgment.'),
      weBuild: t('Hipótesis identificadas como hipótesis, pruebas reproducibles y documentación abierta.', 'Hypotheses labeled as hypotheses, reproducible tests, and open documentation.'),
    },
  ];

  const principles = [
    {
      num: '01',
      title: t('Las personas como protagonistas', 'People as protagonists'),
      text: t('Los productos deben ayudar a las personas a actuar, decidir, aprender y colaborar, respetando su autonomía.', 'Products should help people act, decide, learn, and collaborate while respecting their autonomy.'),
    },
    {
      num: '02',
      title: t('La vida antes que la tecnología', 'Life before technology'),
      text: t('La tecnología es un medio; su desarrollo considera a las personas, los seres vivos y los ecosistemas.', 'Technology is a means; its development considers people, living beings, and ecosystems.'),
    },
    {
      num: '03',
      title: t('Ambición global, raíces propias', 'Global ambition, own roots'),
      text: t('Nacida en Bolivia. Construida para el mundo. Competimos y colaboramos internacionalmente con identidad propia.', 'Born in Bolivia. Built for the World. We compete and collaborate internationally with an identity of our own.'),
    },
    {
      num: '04',
      title: t('Evidencia antes que afirmaciones', 'Evidence before claims'),
      text: t('Las decisiones técnicas y de comunicación se apoyan en pruebas, experiencia verificable o hipótesis claramente señaladas.', 'Technical and communication decisions rest on tests, verifiable experience, or clearly labeled hypotheses.'),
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
                text={t('Sobre ByralVJ · Cochabamba, Bolivia', 'About ByralVJ · Cochabamba, Bolivia')}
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
                  'Tecnología nacida en Bolivia con vocación global y propósito humano.',
                  'Technology born in Bolivia with a global vocation and human purpose.'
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
              'ByralVJ es una empresa tecnológica e innovadora que investiga, diseña y desarrolla soluciones digitales propias. Su nombre expresa la filosofía BYRAL —Build Your Reality. Advance Life.— y VJ añade Vitality & Joy: vitalidad y alegría.',
              'ByralVJ is a technology and innovation company that researches, designs, and develops its own digital solutions. Its name expresses the BYRAL philosophy —Build Your Reality. Advance Life.— while VJ adds Vitality & Joy and honors Vicente and Josefina.'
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
              <span>{t('Ver etapas', 'View stages')}</span>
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
              {t('Cómo avanza ByralVJ sin fechas ficticias', 'How ByralVJ advances without fabricated milestones')}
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
                loading="lazy"
                decoding="async"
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
              'Cada elección técnica en ByralVJ responde a una ética explícita sobre lo que la tecnología le debe a las personas.',
              'Every technical choice inside ByralVJ reflects an explicit stance on what technology owes humanity.'
            )}
          </p>
        </div>

        <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          <div className="hidden md:grid grid-cols-12 gap-6 py-3 font-mono text-[11px] text-[var(--text-muted)]">
            <span className="col-span-3">{t('Criterio', 'Dimension')}</span>
            <span className="col-span-4">{t('Práctica que rechazamos', 'What we leave behind')}</span>
            <span className="col-span-5 text-[var(--violet)]">{t('Estándar ByralVJ', 'The ByralVJ standard')}</span>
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
