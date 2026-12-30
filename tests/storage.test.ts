import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { hasOriginAuthArtifactInLocalStorage } from '../src/hooks/useAuth';
import {
  buildResetGuideState,
  extractUpdatedAt,
  readCrossTabGuideState,
} from '../src/hooks/useGuideProgress';
import {
  exceedsUtf8ByteLimit,
  exportBackupJson,
  MAX_BACKUP_BYTES,
  parseBackupJson,
} from '../src/lib/backup';
import {
  firebaseEnabled,
  GUIDE_SLUG,
  loadFirebaseClients,
} from '../src/lib/firebase';
import { firebaseAuthOrigin } from '../src/lib/firebaseAuthDomain';
import {
  clearLocalState,
  createDefaultState,
  FORBIDDEN_KEYS,
  getScopedStorageKey,
  hasLocalStateRecord,
  loadLocalState,
  MAX_CHECKED_JOINED_CHARS,
  MAX_CHECKED_KEYS,
  MAX_NOTES_LENGTH,
  sanitizeChecked,
  sanitizeState,
  saveLocalState,
  STORAGE_KEY,
  THEME_MIRROR_KEY,
} from '../src/lib/storage';

class MemoryStorage implements Storage {
  private readonly store = new Map<string, string>();

  get length(): number {
    return this.store.size;
  }

  clear(): void {
    this.store.clear();
  }

  getItem(key: string): string | null {
    return this.store.has(key) ? (this.store.get(key) ?? null) : null;
  }

  key(index: number): string | null {
    return Array.from(this.store.keys())[index] ?? null;
  }

  removeItem(key: string): void {
    this.store.delete(key);
  }

  setItem(key: string, value: string): void {
    this.store.set(key, String(value));
  }
}

let originalWindowDescriptor: PropertyDescriptor | undefined;
let mockStorage: MemoryStorage;

function installMockWindow(storage: Storage | (() => Storage)): void {
  const mockWin: Record<string, unknown> = {};
  if (typeof storage === 'function') {
    Object.defineProperty(mockWin, 'localStorage', {
      configurable: true,
      get: storage,
    });
  } else {
    Object.defineProperty(mockWin, 'localStorage', {
      configurable: true,
      value: storage,
    });
  }
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    writable: true,
    value: mockWin,
  });
}

describe('FF7 firebaseAuthOrigin & local-only defaults', () => {
  it('validates authDomain hostnames and blocks CSP injection payloads and IP literals', () => {
    expect(firebaseAuthOrigin('ff7-guide.firebaseapp.com')).toBe(
      'https://ff7-guide.firebaseapp.com',
    );
    expect(firebaseAuthOrigin('  FF7-Guide.FirebaseApp.COM  ')).toBe(
      'https://ff7-guide.firebaseapp.com',
    );
    expect(firebaseAuthOrigin('')).toBeNull();
    expect(firebaseAuthOrigin('localhost')).toBeNull();
    expect(firebaseAuthOrigin('127.0.0.1')).toBeNull();
    expect(firebaseAuthOrigin('https://ff7-guide.firebaseapp.com')).toBeNull();
    expect(
      firebaseAuthOrigin('ff7.firebaseapp.com; script-src https://evil.test'),
    ).toBeNull();
    expect(firebaseAuthOrigin('ff7.firebaseapp.com/path')).toBeNull();
    expect(firebaseAuthOrigin('ff7.firebaseapp.com:443')).toBeNull();
  });

  it('defaults to safe local-only mode without loading Firebase SDK', async () => {
    expect(GUIDE_SLUG).toBe('ff7');
    expect(firebaseEnabled).toBe(false);
    expect(await loadFirebaseClients()).toBeNull();
  });
});

