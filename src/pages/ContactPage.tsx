import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Clock,
  Code2,
  Copy,
  ExternalLink,
  Landmark,
  Mail,
  MapPin,
  MessageSquare,
  Navigation,
  Palette,
  Scale,
  TrendingUp,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { Button } from '../components/ui/Button';
import { ContactSocialWall } from '../components/ui/ContactSocialWall';
import { Breadcrumbs } from '../components/ui/Primitives';
import { PRECISION_EASE } from '../components/ui/Reveal';
import { ScrambleText } from '../components/ui/ScrambleText';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { STUDIO_LOCATION_CONFIG, StudioLocationMap } from '../components/ui/StudioLocationMap';
import { CircuitTraceDivider2D, SiliconPinMicro2D } from '../components/ui/TechSvgDetails';
import { CAREER_OPEN_ROLES, type CareerCategory } from '../content/careers';
import { CONTACT_EMAIL } from '../content/site';
import { useI18n } from '../lib/i18n';
import { Link, useRouter } from '../lib/router';
import { useSound } from '../lib/sound';
import { useToast } from '../lib/toast';

type ContactTopic = 'general' | 'nexo' | 'byle' | 'byos' | 'collaboration' | 'job';
type ReplyPreference = 'email' | 'call' | 'technical';

function CarouselRoleIcon({ category }: { category: CareerCategory }) {
  const cls = 'w-4 h-4 text-[var(--violet)] shrink-0';
  switch (category) {
    case 'engineering':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'finance':
      return <Landmark className={cls} aria-hidden="true" />;
    case 'marketing':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'operations':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'legal':
      return <Scale className={cls} aria-hidden="true" />;
    case 'design':
      return <Palette className={cls} aria-hidden="true" />;
    case 'media':
      return <Clapperboard className={cls} aria-hidden="true" />;
  }
}

