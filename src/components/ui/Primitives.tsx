import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

/* ---------------- Breadcrumbs (re-exported from dynamic path-aware module) ---------------- */
export { Breadcrumbs, resolveBreadcrumbs, type BreadcrumbItem } from './Breadcrumbs';

/* ---------------- Segmented Tabs with layoutId spring indicator ---------------- */
export interface TabOption<T extends string> {
  id: T;
  label: string;
  count?: number;
}

interface TabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
}

export function SegmentedTabs<T extends string>({ options, value, onChange, ariaLabel }: TabsProps<T>) {
  const groupId = useId();

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-1 p-1 rounded-[8px] bg-[var(--bg-inset)]/85 byral-glass-nav border border-[var(--border)] shadow-[inset_0_1px_2px_rgba(17,19,24,0.06)] dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.45)]"
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`relative px-3 py-1.5 text-xs font-medium rounded-[6px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
              active ? 'text-[var(--text)]' : 'text-[var(--text-2)] hover:text-[var(--text)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`tab-pill-${groupId}`}
                transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                className="absolute inset-0 rounded-[6px] bg-[var(--card)] border border-[var(--border)] shadow-[inset_0_1px_0_var(--glass-specular),0_1px_3px_rgba(17,19,24,0.06)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <span>{opt.label}</span>
              {typeof opt.count === 'number' && (
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    active ? 'text-[var(--violet)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {opt.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------------- Accordion ---------------- */
export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`acc-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between gap-4 py-4 text-left text-sm md:text-base font-medium text-[var(--text)] hover:text-[var(--violet)] transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-4 h-4 text-[var(--text-2)] shrink-0 transition-transform duration-150 ${
                  isOpen ? 'rotate-180 text-[var(--violet)]' : ''
                }`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div id={`acc-panel-${item.id}`} className="pb-4 text-sm text-[var(--text-2)] leading-relaxed max-w-[68ch]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Tooltip ---------------- */
export function Tooltip({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <span className="relative group inline-flex items-center">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-[6px] bg-[var(--card)] border border-[var(--border)] text-[11px] font-mono text-[var(--text)] whitespace-nowrap shadow-lg z-30"
      >
        {text}
      </span>
    </span>
  );
}
