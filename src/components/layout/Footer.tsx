import { ArrowUp, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ECOSYSTEM_PROJECTS } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { useTheme } from '../../lib/theme';
import { StatusBadge } from '../ui/StatusBadge';
import { PWAInstallButton } from '../ui/PWAControls';
import { ByralMark } from './ByralMarkWrapper';
import { LanguageSelector } from './LanguageSelector';

interface FooterProps {
  onOpenShortcuts: () => void;
}

export function Footer({ onOpenShortcuts }: FooterProps) {
  const { t } = useI18n();
  const { isDark } = useTheme();
  const { enabled: soundEnabled, volume, toggleSound, setVolume, playCue } = useSound();
  const [scrollPct, setScrollPct] = useState(0);

  const volumePct = Math.round(volume * 100);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollPct(pct);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const ringRadius = 11;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - scrollPct);

  const scrollToTop = () => {
    playCue('tap');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const trackActiveStart = isDark ? '#A99DFF' : '#785FF7';
  const trackActiveEnd = isDark ? '#8C7CFF' : '#6246EA';
  const trackMuted = isDark ? '#555C69' : '#9AA1AF';
  const trackBg = isDark ? '#282D37' : '#D4D8E0';

  return (
    <footer className="relative z-10 byral-site-footer border-t border-[var(--border)] bg-[var(--bg-footer)] overflow-hidden transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border)]">
          {/* Brand summary + Easter Egg orbital boost on long-press */}
          <div className="md:col-span-4 space-y-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-[var(--text)]"
              title="ByralVJ"
            >
              <ByralMark size={19} />
              <span className="font-display font-semibold text-[14px] tracking-[-0.01em] transition-colors group-hover:text-[var(--violet)]">
                ByralVJ
              </span>
            </Link>
            <p className="text-sm text-[var(--text-2)] leading-relaxed max-w-[34ch]">
              {t(
                'Tecnología diseñada con las personas, la humanidad y el planeta en el centro. Desde Cochabamba, Bolivia hacia el mundo.',
                'Technology built with people, humanity, and the planet at the center. From Cochabamba, Bolivia to the world.'
              )}
            </p>
            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <LanguageSelector variant="footer" placement="up" />
                <button
                  type="button"
                  onClick={() => {
                    playCue('tap');
                    onOpenShortcuts();
                  }}
                  className="font-mono text-xs px-2.5 py-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/50 transition-colors cursor-pointer"
                >
                  {t('Atajos ?', 'Shortcuts ?')}
                </button>
                <PWAInstallButton />
              </div>

              {/* Ambient-synth audio atmosphere & volume control */}
              <div
                role="group"
                aria-label={t('Controles de atmósfera sonora', 'Ambient soundscape controls')}
                className={`inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-[8px] border transition-colors ${
                  soundEnabled
                    ? 'border-[var(--mint)]/45 bg-[var(--surface)]'
                    : 'border-[var(--border)] bg-[var(--surface)]/80'
                }`}
              >
                <button
                  type="button"
                  aria-pressed={soundEnabled}
                  onClick={toggleSound}
                  aria-label={
                    soundEnabled
                      ? t('Desactivar atmósfera sonora', 'Mute ambient soundscape')
                      : t('Activar atmósfera sonora', 'Enable ambient soundscape')
                  }
                  className={`inline-flex items-center gap-1.5 font-mono text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    soundEnabled ? 'text-[var(--mint)]' : 'text-[var(--text-2)] hover:text-[var(--text)]'
                  }`}
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{t('Audio', 'Audio')}</span>
                  <span className="text-[11px] opacity-80">{soundEnabled ? 'On' : 'Off'}</span>
                </button>

                <span className="h-3.5 w-px bg-[var(--border)]" aria-hidden="true" />

                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <span className="sr-only">{t('Volumen de atmósfera sonora', 'Ambient soundscape volume')}</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={soundEnabled ? volumePct : 0}
                    onChange={(e) => setVolume(Number(e.target.value) / 100)}
                    aria-label={t('Volumen de atmósfera sonora', 'Ambient soundscape volume')}
                    aria-valuetext={`${soundEnabled ? volumePct : 0}%`}
                    className="byral-range w-20 sm:w-24 cursor-pointer"
                    style={{
                      background: `linear-gradient(90deg, ${
                        soundEnabled ? trackActiveStart : trackMuted
                      } 0%, ${soundEnabled ? trackActiveEnd : trackMuted} ${soundEnabled ? volumePct : 0}%, ${trackBg} ${
                        soundEnabled ? volumePct : 0
                      }%, ${trackBg} 100%)`,
                    }}
                  />
                  <span className="font-mono text-[11px] text-[var(--text-2)] tabular-nums w-8 text-right select-none">
                    {soundEnabled ? `${volumePct}%` : '0%'}
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Ecosystem statuses */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-xs text-[var(--text-2)] font-medium">
              {t('Ecosistema', 'Ecosystem')}
            </h2>
            <ul className="space-y-2.5">
              {ECOSYSTEM_PROJECTS.map((proj) => (
                <li key={proj.id}>
                  <Link
                    to={proj.route}
                    className="flex items-center justify-between gap-2 text-sm text-[var(--text)] hover:text-[var(--violet)] transition-colors"
                  >
                    <span>{proj.name}</span>
                    <StatusBadge status={proj.status} compact />
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link to="/ecosystem" className="text-xs text-[var(--text-2)] hover:text-[var(--text)] transition-colors">
                  {t('Arquitectura general →', 'Full architecture →')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-xs text-[var(--text-2)] font-medium">
              {t('Compañía', 'Company')}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-[var(--text-2)] hover:text-[var(--text)] transition-colors">
                  {t('Nosotros', 'About')}
                </Link>
              </li>
              <li>
                <Link to="/technology" className="text-[var(--text-2)] hover:text-[var(--text)] transition-colors">
                  {t('Tecnología', 'Technology')}
                </Link>
              </li>
              <li>
                <Link to="/journal" className="text-[var(--text-2)] hover:text-[var(--text)] transition-colors">
                  Journal
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-[var(--text-2)] hover:text-[var(--text)] transition-colors">
                  {t('Carreras', 'Careers')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[var(--text-2)] hover:text-[var(--text)] transition-colors">
                  {t('Contacto', 'Contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & System */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="font-mono text-xs text-[var(--text-2)] font-medium">
              {t('Recursos', 'Resources')}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/design" className="text-[var(--text-2)] hover:text-[var(--text)] transition-colors">
                  {t('Sistema de diseño', 'Design system')}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-[var(--text-2)] hover:text-[var(--text)] transition-colors">
                  {t('Privacidad', 'Privacy')}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-[var(--text-2)] hover:text-[var(--text)] transition-colors">
                  {t('Términos', 'Terms')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom meta bar + Back to top circular scroll progress ring */}
        <div className="pt-6 pb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-2)]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>© {new Date().getFullYear()} ByralVJ · Cochabamba, Bolivia</p>
            <span className="hidden sm:inline text-[var(--border)]" aria-hidden="true">·</span>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              {t('Proyectos comunicados con su estado real.', 'Initiatives presented with honest stages.')}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t('Volver arriba', 'Back to top')}
            className="inline-flex items-center gap-2.5 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--text)] transition-colors cursor-pointer group"
          >
            <span>{t('Volver arriba', 'Back to top')}</span>
            <span className="relative inline-flex items-center justify-center w-7 h-7">
              <svg className="w-7 h-7 -rotate-90" viewBox="0 0 28 28" aria-hidden="true">
                <circle cx="14" cy="14" r={ringRadius} fill="none" stroke="var(--border)" strokeWidth="1.5" />
                <circle
                  cx="14"
                  cy="14"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--violet)"
                  strokeWidth="1.5"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                />
              </svg>
              <ArrowUp className="w-3 h-3 absolute transition-transform duration-150 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Monumental cropped signature wordmark */}
        <div
          aria-hidden="true"
          className="select-none pointer-events-none pt-2 -mb-8 sm:-mb-12 flex justify-center overflow-hidden"
        >
          <span
            className="font-display font-bold text-[clamp(4rem,15vw,10.5rem)] leading-[0.84] tracking-[-0.045em]"
            style={{
              background: 'var(--wordmark-fade)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            ByralVJ
          </span>
        </div>
      </div>
    </footer>
  );
}