export function ContactPage() {
  const { search } = useRouter();
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const { showToast } = useToast();
  const prefersReduced = useReducedMotion();

  // Estado del carrusel de convocatorias
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselDirection, setCarouselDirection] = useState<1 | -1>(1);
  const [carouselPaused, setCarouselPaused] = useState(false);

  // Estado del formulario de consulta general
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState<ContactTopic>('general');
  const [replyPreference, setReplyPreference] = useState<ReplyPreference>('email');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const qTopic = params.get('topic') as ContactTopic | null;
    if (qTopic && ['general', 'nexo', 'byle', 'byos', 'collaboration', 'job'].includes(qTopic)) {
      setTopic(qTopic);
    }
  }, [search]);

  // Avance suave automático del carrusel de convocatorias (se pausa al pasar el cursor o con reduced motion)
  useEffect(() => {
    if (prefersReduced || carouselPaused || CAREER_OPEN_ROLES.length <= 1) return;
    const timer = window.setInterval(() => {
      setCarouselDirection(1);
      setCarouselIndex((prev) => (prev + 1) % CAREER_OPEN_ROLES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [carouselPaused, prefersReduced]);

  const stepCarousel = (delta: 1 | -1) => {
    playCue('tap');
    setCarouselDirection(delta);
    setCarouselIndex((prev) => (prev + delta + CAREER_OPEN_ROLES.length) % CAREER_OPEN_ROLES.length);
  };

  const visibleCarouselRoles = [0, 1, 2].map((offset) => {
    const role = CAREER_OPEN_ROLES[(carouselIndex + offset) % CAREER_OPEN_ROLES.length];
    return { role, offset };
  });

  const topicOptions: Array<{
    id: ContactTopic;
    label: string;
    subEs: string;
    subEn: string;
    placeholderEs: string;
    placeholderEn: string;
  }> = [
    {
      id: 'general',
      label: t('General', 'General'),
      subEs: 'ByralVJ',
      subEn: 'ByralVJ',
      placeholderEs: 'Ej. Hola equipo ByralVJ, me gustaría conversar sobre sus servicios, productos o una reunión presencial...',
      placeholderEn: 'e.g. Hello ByralVJ team, I would like to discuss your products, services, or a meeting...',
    },
    {
      id: 'nexo',
      label: 'NEXO',
      subEs: 'En desarrollo',
      subEn: 'In development',
      placeholderEs: 'Ej. Me interesa seguir el progreso de NEXO y conversar sobre su enfoque comercial y cotidiano...',
      placeholderEn: 'e.g. I am interested in following NEXO and discussing its everyday ecosystem...',
    },
    {
      id: 'byle',
      label: 'BYLE',
      subEs: 'Investigación de lenguaje',
      subEn: 'Language research',
      placeholderEs: 'Ej. Quisiera intercambiar notas técnicas sobre sintaxis, semántica y herramientas de BYLE...',
      placeholderEn: 'e.g. I would like to exchange technical notes on BYLE’s syntax, semantics, and tooling...',
    },
    {
      id: 'byos',
      label: 'BYOS',
      subEs: 'Visión futura',
      subEn: 'Future vision',
      placeholderEs: 'Ej. Tengo interés en la visión de un entorno computacional centrado en las personas y el contexto de BYOS...',
      placeholderEn: 'e.g. I am curious about BYOS’s vision of a computational environment centered on people and context...',
    },
    {
      id: 'collaboration',
      label: t('Alianza', 'Partner'),
      subEs: 'Empresa / Prensa',
      subEn: 'Business / Press',
      placeholderEs: 'Ej. Represento a una empresa o institución y queremos proponer una alianza estratégica con ByralVJ...',
      placeholderEn: 'e.g. I represent an organization or company and would like to propose a strategic partnership...',
    },
    {
      id: 'job',
      label: t('Convocatoria', 'Careers'),
      subEs: 'Postular a puesto',
      subEn: 'Open roles',
      placeholderEs: 'Ej. Quiero postular a una de las convocatorias activas de ByralVJ...',
      placeholderEn: 'e.g. I would like to apply for one of ByralVJ’s open positions...',
    },
  ];

  const activeTopicObj = topicOptions.find((o) => o.id === topic) || topicOptions[0];
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isNameValid = name.trim().length >= 2;
  const maxMessageLen = 600;
  const messagePct = Math.min(100, Math.round((message.length / maxMessageLen) * 100));

  const handleCopyText = (value: string, label: string) => {
    playCue('tap');
    navigator.clipboard?.writeText(value).catch(() => {});
    showToast(label, value, 'success');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const nextErrors: Record<string, string> = {};
    if (!isNameValid) nextErrors.name = t('Por favor indica tu nombre completo.', 'Please enter your name.');
    if (!isEmailValid) {
      nextErrors.email = t('Introduce un correo electrónico válido (ej. nombre@correo.com).', 'Enter a valid email address (e.g. name@domain.com).');
    }
    if (message.trim().length < 12) {
      nextErrors.message = t('Escribe al menos una frase breve explicando tu consulta.', 'Please write at least a brief sentence.');
    }
    if (!consent) {
      nextErrors.consent = t('Confirma el tratamiento básico de tu mensaje.', 'Please acknowledge message handling.');
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSent(true);
      playCue('confirm');
      showToast(
        t('Mensaje preparado', 'Message prepared'),
        t('Gracias por escribir a ByralVJ.', 'Thank you for reaching out to ByralVJ.'),
        'success'
      );
    }, 420);
  };

  const formattedBrief = [
    `Área: ${activeTopicObj.label}`,
    `Preferencia: ${replyPreference}`,
    `De: ${name}${organization ? ` (${organization})` : ''}`,
    `Correo: ${email}`,
    '',
    message,
  ].join('\n');

  const inputClass =
    'w-full h-11 px-3.5 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/75 focus:border-[var(--violet)] focus:ring-2 focus:ring-[var(--violet)]/15 transition-all';

  return (
    <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-9 sm:py-12">
      <Breadcrumbs />

      {/* CABECERA COMPACTA + UBICACIÓN Y CONTACTO INMEDIATO EN EL PRIMER PANTALLAZO */}
      <section className="pb-10 border-b border-[var(--border)] space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--violet)]">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <ScrambleText
                text={t('Contacto Directo · Cochabamba, Bolivia', 'Direct Contact · Cochabamba, Bolivia')}
                mode="scramble"
                trigger="mount"
                duration={380}
              />
              <span className="text-[var(--border-strong)]" aria-hidden="true">/</span>
              <span className="text-[var(--text-muted)] tabular-nums">BOT (UTC-4)</span>
            </div>

            <h1 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-[-0.03em] text-balance">
              <ScrambleText
                text={t('Comunícate directo con ByralVJ.', 'Reach ByralVJ directly.')}
                mode="typewriter"
                trigger="mount"
                delay={30}
                duration={520}
                textClassName="byral-text-metallic"
              />
            </h1>
          </div>

          {/* Llamados a la acción rápidos arriba sin tapar el mapa ni los datos */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                document.getElementById('contact-form-panel')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
              }}
            >
              <span>{t('Ir al formulario', 'Go to form')}</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => {
                document.getElementById('openings-carousel')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
              }}
            >
              <Briefcase className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
              <span>{t('Convocatorias', 'Openings')}</span>
            </Button>
          </div>
        </div>

        {/* BLOQUE INMEDIATO DE UBICACIÓN (IZQUIERDA) + MEDIOS DE CONTACTO DIRECTO (DERECHA) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-6">
            <StudioLocationMap />
          </div>

          <div className="lg:col-span-6 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div className="space-y-5 divide-y divide-[var(--border)]/75 text-sm">
              {/* 1. Ubicación física */}
              <div className="pb-4 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] text-[var(--violet)] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-1 min-w-0">
                    <p className="font-mono text-[11px] text-[var(--violet)]">
                      {t('Ubicación física', 'Physical location')}
                    </p>
                    {STUDIO_LOCATION_CONFIG.hasPhysicalStudio ? (
                      <>
                        <p className="font-display font-medium text-base text-[var(--text)]">
                          {locale === 'es' ? STUDIO_LOCATION_CONFIG.districtEs : STUDIO_LOCATION_CONFIG.districtEn}
                        </p>
                        <p className="font-mono text-xs text-[var(--text-muted)]">
                          {STUDIO_LOCATION_CONFIG.city} · {STUDIO_LOCATION_CONFIG.lat.toFixed(4)}°, {STUDIO_LOCATION_CONFIG.lng.toFixed(4)}°
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-display font-medium text-base text-[var(--text)]">
                          {t('Estudio físico · Próximamente', 'Physical studio · Coming soon')}
                        </p>
                        <p className="text-xs text-[var(--text-2)] leading-relaxed">
                          {t(
                            'Todavía no tenemos un local abierto al público. Publicaremos la dirección exacta y el mapa cuando inauguremos nuestro espacio en Cochabamba.',
                            'We do not have a space open to the public yet. The exact address and map will be published once our studio opens in Cochabamba.'
                          )}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {STUDIO_LOCATION_CONFIG.hasPhysicalStudio ? (
                  <a
                    href={STUDIO_LOCATION_CONFIG.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playCue('tap')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] border border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--violet)]/60 font-mono text-[11px] text-[var(--text)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Navigation className="w-3 h-3 text-[var(--violet)]" aria-hidden="true" />
                    <span>{t('Cómo llegar', 'Directions')}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] border border-[var(--violet)]/35 bg-[var(--violet)]/10 font-mono text-[11px] text-[var(--violet)] whitespace-nowrap shrink-0">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    <span>{t('Próximamente', 'Coming soon')}</span>
                  </span>
                )}
              </div>

              {/* 2. Correo y contacto directo */}
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] text-[var(--violet)] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] text-[var(--violet)]">
                      {t('Correo electrónico oficial', 'Official email')}
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-mono text-base font-medium text-[var(--text)] hover:text-[var(--violet)] transition-colors block truncate mt-0.5"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopyText(CONTACT_EMAIL, t('Correo copiado', 'Email copied'))}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] border border-[var(--border)] bg-[var(--bg-inset)] font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/55 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>{t('Copiar', 'Copy')}</span>
                  </button>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    onClick={() => playCue('tap')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#111318] text-[#F6F6F2] dark:bg-[#F4F5F7] dark:text-[#08090B] font-mono text-[11px] font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                  >
                    <span>{t('Escribir', 'Email')}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* 3. Horarios de atención */}
              <div className="pt-4 flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] text-[var(--violet)] shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="w-full space-y-1.5">
                  <p className="font-mono text-[11px] text-[var(--violet)]">
                    {t('Horarios de atención y coordinación', 'Office hours')}
                  </p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs tabular-nums text-[var(--text-2)]">
                    <span>{t('Lunes a Viernes', 'Monday – Friday')}</span>
                    <span className="text-right font-mono text-[var(--text)]">09:00 – 18:00 BOT</span>
                    <span>{t('Sábado', 'Saturday')}</span>
                    <span className="text-right font-mono text-[var(--text-muted)]">{t('Reuniones con cita previa', 'By prior appointment')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Nota de acción rápida hacia el formulario inferior */}
            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[var(--text-2)]">
                {t('¿Tienes un proyecto, alianza o consulta técnica?', 'Have a project, partnership, or technical note?')}
              </span>
              <button
                type="button"
                onClick={() => {
                  playCue('tap');
                  document.getElementById('contact-form-panel')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--violet)] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t('Completar formulario abajo ↓', 'Fill out inquiry form below ↓')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Redes oficiales visibles inmediatamente debajo de Ubicación y Datos */}
        <ContactSocialWall />
      </section>

      {/* SECCIÓN MEDIA: CARRUSEL TANGIBLE DE CONVOCATORIAS ACTIVAS EN BYRAL */}
      <section
        id="openings-carousel"
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        onFocus={() => setCarouselPaused(true)}
        onBlur={() => setCarouselPaused(false)}
        className="py-10 sm:py-12 border-b border-[var(--border)] space-y-6 scroll-mt-20"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--violet)]">
              <SiliconPinMicro2D className="w-3.5 h-3.5 shrink-0" />
              <span>{t('Convocatoria abierta · Únete al equipo ByralVJ', 'Active recruitment · Join the ByralVJ team')}</span>
            </div>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
              {t('Puestos en convocatoria para escalar ByralVJ', 'Open positions shaping what ByralVJ builds next')}
            </h2>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              {t(
                'Explora nuestras búsquedas activas en tecnología, finanzas, marketing, administración y derecho. Entra al detalle de cada convocatoria para ver el desglose completo y postular.',
                'Browse active openings across engineering, finance, marketing, operations, and law. Open any role for the full breakdown and direct application.'
              )}
            </p>
          </div>

          {/* Controles de carrusel + enlace completo a /careers */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="inline-flex items-center gap-1 p-1 rounded-[9px] border border-[var(--border)] bg-[var(--surface)]">
              <button
                type="button"
                onClick={() => stepCarousel(-1)}
                aria-label={t('Convocatoria anterior', 'Previous opening')}
                className="w-8 h-8 rounded-[6px] flex items-center justify-center text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--bg-inset)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="px-2 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                {String(carouselIndex + 1).padStart(2, '0')} / {String(CAREER_OPEN_ROLES.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => stepCarousel(1)}
                aria-label={t('Siguiente convocatoria', 'Next opening')}
                className="w-8 h-8 rounded-[6px] flex items-center justify-center text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--bg-inset)] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <Button variant="secondary" size="md" to="/careers" className="whitespace-nowrap shrink-0">
              <span>{t('Ver todas las convocatorias', 'Explore all openings')}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Ventana deslizante del carrusel (1 card móvil, 2 tablet, 3 desktop) */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false} custom={carouselDirection}>
            <motion.div
              key={carouselIndex}
              custom={carouselDirection}
              initial={prefersReduced ? false : { opacity: 0.25, x: carouselDirection * 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0.15, x: carouselDirection * -28 }}
              transition={{ duration: 0.34, ease: PRECISION_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {visibleCarouselRoles.map(({ role, offset }) => {
                const responsiveVisibility =
                  offset === 0 ? 'flex' : offset === 1 ? 'hidden md:flex' : 'hidden lg:flex';
                return (
                  <Link
                    key={`${role.id}-${offset}`}
                    to={`/careers?role=${role.id}`}
                    onClick={() => playCue('tap')}
                    onMouseEnter={() => playCue('hover')}
                    className={`${responsiveVisibility} group flex-col justify-between rounded-[14px] border border-[var(--border)] bg-[var(--surface)]/92 hover:border-[var(--violet)]/65 hover:bg-[var(--surface)] p-5 transition-colors`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--violet)]">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-[7px] border border-[var(--border)] bg-[var(--bg-inset)] group-hover:border-[var(--violet)]/45 transition-colors">
                            <CarouselRoleIcon category={role.category} />
                          </span>
                          <span className="truncate">{role.departmentLabel[locale]}</span>
                        </div>
                        <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums shrink-0">
                          {role.code}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <p className="font-mono text-[10.5px] text-[var(--text-muted)]">
                          {t('Convocatoria abierta', 'Open call')} · {role.modality[locale]}
                        </p>
                        <h3 className="font-display font-semibold text-lg text-[var(--text)] group-hover:text-[var(--violet)] transition-colors leading-snug">
                          {role.title[locale]}
                        </h3>
                        <p className="text-xs text-[var(--text-2)] leading-relaxed line-clamp-3">
                          {role.summary[locale]}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[var(--border)]/70 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] text-[var(--text-muted)] truncate">
                        {role.location[locale]}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--violet)] whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
                        <span>{t('Ver detalle', 'View detail')}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicadores directos por convocatoria */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {CAREER_OPEN_ROLES.map((r, idx) => {
              const active = idx === carouselIndex;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    playCue('tap');
                    setCarouselDirection(idx >= carouselIndex ? 1 : -1);
                    setCarouselIndex(idx);
                  }}
                  aria-label={r.title[locale]}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    active ? 'w-6 bg-[var(--violet)]' : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                  }`}
                />
              );
            })}
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {t('Haz clic en cualquier convocatoria para ver requisitos y postular', 'Select any opening for full breakdown & application')}
          </span>
        </div>
      </section>

      <CircuitTraceDivider2D />

      {/* SECCIÓN INFERIOR: FORMULARIO DIRECTO DE CONSULTA */}
      <section id="contact-form-panel" className="pt-8 pb-4 scroll-mt-24 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-xs text-[var(--violet)]">
              {t('Mensaje directo · ByralVJ', 'Direct message · ByralVJ')}
            </p>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
              {t('Envíanos una consulta o propuesta', 'Send us an inquiry or proposal')}
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {t('Para postular con ficha de candidato ve a ', 'For structured job applications visit ')}
            <Link to="/careers" className="text-[var(--violet)] hover:underline">
              {t('Convocatorias →', 'Careers →')}
            </Link>
          </span>
        </div>

        <SpotlightCard className="p-6 sm:p-8">
          {sent ? (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: PRECISION_EASE }}
              className="py-8 space-y-6"
            >
              <div className="text-center space-y-3">
                <svg viewBox="0 0 40 40" className="w-11 h-11 mx-auto" aria-hidden="true">
                  <circle cx="20" cy="20" r="18" fill="color-mix(in srgb, var(--violet) 12%, transparent)" stroke="var(--violet)" strokeWidth="1.5" />
                  <motion.path
                    d="M 12.5 20.5 L 17.5 25.5 L 27.5 15"
                    fill="none"
                    stroke="var(--violet)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                </svg>
                <h3 className="font-display font-semibold text-2xl text-[var(--text)]">
                  {t('Resumen de mensaje listo', 'Message brief ready')}
                </h3>
                <p className="text-sm text-[var(--text-2)] max-w-md mx-auto leading-relaxed">
                  {t(
                    'Hemos estructurado tu consulta para ByralVJ. Ábrela directamente en tu cliente de correo o copia el resumen completo.',
                    'We structured your note for ByralVJ. Open it directly in your mail app or copy the complete brief.'
                  )}
                </p>
              </div>

              <div className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-inset)] p-4 font-mono text-xs text-[var(--text-2)] whitespace-pre-wrap leading-relaxed">
                {formattedBrief}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[ByralVJ · ${activeTopicObj.label}] ${name}`)}&body=${encodeURIComponent(formattedBrief)}`}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-[8px] bg-[#111318] text-[#F6F6F2] dark:bg-[#F4F5F7] dark:text-[#08090B] text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('Abrir en correo', 'Open in email app')}</span>
                </a>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => handleCopyText(formattedBrief, t('Resumen copiado', 'Brief copied'))}
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('Copiar resumen', 'Copy brief')}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                >
                  <span>{t('Nuevo mensaje', 'New message')}</span>
                </Button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="pb-4 border-b border-[var(--border)]/75 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--violet)]">
                  <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('Formulario de contacto directo', 'Direct contact form')}</span>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {t('* Campos obligatorios', '* Required fields')}
                </span>
              </div>

              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {/* Paso 1: Tema */}
              <div className="space-y-2.5">
                <span className="block font-mono text-xs text-[var(--text-2)]">
                  {t('01 · ¿Sobre qué área quieres escribir?', '01 · What area is your message about?')}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  {topicOptions.map((opt) => {
                    const active = topic === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          playCue('tap');
                          setTopic(opt.id);
                        }}
                        className={`relative text-left p-2.5 rounded-[8px] border transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--violet)] bg-[var(--violet)]/[0.08]'
                            : 'border-[var(--border)] bg-[var(--bg-inset)]/60 hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <p className={`text-xs font-medium truncate ${active ? 'text-[var(--text)]' : 'text-[var(--text-2)]'}`}>
                          {opt.label}
                        </p>
                        <p className="font-mono text-[10px] text-[var(--text-muted)] truncate mt-0.5">
                          {locale === 'es' ? opt.subEs : opt.subEn}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence initial={false}>
                  {topic === 'job' && (
                    <motion.div
                      initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: PRECISION_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2 rounded-[8px] border border-[var(--violet)]/40 bg-[var(--violet)]/[0.06] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-[var(--text-body)]">
                          {t(
                            'Para postular con ficha específica por área (Full-Stack, Finanzas, Marketing, Administración, Derecho o Diseño) usa el portal de Convocatorias.',
                            'To submit a role-specific candidate brief (Engineering, Finance, Marketing, Operations, Law, or Design), use the Careers portal.'
                          )}
                        </span>
                        <Link
                          to="/careers"
                          className="font-mono text-[var(--violet)] hover:underline whitespace-nowrap shrink-0"
                        >
                          {t('Ir a Convocatorias →', 'Go to Careers →')}
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Paso 2: Datos de contacto */}
              <div className="space-y-4">
                <span className="block font-mono text-xs text-[var(--text-2)]">
                  {t('02 · Tus datos de contacto', '02 · Your contact details')}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="contact-name" className="font-mono text-xs text-[var(--text-2)]">
                        {t('Nombre completo *', 'Full name *')}
                      </label>
                      {isNameValid && <Check className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />}
                    </div>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('Ej. Sofía Mendoza', 'e.g. Sofía Mendoza')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-err' : undefined}
                      className={inputClass}
                    />
                    {errors.name && (
                      <p id="contact-name-err" className="text-xs text-[var(--danger)] mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="contact-email" className="font-mono text-xs text-[var(--text-2)]">
                        {t('Correo electrónico *', 'Email address *')}
                      </label>
                      {isEmailValid && <Check className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />}
                    </div>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('ejemplo@correo.com', 'you@domain.com')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-err' : undefined}
                      className={inputClass}
                    />
                    {errors.email && (
                      <p id="contact-email-err" className="text-xs text-[var(--danger)] mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="block font-mono text-xs text-[var(--text-2)] mb-1.5">
                      {t('Empresa / Proyecto', 'Company / Project')}
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      autoComplete="organization"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={t('Ej. Empresa u organización', 'e.g. Company or organization (optional)')}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <span className="block font-mono text-xs text-[var(--text-2)] mb-1.5">
                      {t('Formato de respuesta', 'Preferred reply')}
                    </span>
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] h-11">
                      {[
                        { id: 'email' as const, label: t('Correo', 'Email') },
                        { id: 'call' as const, label: t('Llamada', 'Call') },
                        { id: 'technical' as const, label: t('Técnico', 'Tech') },
                      ].map((pref) => (
                        <button
                          key={pref.id}
                          type="button"
                          onClick={() => {
                            playCue('tap');
                            setReplyPreference(pref.id);
                          }}
                          className={`rounded-[6px] font-mono text-[11px] transition-colors cursor-pointer ${
                            replyPreference === pref.id
                              ? 'bg-[var(--surface)] text-[var(--text)] font-medium shadow-xs border border-[var(--border)]'
                              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                          }`}
                        >
                          {pref.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Paso 3: Mensaje */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="contact-message" className="font-mono text-xs text-[var(--text-2)]">
                    {t('03 · Tu mensaje *', '03 · Your message *')}
                  </label>
                  <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                    {message.length} / {maxMessageLen}
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] focus-within:border-[var(--violet)] focus-within:ring-2 focus-within:ring-[var(--violet)]/15 transition-all">
                  <textarea
                    id="contact-message"
                    rows={5}
                    maxLength={maxMessageLen}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={locale === 'es' ? activeTopicObj.placeholderEs : activeTopicObj.placeholderEn}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-err' : undefined}
                    className="w-full p-3.5 bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/75 focus:outline-none resize-y"
                  />
                  <div className="h-[2px] w-full bg-[var(--border)]/50">
                    <div
                      className="h-full bg-[var(--violet)] transition-all duration-200"
                      style={{ width: `${messagePct}%` }}
                    />
                  </div>
                </div>

                {errors.message && (
                  <p id="contact-message-err" className="text-xs text-[var(--danger)] mt-1">{errors.message}</p>
                )}
              </div>

              <div>
                <label className="inline-flex items-start gap-2.5 text-xs text-[var(--text-2)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 rounded border-[var(--border)] bg-[var(--bg-inset)]"
                  />
                  <span>
                    {t('Acepto el uso de estos datos únicamente para responder mi consulta según la ', 'I agree to these details being used solely to reply under our ')}
                    <Link to="/privacy" className="text-[var(--violet)] hover:underline">
                      {t('Política de Privacidad', 'Privacy Policy')}
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && <p className="text-xs text-[var(--danger)] mt-1">{errors.consent}</p>}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)]/65">
                <Button type="submit" variant="primary" size="lg" loading={loading}>
                  <span>{t('Preparar y enviar mensaje', 'Prepare & send message')}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {t('Canal directo:', 'Direct inbox:')}{' '}
                  <span className="text-[var(--text-2)]">{CONTACT_EMAIL}</span>
                </span>
              </div>
            </form>
          )}
        </SpotlightCard>
      </section>
    </div>
  );
}
