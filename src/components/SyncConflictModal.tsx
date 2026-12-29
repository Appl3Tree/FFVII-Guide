import { useRef, useState } from 'react';
import { CloudDownload, GitMerge, HardDrive, ShieldAlert } from 'lucide-react';
import { useModalDialog } from '../hooks/useModalDialog';
import type { SyncConflict } from '../types/guide';

export interface SyncConflictModalProps {
  conflict: SyncConflict | null;
  spoilerSafe?: boolean;
  resolveLabel?: (id: string, spoilerSafe: boolean) => string;
  onResolve: (choice: 'local' | 'cloud' | 'merge') => Promise<void>;
}

function formatStamp(ts: number): string {
  if (!ts) return 'No timestamp';
  try {
    return new Date(ts).toLocaleString();
  } catch {
    return 'Unknown time';
  }
}

export function SyncConflictModal({
  conflict,
  spoilerSafe = true,
  resolveLabel,
  onResolve,
}: SyncConflictModalProps) {
  const [busy, setBusy] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useModalDialog({
    open: Boolean(conflict),
    containerRef: dialogRef,
  });

  if (!conflict) return null;

  const localCount = Object.values(conflict.localState.checked).filter(Boolean).length;
  const cloudCount = Object.values(conflict.cloudState.checked).filter(Boolean).length;
  const labelFor = (id: string) =>
    resolveLabel ? resolveLabel(id, spoilerSafe) : id.replace(/[-_]+/g, ' ');

  async function choose(choice: 'local' | 'cloud' | 'merge') {
    setBusy(true);
    try {
      await onResolve(choice);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="ff7-modal-backdrop ff7-modal-backdrop-conflict z-[60]"
      role="dialog"
      aria-modal="true"
      aria-label="Resolve Cloud Sync Conflict"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="ff7-window flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden"
      >
        <div className="ff7-window-header flex items-center gap-2 px-4 py-3">
          <ShieldAlert className="h-5 w-5 text-emerald-300" aria-hidden="true" />
          <h2 className="font-display text-lg font-bold text-white">Sync Conflict Detected</h2>
        </div>

        <div className="space-y-4 overflow-y-auto p-5 text-sm">
          <p className="text-ink-secondary">
            Your browser and cloud save both have different checklist items marked. Choose how you
            want to reconcile them.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="ff7-panel space-y-1.5 p-3">
              <p className="font-display text-xs font-bold uppercase tracking-wide text-mako">
                This Device
              </p>
              <p className="font-mono text-sm font-bold text-ink">{localCount} checked</p>
              <p className="text-xs text-ink-muted">{formatStamp(conflict.localState.updatedAt)}</p>
              {conflict.onlyLocalIds.length > 0 && (
                <div className="pt-1">
                  <p className="text-[11px] font-semibold text-ink-secondary">
                    Only on this device ({conflict.onlyLocalIds.length}):
                  </p>
                  <ul className="mt-1 max-h-28 list-disc space-y-0.5 overflow-y-auto pl-4 text-xs text-ink-muted">
                    {conflict.onlyLocalIds.slice(0, 12).map((id) => (
                      <li key={id}>{labelFor(id)}</li>
                    ))}
                    {conflict.onlyLocalIds.length > 12 && (
                      <li>+{conflict.onlyLocalIds.length - 12} more</li>
                    )}
                  </ul>
                </div>
              )}
            </div>

            <div className="ff7-panel space-y-1.5 p-3">
              <p className="font-display text-xs font-bold uppercase tracking-wide text-steel">
                Cloud Save
              </p>
              <p className="font-mono text-sm font-bold text-ink">{cloudCount} checked</p>
              <p className="text-xs text-ink-muted">{formatStamp(conflict.cloudState.updatedAt)}</p>
              {conflict.onlyCloudIds.length > 0 && (
                <div className="pt-1">
                  <p className="text-[11px] font-semibold text-ink-secondary">
                    Only in cloud ({conflict.onlyCloudIds.length}):
                  </p>
                  <ul className="mt-1 max-h-28 list-disc space-y-0.5 overflow-y-auto pl-4 text-xs text-ink-muted">
                    {conflict.onlyCloudIds.slice(0, 12).map((id) => (
                      <li key={id}>{labelFor(id)}</li>
                    ))}
                    {conflict.onlyCloudIds.length > 12 && (
                      <li>+{conflict.onlyCloudIds.length - 12} more</li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1 sm:flex-row">
            <button
              type="button"
              disabled={busy}
              onClick={() => choose('merge')}
              className="ff7-btn-primary flex-1"
            >
              <GitMerge className="h-4 w-4" aria-hidden="true" />
              <span>Merge Both</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => choose('local')}
              className="ff7-btn flex-1"
            >
              <HardDrive className="h-4 w-4" aria-hidden="true" />
              <span>Keep Device</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => choose('cloud')}
              className="ff7-btn flex-1"
            >
              <CloudDownload className="h-4 w-4" aria-hidden="true" />
              <span>Use Cloud</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
