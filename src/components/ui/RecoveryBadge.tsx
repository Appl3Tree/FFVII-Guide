import { AlertTriangle, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import type { RecoveryClass } from '../../types/guide';

export interface RecoveryBadgeProps {
  status: RecoveryClass;
  compact?: boolean;
}

const RECOVERY_CONFIG: Record<
  RecoveryClass,
  { label: string; shortLabel: string; hint: string; className: string }
> = {
  'permanent-missable': {
    label: 'Permanently Missable',
    shortLabel: 'Missable',
    hint: 'You cannot get this after its last chance passes.',
    className: 'recovery-permanent-missable',
  },
  'conditional-missable': {
    label: 'Can Be Missed',
    shortLabel: 'Can Be Missed',
    hint: 'Check the instructions for what can make you miss this.',
    className: 'recovery-conditional-missable',
  },
  revisitable: {
    label: 'Revisitable',
    shortLabel: 'Revisitable',
    hint: 'You can come back for this later.',
    className: 'recovery-revisitable',
  },
  automatic: {
    label: 'From the Story',
    shortLabel: 'Automatic',
    hint: 'You get this as part of the story.',
    className: 'recovery-automatic',
  },
};

export function RecoveryBadge({ status, compact = false }: RecoveryBadgeProps) {
  const cfg = RECOVERY_CONFIG[status];
  return (
    <span className={`ff7-pill ${cfg.className}`} title={cfg.hint}>
      {status === 'permanent-missable' && (
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {status === 'conditional-missable' && (
        <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {status === 'revisitable' && (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      {status === 'automatic' && (
        <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{compact ? cfg.shortLabel : cfg.label}</span>
    </span>
  );
}
