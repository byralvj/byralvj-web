import { ArrowRight, Cpu } from 'lucide-react';
import { useState } from 'react';
import {
  ProjectHeroGallery,
  ProjectRoadmapAndJournal,
  ProjectSubsiteNav,
} from '../components/ecosystem/ProjectSubsiteChrome';
import { ByleMockup } from '../components/mockups/ByleMockup';
import { Button } from '../components/ui/Button';
import { CodeBlock, CodeTokenLine } from '../components/ui/CodeBlock';
import { Breadcrumbs } from '../components/ui/Primitives';
import { Reveal } from '../components/ui/Reveal';
import { ScrambleText } from '../components/ui/ScrambleText';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { StatusBadge } from '../components/ui/StatusBadge';
import { ECOSYSTEM_PROJECTS } from '../content/site';
import { useI18n } from '../lib/i18n';
import { useSound } from '../lib/sound';

type ByleSnippetKey = 'memory' | 'channel' | 'layout';

const BYLE_SNIPPETS: Record<
  ByleSnippetKey,
  {
    filename: string;
    labelEs: string;
    labelEn: string;
    lines: CodeTokenLine[];
    raw: string;
  }
> = {
  memory: {
    filename: 'concepto_memoria.byle',
    labelEs: 'Regiones explícitas · No definitivo',
    labelEn: 'Explicit regions · Non-final',
    lines: [
      { tokens: [{ text: '-- Pseudo-código ilustrativo (sintaxis y semántica en investigación)', tone: 'comment' }] },
      { tokens: [{ text: 'modelo ', tone: 'keyword' }, { text: 'MemoriaExplicita ', tone: 'type' }, { text: '{', tone: 'plain' }] },
      { tokens: [{ text: '  propiedad ', tone: 'keyword' }, { text: 'unica ', tone: 'accent' }, { text: 'sin recolector oculto', tone: 'plain' }] },
      { tokens: [{ text: '  alcance ', tone: 'keyword' }, { text: 'determinista ', tone: 'accent' }, { text: 'por bloque léxico', tone: 'plain' }] },
      { tokens: [{ text: '}', tone: 'plain' }] },
      { tokens: [] },
      { tokens: [{ text: 'flujo ', tone: 'keyword' }, { text: 'compilar_modulo', tone: 'type' }, { text: '(origen: ', tone: 'plain' }, { text: 'Fuente', tone: 'type' }, { text: ') -> ', tone: 'plain' }, { text: 'Resultado {', tone: 'type' }] },
      { tokens: [{ text: '  verificar ', tone: 'keyword' }, { text: 'limites_memoria(origen)', tone: 'accent' }] },
      { tokens: [{ text: '  emitir ', tone: 'keyword' }, { text: 'representacion_plana(origen)', tone: 'plain' }] },
      { tokens: [{ text: '}', tone: 'plain' }] },
    ],
    raw: `-- Pseudo-código ilustrativo (sintaxis y semántica en investigación)
modelo MemoriaExplicita {
  propiedad unica sin recolector oculto
  alcance determinista por bloque léxico
}

flujo compilar_modulo(origen: Fuente) -> Resultado {
  verificar limites_memoria(origen)
  emitir representacion_plana(origen)
}`,
  },
  channel: {
    filename: 'canal_determinista.byle',
    labelEs: 'Concurrencia acotada · Ilustrativo',
    labelEn: 'Bounded concurrency · Illustrative',
    lines: [
      { tokens: [{ text: '-- Canales con capacidad estática conocida en compilación', tone: 'comment' }] },
      { tokens: [{ text: 'canal ', tone: 'keyword' }, { text: 'Mensajes', tone: 'type' }, { text: '(limite: 64) -> ', tone: 'plain' }, { text: 'EntregaOrdenada', tone: 'type' }] },
      { tokens: [] },
      { tokens: [{ text: 'tarea ', tone: 'keyword' }, { text: 'procesar_en_region', tone: 'type' }, { text: '(entrada: ', tone: 'plain' }, { text: 'Mensajes', tone: 'type' }, { text: ', arena: &mut ', tone: 'plain' }, { text: 'Arena', tone: 'type' }, { text: ') {', tone: 'plain' }] },
      { tokens: [{ text: '  esperar ', tone: 'keyword' }, { text: 'paquete <- ', tone: 'plain' }, { text: 'entrada.siguiente()', tone: 'accent' }] },
      { tokens: [{ text: '  validar ', tone: 'keyword' }, { text: 'paquete.integridad', tone: 'accent' }] },
      { tokens: [{ text: '  emitir ', tone: 'keyword' }, { text: 'arena.registrar(paquete)', tone: 'plain' }] },
      { tokens: [{ text: '}', tone: 'plain' }] },
    ],
    raw: `-- Canales con capacidad estática conocida en compilación
canal Mensajes(limite: 64) -> EntregaOrdenada

tarea procesar_en_region(entrada: Mensajes, arena: &mut Arena) {
  esperar paquete <- entrada.siguiente()
  validar paquete.integridad
  emitir arena.registrar(paquete)
}`,
  },
  layout: {
    filename: 'alineacion_cache.byle',
    labelEs: 'Trazado en silicio · Ilustrativo',
    labelEn: 'Silicon layout · Illustrative',
    lines: [
      { tokens: [{ text: '-- Disposición explícita para localidad de caché L1/L2', tone: 'comment' }] },
      { tokens: [{ text: 'estructura ', tone: 'keyword' }, { text: 'LoteNodos ', tone: 'type' }, { text: '@alinear(64) {', tone: 'accent' }] },
      { tokens: [{ text: '  posiciones: ', tone: 'plain' }, { text: '[Vec3; 32]', tone: 'type' }] },
      { tokens: [{ text: '  mascaras:   ', tone: 'plain' }, { text: '[u32; 32]', tone: 'type' }] },
      { tokens: [{ text: '}', tone: 'plain' }] },
      { tokens: [] },
      { tokens: [{ text: 'fn ', tone: 'keyword' }, { text: 'compactar_lote', tone: 'type' }, { text: '(lote: &mut ', tone: 'plain' }, { text: 'LoteNodos', tone: 'type' }, { text: ') {', tone: 'plain' }] },
      { tokens: [{ text: '  recorrer ', tone: 'keyword' }, { text: 'bloque ', tone: 'accent' }, { text: 'en lote.posiciones => actualizar(bloque)', tone: 'plain' }] },
      { tokens: [{ text: '}', tone: 'plain' }] },
    ],
    raw: `-- Disposición explícita para localidad de caché L1/L2
estructura LoteNodos @alinear(64) {
  posiciones: [Vec3; 32]
  mascaras:   [u32; 32]
}

fn compactar_lote(lote: &mut LoteNodos) {
  recorrer bloque en lote.posiciones => actualizar(bloque)
}`,
  },
};

