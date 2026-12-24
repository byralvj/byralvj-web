import {
  ArrowDown,
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Clapperboard,
  Code2,
  Copy,
  Landmark,
  Mail,
  Palette,
  Scale,
  Send,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import React, { useEffect, useMemo, useState } from 'react';
import { Button } from '../components/ui/Button';
import { Accordion, Breadcrumbs } from '../components/ui/Primitives';
import { PRECISION_EASE, Reveal } from '../components/ui/Reveal';
import { ScrambleText } from '../components/ui/ScrambleText';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { CircuitTraceDivider2D, SiliconPinMicro2D } from '../components/ui/TechSvgDetails';
import { CAREER_OPEN_ROLES, type CareerCategory, type CareerRole } from '../content/careers';
import { CONTACT_EMAIL_PLACEHOLDER } from '../content/site';
import { useI18n } from '../lib/i18n';
import { Link, useRouter } from '../lib/router';
import { useSound } from '../lib/sound';
import { useToast } from '../lib/toast';

type FilterGroup = 'all' | 'tech' | 'business' | 'growth' | 'legal';
type AvailabilityType = 'full-time' | 'part-time' | 'project' | 'internship';

function RoleCategoryIcon({ category, active }: { category: CareerCategory; active: boolean }) {
  const cls = `w-4 h-4 shrink-0 transition-colors ${active ? 'text-[var(--violet)]' : 'text-[var(--text-2)]'}`;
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

function matchesGroup(category: CareerCategory, group: FilterGroup): boolean {
  if (group === 'all') return true;
  if (group === 'tech') return category === 'engineering' || category === 'design';
  if (group === 'business') return category === 'finance' || category === 'operations';
  if (group === 'growth') return category === 'marketing' || category === 'media';
  if (group === 'legal') return category === 'legal';
  return true;
}

export function CareersPage() {
  const { search } = useRouter();
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const { showToast } = useToast();
  const prefersReduced = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<FilterGroup>('all');
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(CAREER_OPEN_ROLES[0]?.id ?? null);

  // Workbench de postulación directa
  const [selectedRoleId, setSelectedRoleId] = useState<string>(CAREER_OPEN_ROLES[0]?.id ?? 'open');
  const [customRoleTitle, setCustomRoleTitle] = useState('');
  const [availability, setAvailability] = useState<AvailabilityType>('full-time');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [note, setNote] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const qRole = params.get('role');
    if (!qRole) return;
    if (qRole === 'open') {
      setSelectedRoleId('open');
      window.setTimeout(() => {
        document.getElementById('apply-workbench')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }, 120);
      return;
    }
    const found = CAREER_OPEN_ROLES.find((r) => r.id === qRole);
    if (found) {
      setActiveFilter('all');
      setSelectedRoleId(found.id);
      setExpandedRoleId(found.id);
      window.setTimeout(() => {
        document.getElementById(`role-card-${found.id}`)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      }, 140);
    }
  }, [prefersReduced, search]);

  const categories: { id: FilterGroup; label: string; count: number }[] = useMemo(
    () => [
      { id: 'all', label: t('Todas', 'All'), count: CAREER_OPEN_ROLES.length },
      {
        id: 'tech',
        label: t('Tecnología & Diseño', 'Tech & Design'),
        count: CAREER_OPEN_ROLES.filter((r) => matchesGroup(r.category, 'tech')).length,
      },
      {
        id: 'business',
        label: t('Finanzas & Admin', 'Finance & Admin'),
        count: CAREER_OPEN_ROLES.filter((r) => matchesGroup(r.category, 'business')).length,
      },
      {
        id: 'growth',
        label: t('Marketing & Video', 'Marketing & Media'),
        count: CAREER_OPEN_ROLES.filter((r) => matchesGroup(r.category, 'growth')).length,
      },
      {
        id: 'legal',
        label: t('Derecho & Legal', 'Law & Legal'),
        count: CAREER_OPEN_ROLES.filter((r) => matchesGroup(r.category, 'legal')).length,
      },
    ],
    [t]
  );

  const filteredRoles = useMemo(
    () => CAREER_OPEN_ROLES.filter((r) => matchesGroup(r.category, activeFilter)),
    [activeFilter]
  );

  const selectedRoleObj: CareerRole | undefined = CAREER_OPEN_ROLES.find((r) => r.id === selectedRoleId);
  const activeTargetLabel =
    selectedRoleId === 'open'
      ? customRoleTitle.trim() || t('Postulación abierta / Otro perfil', 'Open application / Other role')
      : selectedRoleObj?.title[locale] ?? t('Postulación general', 'General application');

  const availabilityLabel: Record<AvailabilityType, string> = {
    'full-time': t('Tiempo completo', 'Full-time'),
    'part-time': t('Medio tiempo', 'Part-time'),
    project: t('Por proyecto', 'Project-based'),
    internship: t('Pasantía', 'Internship'),
  };

  const applyForRole = (roleId: string, prefillSample = false) => {
    playCue('switch');
    setSubmitted(false);
    setSelectedRoleId(roleId);
    if (prefillSample) {
      const target = CAREER_OPEN_ROLES.find((r) => r.id === roleId);
      if (target) {
        setNote(target.samplePitch[locale]);
      }
    }
    document.getElementById('apply-workbench')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const quickTemplates = [
    {
      id: 'direct-impact',
      label: t('“Quiero liderar esta área”', '“I want to own this area”'),
      apply: () => {
        playCue('tap');
        if (selectedRoleObj) {
          setNote(selectedRoleObj.samplePitch[locale]);
        } else {
          setNote(
            t(
              `Hola equipo BYRALVJ, quiero integrarme como ${customRoleTitle.trim() || 'especialista'} para impulsar resultados concretos en la empresa. Comparto mi experiencia y disponibilidad para conversar.`,
              `Hello BYRALVJ team, I would like to join as ${customRoleTitle.trim() || 'a specialist'} to drive measurable execution at BYRALVJ.`
            )
          );
        }
      },
    },
    {
      id: 'track-record',
      label: t('“Adjunto portafolio / experiencia”', '“Sharing my track record”'),
      apply: () => {
        playCue('tap');
        setNote(
          t(
            'Hola equipo BYRALVJ, comparto enlaces a proyectos y resultados reales que respaldan mi perfil. Busco sumarme a un equipo exigente con visión de largo plazo.',
            'Hello BYRALVJ team, I am sharing real projects and measurable results backing my background. I want to join a high-conviction team built for the long haul.'
          )
        );
      },
    },
    {
      id: 'flexible',
      label: t('“Propuesta por proyecto / asesoría”', '“Retainer or project scope”'),
      apply: () => {
        playCue('tap');
        setAvailability('part-time');
        setNote(
          t(
            'Hola BYRALVJ, propongo colaborar de forma ágil por objetivos o asesoría continua en esta especialidad, con disponibilidad inmediata para coordinar una reunión.',
            'Hello BYRALVJ, I would like to propose a focused retainer or milestone-based engagement in this discipline with immediate availability for an intro call.'
          )
        );
      },
    },
  ];

  const isNameValid = name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const maxNoteLen = 700;
  const notePct = Math.min(100, Math.round((note.length / maxNoteLen) * 100));

  const formattedCandidateBrief = [
    `Convocatoria BYRALVJ: ${activeTargetLabel}`,
    `Modalidad: ${availabilityLabel[availability]}`,
    `Candidato/a: ${name}${locationInput ? ` · ${locationInput}` : ''}`,
    `Correo: ${email}`,
    `Portafolio / CV / LinkedIn / GitHub: ${portfolio.trim() || 'No adjuntado'}`,
    '',
    note,
  ].join('\n');

  const handleCopyText = (text: string, label: string) => {
    playCue('tap');
    navigator.clipboard?.writeText(text).catch(() => {});
    showToast(label, text, 'success');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    const nextErrors: Record<string, string> = {};
    if (!isNameValid) nextErrors.name = t('Ingresa tu nombre completo.', 'Please enter your full name.');
    if (!isEmailValid) {
      nextErrors.email = t('Ingresa un correo electrónico válido.', 'Please enter a valid email address.');
    }
    if (selectedRoleId === 'open' && !customRoleTitle.trim()) {
      nextErrors.customRole = t('Indícanos en qué puesto o disciplina postulas.', 'Specify the role or discipline you are pitching.');
    }
    if (note.trim().length < 12) {
      nextErrors.note = t('Cuéntanos brevemente tu enfoque, logros y qué quieres impulsar.', 'Briefly share your background, achievements, and what you want to drive.');
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      playCue('confirm');
      showToast(
        t('Postulación preparada', 'Application brief ready'),
        t('Tu ficha está lista para enviarse al equipo de BYRALVJ.', 'Your brief is ready to send to the BYRALVJ team.'),
        'success'
      );
    }, 400);
  };

  const inputClass =
    'w-full h-11 px-3.5 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/75 focus:border-[var(--violet)] focus:ring-2 focus:ring-[var(--violet)]/15 transition-all';

  return (
    <div className="max-w-[1260px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <Breadcrumbs />

      {/* HERO DE ALTO IMPACTO Y VISIÓN */}
      <section className="pb-10 border-b border-[var(--border)] space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[var(--violet)]">
              <SiliconPinMicro2D className="w-3.5 h-3.5 shrink-0" />
              <ScrambleText
                text={t('Convocatoria de Talento BYRALVJ · Cochabamba / Remoto', 'BYRALVJ Talent & Leadership · Cochabamba / Remote')}
                mode="scramble"
                trigger="mount"
                duration={420}
              />
            </div>

            <h1 className="font-display font-semibold text-3xl sm:text-5xl lg:text-[54px] leading-[1.03] tracking-[-0.035em] text-balance">
              <ScrambleText
                text={t(
                  'Construye tecnología con carácter. Lidera tu frente en BYRALVJ.',
                  'Build technology with conviction. Own your craft at BYRALVJ.'
                )}
                mode="typewriter"
                trigger="mount"
                delay={35}
                duration={640}
                textClassName="byral-text-metallic"
              />
            </h1>

            <p className="text-base sm:text-[17.5px] text-[var(--text-body)] leading-relaxed max-w-[62ch]">
              {t(
                'No buscamos llenar escritorios: reunimos talento ambicioso en ingeniería, finanzas, derecho, administración, marketing y diseño para escalar una compañía tecnológica sólida desde Bolivia hacia el mundo.',
                'We do not hire to fill seats. We unite driven builders across engineering, finance, law, operations, marketing, and design to scale an enduring technology company.'
              )}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="primary"
                size="md"
                onClick={() => document.getElementById('open-roles-board')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })}
              >
                <span>{t('Explorar convocatorias', 'Explore openings')}</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => applyForRole('open')}
              >
                <span>{t('Postulación directa', 'Direct pitch')}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
              </Button>
            </div>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              {t('07 frentes estratégicos · Revisión directa con dirección', '07 core tracks · Direct review with leadership')}
            </p>
          </div>
        </div>

        {/* Tres pilares de ambición y ejecución */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px rounded-[12px] overflow-hidden border border-[var(--border)] bg-[var(--border)]">
          {[
            {
              tag: t('01 · Alcance real', '01 · Real scope'),
              title: t('Tecnología, negocio y respaldo legal', 'Engineering, business & legal rigor'),
              desc: t('Cada área sostiene un producto y una empresa pensada para escalar en serio.', 'Every discipline powers enduring software and disciplined operations.'),
            },
            {
              tag: t('02 · Criterio y poder de acción', '02 · Autonomy & ownership'),
              title: t('Autonomía con metas claras', 'Autonomy backed by clear outcomes'),
              desc: t('Valoramos personas que proponen, ejecutan y responden por sus decisiones.', 'We back people who take initiative, execute cleanly, and own results.'),
            },
            {
              tag: t('03 · Visión a largo plazo', '03 · Long-term vision'),
              title: t('Crecimiento directo hacia liderazgo', 'Direct path to core leadership'),
              desc: t('Quienes construyen la base hoy lideran los equipos y áreas de mañana.', 'Builders who lay the foundation today lead tomorrow’s departments.'),
            },
          ].map((pillar) => (
            <div key={pillar.tag} className="bg-[var(--surface)]/92 p-4 sm:p-5 space-y-1.5">
              <span className="font-mono text-[10.5px] text-[var(--violet)] block">{pillar.tag}</span>
              <p className="font-display font-medium text-sm text-[var(--text)]">{pillar.title}</p>
              <p className="text-xs text-[var(--text-2)] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BLOQUE 01: CONVOCATORIAS ACTIVAS CON DESGLOSE COMPLETO */}
      <section id="open-roles-board" className="py-12 sm:py-14 border-b border-[var(--border)] space-y-7 scroll-mt-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-xs text-[var(--violet)]">
              {t('01 · Convocatorias abiertas por departamento', '01 · Active openings by department')}
            </p>
            <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--text)]">
              {t('Elige tu área de impacto y revisa el perfil completo', 'Select your area and inspect the full role brief')}
            </h2>
          </div>

          {/* Barra de filtro por área con layoutId */}
          <div
            role="tablist"
            aria-label={t('Filtrar convocatorias por departamento', 'Filter openings by department')}
            className="flex flex-wrap items-center gap-1 p-1 rounded-[10px] border border-[var(--border)] bg-[var(--surface)]"
          >
            {categories.map((cat) => {
              const selected = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    playCue('tap');
                    setActiveFilter(cat.id);
                  }}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selected ? 'text-[var(--text)] font-medium' : 'text-[var(--text-2)] hover:text-[var(--text)]'
                  }`}
                >
                  {selected && !prefersReduced && (
                    <motion.span
                      layoutId="careers-filter-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[7px] bg-[var(--bg-elevated)] ring-1 ring-[var(--violet)]/45"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span className="relative z-10 text-[10px] text-[var(--violet)] tabular-nums">
                    {String(cat.count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lista interactiva de convocatorias */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredRoles.map((role) => {
              const isExpanded = expandedRoleId === role.id;
              const isChosenForApply = selectedRoleId === role.id;

              return (
                <motion.article
                  key={role.id}
                  id={`role-card-${role.id}`}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: PRECISION_EASE }}
                  className={`rounded-[14px] border transition-colors overflow-hidden scroll-mt-24 ${
                    isChosenForApply || isExpanded
                      ? 'border-[var(--violet)]/55 bg-[var(--surface)] shadow-[0_12px_32px_rgba(98,70,234,0.06)]'
                      : 'border-[var(--border)] bg-[var(--surface)]/80 hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    <div className="flex items-start gap-4 min-w-0">
                      <span
                        className={`hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-[10px] border shrink-0 mt-0.5 transition-colors ${
                          isExpanded || isChosenForApply
                            ? 'border-[var(--violet)]/50 bg-[var(--violet)]/10'
                            : 'border-[var(--border)] bg-[var(--bg-inset)]'
                        }`}
                      >
                        <RoleCategoryIcon category={role.category} active={isExpanded || isChosenForApply} />
                      </span>

                      <div className="space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-[var(--text-muted)]">
                          <span className="text-[var(--violet)] font-medium tabular-nums">{role.code}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--text)] font-medium">{role.departmentLabel[locale]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{role.modality[locale]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{role.location[locale]}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="sm:hidden">
                            <RoleCategoryIcon category={role.category} active={isExpanded || isChosenForApply} />
                          </span>
                          <h3 className="font-display font-semibold text-lg sm:text-[21px] text-[var(--text)] tracking-[-0.015em]">
                            {role.title[locale]}
                          </h3>
                        </div>

                        <p className="text-sm text-[var(--text-2)] leading-relaxed max-w-[68ch]">
                          {role.summary[locale]}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          playCue('tap');
                          setExpandedRoleId((curr) => (curr === role.id ? null : role.id));
                        }}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--violet)]/50 font-mono text-xs text-[var(--text-2)] hover:text-[var(--text)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>{isExpanded ? t('Ocultar desglose', 'Hide details') : t('Ver desglose', 'Inspect brief')}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-[var(--violet)]' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => applyForRole(role.id, true)}
                      >
                        <span>{t('Postularme', 'Apply now')}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: PRECISION_EASE }}
                        className="overflow-hidden border-t border-[var(--border)]/80 bg-[var(--bg-elevated)]/70"
                      >
                        <div className="p-5 sm:p-6 space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                            <div className="space-y-2.5">
                              <p className="font-mono text-[11px] text-[var(--violet)]">
                                {t('Misión del puesto', 'Mission & scope')}
                              </p>
                              <ul className="space-y-2 text-[var(--text-2)] leading-relaxed">
                                {role.responsibilities[locale].map((line, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--violet)] shrink-0" aria-hidden="true" />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-2.5">
                              <p className="font-mono text-[11px] text-[var(--violet)]">
                                {t('Perfil y criterio', 'What sets you apart')}
                              </p>
                              <ul className="space-y-2 text-[var(--text-2)] leading-relaxed">
                                {role.requirements[locale].map((line, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--text)]/55 shrink-0" aria-hidden="true" />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-2.5">
                              <p className="font-mono text-[11px] text-[var(--violet)]">
                                {t('Qué construyes con nosotros', 'What you build & gain')}
                              </p>
                              <ul className="space-y-2 text-[var(--text-2)] leading-relaxed">
                                {role.offering[locale].map((line, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--violet-bright)] shrink-0" aria-hidden="true" />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-[var(--border)]/65 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--text-muted)]">
                              <span className="text-[var(--violet)]">{t('Dominios clave:', 'Focus stack:')}</span>
                              <span>{role.tools.join(' · ')}</span>
                            </div>

                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => applyForRole(role.id, true)}
                              className="shrink-0"
                            >
                              <span>{t('Postular a esta convocatoria', 'Apply for this role')}</span>
                              <ArrowDown className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Propuesta abierta de alto nivel */}
        <Reveal className="rounded-[14px] border border-dashed border-[var(--violet)]/45 bg-[var(--violet)]/[0.04] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs text-[var(--violet)] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('¿Tienes un perfil extraordinario fuera de estas áreas?', 'Strong track record outside these tracks?')}</span>
            </p>
            <p className="text-sm text-[var(--text-body)] max-w-[64ch]">
              {t(
                'Si dominas desarrollo móvil, infraestructura cloud, ventas B2B, comunicación estratégica o investigación aplicada, preséntanos tu propuesta directa.',
                'If you excel in mobile engineering, cloud infrastructure, B2B sales, communications, or applied R&D, pitch your role directly.'
              )}
            </p>
          </div>
          <Button
            variant="secondary"
            size="md"
            onClick={() => applyForRole('open')}
            className="shrink-0"
          >
            <span>{t('Proponer mi incorporación', 'Pitch my role')}</span>
            <ArrowDown className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
          </Button>
        </Reveal>
      </section>

      <CircuitTraceDivider2D />

      {/* BLOQUE 02: VISIÓN DE EQUIPO + FORMULARIO DE POSTULACIÓN */}
      <section id="apply-workbench" className="pt-10 pb-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start scroll-mt-24">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2.5">
            <p className="font-mono text-xs text-[var(--violet)]">
              {t('02 · Estándar BYRALVJ', '02 · The BYRALVJ standard')}
            </p>
            <h2 className="font-display font-semibold text-2xl text-[var(--text)]">
              {t('Ambición compartida, autonomía real y ejecución impecable.', 'Shared ambition, real ownership, and crisp execution.')}
            </h2>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              {t(
                'Nos importa mucho más lo que sabes resolver y la visión con la que trabajas que un currículum genérico. Queremos gente con empuje para construir empresa en serio.',
                'We value what you can execute and the conviction behind your work far more than buzzword-heavy resumes.'
              )}
            </p>
          </div>

          <Accordion
            items={[
              {
                id: 'impact',
                question: t('Resultados por encima de burocracia', 'Impact over bureaucracy'),
                answer: t(
                  'Cuidamos el tiempo productivo de cada área. Medimos avance real en producto, orden financiero, campañas o contratos resueltos.',
                  'We protect focused execution across every department and measure progress by shipped outcomes.'
                ),
              },
              {
                id: 'direct',
                question: t('Evaluación ágil y directa con dirección', 'Fast, direct evaluation'),
                answer: t(
                  'Cada postulación llega sin filtros robotizados al equipo fundador para coordinar conversación o caso práctico según la vacante.',
                  'Every brief is reviewed directly by BYRALVJ leadership for a focused conversation or practical case.'
                ),
              },
              {
                id: 'growth',
                question: t('Desde Cochabamba con ambición global', 'From Cochabamba to global standards'),
                answer: t(
                  'Trabajamos desde Bolivia combinando presencia local estratégica en áreas operativas y talento remoto de primer nivel.',
                  'Operating from Bolivia with on-site strategic roles and remote collaboration across specialized tracks.'
                ),
              },
            ]}
          />

          <div className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)]/85 p-4 flex items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <p className="font-display font-medium text-sm text-[var(--text)]">
                {t('¿Buscas nuestra dirección o contacto comercial?', 'Need our address or general inquiry?')}
              </p>
              <p className="text-xs text-[var(--text-2)]">
                {t('Mira el mapa en Cochabamba y todos los canales en Contacto.', 'View our Cochabamba map and direct channels on Contact.')}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 font-mono text-xs text-[var(--violet)] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{t('Ir a Contacto →', 'Go to Contact →')}</span>
            </Link>
          </div>
        </div>

        {/* Mesa interactiva de postulación */}
        <SpotlightCard className="lg:col-span-7 p-6 sm:p-8">
          {submitted ? (
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: PRECISION_EASE }}
              className="py-6 space-y-6"
            >
              <div className="text-center space-y-3">
                <svg viewBox="0 0 40 40" className="w-11 h-11 mx-auto" aria-hidden="true">
                  <circle cx="20" cy="20" r="18" fill="color-mix(in srgb, var(--violet) 12%, transparent)" stroke="var(--violet)" strokeWidth="1.5" />
                  <motion.path
                    d="M 12.5 20.5 L 17.5 25.5 L 27.5 15"
                    fill="none"
                    stroke="var(--violet-bright)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                </svg>
                <h3 className="font-display font-semibold text-2xl text-[var(--text)]">
                  {t('Tu ficha de postulación está lista', 'Your application brief is ready')}
                </h3>
                <p className="text-sm text-[var(--text-2)] max-w-md mx-auto leading-relaxed">
                  {t(
                    'Envía esta ficha directamente desde tu correo o cópiala para adjuntar tu CV y portafolio.',
                    'Send this brief straight from your mail app or copy it to attach your resume and work samples.'
                  )}
                </p>
              </div>

              <div className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-inset)] p-4 font-mono text-xs text-[var(--text-2)] whitespace-pre-wrap leading-relaxed">
                {formattedCandidateBrief}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL_PLACEHOLDER}?subject=${encodeURIComponent(`[Convocatoria BYRALVJ · ${activeTargetLabel}] ${name}`)}&body=${encodeURIComponent(formattedCandidateBrief)}`}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-[8px] bg-[#111318] text-[#F6F6F2] dark:bg-[#F4F5F7] dark:text-[#08090B] text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('Enviar postulación por correo', 'Send via email app')}</span>
                </a>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => handleCopyText(formattedCandidateBrief, t('Postulación copiada', 'Application copied'))}
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('Copiar ficha', 'Copy brief')}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  onClick={() => {
                    setSubmitted(false);
                    setNote('');
                  }}
                >
                  <span>{t('Editar o enviar otra', 'Edit or send another')}</span>
                </Button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="pb-4 border-b border-[var(--border)]/75 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--violet)]">
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('Postulación directa al equipo BYRALVJ', 'Direct candidate brief')}</span>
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

              {/* Paso 1: Selección de convocatoria */}
              <div className="space-y-2.5">
                <span className="block font-mono text-xs text-[var(--text-2)]">
                  {t('01 · Selecciona la convocatoria o área', '01 · Select role or department')}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CAREER_OPEN_ROLES.map((r) => {
                    const active = selectedRoleId === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          playCue('tap');
                          setSelectedRoleId(r.id);
                        }}
                        className={`text-left p-2.5 rounded-[8px] border transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--violet)] bg-[var(--violet)]/[0.08]'
                            : 'border-[var(--border)] bg-[var(--bg-inset)]/60 hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-xs font-medium truncate ${active ? 'text-[var(--text)]' : 'text-[var(--text-2)]'}`}>
                            {r.title[locale]}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--violet)] shrink-0">{r.code}</span>
                        </div>
                        <p className="font-mono text-[10px] text-[var(--text-muted)] truncate mt-0.5">
                          {r.departmentLabel[locale]} · {r.modality[locale]}
                        </p>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      playCue('tap');
                      setSelectedRoleId('open');
                    }}
                    className={`text-left p-2.5 rounded-[8px] border transition-colors cursor-pointer ${
                      selectedRoleId === 'open'
                        ? 'border-[var(--violet)] bg-[var(--violet)]/[0.08]'
                        : 'border-dashed border-[var(--border-strong)] bg-[var(--bg-inset)]/40 hover:border-[var(--violet)]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs font-medium truncate ${selectedRoleId === 'open' ? 'text-[var(--text)]' : 'text-[var(--text-2)]'}`}>
                        {t('Otra área / Postulación abierta', 'Other discipline / Open pitch')}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--violet)] shrink-0">+</span>
                    </div>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] truncate mt-0.5">
                      {t('Proponer puesto personalizado', 'Propose custom role')}
                    </p>
                  </button>
                </div>

                {selectedRoleId === 'open' && (
                  <div className="pt-1">
                    <label htmlFor="career-custom-role" className="block font-mono text-xs text-[var(--text-2)] mb-1.5">
                      {t('¿En qué puesto o especialidad quieres integrarte? *', 'Which role or specialization are you pitching? *')}
                    </label>
                    <input
                      id="career-custom-role"
                      type="text"
                      value={customRoleTitle}
                      onChange={(e) => setCustomRoleTitle(e.target.value)}
                      placeholder={t('Ej. Desarrollador Móvil, Analista Tributario, Ventas B2B...', 'e.g. Mobile Developer, Tax Analyst, B2B Sales...')}
                      className={inputClass}
                    />
                    {errors.customRole && <p className="text-xs text-[var(--danger)] mt-1">{errors.customRole}</p>}
                  </div>
                )}
              </div>

              {/* Paso 2: Datos personales */}
              <div className="space-y-4">
                <span className="block font-mono text-xs text-[var(--text-2)]">
                  {t('02 · Tus datos y respaldo profesional', '02 · Contact details & credentials')}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="career-name" className="font-mono text-xs text-[var(--text-2)]">
                        {t('Nombre completo *', 'Full name *')}
                      </label>
                      {isNameValid && <Check className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />}
                    </div>
                    <input
                      id="career-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('Ej. Mateo Rojas', 'e.g. Mateo Rojas')}
                      aria-invalid={Boolean(errors.name)}
                      className={inputClass}
                    />
                    {errors.name && <p className="text-xs text-[var(--danger)] mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="career-email" className="font-mono text-xs text-[var(--text-2)]">
                        {t('Correo electrónico *', 'Email *')}
                      </label>
                      {isEmailValid && <Check className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />}
                    </div>
                    <input
                      id="career-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('tu@correo.com', 'you@domain.com')}
                      aria-invalid={Boolean(errors.email)}
                      className={inputClass}
                    />
                    {errors.email && <p className="text-xs text-[var(--danger)] mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="career-city" className="block font-mono text-xs text-[var(--text-2)] mb-1.5">
                      {t('Ciudad / País', 'City / Country')}
                    </label>
                    <input
                      id="career-city"
                      type="text"
                      value={locationInput}
                      onChange={(e) => setLocationInput(e.target.value)}
                      placeholder={t('Ej. Cochabamba, Bolivia / Remoto', 'e.g. Cochabamba / Remote')}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="career-portfolio" className="block font-mono text-xs text-[var(--text-2)] mb-1.5">
                      {t('CV, LinkedIn, GitHub o Portafolio', 'Resume, LinkedIn, GitHub, or Portfolio')}
                    </label>
                    <input
                      id="career-portfolio"
                      type="url"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-xs text-[var(--text-2)] mb-1.5">
                    {t('Disponibilidad preferida', 'Preferred availability')}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)]">
                    {(Object.keys(availabilityLabel) as AvailabilityType[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          playCue('tap');
                          setAvailability(mode);
                        }}
                        className={`py-2 px-2 rounded-[6px] font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                          availability === mode
                            ? 'bg-[var(--surface)] text-[var(--text)] font-medium shadow-xs border border-[var(--border)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                        }`}
                      >
                        {availabilityLabel[mode]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Paso 3: Presentación y atajos */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="career-note" className="font-mono text-xs text-[var(--text-2)]">
                    {t('03 · Tu experiencia y por qué quieres sumarte *', '03 · Your background and why you want to join *')}
                  </label>
                  <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                    {note.length} / {maxNoteLen}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
                  <span className="font-mono text-[10.5px] text-[var(--text-muted)] mr-1">
                    {t('Plantillas:', 'Starters:')}
                  </span>
                  {quickTemplates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={tpl.apply}
                      className="px-2.5 py-1 rounded-[6px] border border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--violet)]/55 font-mono text-[10.5px] text-[var(--text-2)] hover:text-[var(--text)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>

                <div className="relative overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] focus-within:border-[var(--violet)] focus-within:ring-2 focus-within:ring-[var(--violet)]/15 transition-all">
                  <textarea
                    id="career-note"
                    rows={5}
                    maxLength={maxNoteLen}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={
                      selectedRoleObj
                        ? selectedRoleObj.samplePitch[locale]
                        : t(
                            'Cuéntanos qué sabes hacer, logros concretos y cómo ves tu aporte dentro de BYRALVJ...',
                            'Share your track record, key achievements, and how you plan to create impact at BYRALVJ...'
                          )
                    }
                    aria-invalid={Boolean(errors.note)}
                    className="w-full p-3.5 bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]/75 focus:outline-none resize-y"
                  />
                  <div className="h-[2px] w-full bg-[var(--border)]/50">
                    <div
                      className="h-full bg-[var(--violet)] transition-all duration-200"
                      style={{ width: `${notePct}%` }}
                    />
                  </div>
                </div>

                {errors.note && <p className="text-xs text-[var(--danger)] mt-1">{errors.note}</p>}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)]/65">
                <Button type="submit" variant="primary" size="lg" loading={submitting}>
                  <span>{t('Preparar postulación', 'Prepare application')}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {t('Destino:', 'Inbox:')}{' '}
                  <span className="text-[var(--text-2)]">{CONTACT_EMAIL_PLACEHOLDER}</span>
                </span>
              </div>
            </form>
          )}
        </SpotlightCard>
      </section>
    </div>
  );
}
