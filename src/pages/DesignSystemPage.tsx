import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Accordion, Breadcrumbs, SegmentedTabs, Tooltip } from '../components/ui/Primitives';
import { StatusBadge } from '../components/ui/StatusBadge';
import { useI18n } from '../lib/i18n';
import { useTheme } from '../lib/theme';
import { useToast } from '../lib/toast';

export function DesignSystemPage() {
  const { t } = useI18n();
  const { isDark } = useTheme();
  const { showToast } = useToast();
  const [tab, setTab] = useState<'tokens' | 'controls'>('tokens');
  const [loadingDemo, setLoadingDemo] = useState(false);

  const tokens = [
    { name: '--bg', hex: isDark ? '#08090B' : '#F6F6F2', role: t('Fondo principal', 'Primary background') },
    { name: '--surface', hex: isDark ? '#101216' : '#FFFFFF', role: t('Superficies', 'Surfaces') },
    { name: '--card', hex: isDark ? '#191D24' : '#FFFFFF', role: t('Tarjetas', 'Cards') },
    { name: '--border', hex: isDark ? '#282D37' : '#DCDFE4', role: t('Bordes 1px', 'Hairline borders') },
    { name: '--text', hex: isDark ? '#F4F5F7' : '#111318', role: t('Texto principal', 'Primary text') },
    { name: '--text-2', hex: isDark ? '#979EAA' : '#525866', role: t('Texto secundario', 'Secondary text') },
    { name: '--violet', hex: isDark ? '#8C7CFF' : '#6246EA', role: t('Acento principal', 'Primary accent') },
    { name: '--violet-bright', hex: isDark ? '#A99DFF' : '#785FF7', role: t('Acento secundario / estados activos', 'Secondary accent / active states') },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12">
      <Breadcrumbs />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--border)]">
        <div>
          <p className="font-mono text-xs text-[var(--violet)] mb-2">
            /design · {isDark ? t('Modo Nocturno', 'Nocturnal Mode') : t('Modo Alabastro', 'Alabaster Mode')}
          </p>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl text-[var(--text)]">
            {t('Sistema de diseño de BYRALVJ', 'BYRALVJ Design System')}
          </h1>
        </div>
        <SegmentedTabs
          ariaLabel={t('Vista del catálogo', 'Catalog view')}
          value={tab}
          onChange={setTab}
          options={[
            { id: 'tokens', label: t('Tokens y estados', 'Tokens & states') },
            { id: 'controls', label: t('Controles interactivos', 'Interactive controls') },
          ]}
        />
      </div>

      {tab === 'tokens' ? (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="font-display font-medium text-xl text-[var(--text)]">{t('Paleta de color', 'Color tokens')}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {tokens.map((tok) => (
                <div key={tok.name} className="byral-surface rounded-[10px] p-3 space-y-2.5">
                  <div className="h-12 rounded-[6px] border border-[var(--border)]" style={{ backgroundColor: tok.hex }} />
                  <div className="font-mono text-xs text-[var(--text)]">{tok.name}</div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-2)]">
                    <span>{tok.hex}</span>
                    <span className="truncate ml-2">{tok.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display font-medium text-xl text-[var(--text)]">StatusBadge</h2>
            <div className="byral-surface rounded-[10px] p-6 flex flex-wrap items-center gap-4">
              <StatusBadge status="development" />
              <StatusBadge status="research" />
              <StatusBadge status="future" />
              <StatusBadge status="concept" />
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-10">
          <section className="space-y-4">
            <h2 className="font-display font-medium text-xl text-[var(--text)]">{t('Estados de botón', 'Button states')}</h2>
            <div className="byral-surface rounded-[10px] p-6 flex flex-wrap items-center gap-4">
              <Button variant="primary" onClick={() => showToast('Primary', t('Acción ejecutada', 'Action triggered'), 'success')}>
                Primary
              </Button>
              <Button variant="secondary" onClick={() => showToast('Secondary', t('Acción ejecutada', 'Action triggered'))}>
                Secondary
              </Button>
              <Button variant="subtle">Subtle</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="primary" disabled>Disabled</Button>
              <Button
                variant="secondary"
                loading={loadingDemo}
                onClick={() => {
                  setLoadingDemo(true);
                  window.setTimeout(() => setLoadingDemo(false), 1200);
                }}
              >
                {loadingDemo ? t('Cargando...', 'Loading...') : t('Probar loading', 'Trigger loading')}
              </Button>
              <Tooltip text={t('Tooltip accesible', 'Accessible tooltip')}>
                <Button variant="ghost" size="sm">Tooltip</Button>
              </Tooltip>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display font-medium text-xl text-[var(--text)]">Accordion</h2>
            <Accordion
              items={[
                {
                  id: 'd1',
                  question: t('¿Cómo manejamos los estados de foco?', 'How are focus states handled?'),
                  answer: t('Todos los controles usan un anillo visible en var(--focus-ring) con desplazamiento de 2px.', 'All interactive controls expose a 2px var(--focus-ring) focus-visible ring.'),
                },
                {
                  id: 'd2',
                  question: t('¿Qué radios de borde utilizamos?', 'Which border radii are used?'),
                  answer: t('Escala consistente de 6px, 10px y 14px sin cápsulas decorativas.', 'Consistent 6px, 10px, and 14px scale without decorative pills.'),
                },
              ]}
            />
          </section>
        </div>
      )}
    </div>
  );
}