export function BylePage() {
  const { t } = useI18n();
  const { playCue } = useSound();
  const [snippetKey, setSnippetKey] = useState<ByleSnippetKey>('memory');

  const byle = ECOSYSTEM_PROJECTS[1];
  const activeSnippet = BYLE_SNIPPETS[snippetKey];

  const layers = [
    {
      num: '01',
      title: t('Hardware y memoria física', 'Hardware & physical memory'),
      desc: t(
        'Alineación de datos, localidad de caché y comportamiento predecible sin ocultamiento innecesario.',
        'Data alignment, cache locality, and predictable behavior without opaque overhead.'
      ),
    },
    {
      num: '02',
      title: t('Capa semántica de byle', 'byle semantic layer'),
      desc: t(
        'Reglas explícitas de propiedad y regiones de memoria pensadas para leerse con claridad.',
        'Explicit ownership rules and memory regions designed for human readability.'
      ),
    },
    {
      num: '03',
      title: t('Sistemas y plataformas', 'Systems & platforms'),
      desc: t(
        'Base futura para motores eficientes, herramientas locales y componentes críticos de bajo consumo.',
        'Future foundation for efficient engines, local tools, and low-footprint systems.'
      ),
    },
  ];

  return (
    <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <Breadcrumbs />
      <ProjectSubsiteNav activeId="byle" />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[var(--border)]">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[var(--violet)]">
              <ScrambleText text="byle · byle-lang.org" mode="scramble" trigger="mount" duration={360} />
            </span>
            <StatusBadge status="research" />
          </div>
          <h1 className="font-display font-semibold text-3xl sm:text-5xl leading-[1.06] text-balance">
            <ScrambleText
              text={t(
                'Pensar el bajo nivel con claridad estructural y respeto por los recursos.',
                'Thinking about low-level systems with structural clarity and respect for resources.'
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
              'Línea de investigación en compilación, modelos de memoria explícitos y ergonomía para sistemas duraderos.',
              'Research track focused on compilation, explicit memory models, and ergonomics for enduring software.'
            )}
          </p>
          <Button variant="primary" size="md" to="/contact?topic=byle">
            <span>{t('Conversar sobre byle', 'Discuss byle research')}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      <ProjectHeroGallery project={byle} />

      {/* Conceptual Editor + Switchable Illustrative Code */}
      <section className="py-12 sm:py-14 border-b border-[var(--border)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[var(--violet)]">
              {t('Laboratorio sintáctico · Regiones explícitas', 'Syntax lab · Explicit regions')}
            </p>
            <h2 className="font-display font-semibold text-2xl text-[var(--text)]">
              {t('Semántica legible y trazado en arena', 'Readable semantics & arena memory layout')}
            </h2>
          </div>

          <div role="tablist" aria-label={t('Ejemplos de byle', 'byle snippets')} className="flex flex-wrap gap-1.5">
            {(
              [
                { key: 'memory', label: t('01 Memoria', '01 Memory') },
                { key: 'channel', label: t('02 Canal', '02 Channel') },
                { key: 'layout', label: t('03 Caché', '03 Cache') },
              ] as const
            ).map((item) => {
              const selected = snippetKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    playCue('tap');
                    setSnippetKey(item.key);
                  }}
                  className={`px-3 py-1.5 rounded-[8px] font-mono text-[11px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selected
                      ? 'border-[var(--violet)] bg-[var(--violet)]/12 text-[var(--violet)] font-medium'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <ScrollReveal className="lg:col-span-6" scaleRange={[0.96, 1]} opacityRange={[0.5, 1]}>
            <ByleMockup />
          </ScrollReveal>
          <ScrollReveal className="lg:col-span-6" scaleRange={[0.96, 1]} opacityRange={[0.5, 1]} yRange={[20, 0]}>
            <CodeBlock
              filename={activeSnippet.filename}
              label={t(activeSnippet.labelEs, activeSnippet.labelEn)}
              lines={activeSnippet.lines}
              rawCode={activeSnippet.raw}
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Conceptual Architecture Layers */}
      <Reveal y={14}>
        <section className="py-12 sm:py-14 border-b border-[var(--border)] space-y-8">
          <div className="space-y-1.5">
            <p className="font-mono text-xs text-[var(--violet)]">
              {t('Esquema conceptual', 'Conceptual schema')}
            </p>
            <h2 className="font-display font-semibold text-2xl text-[var(--text)]">
              {t('Por qué estudiar un lenguaje propio.', 'Why study a systems language.')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)] border-t border-b border-[var(--border)]">
            {layers.map((layer) => (
              <div key={layer.num} className="py-6 md:px-6 md:first:pl-0 md:last:pr-0 space-y-2.5">
                <div className="flex items-center justify-between font-mono text-xs text-[var(--violet)] tabular-nums">
                  <span>{layer.num}</span>
                  <Cpu className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                </div>
                <h3 className="font-display font-medium text-lg text-[var(--text)]">{layer.title}</h3>
                <p className="text-sm text-[var(--text-2)] leading-relaxed">{layer.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-xs font-mono text-[var(--text-muted)]">
            {t(
              'Nota: byle no cuenta aún con compilador público ni métricas externas; los ejemplos son puramente ilustrativos de la dirección de diseño.',
              'Note: byle does not yet ship a public compiler or external benchmarks; code samples purely illustrate current design directions.'
            )}
          </p>
        </section>
      </Reveal>

      <ProjectRoadmapAndJournal
        project={byle}
        essayRoute="/journal/byle-lenguaje-de-bajo-nivel"
        essayTitle={t(
          'Hacia byle: repensar el bajo nivel con claridad humana',
          'Toward byle: rethinking low-level code with human clarity'
        )}
      />
    </div>
  );
}
