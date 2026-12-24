import { ArrowLeft, Command, Printer } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Breadcrumbs } from '../components/ui/Primitives';
import { ScrambleText } from '../components/ui/ScrambleText';
import { useI18n } from '../lib/i18n';
import { Link } from '../lib/router';

export function PrivacyPage() {
  const { t } = useI18n();

  const sections = [
    {
      id: 'alcance',
      title: t('1. Alcance y filosofía de datos', '1. Scope & data philosophy'),
      body: t(
        'Este sitio corporativo de BYRALVJ no utiliza rastreadores publicitarios de terceros, perfiles comerciales ni cookies de seguimiento invasivas. Las preferencias técnicas básicas (como idioma o estado de atajos) se guardan exclusivamente de manera local en el navegador del usuario.',
        'This BYRALVJ corporate site uses no third-party ad trackers, behavioral profiling, or invasive tracking cookies. Basic technical preferences (such as language or shortcut settings) are stored solely locally in your browser.'
      ),
    },
    {
      id: 'formularios',
      title: t('2. Información enviada en formularios', '2. Information submitted via forms'),
      body: t(
        'Los formularios de contacto, interés en NEXO o carreras recopilan únicamente los datos que decidas proporcionar de forma voluntaria (nombre, correo, mensaje o perfil) con el único fin de responder tu consulta o evaluar una colaboración.',
        'Contact, NEXO interest, and careers forms collect only the information you voluntarily provide (name, email, message, or profile) solely to respond to your inquiry or evaluate collaboration.'
      ),
    },
    {
      id: 'analitica',
      title: t('3. Medición técnica y privacidad', '3. Technical measurement & privacy'),
      body: t(
        'En caso de habilitar analítica agregada en producción, BYRALVJ prioriza soluciones sin cookies y sin huellas digitales individuales para conocer únicamente visitas agregadas y rendimiento técnico.',
        'Whenever aggregate analytics are enabled in production, BYRALVJ prioritizes cookie-free, non-fingerprinting metrics limited to aggregate traffic and technical performance.'
      ),
    },
    {
      id: 'derechos',
      title: t('4. Consultas y actualización', '4. Inquiries & updates'),
      body: t(
        'Puedes solicitar acceso, aclaración o eliminación de cualquier mensaje enviado escribiendo al canal oficial de contacto publicado en la sección Contacto.',
        'You may request access, clarification, or removal of any submitted inquiry by writing to our official contact channel listed on the Contact page.'
      ),
    },
  ];

  return (
    <div className="max-w-[1100px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
      <Breadcrumbs />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[var(--border)]">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs text-[var(--violet)]">
            {t('Transparencia y datos · Cochabamba, Bolivia', 'Transparency & data · Cochabamba, Bolivia')}
          </p>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl byral-text-metallic">
            {t('Política de Privacidad', 'Privacy Policy')}
          </h1>
          <p className="font-mono text-xs text-[var(--text-2)]">
            {t('Vigente desde: Diciembre 2026', 'Effective: December 2026')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 self-start sm:self-end font-mono text-xs px-3 py-2 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t('Imprimir', 'Print')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-20 no-print">
          <nav aria-label={t('Índice de privacidad', 'Privacy contents')} className="space-y-2 border-l border-[var(--border)] pl-4">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="block text-xs text-[var(--text-2)] hover:text-[var(--text)] py-1 transition-colors"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-8 space-y-8 max-w-[65ch]">
          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4 text-xs text-[var(--text-2)] leading-relaxed">
            {t(
              'Compromiso editorial: esta política resume en lenguaje claro cómo gestionamos tus preferencias locales y consultas directas sin rastreo comercial.',
              'Editorial commitment: this policy states in plain language how we handle local preferences and direct inquiries without commercial tracking.'
            )}
          </div>

          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 space-y-2.5">
              <h2 className="font-display font-medium text-xl text-[var(--text)]">{s.title}</h2>
              <p className="text-sm sm:text-[15px] text-[var(--text-body)] leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  const { t } = useI18n();

  const sections = [
    {
      id: 'naturaleza',
      title: t('1. Naturaleza informativa del sitio', '1. Informational nature of this site'),
      body: t(
        'Todo el contenido, interfaces conceptuales y fragmentos ilustrativos sobre NEXO, BYLE y BYOS se publican con fines informativos para explicar la dirección técnica y filosófica de BYRALVJ.',
        'All content, interface concepts, and illustrative code snippets regarding NEXO, BYLE, and BYOS are published solely for informational clarity regarding BYRALVJ’s technical and philosophical direction.'
      ),
    },
    {
      id: 'estados',
      title: t('2. Estados reales de cada iniciativa', '2. Honest project stages'),
      body: t(
        'Los proyectos etiquetados como "En desarrollo" (NEXO), "En investigación" (BYLE) o "Visión futura" (BYOS) no constituyen ofertas comerciales vinculantes, compromisos contractuales ni garantías de fecha de lanzamiento.',
        'Initiatives labeled "In development" (NEXO), "In research" (BYLE), or "Future vision" (BYOS) do not constitute binding commercial offers, contractual commitments, or release date guarantees.'
      ),
    },
    {
      id: 'propiedad',
      title: t('3. Marca y contenidos editoriales', '3. Brand & editorial materials'),
      body: t(
        'Los recursos oficiales disponibles en la página de Marca pueden citarse fielmente respetando la atribución a BYRALVJ y sin alterar el significado ni el estado real de los proyectos.',
        'Official assets available on our Brand page may be referenced faithfully with attribution to BYRALVJ without altering the meaning or actual development stage of our projects.'
      ),
    },
  ];

  return (
    <div className="max-w-[1100px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
      <Breadcrumbs />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[var(--border)]">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs text-[var(--violet)]">
            {t('Condiciones informativas · Cochabamba, Bolivia', 'Informational terms · Cochabamba, Bolivia')}
          </p>
          <h1 className="font-display font-semibold text-3xl sm:text-4xl byral-text-metallic">
            {t('Términos de Uso', 'Terms of Use')}
          </h1>
          <p className="font-mono text-xs text-[var(--text-2)]">
            {t('Vigente desde: Diciembre 2026', 'Effective: December 2026')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 self-start sm:self-end font-mono text-xs px-3 py-2 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:text-[var(--text)] cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t('Imprimir', 'Print')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-20 no-print">
          <nav aria-label={t('Índice de términos', 'Terms contents')} className="space-y-2 border-l border-[var(--border)] pl-4">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="block text-xs text-[var(--text-2)] hover:text-[var(--text)] py-1 transition-colors"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-8 space-y-8 max-w-[65ch]">
          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4 text-xs text-[var(--text-2)] leading-relaxed">
            {t(
              'Alcance público: estos términos describen de manera directa el carácter informativo del ecosistema BYRALVJ y la etapa actual de cada proyecto.',
              'Public scope: these terms directly describe the informational nature of the BYRALVJ ecosystem and the current stage of each initiative.'
            )}
          </div>

          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 space-y-2.5">
              <h2 className="font-display font-medium text-xl text-[var(--text)]">{s.title}</h2>
              <p className="text-sm sm:text-[15px] text-[var(--text-body)] leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage({ onOpenCommandPalette }: { onOpenCommandPalette?: () => void }) {
  const { t } = useI18n();

  return (
    <div className="max-w-[820px] mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center space-y-7">
      <Breadcrumbs center />
      {/* Custom orbital spacecraft illustration */}
      <div className="max-w-[340px] mx-auto" aria-hidden="true">
        <svg viewBox="0 0 340 160" className="w-full h-auto">
          <defs>
            <linearGradient id="lostHorizon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--violet)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--mint)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="var(--violet)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M 20 144 Q 170 84 320 144" fill="none" stroke="url(#lostHorizon)" strokeWidth="1.25" />
          <ellipse cx="170" cy="88" rx="115" ry="42" fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="88" cy="64" r="6" fill="var(--surface)" stroke="var(--text-2)" strokeWidth="1.2" />
          <circle cx="256" cy="42" r="2" fill="var(--mint)" fillOpacity="0.7" />
          <circle cx="52" cy="108" r="1.5" fill="var(--text)" fillOpacity="0.4" />
          {/* Drifting spacecraft */}
          <g transform="translate(212 68) rotate(24)">
            <path
              d="M 0 -14 L 9 10 L 0 5 L -9 10 Z"
              fill="var(--violet)"
              fillOpacity="0.2"
              stroke="var(--text)"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <line x1="0" y1="9" x2="0" y2="20" stroke="var(--violet)" strokeOpacity="0.6" strokeDasharray="2 2" />
          </g>
        </svg>
      </div>

      <div className="space-y-3">
        <p className="font-mono text-xs text-[var(--violet)]">
          <ScrambleText text={`404 · ${t('Ruta fuera de órbita', 'Route off orbit')}`} mode="scramble" trigger="mount" duration={460} />
        </p>
        <h1 className="font-display font-semibold text-4xl sm:text-5xl byral-text-metallic">
          {t('Esta página no existe.', 'This page does not exist.')}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-2)] max-w-md mx-auto leading-relaxed">
          {t(
            'El enlace puede haber cambiado o no estar disponible. Regresa al inicio o usa la paleta de comandos para saltar a cualquier sección.',
            'This route may have moved or does not exist. Return home or open the command palette to jump anywhere.'
          )}
        </p>
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <Button variant="primary" to="/">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('Volver al inicio', 'Back to home')}</span>
        </Button>
        {onOpenCommandPalette && (
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] text-sm font-medium text-[var(--text)] hover:border-[var(--violet)]/50 transition-colors cursor-pointer"
          >
            <Command className="w-4 h-4 text-[var(--violet)]" aria-hidden="true" />
            <span>{t('Abrir comandos', 'Open commands')}</span>
            <kbd className="byral-kbd text-[10px] px-1.5 py-0.5 text-[var(--text-2)]">⌘K</kbd>
          </button>
        )}
      </div>

      <div className="pt-6 border-t border-[var(--border)] max-w-md mx-auto flex flex-wrap justify-center gap-5 text-xs font-mono text-[var(--text-2)]">
        <Link to="/ecosystem" className="hover:text-[var(--text)] transition-colors">{t('Ecosistema', 'Ecosystem')}</Link>
        <Link to="/journal" className="hover:text-[var(--text)] transition-colors">Journal</Link>
        <Link to="/about" className="hover:text-[var(--text)] transition-colors">{t('Nosotros', 'About')}</Link>
        <Link to="/contact" className="hover:text-[var(--text)] transition-colors">{t('Contacto', 'Contact')}</Link>
      </div>
    </div>
  );
}
