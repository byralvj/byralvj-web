import { ExternalLink, Layers, MapPin, Minus, Navigation, Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useSound } from '../../lib/sound';
import { useTheme } from '../../lib/theme';

/**
 * Configuración editable de ubicación del estudio ByralVJ:
 * Puedes actualizar estas coordenadas y dirección cuando definas la ubicación exacta.
 */
export const STUDIO_LOCATION_CONFIG = {
  /**
   * Cambia a `true` cuando exista un espacio físico abierto al público.
   * Mientras sea `false`, el sitio muestra un aviso de "próximamente" y
   * oculta el mapa, la dirección exacta y las indicaciones.
   */
  hasPhysicalStudio: false,
  city: 'Cochabamba, Bolivia',
  districtEs: 'Zona Norte · Av. América y Circunvalación',
  districtEn: 'Zona Norte · Av. América & Circunvalación',
  lat: -17.3728,
  lng: -66.1567,
  altitude: '2.570 m',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=-17.3728,-66.1567',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-17.3728,-66.1567',
  embedUrl: 'https://maps.google.com/maps?q=-17.3728,-66.1567&z=15&output=embed',
};

/**
 * Estado "próximamente" del estudio físico: se muestra en lugar del mapa
 * hasta que ByralVJ abra un espacio físico al público.
 */
function StudioLocationComingSoon() {
  const { t } = useI18n();

  return (
    <div className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)]">
      <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-inset)]/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-2)]">
          <MapPin className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
          <span>{t('Estudio físico · Próximamente', 'Physical studio · Coming soon')}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--violet)]/40 bg-[var(--violet)]/10 px-2.5 py-1 font-mono text-[10.5px] text-[var(--violet)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--violet)]" aria-hidden="true" />
          {t('Próximamente', 'Coming soon')}
        </span>
      </div>

      <div className="relative h-[260px] w-full overflow-hidden bg-[var(--bg-elevated)] flex items-center justify-center px-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 byral-dot-grid opacity-40"
          style={{
            maskImage: 'radial-gradient(ellipse 62% 70% at 50% 50%, black 10%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse 62% 70% at 50% 50%, black 10%, transparent 78%)',
          }}
        />
        <div className="relative max-w-sm text-center space-y-3">
          <span className="mx-auto flex items-center justify-center w-12 h-12 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--violet)] shadow-[0_12px_30px_-14px_rgba(98,70,234,0.55)]">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </span>
          <p className="font-display font-semibold text-lg text-[var(--text)] leading-snug">
            {t('Estamos preparando nuestro espacio físico.', 'We are preparing our physical space.')}
          </p>
          <p className="text-sm text-[var(--text-2)] leading-relaxed">
            {t(
              'Aún no contamos con un local abierto al público. Cuando inauguremos el estudio en Cochabamba, publicaremos aquí la dirección exacta, el mapa y las indicaciones para llegar.',
              'We do not have a physical studio open to the public yet. Once our space opens in Cochabamba, the exact address, map, and directions will be published here.'
            )}
          </p>
        </div>
      </div>

      <div className="p-4 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="font-mono text-[11px] text-[var(--text-muted)]">
          {t('Atención remota activa · Cochabamba, Bolivia', 'Remote collaboration active · Cochabamba, Bolivia')}
        </p>
        <p className="font-mono text-[11px] text-[var(--violet)]">
          {t('Disponible muy pronto', 'Available very soon')}
        </p>
      </div>
    </div>
  );
}

/**
 * Mapa interactivo de ubicación del estudio en Cochabamba:
 * - Vista cartográfica vectorial arquitectónica por defecto con pin clickeable hacia Google Maps,
 *   controles de zoom y botón lateral para alternar con la vista embebida de Google Maps en vivo.
 */
