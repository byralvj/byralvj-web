import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { useI18n } from '../../lib/i18n';
import { useToast } from '../../lib/toast';

export interface CodeTokenLine {
  tokens: { text: string; tone?: 'keyword' | 'type' | 'string' | 'comment' | 'accent' | 'plain' }[];
}

interface CodeBlockProps {
  filename: string;
  label?: string;
  lines: CodeTokenLine[];
  rawCode: string;
}

const TONE_MAP: Record<string, string> = {
  keyword: 'text-[var(--violet)]',
  type: 'text-[var(--mint)]',
  string: 'text-[var(--text-body)]',
  comment: 'text-[var(--text-muted)] italic',
  accent: 'text-[var(--text)] font-medium',
  plain: 'text-[var(--text-2)]',
};

export function CodeBlock({ filename, label, lines, rawCode }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const { t } = useI18n();
  const { showToast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      showToast(
        t('Fragmento copiado', 'Snippet copied'),
        t('Pseudo-código ilustrativo copiado al portapapeles.', 'Illustrative pseudo-code copied to clipboard.'),
        'success'
      );
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast(t('No se pudo copiar', 'Copy unavailable'));
    }
  };

  return (
    <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-[inset_0_1px_0_var(--glass-specular)]">
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--surface-chrome)]">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs text-[var(--text)] truncate">{filename}</span>
          <span className="text-[var(--border)]" aria-hidden="true">/</span>
          <span className="font-mono text-[11px] text-[var(--text-2)] whitespace-nowrap">
            {label ?? t('Pseudo-código ilustrativo', 'Illustrative pseudo-code')}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={t('Copiar código ilustrativo', 'Copy illustrative code')}
          className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-2)] hover:text-[var(--text)] hover:border-[var(--violet)]/45 transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[var(--mint)]" strokeWidth={1.75} />
              <span className="text-[var(--mint)]">{t('Copiado', 'Copied')}</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" strokeWidth={1.5} />
              <span>{t('Copiar', 'Copy')}</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto p-4 font-mono text-[13px] leading-6 tabular-nums">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-black/[0.025] dark:hover:bg-white/[0.02]">
                <td className="select-none pr-4 text-right text-[11px] text-[var(--text-muted)] w-8 align-top">
                  {idx + 1}
                </td>
                <td className="whitespace-pre">
                  {line.tokens.length === 0 ? (
                    ' '
                  ) : (
                    line.tokens.map((tok, tIdx) => (
                      <span key={tIdx} className={TONE_MAP[tok.tone ?? 'plain']}>
                        {tok.text}
                      </span>
                    ))
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
