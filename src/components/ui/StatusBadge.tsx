import { Compass, Layers, Sparkles, Wrench } from 'lucide-react';
import { ProjectStatus, STATUS_LABELS } from '../../content/site';
import { useI18n } from '../../lib/i18n';

interface StatusBadgeProps {
  status: ProjectStatus;
  compact?: boolean;
  showTooltip?: boolean;
}

export function StatusBadge({ status, compact = false }: StatusBadgeProps) {
  const { locale } = useI18n();
  const info = STATUS_LABELS[status];
  const label = locale === 'es' ? info.es : info.en;
  const title = locale === 'es' ? info.meaningEs : info.meaningEn;

  const iconProps = { className: 'w-3 h-3 shrink-0', strokeWidth: 1.75, 'aria-hidden': true as const };

  const visual = {
    development: {
      icon: <Wrench {...iconProps} className="w-3 h-3 shrink-0 text-[var(--mint)]" />,
      accentText: 'text-[var(--mint)]',
      border: 'border-[var(--mint)]/30 bg-[var(--mint)]/[0.08]',
    },
    research: {
      icon: <Compass {...iconProps} className="w-3 h-3 shrink-0 text-[var(--violet)]" />,
      accentText: 'text-[var(--violet)]',
      border: 'border-[var(--violet)]/30 bg-[var(--violet)]/[0.08]',
    },
    future: {
      icon: <Sparkles {...iconProps} className="w-3 h-3 shrink-0 text-[var(--text-2)]" />,
      accentText: 'text-[var(--text-2)]',
      border: 'border-[var(--border)] bg-[var(--surface)]',
    },
    concept: {
      icon: <Layers {...iconProps} className="w-3 h-3 shrink-0 text-[var(--text-2)]" />,
      accentText: 'text-[var(--text-2)]',
      border: 'border-[var(--border)] bg-[var(--surface)]',
    },
  }[status];

  if (compact) {
    return (
      <span
        title={title}
        className={`inline-flex items-center gap-1.5 font-mono text-[11px] leading-none whitespace-nowrap shrink-0 ${visual.accentText}`}
      >
        {visual.icon}
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2.5 py-1 font-mono text-[11px] font-medium leading-none whitespace-nowrap shrink-0 ${visual.border} ${visual.accentText}`}
    >
      {visual.icon}
      <span>{label}</span>
    </span>
  );
}
