import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import * as combatMechanics from '../src/data/combatMechanics';
import {
  ADDED_EFFECT_COMBOS,
  ADDED_EFFECT_OVERVIEW,
  CHOCOBO_BREEDING_RULES,
  CHOCOBO_CAPTURE_FORMATIONS,
  CHOCOBO_GREENS_TABLE,
  CHOCOBO_RACING_RULES,
  COMBAT_MECHANICS_ANCHOR_IDS,
  DAMAGE_ROW_RULES,
  ELEMENTAL_RULES,
  GELNIKA_FARMING_SETUP,
  GELNIKA_ROOM_SPAWNS,
  LIMIT_GAUGE_RULES,
  LIMIT_UNLOCK_TABLE,
  MECHANICS_SUB_TABS,
  MOOD_COMPARISON,
  RIBBON_MOOD_TIP,
  RIBBON_SUMMARY,
  STATUS_EFFECT_ENTRIES,
  W_ITEM_GUIDE,
  WEAPON_RANGE_ROWS,
} from '../src/data/combatMechanics';
import {
  COMBAT_MECHANICS_SEARCH_SUMMARIES,
} from '../src/data/combatMechanicsMeta';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function collectAllStrings(value: unknown, pathLabel = 'root'): Array<{ label: string; text: string }> {
  if (typeof value === 'string') {
    return [{ label: pathLabel, text: value }];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => collectAllStrings(item, `${pathLabel}[${index}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      collectAllStrings(child, `${pathLabel}.${key}`),
    );
  }
  return [];
}

const SAFE_KEY_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/;
const GLUED_TOKEN_RE = /Bonuses|[a-z]\.[A-Z]{2,4}\s*\+|\s{2,}/;
const BARE_BYTE_FRACTION_RE = /\b\d{1,3}\/25[56]\b/;

const DEV_JARGON_RE =
  /\b(?:canonical|hydration|telemetry|payload|monolith|PONRs?|DPS|AoE|proc|procs|RNG|Firestore|localStorage|schema|JSON|checksum|GameFAQs|dossiers?|ledgers?|compendiums?|mitigation|traversal|provenance|stratagem|exhaustive|esoteric|verbatim|heuristic|BiS|QoL)\b/i;

const PROTECTED_SPOILER_PATTERNS: readonly RegExp[] = [
  /\bAeris['’]?s?\s+(?:tragic\s+)?(?:death|ghost)\b/i,
  /\bAeris\s+(?:dies|is\s+killed|leaves\s+permanently)\b/i,
  /\bSephiroth\s+(?:kills|stabs|murders)\s+Aeris\b/i,
  /\bZack\b/i,
  /\bReeve\b/i,
  /\bSafer[·\-\s]?Sephiroth\b/i,
  /\bBizarro[·\-\s]?Sephiroth\b/i,
  /\bJenova[·\-\s]?SYNTHESIS\b/i,
  /\bSuper\s*Nova\b/i,
  /\bPale\s*Horse\b/i,
];

describe('Combat & Mechanics leaf-chunk data module', () => {
  it('enforces Pure Leaf Chunk and Cold-Load Search Hygiene with zero forbidden imports', () => {
    const leafSrc = fs.readFileSync(
      path.join(rootDir, 'src/data/combatMechanics.ts'),
      'utf8',
    );
    const metaSrc = fs.readFileSync(
      path.join(rootDir, 'src/data/combatMechanicsMeta.ts'),
      'utf8',
    );

    // Zero imports of any kind inside combatMechanics.ts
    expect(/^\s*import\b/m.test(leafSrc)).toBe(false);

    // Zero import of combatMechanics.ts (or runtime imports) inside combatMechanicsMeta.ts
    expect(/combatMechanics(?:\.ts)?['"]/.test(metaSrc)).toBe(false);
    expect(/^\s*import\s+(?!type\b)/m.test(metaSrc)).toBe(false);
  });

  it('meets exact dataset counts and ground-truth structural completeness across all 5 sub-tabs', () => {
    expect(MECHANICS_SUB_TABS).toHaveLength(5);
    expect(MECHANICS_SUB_TABS.map((t) => t.id)).toEqual([
      'damage-row',
      'moods-limits',
      'statuses-elements',
      'items-sources',
      'chocobo-mechanics',
    ]);

    // Sub-tab 1: Damage, Row & Edition Bugs
    expect(DAMAGE_ROW_RULES).toHaveLength(8);
    expect(WEAPON_RANGE_ROWS).toHaveLength(9);
    const barretRange = WEAPON_RANGE_ROWS.find((r) => r.character === 'Barret');
    expect(barretRange?.exceptions).toContain('Cannon Ball');
    expect(barretRange?.exceptions).toContain('Atomic Scissors');
    expect(barretRange?.exceptions).toContain('Chainsaw');
    expect(barretRange?.exceptions).toContain('Drill Arm');
    expect(barretRange?.exceptions).toContain('Rocket Punch');
    expect(barretRange?.exceptions).toContain('Pile Banger');
    const redRange = WEAPON_RANGE_ROWS.find((r) => r.character === 'Red XIII');
    expect(redRange?.exceptions).toContain('Hairpin');

    // Sub-tab 2: Moods & Limits
    expect(MOOD_COMPARISON).toHaveLength(2);
    expect(MOOD_COMPARISON.map((m) => m.name)).toEqual(['Sadness', 'Fury']);
    expect(RIBBON_MOOD_TIP.steps.length).toBeGreaterThanOrEqual(3);
    expect(LIMIT_GAUGE_RULES).toHaveLength(5);
    expect(LIMIT_UNLOCK_TABLE).toHaveLength(9);

    const cloudLimit = LIMIT_UNLOCK_TABLE.find((r) => r.character === 'Cloud');
    expect(cloudLimit).toMatchObject({
      lv1To2Uses: '8',
      lv2Kills: '120',
      lv2To2Uses: '7',
      lv3Kills: '320',
      lv3To2Uses: '6',
      hpFillNormal: { lv1: '46.5%', lv2: '107.6%', lv3: '144.4%', lv4: '168.0%' },
      manual: 'Omnislash',
    });

    const yuffieLimit = LIMIT_UNLOCK_TABLE.find((r) => r.character === 'Yuffie');
    expect(yuffieLimit?.hpFillNormal).toEqual({
      lv1: '66.4%',
      lv2: '99.6%',
      lv3: '132.8%',
      lv4: '159.3%',
    });

    const caitSithLimit = LIMIT_UNLOCK_TABLE.find((r) => r.character === 'Cait Sith');
    expect(caitSithLimit?.lv2Kills).toBe('40');
    expect(caitSithLimit?.hpFillNormal).toEqual({
      lv1: '53.1%',
      lv2: '59.8%',
      lv3: '—',
      lv4: '—',
    });

    const vincentLimit = LIMIT_UNLOCK_TABLE.find((r) => r.character === 'Vincent');
    expect(vincentLimit?.lv2Kills).toBe('40');
    expect(vincentLimit?.lv3Kills).toBe('96');

    // Sub-tab 3: Statuses, Ribbon, Added Effect & Elemental
    expect(RIBBON_SUMMARY.blockedStatuses).toHaveLength(14);
    expect(RIBBON_SUMMARY.criticalUnblockedDangers.map((d) => d.status)).toEqual([
      'Death',
      'Slow',
      'Stop',
      'Imprisoned',
    ]);

    expect(STATUS_EFFECT_ENTRIES).toHaveLength(29);
    const ribbonBlockedEntries = STATUS_EFFECT_ENTRIES.filter((s) => s.ribbonBlocks);
    expect(ribbonBlockedEntries).toHaveLength(14);
    expect(new Set(ribbonBlockedEntries.map((s) => s.name))).toEqual(
      new Set(RIBBON_SUMMARY.blockedStatuses),
    );
    for (const unblocked of ['Death', 'Slow', 'Stop', 'Imprisoned']) {
      const entry = STATUS_EFFECT_ENTRIES.find((s) => s.name === unblocked);
      expect(entry?.ribbonBlocks).toBe(false);
    }

    expect(ADDED_EFFECT_OVERVIEW.weaponEffect).toContain('20%');
    expect(ADDED_EFFECT_OVERVIEW.armorEffect).toContain('100%');
    expect(ADDED_EFFECT_COMBOS).toHaveLength(10);
    const timeCombo = ADDED_EFFECT_COMBOS.find((c) => c.materia === 'Time');
    expect(timeCombo?.warning).toMatch(/Haste/i);
    const hadesCombo = ADDED_EFFECT_COMBOS.find((c) => c.materia === 'Hades');
    expect(hadesCombo?.statuses).toEqual([
      'Sleep',
      'Poison',
      'Confusion',
      'Silence',
      'Frog',
      'Small',
    ]);

    expect(ELEMENTAL_RULES.armorTiers).toHaveLength(3);
    expect(ELEMENTAL_RULES.hiddenElementTrick).toContain('Ultima Beam');

    // Sub-tab 4: W-Item & Gelnika Source Farming
    expect(W_ITEM_GUIDE.steps).toHaveLength(4);
    expect(W_ITEM_GUIDE.topBattleItems).toHaveLength(6);
    expect(GELNIKA_FARMING_SETUP.conformerRule).toContain('1/8');
    expect(GELNIKA_ROOM_SPAWNS).toHaveLength(4);

    const westHallway = GELNIKA_ROOM_SPAWNS.find((r) => r.room === 'West Hallway');
    const cargoRoom = GELNIKA_ROOM_SPAWNS.find((r) => r.room === 'Cargo Room');
    expect(westHallway?.spawns.map((s) => s.enemy)).toEqual(['Poodler', 'Bad Rap']);
    expect(cargoRoom?.spawns.some((s) => s.enemy === 'Poodler')).toBe(false);
    expect(cargoRoom?.spawns.some((s) => s.enemy === 'Bad Rap')).toBe(false);
    expect(cargoRoom?.spawns.find((s) => s.enemy === 'Serpent')?.extraNote).toContain(
      'Aqualung',
    );

    // Sub-tab 5: Chocobo Mechanics
    expect(CHOCOBO_CAPTURE_FORMATIONS).toHaveLength(3);
    expect(
      CHOCOBO_CAPTURE_FORMATIONS.find((c) => c.rating === 'Wonderful')?.warning,
    ).toContain('Bandersnatch');
    expect(CHOCOBO_GREENS_TABLE).toHaveLength(8);
    expect(CHOCOBO_GREENS_TABLE.map((g) => g.name)).toEqual([
      'Gysahl Greens',
      'Krakka Greens',
      'Tantal Greens',
      'Pahsana Greens',
      'Curiel Greens',
      'Mimett Greens',
      'Reagan Greens',
      'Sylkis Greens',
    ]);
    expect(CHOCOBO_BREEDING_RULES).toHaveLength(6);
    expect(CHOCOBO_RACING_RULES).toHaveLength(4);
  });

  it('contains zero protected spoiler leaks across every string in combatMechanics and combatMechanicsMeta', () => {
    const allStrings = [
      ...collectAllStrings(combatMechanics, 'combatMechanics'),
      ...collectAllStrings(COMBAT_MECHANICS_SEARCH_SUMMARIES, 'combatMechanicsMeta'),
    ];
    expect(allStrings.length).toBeGreaterThan(200);

    for (const { label, text } of allStrings) {
      for (const pattern of PROTECTED_SPOILER_PATTERNS) {
        expect(
          pattern.test(text),
          `Spoiler leak matched ${pattern} in ${label}: "${text}"`,
        ).toBe(false);
      }
    }
  });

  it('enforces plain 13+ player voice with zero glued tokens, zero bare /255 or /256 fractions, and zero developer jargon', () => {
    const allStrings = [
      ...collectAllStrings(combatMechanics, 'combatMechanics'),
      ...collectAllStrings(COMBAT_MECHANICS_SEARCH_SUMMARIES, 'combatMechanicsMeta'),
    ];

    for (const { label, text } of allStrings) {
      expect(
        GLUED_TOKEN_RE.test(text),
        `Glued token found in ${label}: "${text}"`,
      ).toBe(false);
      expect(
        BARE_BYTE_FRACTION_RE.test(text),
        `Bare /255 or /256 fraction found in ${label}: "${text}"`,
      ).toBe(false);
      expect(
        DEV_JARGON_RE.test(text),
        `Developer or forbidden jargon found in ${label}: "${text}"`,
      ).toBe(false);
    }
  });

  it('maintains unique URL-safe IDs and exact 1:1 targetId anchor parity between combatMechanicsMeta and combatMechanics', () => {
    const validSubTabs = new Set(MECHANICS_SUB_TABS.map((t) => t.id));
    expect(COMBAT_MECHANICS_SEARCH_SUMMARIES.length).toBeGreaterThanOrEqual(25);
    expect(COMBAT_MECHANICS_SEARCH_SUMMARIES.length).toBeLessThanOrEqual(32);

    // Every anchor ID in combatMechanics.ts must be unique and URL-safe
    const anchorSet = new Set(COMBAT_MECHANICS_ANCHOR_IDS);
    expect(anchorSet.size).toBe(COMBAT_MECHANICS_ANCHOR_IDS.length);
    for (const anchorId of COMBAT_MECHANICS_ANCHOR_IDS) {
      expect(SAFE_KEY_RE.test(anchorId), `Unsafe anchorId "${anchorId}"`).toBe(true);
    }

    // Every search meta entry must have unique ID, unique targetId, valid subTab, and non-empty fields
    const metaIdSet = new Set<string>();
    const metaTargetSet = new Set<string>();
    for (const entry of COMBAT_MECHANICS_SEARCH_SUMMARIES) {
      expect(SAFE_KEY_RE.test(entry.id), `Unsafe meta id "${entry.id}"`).toBe(true);
      expect(SAFE_KEY_RE.test(entry.targetId), `Unsafe targetId "${entry.targetId}"`).toBe(true);
      expect(metaIdSet.has(entry.id), `Duplicate meta id "${entry.id}"`).toBe(false);
      expect(metaTargetSet.has(entry.targetId), `Duplicate targetId "${entry.targetId}"`).toBe(false);
      expect(validSubTabs.has(entry.subTab), `Invalid subTab "${entry.subTab}"`).toBe(true);
      expect(entry.title.trim().length).toBeGreaterThan(0);
      expect(entry.subtitle.trim().length).toBeGreaterThan(0);
      expect(entry.keywords.trim().length).toBeGreaterThan(0);
      expect(entry.badge.trim().length).toBeGreaterThan(0);
      metaIdSet.add(entry.id);
      metaTargetSet.add(entry.targetId);
    }

    // Exact 1:1 anchor parity between combatMechanics.ts and combatMechanicsMeta.ts
    expect(metaTargetSet).toEqual(anchorSet);

    // Verify all inner row IDs across every table/list are also unique and safe
    const innerIds = [
      ...WEAPON_RANGE_ROWS.map((r) => r.id),
      ...LIMIT_GAUGE_RULES.map((r) => r.id),
      ...LIMIT_UNLOCK_TABLE.map((r) => r.id),
      ...STATUS_EFFECT_ENTRIES.map((r) => r.id),
      ...ADDED_EFFECT_COMBOS.map((r) => r.id),
      ...GELNIKA_ROOM_SPAWNS.map((r) => r.id),
      ...CHOCOBO_CAPTURE_FORMATIONS.map((r) => r.id),
      ...CHOCOBO_GREENS_TABLE.map((r) => r.id),
      ...CHOCOBO_BREEDING_RULES.map((r) => r.id),
      ...CHOCOBO_RACING_RULES.map((r) => r.id),
    ];
    expect(new Set(innerIds).size).toBe(innerIds.length);
    for (const id of innerIds) {
      expect(SAFE_KEY_RE.test(id), `Unsafe inner id "${id}"`).toBe(true);
    }
  });
});