export function StudioLocationMap() {
  const { locale, t } = useI18n();
  const { isDark } = useTheme();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const [showLiveEmbed, setShowLiveEmbed] = useState(false);
  const [zoom, setZoom] = useState(1);

  if (!STUDIO_LOCATION_CONFIG.hasPhysicalStudio) {
    return <StudioLocationComingSoon />;
  }

  const adjustZoom = (delta: number) => {
    playCue('tap');
    setZoom((prev) => Math.max(0.9, Math.min(1.35, Number((prev + delta).toFixed(2)))));
  };

  return (
    <div className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)]">
      {/* Cabecera de mapa con alternancia Vista Vectorial / Google Maps Embed */}
      <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-inset)]/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-2)]">
          <MapPin className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
          <span>Google Maps · Cochabamba</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              playCue('switch');
              setShowLiveEmbed((prev) => !prev);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] border font-mono text-[10.5px] transition-colors cursor-pointer ${
              showLiveEmbed
                ? 'border-[var(--violet)]/60 bg-[var(--violet)]/12 text-[var(--text)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/45'
            }`}
          >
            <Layers className="w-3 h-3 text-[var(--violet)]" aria-hidden="true" />
            <span>
              {showLiveEmbed
                ? t('Mapa arquitectónico', 'Studio blueprint map')
                : t('Ver Google Maps aquí', 'Show live Google Map')}
            </span>
          </button>
        </div>
      </div>

      {/* Área visual del mapa */}
      <div className="relative h-[260px] w-full overflow-hidden bg-[var(--bg-elevated)]">
        {showLiveEmbed ? (
          <iframe
            title={t('Mapa de ubicación de ByralVJ en Google Maps', 'ByralVJ location on Google Maps')}
            src={STUDIO_LOCATION_CONFIG.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
            style={{
              filter: isDark ? 'invert(90%) hue-rotate(180deg) contrast(0.92)' : 'grayscale(25%) contrast(1.04)',
            }}
          />
        ) : (
          <div className="relative w-full h-full select-none">
            {/* Cartografía vectorial interactiva de Cochabamba (Av. América / Zona Norte / Río Rocha) */}
            <motion.div
              animate={{ scale: zoom }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full origin-center"
            >
              <svg viewBox="0 0 560 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="560" height="280" fill={isDark ? '#0D1016' : '#ECECE5'} />

                {/* Curvas topográficas hacia el Tunari */}
                <path
                  d="M -20 55 Q 140 18 280 44 T 580 28"
                  fill="none"
                  stroke={isDark ? 'rgba(140, 124, 255, 0.14)' : 'rgba(98, 70, 234, 0.14)'}
                  strokeWidth="1"
                />
                <path
                  d="M -20 82 Q 160 46 310 68 T 580 54"
                  fill="none"
                  stroke={isDark ? 'rgba(140, 124, 255, 0.1)' : 'rgba(98, 70, 234, 0.1)'}
                  strokeWidth="1"
                />

                {/* Retícula urbana de vías */}
                {[55, 98, 142, 186, 228].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1="0"
                    y1={y}
                    x2="560"
                    y2={y + (y === 142 ? -6 : 4)}
                    stroke={isDark ? 'rgba(255,255,255,0.065)' : 'rgba(17,19,24,0.08)'}
                    strokeWidth={y === 142 ? '3.5' : '1.4'}
                  />
                ))}
                {[90, 165, 240, 315, 395, 470].map((x) => (
                  <line
                    key={`v-${x}`}
                    x1={x}
                    y1="0"
                    x2={x - 14}
                    y2="280"
                    stroke={isDark ? 'rgba(255,255,255,0.06)' : 'rgba(17,19,24,0.075)'}
                    strokeWidth={x === 240 || x === 315 ? '3' : '1.4'}
                  />
                ))}

                {/* Avenida principal diagonal (Circunvalación / América) */}
                <path
                  d="M 10 210 Q 220 148 310 132 T 550 86"
                  fill="none"
                  stroke={isDark ? 'rgba(140, 124, 255, 0.34)' : 'rgba(98, 70, 234, 0.28)'}
                  strokeWidth="3.2"
                />

                {/* Cauce Río Rocha al sur */}
                <path
                  d="M -10 250 Q 170 228 320 242 T 575 215"
                  fill="none"
                  stroke={isDark ? 'rgba(169, 157, 255, 0.18)' : 'rgba(71, 47, 196, 0.16)'}
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Etiquetas cartográficas discretas */}
                <text
                  x="76"
                  y="38"
                  fill={isDark ? 'rgba(244,245,247,0.34)' : 'rgba(17,19,24,0.38)'}
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  PARQUE NACIONAL TUNARI
                </text>
                <text
                  x="336"
                  y="118"
                  fill={isDark ? 'rgba(181,167,255,0.65)' : 'rgba(71,47,196,0.65)'}
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  AV. AMÉRICA
                </text>
                <text
                  x="342"
                  y="252"
                  fill={isDark ? 'rgba(244,245,247,0.3)' : 'rgba(17,19,24,0.35)'}
                  fontSize="8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  RÍO ROCHA
                </text>
              </svg>
            </motion.div>

            {/* Pin interactivo clickeable que abre Google Maps */}
            <a
              href={STUDIO_LOCATION_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playCue('tap')}
              aria-label={t('Abrir ubicación de ByralVJ en Google Maps', 'Open ByralVJ studio location in Google Maps')}
              className="group/pin absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)] rounded-lg p-1"
            >
              <span className="relative flex items-center justify-center w-11 h-11">
                {!prefersReduced && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [0.8, 1.55], opacity: [0.55, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full border border-[var(--violet)]"
                  />
                )}
                <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#111318] dark:bg-[#F4F5F7] text-[#F6F6F2] dark:text-[#08090B] border-2 border-[var(--violet)] shadow-[0_8px_24px_rgba(98,70,234,0.4)] transition-transform duration-200 group-hover/pin:scale-110">
                  <MapPin className="w-4 h-4 text-[var(--violet)]" strokeWidth={2.2} aria-hidden="true" />
                </span>
              </span>
              <span className="mt-1 px-2.5 py-1 rounded-[6px] border border-[var(--border)] bg-[var(--surface)]/95 shadow-sm font-mono text-[10.5px] text-[var(--text)] whitespace-nowrap group-hover/pin:border-[var(--violet)] group-hover/pin:text-[var(--violet)] transition-colors">
                ByralVJ Studio · Google Maps ↗
              </span>
            </a>

            {/* Controles laterales de zoom */}
            <div className="absolute right-3 bottom-3 flex flex-col rounded-[8px] border border-[var(--border)] bg-[var(--surface)]/92 overflow-hidden shadow-sm">
              <button
                type="button"
                onClick={() => adjustZoom(0.15)}
                aria-label={t('Acercar mapa', 'Zoom in')}
                className="w-7 h-7 flex items-center justify-center text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--bg-inset)] border-b border-[var(--border)] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => adjustZoom(-0.15)}
                aria-label={t('Alejar mapa', 'Zoom out')}
                className="w-7 h-7 flex items-center justify-center text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--bg-inset)] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Pie de dirección + botones directos a Google Maps */}
      <div className="p-4 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <p className="text-xs font-medium text-[var(--text)] truncate">
            {locale === 'es' ? STUDIO_LOCATION_CONFIG.districtEs : STUDIO_LOCATION_CONFIG.districtEn}
          </p>
          <p className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
            {STUDIO_LOCATION_CONFIG.city} · {STUDIO_LOCATION_CONFIG.lat.toFixed(4)}°, {STUDIO_LOCATION_CONFIG.lng.toFixed(4)}°
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={STUDIO_LOCATION_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playCue('tap')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#111318] text-[#F6F6F2] dark:bg-[#F4F5F7] dark:text-[#08090B] text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <span>{t('Abrir Maps', 'Open Maps')}</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
          <a
            href={STUDIO_LOCATION_CONFIG.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playCue('tap')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] border border-[var(--border)] bg-[var(--bg-inset)] text-xs font-medium text-[var(--text)] hover:border-[var(--violet)]/60 transition-colors"
            title={t('Cómo llegar en Google Maps', 'Get directions in Google Maps')}
          >
            <Navigation className="w-3 h-3 text-[var(--violet)]" aria-hidden="true" />
            <span>{t('Ruta', 'Route')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