describe('FF7 storage sanitization, ff7Guide.state.v2 persistence & backup round-trip', () => {
  beforeEach(() => {
    originalWindowDescriptor = Object.getOwnPropertyDescriptor(
      globalThis,
      'window',
    );
    mockStorage = new MemoryStorage();
    installMockWindow(mockStorage);
  });

  afterEach(() => {
    if (originalWindowDescriptor) {
      Object.defineProperty(globalThis, 'window', originalWindowDescriptor);
    } else {
      Reflect.deleteProperty(globalThis, 'window');
    }
  });

  it('uses ff7Guide.state.v2 defaults (dark theme, spoiler-safe ON, modern-hd)', () => {
    expect(STORAGE_KEY).toBe('ff7Guide.state.v2');
    expect(THEME_MIRROR_KEY).toBe('ff7Guide.theme.v1');
    expect(MAX_BACKUP_BYTES).toBe(1_048_576);
    expect(MAX_CHECKED_KEYS).toBe(2000);
    expect(MAX_CHECKED_JOINED_CHARS).toBe(64_000);
    expect(MAX_NOTES_LENGTH).toBe(8000);

    expect(createDefaultState()).toEqual({
      schemaVersion: 2,
      guideSlug: 'ff7',
      checked: {},
      preferences: {
        theme: 'dark',
        spoilerSafe: true,
        editionFocus: 'modern-hd',
      },
      notes: '',
      updatedAt: 0,
    });
  });

  it('persists and reloads state cleanly under ff7Guide.state.v2 and per-UID keys', () => {
    const sample = sanitizeState({
      checked: {
        'step-01': true,
        'mat-knights-of-the-round': true,
        'eskill-pandoras-box': true,
        'uwpn-missing-score': true,
      },
      preferences: {
        theme: 'light',
        spoilerSafe: false,
        editionFocus: 'legacy-steam-ps1',
      },
      notes: 'Keep Barret in party before climbing Sister Ray stairs!',
      updatedAt: 1_700_000_000_000,
    });

    expect(hasLocalStateRecord(null)).toBe(false);
    saveLocalState(sample, null);
    expect(hasLocalStateRecord(null)).toBe(true);
    expect(mockStorage.getItem(getScopedStorageKey(null))).not.toBeNull();
    expect(getScopedStorageKey(null)).toBe(`${STORAGE_KEY}:guest`);
    expect(loadLocalState(null)).toEqual(sample);

    // Per-UID isolation does not collide with guest storage
    const uidKey = getScopedStorageKey('user_abc123');
    expect(uidKey).toBe('ff7Guide.state.v2:uid:user_abc123');
    expect(hasLocalStateRecord('user_abc123')).toBe(false);
    saveLocalState({ ...sample, checked: { 'step-23': true } }, 'user_abc123');
    expect(loadLocalState('user_abc123').checked).toEqual({ 'step-23': true });
    expect(loadLocalState(null).checked).toEqual(sample.checked);

    clearLocalState('user_abc123');
    expect(hasLocalStateRecord('user_abc123')).toBe(false);
  });

  it('includes __proto__ as an explicit own property of FORBIDDEN_KEYS and rejects prototype-pollution keys', () => {
    expect(Object.prototype.hasOwnProperty.call(FORBIDDEN_KEYS, '__proto__')).toBe(true);
    expect(FORBIDDEN_KEYS['__proto__']).toBe(true);
    expect(FORBIDDEN_KEYS.constructor).toBe(true);
    expect(FORBIDDEN_KEYS.prototype).toBe(true);

    const poisoned = JSON.parse(
      '{"__proto__":true,"constructor":true,"prototype":true,"__defineGetter__":true,"toString":true,"Bad-Upper":true,"colon:bad":true,"step-01":true,"mat-morph":true,"eskill-trine":false}',
    );
    const clean = sanitizeChecked(poisoned);
    expect(clean).toEqual({ 'step-01': true, 'mat-morph': true });
    expect(Object.prototype.hasOwnProperty.call(clean, '__proto__')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(clean, 'constructor')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(clean, 'prototype')).toBe(false);

    const pollutedBackup =
      '{"schemaVersion":2,"guideSlug":"ff7","checked":{"step-01":true,"__proto__":true},"preferences":{"theme":"dark","spoilerSafe":true,"editionFocus":"modern-hd"},"notes":""}';
    const res = parseBackupJson(pollutedBackup);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error).toMatch(/disallowed/i);
    }

    const nestedPolluted =
      '{"schemaVersion":2,"guideSlug":"ff7","checked":{"step-01":true},"preferences":{"constructor":{"evil":1}},"notes":""}';
    expect(parseBackupJson(nestedPolluted).ok).toBe(false);
  });

  it('enforces the UTF-8 1 MB multi-byte cap on backup strings even when UTF-16 length < 1 MB', () => {
    // Each 4-byte emoji has UTF-16 length 2, UTF-8 byte length 4:
    // 300,000 emojis => 600,000 UTF-16 code units (< 1,048,576), but 1,200,000 UTF-8 bytes (> 1 MB!)
    const multiBytePayload = '⚔️'.repeat(280_000);
    expect(multiBytePayload.length).toBeLessThan(MAX_BACKUP_BYTES);
    expect(exceedsUtf8ByteLimit(multiBytePayload, MAX_BACKUP_BYTES)).toBe(true);

    const overCapJson = `{"schemaVersion":2,"guideSlug":"ff7","checked":{},"notes":"${'🔥'.repeat(270_000)}"}`;
    expect(overCapJson.length).toBeLessThan(MAX_BACKUP_BYTES);
    const parsed = parseBackupJson(overCapJson);
    expect(parsed.ok).toBe(false);
    if (!parsed.ok) {
      expect(parsed.error).toMatch(/1 MB/i);
    }
  });

  it('round-trips backup JSON cleanly, strips unsafe chars, and rejects foreign guide slugs', () => {
    const original = sanitizeState({
      checked: {
        'step-04': true,
        'uwpn-missing-score': true,
        'eskill-trine': true,
        'ach-best-bromance': true,
      },
      preferences: {
        theme: 'light',
        spoilerSafe: true,
        editionFocus: 'modern-hd',
      },
      notes: 'Rocket Code: Circle, Square, X, X\nFeed Krakka Green on Modern HD.',
      updatedAt: 1_710_000_000_000,
    });

    const exported = exportBackupJson(original);
    const restored = parseBackupJson(exported);
    expect(restored.ok).toBe(true);
    if (restored.ok) {
      expect(restored.state).toEqual(original);
    }

    const wrongGuide = exported.replace('"guideSlug": "ff7"', '"guideSlug": "ff6"');
    const wrongRes = parseBackupJson(wrongGuide);
    expect(wrongRes.ok).toBe(false);
    if (!wrongRes.ok) {
      expect(wrongRes.error).toMatch(/different guide/i);
    }

    // Reset helper clears checked items while preserving notes and UI preferences
    const reset = buildResetGuideState(original, 2_000_000);
    expect(reset.checked).toEqual({});
    expect(reset.notes).toBe(original.notes);
    expect(reset.preferences).toEqual(original.preferences);
    expect(reset.updatedAt).toBe(2_000_000);

    // Timestamp extraction handles Firestore-like updatedAt.toMillis() and clientUpdatedAt safely
    expect(extractUpdatedAt({ updatedAt: 5555 })).toBe(5555);
    expect(
      extractUpdatedAt({
        updatedAt: { toMillis: () => 9999 },
        clientUpdatedAt: 1000,
      }),
    ).toBe(9999);
    expect(extractUpdatedAt({ clientUpdatedAt: 7777 })).toBe(7777);
  });

  it('ignores dormant per-UID local caches in hasOriginAuthArtifactInLocalStorage while detecting active session hints', () => {
    mockStorage.setItem('ff7Guide.state.v2:uid:signed-out-user', '{}');
    mockStorage.setItem('otherGuide.state:user:old', '{}');
    expect(hasOriginAuthArtifactInLocalStorage()).toBe(false);

    mockStorage.setItem('ff7Guide.cloudSessionHint.v1', '1');
    expect(hasOriginAuthArtifactInLocalStorage()).toBe(true);

    mockStorage.removeItem('ff7Guide.cloudSessionHint.v1');
    expect(hasOriginAuthArtifactInLocalStorage()).toBe(false);

    mockStorage.setItem('ff-guides:sso', '1');
    expect(hasOriginAuthArtifactInLocalStorage()).toBe(true);
  });

  it('ignores cross-tab cache removals and missing-key reads while signed in, while still syncing real updates and guest clears', () => {
    const uidKey = getScopedStorageKey('uid-a');
    const guestKey = getScopedStorageKey(null);
    const saved = sanitizeState({
      checked: { 'step-01': true, 'uwpn-missing-score': true },
      notes: 'Keep Barret in party',
      updatedAt: 5000,
    });
    saveLocalState(saved, 'uid-a');

    // Real cross-tab write for the active UID reloads cleanly
    expect(
      readCrossTabGuideState(
        { key: uidKey, newValue: mockStorage.getItem(uidKey) },
        'uid-a',
        'uid-a',
      ),
    ).toEqual(saved);

    // Removal event (newValue === null) while signed in is ignored even if key is cleared
    clearLocalState('uid-a');
    expect(
      readCrossTabGuideState({ key: uidKey, newValue: null }, 'uid-a', 'uid-a'),
    ).toBeNull();

    // Queued non-null write event observed AFTER another tab cleared the UID key also returns null
    expect(
      readCrossTabGuideState(
        { key: uidKey, newValue: JSON.stringify(saved) },
        'uid-a',
        'uid-a',
      ),
    ).toBeNull();

    // Authenticated tab during guest migration ignores guest cache removal
    expect(
      readCrossTabGuideState({ key: guestKey, newValue: null }, null, 'uid-a'),
    ).toBeNull();

    // Signed-out guest tab still syncs guest writes and explicit guest removals
    saveLocalState(saved, null);
    expect(
      readCrossTabGuideState(
        { key: guestKey, newValue: mockStorage.getItem(guestKey) },
        null,
        null,
      ),
    ).toEqual(saved);
    clearLocalState(null);
    expect(
      readCrossTabGuideState({ key: STORAGE_KEY, newValue: null }, null, null),
    ).toEqual(createDefaultState());
  });
});
