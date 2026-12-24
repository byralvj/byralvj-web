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
    filename: 'exploracion_sintaxis.byle',
    labelEs: 'Exploración de sintaxis · No definitivo',
    labelEn: 'Syntax exploration · Non-final',
    lines: [
      { tokens: [{ text: '-- Pseudo-código ilustrativo (sintaxis y semántica en investigación)', tone: 'comment' }] },
      { tokens: [{ text: 'modelo ', tone: 'keyword' }, { text: 'Modulo ', tone: 'type' }, { text: '{', tone: 'plain' }] },
      { tokens: [{ text: '  entrada ', tone: 'keyword' }, { text: 'fuente ', tone: 'accent' }, { text: 'como texto', tone: 'plain' }] },
      { tokens: [{ text: '  salida ', tone: 'keyword' }, { text: 'resultado ', tone: 'accent' }, { text: 'verificable', tone: 'plain' }] },
      { tokens: [{ text: '}', tone: 'plain' }] },
      { tokens: [] },
      { tokens: [{ text: 'flujo ', tone: 'keyword' }, { text: 'analizar_modulo', tone: 'type' }, { text: '(origen: ', tone: 'plain' }, { text: 'Fuente', tone: 'type' }, { text: ') -> ', tone: 'plain' }, { text: 'Resultado {', tone: 'type' }] },
      { tokens: [{ text: '  revisar ', tone: 'keyword' }, { text: 'estructura(origen)', tone: 'accent' }] },
      { tokens: [{ text: '  describir ', tone: 'keyword' }, { text: 'intencion(origen)', tone: 'plain' }] },
      { tokens: [{ text: '}', tone: 'plain' }] },
    ],
    raw: `-- Pseudo-código ilustrativo (sintaxis y semántica en investigación)
modelo Modulo {
  entrada fuente como texto
  salida resultado verificable
}

flujo analizar_modulo(origen: Fuente) -> Resultado {
  revisar estructura(origen)
  describir intencion(origen)
}`,
  },
  channel: {
    filename: 'modelo_ejecucion.byle',
    labelEs: 'Modelo de ejecución · Ilustrativo',
    labelEn: 'Execution model · Illustrative',
    lines: [
      { tokens: [{ text: '-- Diseño exploratorio de tareas y canales de comunicación', tone: 'comment' }] },
      { tokens: [{ text: 'canal ', tone: 'keyword' }, { text: 'Mensajes', tone: 'type' }, { text: '(limite: 64) -> ', tone: 'plain' }, { text: 'Flujo', tone: 'type' }] },
      { tokens: [] },
      { tokens: [{ text: 'tarea ', tone: 'keyword' }, { text: 'procesar_lote', tone: 'type' }, { text: '(entrada: ', tone: 'plain' }, { text: 'Mensajes', tone: 'type' }, { text: ') {', tone: 'plain' }] },
      { tokens: [{ text: '  esperar ', tone: 'keyword' }, { text: 'paquete <- ', tone: 'plain' }, { text: 'entrada.siguiente()', tone: 'accent' }] },
      { tokens: [{ text: '  validar ', tone: 'keyword' }, { text: 'paquete.integridad', tone: 'accent' }] },
      { tokens: [{ text: '  registrar ', tone: 'keyword' }, { text: 'resultado(paquete)', tone: 'plain' }] },
      { tokens: [{ text: '}', tone: 'plain' }] },
    ],
    raw: `-- Diseño exploratorio de tareas y canales de comunicación
canal Mensajes(limite: 64) -> Flujo

tarea procesar_lote(entrada: Mensajes) {
  esperar paquete <- entrada.siguiente()
  validar paquete.integridad
  registrar resultado(paquete)
}`,
  },
  layout: {
    filename: 'herramientas.byle',
    labelEs: 'Herramientas · Ilustrativo',
    labelEn: 'Tooling · Illustrative',
    lines: [
      { tokens: [{ text: '-- Boceto de estructura de datos y recorrido de objetos', tone: 'comment' }] },
      { tokens: [{ text: 'estructura ', tone: 'keyword' }, { text: 'LoteNodos ', tone: 'type' }, { text: '{', tone: 'plain' }] },
      { tokens: [{ text: '  posiciones: ', tone: 'plain' }, { text: '[Vec3; 32]', tone: 'type' }] },
      { tokens: [{ text: '  mascaras:   ', tone: 'plain' }, { text: '[u32; 32]', tone: 'type' }] },
      { tokens: [{ text: '}', tone: 'plain' }] },
      { tokens: [] },
      { tokens: [{ text: 'fn ', tone: 'keyword' }, { text: 'actualizar_lote', tone: 'type' }, { text: '(lote: ', tone: 'plain' }, { text: 'LoteNodos', tone: 'type' }, { text: ') {', tone: 'plain' }] },
      { tokens: [{ text: '  recorrer ', tone: 'keyword' }, { text: 'bloque ', tone: 'accent' }, { text: 'en lote.posiciones => actualizar(bloque)', tone: 'plain' }] },
      { tokens: [{ text: '}', tone: 'plain' }] },
    ],
    raw: `-- Boceto de estructura de datos y recorrido de objetos
estructura LoteNodos {
  posiciones: [Vec3; 32]
  mascaras:   [u32; 32]
}

fn actualizar_lote(lote: LoteNodos) {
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
      title: t('Sintaxis y semántica', 'Syntax & semantics'),
      desc: t(
        'Exploración de cómo expresar instrucciones con claridad, consistencia y reglas comprensibles.',
        'Exploring how to express instructions with clarity, consistency, and understandable rules.'
      ),
    },
    {
      num: '02',
      title: t('Modelo de ejecución', 'Execution model'),
      desc: t(
        'Estudio de alternativas de ejecución, gestión de recursos y comportamiento del programa.',
        'Studying execution alternatives, resource management, and program behavior.'
      ),
    },
    {
      num: '03',
      title: t('Compiladores y herramientas', 'Compilers & tooling'),
      desc: t(
        'Exploración de analizadores, traductores, entornos y utilidades que apoyen el desarrollo y la verificación.',
        'Exploring analyzers, translators, environments, and utilities that support development and verification.'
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
              <ScrambleText text="BYLE · byle-lang.org" mode="scramble" trigger="mount" duration={360} />
            </span>
            <StatusBadge status="research" />
          </div>
          <h1 className="font-display font-semibold text-3xl sm:text-5xl leading-[1.06] text-balance">
            <ScrambleText
              text={t(
                'Explorar un lenguaje de programación propio, desde sus fundamentos.',
                'Exploring a programming language of our own, from first principles.'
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
              'Iniciativa de investigación y construcción que estudia sintaxis, semántica, modelo de ejecución, compiladores y herramientas. Aún no existe un compilador ni una especificación pública.',
              'A research and build initiative studying syntax, semantics, execution model, compilers, and tooling. There is no public compiler or specification yet.'
            )}
          </p>
          <Button variant="primary" size="md" to="/contact?topic=byle">
            <span>{t('Conversar sobre BYLE', 'Discuss BYLE research')}</span>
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
              {t('Laboratorio de sintaxis · Ejemplos ilustrativos', 'Syntax lab · Illustrative examples')}
            </p>
            <h2 className="font-display font-semibold text-2xl text-[var(--text)]">
              {t('Exploración de sintaxis, ejecución y herramientas', 'Exploring syntax, execution & tooling')}
            </h2>
          </div>

          <div role="tablist" aria-label={t('Ejemplos de BYLE', 'BYLE snippets')} className="flex flex-wrap gap-1.5">
            {(
              [
                { key: 'memory', label: t('01 Sintaxis', '01 Syntax') },
                { key: 'channel', label: t('02 Ejecución', '02 Execution') },
                { key: 'layout', label: t('03 Herramientas', '03 Tooling') },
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
              {t('Por qué estudiar un lenguaje propio.', 'Why explore a language of our own.')}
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
              'Nota: BYLE no cuenta aún con compilador público ni especificación definitiva, y no se anuncian ventajas de rendimiento, seguridad o eficiencia sin pruebas reproducibles; los ejemplos son ilustrativos.',
              'Note: BYLE does not yet ship a public compiler or final specification, and no performance, safety, or efficiency advantages are claimed without reproducible benchmarks; examples are illustrative.'
            )}
          </p>
        </section>
      </Reveal>

      <ProjectRoadmapAndJournal
        project={byle}
        essayRoute="/journal/byle-lenguaje-de-bajo-nivel"
        essayTitle={t(
          'BYLE: explorar un lenguaje de programación propio',
          'BYLE: exploring a programming language of our own'
        )}
      />
    </div>
  );
}
