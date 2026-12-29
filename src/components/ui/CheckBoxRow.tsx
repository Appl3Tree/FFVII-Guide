import { cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import { SpoilerText } from '../SpoilerText';

export interface CheckBoxRowProps {
  id: string;
  checked: boolean;
  onToggle: () => void;
  label: ReactNode;
  subtitle?: ReactNode;
  badge?: ReactNode;
  monoTag?: string;
  compact?: boolean;
  className?: string;
}

export function CheckBoxRow({
  id,
  checked,
  onToggle,
  label,
  subtitle,
  badge,
  monoTag,
  compact = false,
  className = '',
}: CheckBoxRowProps) {
  const labelId = `${id}-label`;
  const isSpoilerLabel = isValidElement(label) && label.type === SpoilerText;
  const renderedLabel = isSpoilerLabel
    ? cloneElement(label as ReactElement<{ textId?: string }>, { textId: labelId })
    : label;

  return (
    <div
      onClick={(e) => {
        const target = e.target as HTMLElement | null;
        if (target?.closest('button, a, input, label, select, textarea, summary')) {
          return;
        }
        onToggle();
      }}
      className={`group flex cursor-pointer items-start gap-3 rounded-md border transition-colors ${
        compact ? 'px-2.5 py-2' : 'px-3 py-2.5'
      } ${
        checked
          ? 'border-emerald-700/60 bg-emerald-500/12 dark:border-emerald-400/55 dark:bg-emerald-500/18'
          : 'ff7-panel hover:border-blue-900/70 dark:hover:border-emerald-300/75'
      } ${className}`}
    >
      <label
        htmlFor={id}
        className="relative mt-0.5 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center"
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          aria-labelledby={labelId}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={`flex h-5 w-5 items-center justify-center rounded border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-slate-900 peer-focus-visible:ring-offset-1 dark:peer-focus-visible:ring-emerald-300 ${
            checked
              ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950'
              : 'border-slate-700 bg-white dark:border-blue-200/80 dark:bg-slate-950'
          }`}
        >
          {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
        </span>
      </label>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {monoTag && (
            <span className="rounded bg-blue-950/10 px-1.5 py-0.5 font-mono text-xs font-semibold text-ink-secondary dark:bg-emerald-300/15 dark:text-emerald-200">
              {monoTag}
            </span>
          )}
          <span
            id={isSpoilerLabel ? undefined : labelId}
            className={`text-sm font-semibold leading-snug ${
              checked
                ? 'text-ink-secondary line-through decoration-emerald-600/80 dark:text-emerald-200'
                : 'text-ink'
            }`}
          >
            {renderedLabel}
          </span>
          {badge}
        </div>
        {subtitle && (
          <div className="mt-0.5 text-xs leading-relaxed text-ink-secondary dark:text-blue-100/90">
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}
