import { ArrowRight, Box } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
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
import { ECOSYSTEM_PROJECTS } from '../content/site';
import { useI18n } from '../lib/i18n';
import { useSound } from '../lib/sound';

const StealthWatchPrototype = lazy(() =>
  import('../components/ui/StealthWatchPrototype').then((m) => ({ default: m.StealthWatchPrototype }))
);

export function ByosPage() {
  const { t } = useI18n();
  const { playCue } = useSound();
  const [selected, setSelected] = useState<ByosObjectId>('files');

  const byos = ECOSYSTEM_PROJECTS[2];

  const details: Record<ByosObjectId, { title: string; role: string; desc: string }> = {
    files: {
      title: t('Objeto digital · Documentos y contexto', 'Digital object · Documents & context'),
      role: t('Identidad, propiedades y acciones', 'Identity, properties & actions'),
      desc: t(
        'Los objetos digitales pueden portar identidad, propiedades, permisos y acciones. BYOS explora cómo organizarlos en espacios de trabajo por contexto en lugar de depender solo de ventanas y listas aisladas.',
        'Digital objects can carry identity, properties, permissions, and actions. BYOS explores organizing them into workspaces by context instead of relying only on isolated windows and lists.'
      ),
    },
    comms: {
      title: t('Objeto digital · Comunicación', 'Digital object · Communication'),
      role: t('Personas y vínculos', 'People & relationships'),
      desc: t(
        'La comunicación entre personas forma parte del mismo entorno y contexto de trabajo, sin fragmentarse en múltiples aplicaciones desconectadas.',
        'Communication between people belongs to the same environment and working context, rather than being fragmented across disconnected apps.'
      ),
    },
    map: {
      title: t('Objeto digital · Territorio', 'Digital object · Territory'),
      role: t('Conexión físico-digital', 'Physical-digital connection'),
      desc: t(
        'Representaciones cartográficas en 2D, 2.5D o 3D —según su utilidad— conectan la actividad digital con lugares y contexto físico, en diálogo con la visión de NEXO.',
        'Cartographic representations in 2D, 2.5D, or 3D —as useful— connect digital activity with places and physical context, in dialogue with NEXO.'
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
              <ScrambleText text="BYOS · byos.byralvj.com" mode="scramble" trigger="mount" duration={360} />
            </span>
          </div>
          <h1 className="font-display font-semibold text-3xl sm:text-5xl leading-[1.06] text-balance">
            <ScrambleText
              text={t(
                'Un sistema operativo pensado alrededor de las personas y su contexto.',
                'An operating system designed around people and their context.'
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
              'BYOS es la visión de largo plazo de un sistema operativo o entorno computacional propio, con espacios de trabajo, componentes combinables y objetos digitales. No es un producto disponible.',
              'BYOS is the long-term vision for an operating system or computational environment of our own, with workspaces, combinable components, and digital objects. It is not an available product.'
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
                <span>{t('Exploración física-digital · Estudio 3D', 'Physical-digital exploration · 3D study')}</span>
              </div>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#F5F6FA] text-balance">
                {t('Cuando el cómputo se encuentra con la materia.', 'When computing meets matter.')}
              </h2>
              <p className="text-sm text-[#A2A8B8] leading-relaxed max-w-[54ch]">
                {t(
                  'BYOS también explora la conexión entre lo físico y lo digital, incluyendo hardware, sensores e interfaces materiales. Esta pieza es un estudio visual y no representa un producto terminado.',
                  'BYOS also explores the connection between physical and digital, including hardware, sensors, and material interfaces. This piece is a visual study and does not represent a finished product.'
                )}
              </p>
            </div>

            <div className="md:col-span-5 flex flex-col items-center justify-center py-2">
              <Suspense fallback={<div aria-hidden="true" className="w-full min-h-[320px] rounded-[18px] byral-surface" />}>
                <StealthWatchPrototype />
              </Suspense>
            </div>
          </div>
        </section>
      </Reveal>

      <ProjectRoadmapAndJournal
        project={byos}
        essayRoute="/journal/byos-sistema-operativo-sin-apps"
        essayTitle={t(
          'BYOS: ¿qué viene después de las ventanas y aplicaciones aisladas?',
          'BYOS: what comes after isolated apps and overlapping windows?'
        )}
      />
    </div>
  );
}
