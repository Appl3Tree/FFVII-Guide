import { describe, expect, it } from 'vitest';
import { isExpectedSessionUid } from '../src/hooks/useGuideProgress';
import {
  createDefaultState,
  MAX_CHECKED_KEYS,
  MAX_NOTES_LENGTH,
  sanitizeState,
} from '../src/lib/storage';
import {
  buildSyncConflict,
  drainSingleFlightWrites,
  hashState,
  hasMeaningfulProgress,
  isSameProgress,
  mergeStates,
  resolveInitialCloudLoad,
  runSessionScopedWrite,
  shouldPushLocalPreferences,
  statesDiffer,
  type ConditionalWriteResult,
  type SessionScopedWriteLock,
  type WriteSessionOwner,
} from '../src/lib/syncEngine';

describe('FF7 syncEngine: initial cloud load, preference guards, session locks & conflict merge', () => {
  it('adopts cloud progress without raising a false 0-vs-N conflict when user only toggled preferences during initial load', () => {
    const localAfterThemeToggle = sanitizeState({
      ...createDefaultState(),
      preferences: {
        theme: 'light',
        spoilerSafe: false,
        editionFocus: 'legacy-steam-ps1',
      },
      updatedAt: 5000,
    });
    const cloudSave = sanitizeState({
      checked: {
        'step-01': true,
        'step-02': true,
        'mat-enemy-skill': true,
        'ach-best-bromance': true,
      },
      preferences: {
        theme: 'dark',
        spoilerSafe: true,
        editionFocus: 'modern-hd',
      },
      notes: 'Cloud run in Disc 2',
      updatedAt: 4000,
    });

    // Preference-only dirty before cloud load -> adopt-and-push, NEVER conflict!
    const res = resolveInitialCloudLoad(
      localAfterThemeToggle,
      cloudSave,
      false,
      true,
      false,
    );
    expect(res.action).toBe('adopt-and-push');
    if (res.action === 'adopt-and-push') {
      expect(res.nextState.checked).toEqual(cloudSave.checked);
      expect(res.nextState.notes).toBe(cloudSave.notes);
      expect(res.nextState.preferences).toEqual(localAfterThemeToggle.preferences);
      expect(res.nextState.updatedAt).toBeGreaterThan(cloudSave.updatedAt);
    }

    // Untouched 0-progress device -> adopt-cloud directly
    const cleanRes = resolveInitialCloudLoad(
      createDefaultState(),
      cloudSave,
      false,
      false,
      false,
    );
    expect(cleanRes.action).toBe('adopt-cloud');
    if (cleanRes.action === 'adopt-cloud') {
      expect(cleanRes.nextState).toEqual(cloudSave);
    }

    // Real local progress divergent from cloud -> conflict!
    const localProg = sanitizeState({
      ...createDefaultState(),
      checked: { 'step-01': true, 'flyer-2': true },
      updatedAt: 6000,
    });
    const conflictRes = resolveInitialCloudLoad(
      localProg,
      cloudSave,
      true,
      false,
      true,
    );
    expect(conflictRes.action).toBe('conflict');
    if (conflictRes.action === 'conflict') {
      expect(conflictRes.conflict.onlyLocalIds).toEqual(['flyer-2']);
      expect(conflictRes.conflict.onlyCloudIds).toEqual([
        'ach-best-bromance',
        'mat-enemy-skill',
        'step-02',
      ]);
    }
  });

  it('evaluates shouldPushLocalPreferences strictly', () => {
    expect(shouldPushLocalPreferences(true, false, 100, 9999)).toBe(true);
    expect(shouldPushLocalPreferences(false, false, 9999, 100)).toBe(false);
    expect(shouldPushLocalPreferences(false, true, 5000, 4000)).toBe(true);
    expect(shouldPushLocalPreferences(false, true, 4000, 4000)).toBe(false);
    expect(shouldPushLocalPreferences(false, true, 3000, 4000)).toBe(false);
  });

  it('enforces session-scoped single-flight writes in runSessionScopedWrite across account switches', async () => {
    const lock: SessionScopedWriteLock = {
      inFlight: { current: false },
      pending: { current: false },
      activePromise: { current: null },
      activeOwner: { current: null },
    };

    const events: string[] = [];
    let releaseUserA!: () => void;
    const gateUserA = new Promise<void>((resolve) => {
      releaseUserA = resolve;
    });

    const ownerA: WriteSessionOwner = { uid: 'uid-a', gen: 1 };
    const ownerB: WriteSessionOwner = { uid: 'uid-b', gen: 2 };

    const firstA = runSessionScopedWrite(
      lock,
      ownerA,
      () => true,
      async () => {
        events.push('A-start');
        await gateUserA;
        events.push('A-end');
      },
    );

    // Same-session concurrent write sets pending and shares the active promise
    const secondA = runSessionScopedWrite(
      lock,
      ownerA,
      () => true,
      async () => {
        events.push('A-duplicate-should-not-run');
      },
    );

    // Wait a microtask for firstA to acquire the lock
    await Promise.resolve();
    expect(lock.inFlight.current).toBe(true);
    expect(lock.pending.current).toBe(true);

    // Different session waits cleanly for ownerA to finish before starting
    const firstB = runSessionScopedWrite(
      lock,
      ownerB,
      () => true,
      async () => {
        events.push('B-start');
      },
    );

    releaseUserA();
    await Promise.all([firstA, secondA, firstB]);

    expect(events).toEqual(['A-start', 'A-end', 'B-start']);
    expect(lock.inFlight.current).toBe(false);
    expect(lock.activeOwner.current).toBeNull();
  });

  it('drains deferred edits queued while an already-synced transaction is in flight without dropping them', async () => {
    const initial = createDefaultState();
    const firstEdit = sanitizeState({
      ...initial,
      checked: { 'step-04': true },
      updatedAt: 1000,
    });
    const secondEdit = sanitizeState({
      ...firstEdit,
      checked: { 'step-04': true, 'uwpn-missing-score': true },
      updatedAt: 2000,
    });

    const initialHash = hashState(initial);
    const firstHash = hashState(firstEdit);
    const secondHash = hashState(secondEdit);

    let currentState = firstEdit;
    let lastSyncedHash: string | null = initialHash;
    let writePending = false;
    const calls: Array<{ snapshotHash: string; expectedRemoteHash: string | null }> = [];
    const statuses: string[] = [];

    let resolveTx1!: (r: ConditionalWriteResult) => void;
    let markTx1Started!: () => void;
    const tx1Started = new Promise<void>((resolve) => {
      markTx1Started = resolve;
    });

    const drain = drainSingleFlightWrites({
      canContinue: () => true,
      isStale: () => false,
      getState: () => currentState,
      getLastSyncedHash: () => lastSyncedHash,
      setLastSyncedHash: (h) => {
        lastSyncedHash = h;
      },
      consumeWritePending: () => {
        writePending = false;
      },
      isWritePending: () => writePending,
      writeConditional: async (snapshot, expectedRemoteHash) => {
        const snapshotHash = hashState(snapshot);
        calls.push({ snapshotHash, expectedRemoteHash });
        if (calls.length === 1) {
          markTx1Started();
          return new Promise<ConditionalWriteResult>((resolve) => {
            resolveTx1 = resolve;
          });
        }
        return { status: 'saved', hash: snapshotHash };
      },
      onSyncing: () => statuses.push('syncing'),
      onSynced: () => statuses.push('synced'),
      onConflict: () => statuses.push('conflict'),
      onError: () => statuses.push('error'),
    });

    await tx1Started;

    // Queue a second edit while tx1 is unresolved
    currentState = secondEdit;
    writePending = true;

    // tx1 resolves with 'already-synced' (remote already had firstHash)
    resolveTx1({ status: 'already-synced', remoteHash: firstHash });

    await drain;

    // Second edit MUST still flush using updated remoteHash = firstHash
    expect(calls).toEqual([
      { snapshotHash: firstHash, expectedRemoteHash: initialHash },
      { snapshotHash: secondHash, expectedRemoteHash: firstHash },
    ]);
    expect(lastSyncedHash).toBe(secondHash);
    expect(writePending).toBe(false);
    expect(statuses[statuses.length - 1]).toBe('synced');
  });

  it('merges conflict checked IDs by union, keeps local preferences, and caps notes/keys', () => {
    const local = sanitizeState({
      checked: { 'step-01': true, 'eskill-trine': true, 'flyer-2': true },
      preferences: {
        theme: 'light',
        spoilerSafe: true,
        editionFocus: 'modern-hd',
      },
      notes: 'Keep Barret in party on Sister Ray stairs',
      updatedAt: 5000,
    });
    const cloud = sanitizeState({
      checked: { 'step-01': true, 'eskill-pandoras-box': true, 'huge-rocket': true },
      preferences: {
        theme: 'dark',
        spoilerSafe: false,
        editionFocus: 'legacy-steam-ps1',
      },
      notes: 'Breed Black Chocobo first before Wonderful',
      updatedAt: 8000,
    });

    expect(statesDiffer(local, cloud)).toBe(true);
    expect(isSameProgress(local, cloud)).toBe(false);
    expect(hasMeaningfulProgress(local)).toBe(true);

    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.onlyLocalIds).toEqual(['eskill-trine', 'flyer-2']);
    expect(conflict.onlyCloudIds).toEqual(['eskill-pandoras-box', 'huge-rocket']);

    const merged = mergeStates(local, cloud);
    expect(merged.checked).toEqual({
      'step-01': true,
      'eskill-trine': true,
      'flyer-2': true,
      'eskill-pandoras-box': true,
      'huge-rocket': true,
    });
    expect(merged.preferences).toEqual(local.preferences);
    expect(merged.notes).toBe(
      'Keep Barret in party on Sister Ray stairs\n---\nBreed Black Chocobo first before Wonderful',
    );

    // Bounds enforcement on huge merge
    const bigA: Record<string, boolean> = {};
    const bigB: Record<string, boolean> = {};
    for (let i = 0; i < 1500; i += 1) {
      bigA[`local-${i}`] = true;
      bigB[`cloud-${i}`] = true;
    }
    const bigMerged = mergeStates(
      sanitizeState({ checked: bigA, notes: 'A'.repeat(6000) }),
      sanitizeState({ checked: bigB, notes: 'B'.repeat(6000) }),
    );
    expect(Object.keys(bigMerged.checked).length).toBeLessThanOrEqual(
      MAX_CHECKED_KEYS,
    );
    expect(bigMerged.notes.length).toBeLessThanOrEqual(MAX_NOTES_LENGTH);
  });

  it('enforces synchronous expectedUid session guard against cross-account restore/reset races', () => {
    expect(isExpectedSessionUid(null, null)).toBe(true);
    expect(isExpectedSessionUid('uid-a', 'uid-a')).toBe(true);
    expect(isExpectedSessionUid(null, 'uid-a')).toBe(false);
    expect(isExpectedSessionUid('uid-a', null)).toBe(false);
    expect(isExpectedSessionUid('uid-a', 'uid-b')).toBe(false);
  });
});
