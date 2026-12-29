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
    label: 'Permanent Missable',
    shortLabel: 'Missable',
    hint: 'Locked out forever after its one-time dungeon, story boss, shop upgrade, or cutoff closes.',
    className: 'recovery-permanent-missable',
  },
  'conditional-missable': {
    label: 'Conditional Missable',
    shortLabel: 'Conditional',
    hint: 'Can be permanently lost under specific conditions (e.g., full 200-slot Materia inventory, missing prerequisite item, or failing a Huge Materia quest).',
    className: 'recovery-conditional-missable',
  },
  revisitable: {
    label: 'Revisitable',
    shortLabel: 'Revisitable',
    hint: 'Accessible later in the run right up to the Northern Cave final descent.',
    className: 'recovery-revisitable',
  },
  automatic: {
    label: 'Story / Automatic',
    shortLabel: 'Automatic',
    hint: 'Awarded automatically through mandatory story progression.',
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
