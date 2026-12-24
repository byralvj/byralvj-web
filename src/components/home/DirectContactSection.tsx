import { ArrowRight, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import React, { useState } from 'react';
import { CONTACT_EMAIL, ECOSYSTEM_PROJECTS } from '../../content/site';
import { useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { useToast } from '../../lib/toast';
import { Button } from '../ui/Button';
import { PRECISION_EASE, Reveal, StaggerGroup, StaggerItem } from '../ui/Reveal';
import { ScrambleText } from '../ui/ScrambleText';

type TopicKey = 'nexo' | 'byle' | 'collab' | 'press';

export function DirectContactSection() {
  const { t } = useI18n();
  const { playCue } = useSound();
  const { showToast } = useToast();

  const [topic, setTopic] = useState<TopicKey>('collab');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const topics: { id: TopicKey; label: string }[] = [
    { id: 'collab', label: t('Colaboración técnica', 'Technical collaboration') },
    { id: 'nexo', label: t('Seguimiento NEXO', 'Follow NEXO') },
    { id: 'byle', label: t('Investigación BYLE', 'BYLE research') },
    { id: 'press', label: t('Prensa / general', 'Press / general') },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      playCue('tap');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      playCue('tap');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg(t('Escribe tu nombre para dirigir la respuesta.', 'Please include your name so we know how to reply.'));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMsg(t('Ingresa un correo electrónico válido.', 'Please enter a valid email address.'));
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMsg(t('Cuéntanos brevemente en qué te gustaría colaborar o conversar.', 'Share a brief note about what you would like to discuss.'));
      return;
    }

    setErrorMsg(null);
    playCue('switch');
    setSubmitted(true);
  };

  const nameInvalid = Boolean(errorMsg) && name.trim().length < 2;
  const emailInvalid = Boolean(errorMsg) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const messageInvalid = Boolean(errorMsg) && message.trim().length < 10;

  const selectedTopicLabel = topics.find((item) => item.id === topic)?.label ?? topics[0].label;
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[ByralVJ] ${selectedTopicLabel} — ${name.trim() || 'Contacto'}`
  )}&body=${encodeURIComponent(message.trim())}`;

  const formattedNote = [
    `Para: ${CONTACT_EMAIL}`,
    `Motivo: ${selectedTopicLabel}`,
    `De: ${name.trim()} (${email.trim()})`,
    '',
    message.trim(),
  ].join('\n');

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedNote);
      playCue('tap');
      setCopiedBrief(true);
      showToast(
        t('Mensaje copiado', 'Message copied'),
        t('Pégalo directamente en tu cliente o correo web si lo prefieres.', 'Paste it directly into any webmail client if preferred.'),
        'success'
      );
      window.setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      playCue('tap');
    }
  };

  return (
    <div className="max-w-[1340px] mx-auto px-4 sm:px-8 pb-16 sm:pb-24 -mt-4 relative z-10">
      <Reveal y={14}>
        <div className="byral-studio-bezel rounded-[16px] sm:rounded-[18px] p-5 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left column: Invitation, direct copyable email, social & GitHub */}
            <StaggerGroup stagger={0.08} replay className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <StaggerItem y={10} duration={0.42}>
                  <p className="font-mono text-xs text-[var(--violet)]">
                    <ScrambleText
                      text={t('06. Conversación directa y colaboraciones', '06. Direct conversation & collaboration')}
                      mode="scramble"
                      trigger="inView"
                      duration={440}
                    />
                  </p>
                </StaggerItem>
                <StaggerItem y={14} duration={0.48}>
                  <h2 data-cursor="headline" className="font-display font-semibold text-2xl sm:text-4xl text-balance">
                    <ScrambleText
                      text={t(
                        '¿Construimos juntos tecnología más humana?',
                        'Interested in building more humane technology?'
                      )}
                      mode="typewriter"
                      trigger="inView"
                      delay={60}
                      duration={580}
                      textClassName="byral-text-metallic"
                    />
                  </h2>
                </StaggerItem>
                <StaggerItem y={12} duration={0.45}>
                  <p className="text-sm sm:text-[15px] text-[var(--text-2)] leading-relaxed">
                    {t(
                      'Ya sea para seguir el avance de NEXO, intercambiar notas sobre BYLE o proponer una colaboración técnica o de desarrollo de software desde cualquier lugar.',
                      'Whether to follow NEXO’s progress, exchange notes on BYLE, or propose a software development or technical collaboration from anywhere.'
                    )}
                  </p>
                </StaggerItem>
              </div>

              {/* Copyable studio email & quick links */}
              <div className="pt-4 border-t border-[var(--border)] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-xs text-[var(--text)]">
                    <Mail className="w-4 h-4 text-[var(--violet)]" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--violet)] hover:border-[var(--violet)]/45 hover:bg-[var(--violet)]/[0.05] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--mint)]" aria-hidden="true" />
                        <span className="text-[var(--mint)]">{t('Copiado', 'Copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t('Copiar correo', 'Copy email')}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[var(--text-muted)]">
                  <span>Cochabamba, Bolivia</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={ECOSYSTEM_PROJECTS[0].githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1 text-[var(--text-2)] hover:text-[var(--violet)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:opacity-100" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true">·</span>
                  <Link
                    to="/contact"
                    className="group/link inline-flex items-center gap-1 text-[var(--text-2)] hover:text-[var(--violet)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t('Página de contacto', 'Full contact page')}</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover/link:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </StaggerGroup>

            {/* Right column: Interactive Collaboration Inquiry Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-[14px] border border-[var(--violet)]/35 bg-[var(--surface)] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-[var(--violet)]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{t('Nota preparada correctamente', 'Note prepared')}</span>
                  </div>
                  <h3 className="font-display font-semibold text-xl text-[var(--text)]">
                    {t(`Gracias, ${name.trim()}.`, `Thank you, ${name.trim()}.`)}
                  </h3>
                  <p className="text-sm text-[var(--text-2)] leading-relaxed">
                    {t(
                      'Tu mensaje está listo para enviarse directamente a través de tu cliente de correo al equipo de ByralVJ en Cochabamba.',
                      'Your note is ready to send directly through your mail client to the ByralVJ team in Cochabamba.'
                    )}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[var(--violet)] text-white text-xs font-medium hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_12px_28px_-14px_rgba(98,70,234,0.65)] transition-all duration-200 whitespace-nowrap shrink-0"
                    >
                      <span>{t('Enviar ahora por correo', 'Open in mail client')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--violet)]/45 hover:bg-[var(--violet)]/[0.05] hover:-translate-y-0.5 active:scale-[0.98] text-xs font-mono text-[var(--text)] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--mint)]" aria-hidden="true" />
                          <span>{t('Mensaje copiado', 'Message copied')}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[var(--violet)]" aria-hidden="true" />
                          <span>{t('Copiar mensaje completo', 'Copy full message')}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setCopiedBrief(false);
                        setMessage('');
                      }}
                      className="px-3 py-2 text-xs font-mono text-[var(--text-2)] hover:text-[var(--text)] transition-colors cursor-pointer"
                    >
                      {t('Escribir otra nota', 'Write another note')}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-[14px] border border-[var(--border)] bg-[var(--surface)]/85 p-5 sm:p-7 space-y-5 transition-[border-color,box-shadow] duration-300 focus-within:border-[var(--violet)]/35 focus-within:shadow-[0_24px_60px_-30px_rgba(98,70,234,0.45)]"
                >
                  <div className="space-y-2">
                    <span className="block font-mono text-[11px] text-[var(--text-muted)]">
                      {t('Motivo de conversación', 'Conversation topic')}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {topics.map((item) => {
                        const active = topic === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              playCue('tap');
                              setTopic(item.id);
                            }}
                            className={`px-3 py-1.5 rounded-[8px] font-mono text-[11px] border hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                              active
                                ? 'border-[var(--violet)] bg-[var(--violet)]/12 text-[var(--violet)] font-medium shadow-[0_6px_16px_-10px_rgba(98,70,234,0.6)]'
                                : 'border-[var(--border)] bg-[var(--bg-inset)] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/35'
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="font-mono text-[11px] text-[var(--text-2)]">
                        {t('Nombre', 'Name')}
                      </span>
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                        value={name}
                        aria-invalid={nameInvalid || undefined}
                        aria-describedby={nameInvalid ? 'contact-form-error' : undefined}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('Tu nombre o organización', 'Your name or organization')}
                        className="w-full rounded-[9px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] hover:border-[var(--border-strong)] focus:outline-none focus:border-[var(--violet)] focus:shadow-[0_0_0_4px_var(--focus-halo)] transition-[border-color,box-shadow] duration-200"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="font-mono text-[11px] text-[var(--text-2)]">
                        {t('Correo electrónico', 'Email address')}
                      </span>
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        inputMode="email"
                        required
                        value={email}
                        aria-invalid={emailInvalid || undefined}
                        aria-describedby={emailInvalid ? 'contact-form-error' : undefined}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nombre@dominio.com"
                        className="w-full rounded-[9px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] hover:border-[var(--border-strong)] focus:outline-none focus:border-[var(--violet)] focus:shadow-[0_0_0_4px_var(--focus-halo)] transition-[border-color,box-shadow] duration-200"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="font-mono text-[11px] text-[var(--text-2)]">
                      {t('Mensaje', 'Message')}
                    </span>
                    <textarea
                      rows={3}
                      name="message"
                      required
                      value={message}
                      aria-invalid={messageInvalid || undefined}
                      aria-describedby={messageInvalid ? 'contact-form-error' : undefined}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t(
                        'Cuéntanos sobre tu idea, consulta o interés en el ecosistema ByralVJ...',
                        'Tell us about your idea, technical note, or interest in the ByralVJ ecosystem...'
                      )}
                      className="w-full rounded-[9px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] hover:border-[var(--border-strong)] focus:outline-none focus:border-[var(--violet)] focus:shadow-[0_0_0_4px_var(--focus-halo)] transition-[border-color,box-shadow] duration-200 resize-none"
                    />
                  </label>

                  {errorMsg && (
                    <p id="contact-form-error" role="alert" className="font-mono text-xs text-rose-500">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 sm:gap-4 pt-1">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {t('Respuesta humana directa desde Cochabamba', 'Direct human reply from Cochabamba')}
                    </span>
                    <Button variant="primary" size="md" type="submit" className="w-full sm:w-auto justify-center">
                      <span>{t('Preparar mensaje', 'Prepare message')}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
