import { ArrowRight, Box } from 'lucide-react';
import { useState } from 'react';
import {
  ProjectHeroGallery,
  ProjectRoadmapAndJournal,
  ProjectSubsiteNav,
} from '../components/ecosystem/ProjectSubsiteChrome';
import { ByosObjectId, ByosSpatialMockup } from '../components/mockups/ByosSpatialMockup';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/ui/Primitives';
import { Reveal } from '../components/ui/Reveal';
import { ScrambleText } from '../components/ui/ScrambleText';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { StatusBadge } from '../components/ui/StatusBadge';
import { StealthWatchPrototype } from '../components/ui/StealthWatchPrototype';
import { ECOSYSTEM_PROJECTS } from '../content/site';
import { useI18n } from '../lib/i18n';
import { useSound } from '../lib/sound';

export function ByosPage() {
  const { t } = useI18n();
  const { playCue } = useSound();
  const [selected, setSelected] = useState<ByosObjectId>('files');

  const byos = ECOSYSTEM_PROJECTS[2];

  const details: Record<ByosObjectId, { title: string; role: string; desc: string }> = {
    files: {
      title: t('Objeto · Memoria y archivos', 'Object · Memory & files'),
      role: t('Continuidad espacial', 'Spatial continuity'),
      desc: t(
        'En lugar de carpetas anidadas en listas planas, los documentos y proyectos existen como volúmenes agrupados por contexto de trabajo y tiempo.',
        'Instead of nested flat directory trees, documents and projects exist as grouped volumes organized by context and time.'
      ),
    },
    comms: {
      title: t('Objeto · Vínculo humano', 'Object · Human link'),
      role: t('Presencia sin interrupción', 'Calm presence'),
      desc: t(
        'La comunicación se integra como un objeto sereno dentro del espacio compartido, evitando saltar entre cinco ventanas de mensajería.',
        'Communication lives as a calm object inside the shared space, avoiding constant switching across five messaging windows.'
      ),
    },
    map: {
      title: t('Objeto · Entorno y orientación', 'Object · Space & orientation'),
      role: t('Contexto geográfico', 'Geographic context'),
      desc: t(
        'Un objeto cartográfico tridimensional conecta las actividades digitales con el mundo físico, en sintonía con la visión de NEXO.',
        'A three-dimensional cartographic object connects digital activity with the physical world, aligned with NEXO.'
      ),
    },
  };

  const activeDetail = details[selected];

  return (
    <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <Breadcrumbs />
      <ProjectSubsiteNav activeId="byos" />

      {/* Permanent Future Vision Banner */}
      <div className="mb-8 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <StatusBadge status="future" />
          <span className="text-xs sm:text-sm text-[var(--text)]">
            {t(
              'Visión futura. No es un producto disponible ni un sistema operativo en distribución.',
              'Future vision. Not an available product or distributed operating system.'
            )}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-2)]">
          <ScrambleText text={t('Exploración conceptual', 'Conceptual exploration')} mode="scramble" trigger="mount" duration={450} />
        </span>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[var(--border)]">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[var(--violet)]">
              <ScrambleText text="BYOS · byos.byral.io" mode="scramble" trigger="mount" duration={360} />
            </span>
          </div>
          <h1 className="font-display font-semibold text-3xl sm:text-5xl leading-[1.06] text-balance">
            <ScrambleText
              text={t(
                'Imaginar un sistema operativo organizado por objetos con propósito.',
                'Imagining an operating system organized around purposeful spatial objects.'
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
              'BYOS explora cómo interactuar con información, personas y territorio en un espacio tridimensional sobrio, sin el ruido de decenas de aplicaciones aisladas.',
              'BYOS explores interacting with information, people, and geography in a calm spatial canvas without dozens of isolated apps.'
            )}
          </p>
          <Button variant="primary" size="md" to="/contact?topic=byos">
            <span>{t('Conversar sobre BYOS', 'Discuss BYOS vision')}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      <ProjectHeroGallery project={byos} />

      {/* Interactive 3D perspective stage + Inspector */}
      <section className="py-12 sm:py-14 border-b border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <ScrollReveal className="lg:col-span-7 min-h-[340px]" scaleRange={[0.96, 1]} opacityRange={[0.5, 1]}>
          <ByosSpatialMockup interactive selectedObject={selected} onSelectObject={setSelected} />
        </ScrollReveal>

        <div className="lg:col-span-5 byral-surface rounded-[12px] p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="font-mono text-xs text-[var(--violet)]">{activeDetail.role}</p>
            <h2 className="font-display font-semibold text-2xl text-[var(--text)]">{activeDetail.title}</h2>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">{activeDetail.desc}</p>

            <div className="pt-4 border-t border-[var(--border)] space-y-2">
              <p className="font-mono text-[11px] text-[var(--text-2)]">
                {t('Seleccionar objeto conceptual:', 'Select conceptual object:')}
              </p>
              <div className="flex flex-wrap gap-2">
                {(['files', 'comms', 'map'] as const).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      playCue('tap');
                      setSelected(id);
                    }}
                    className={`px-3 py-1.5 rounded-[6px] border font-mono text-xs cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      selected === id
                        ? 'bg-[var(--card)] border-[var(--violet)]/60 text-[var(--text)]'
                        : 'bg-[var(--surface-2)] border-[var(--border)] text-[var(--text-2)] hover:text-[var(--text)]'
                    }`}
                  >
                    {id === 'files' ? t('Memoria', 'Memory') : id === 'comms' ? t('Vínculo', 'Link') : t('Entorno', 'Space')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-[var(--text-2)]">
              {t('Degradación automática en movimiento reducido', 'Automatic static mode under reduced motion')}
            </span>
          </div>
        </div>
      </section>

      {/* Enigmatic 3D Hardware / Spatial Object Study (dedicated stage) */}
      <Reveal y={14}>
        <section className="py-12 sm:py-14 border-b border-[var(--border)]">
          <div className="rounded-[16px] border border-white/10 bg-[#08090C] text-[#F4F5F7] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[#A99DFF]">
                <Box className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('Pieza física en reserva · Estudio 3D', 'Physical artifact in reserve · 3D study')}</span>
              </div>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#F5F6FA] text-balance">
                {t('Cuando el hardware desaparece en la materia.', 'When hardware dissolves into quiet material.')}
              </h2>
              <p className="text-sm text-[#A2A8B8] leading-relaxed max-w-[54ch]">
                {t(
                  'Guardamos esta pieza tridimensional fuera de la portada para darle un espacio propio de contemplación. Pasa el cursor o toca el objeto para inspeccionar su estado sellado.',
                  'We placed this 3D study outside the main Hero to give it a quiet, dedicated space. Hover or tap the artifact to inspect its sealed state.'
                )}
              </p>
            </div>

            <div className="md:col-span-5 flex flex-col items-center justify-center py-2">
              <StealthWatchPrototype />
            </div>
          </div>
        </section>
      </Reveal>

      <ProjectRoadmapAndJournal
        project={byos}
        essayRoute="/journal/byos-sistema-operativo-sin-apps"
        essayTitle={t(
          'BYOS: ¿qué viene después de las aplicaciones y ventanas aisladas?',
          'BYOS: what comes after isolated apps and overlapping windows?'
        )}
      />
    </div>
  );
}
