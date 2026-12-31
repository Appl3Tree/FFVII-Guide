import type {
  GateEvaluation,
  PlaystyleMode,
  StepPonrGate,
} from '../types/guide';
import {
  ACHIEVEMENTS,
  LEGACY_STEAM_2013_ACHIEVEMENTS,
} from './achievementsAndEditions';
import { ENEMY_SKILLS, MATERIA_CATALOG } from './materiaAndEnemySkills';
import { PARTY_CHARACTERS } from './partyAndDate';
import {
  CHOCOBO_BREED_STEPS,
  FORT_CONDOR_BATTLES,
  HUGE_MATERIA_MISSIONS,
  TURTLES_PARADISE_FLYERS,
} from './sidequestsAndShops';
import { WALKTHROUGH_STEPS } from './walkthrough';

/**
 * Cold-Load-Safe Canonical Progress IDs & Single Production `evaluateGate` / `PLAYSTYLE_META`.
 * Imports ONLY core data modules — NEVER statically imports heavy enemy/item encyclopedias!
 */

export interface PlaystyleSummary {
  mode: PlaystyleMode;
  label: string;
  description: string;
  done: number;
  total: number;
  percent: number;
}

export const PLAYSTYLE_META: Record<
  PlaystyleMode,
  { label: string; shortLabel: string; description: string }
> = {
  story: {
    label: 'Story / Casual · Zero Missables',
    shortLabel: 'Story',
    description:
      'All 26 chronological stops plus EVERY permanent missable and all 12 Permanent Cutoff Gates (Wall Market Consummate Cross-dresser, Best Bromance Barret Date, Aeris’s Great Gospel, Temple of the Ancients, Gaea’s Cliff, Whirlwind Maze, Tifa-leader Piano & Curse Rings, all 4 Huge Materia / Bahamut ZERO, Midgar Raid’s Missing Score & HP Shout, and Trine / Pandora’s Box) — zero Lv.99 or 99M Gil grinding.',
  },
  platinum: {
    label: 'Platinum / Achievements (Modern HD)',
    shortLabel: 'Platinum',
    description:
      'Every requirement for Gaia’s Guardian (32 PS4/PS5 Trophies · 31 Xbox & Steam 2026 App 3837340 / 1,000G): all 26 stops, every permanent missable & cutoff gate, all 9 heroes, all 55 Limit Breaks (required for all 8 Lv.4 manuals + Cait Sith’s Slots), all 9 Ultimate Weapons, Gold Chocobo breeding, all 4 Huge Materia, all Summons & trophy-critical Materia, and all 32 Modern Trophies.',
  },
  '100%': {
    label: 'True 100% Completion',
    shortLabel: 'True 100%',
    description:
      'Everything in Platinum plus ALL 83 Materia, ALL 24 Enemy Skills, all 15 playable Fort Condor battles, all 6 Turtle’s Paradise Flyers, and every route pickup for complete 100% tracking.',
  },
};

const STEP_CHECK_IDS: readonly string[] = WALKTHROUGH_STEPS.map((s) => s.checkId);
const MATERIA_IDS: readonly string[] = MATERIA_CATALOG.map((m) => m.checkId);
const MISSABLE_MATERIA_IDS: readonly string[] = MATERIA_CATALOG.filter(
  (m) => m.recovery === 'permanent-missable' || m.recovery === 'conditional-missable',
).map((m) => m.checkId);
const SUMMON_AND_TROPHY_MATERIA_IDS: readonly string[] = MATERIA_CATALOG.filter(
  (m) =>
    m.color === 'summon' ||
    m.isMaster === true ||
    m.id === 'mat-morph' ||
    m.id === 'mat-underwater' ||
    m.id === 'mat-w-summon' ||
    m.id === 'mat-final-attack' ||
    m.id === 'mat-all' ||
    m.id === 'mat-chocobo-lure' ||
    m.id === 'mat-enemy-skill',
).map((m) => m.checkId);

const ENEMY_SKILL_IDS: readonly string[] = ENEMY_SKILLS.map((e) => e.checkId);
const MISSABLE_ENEMY_SKILL_IDS: readonly string[] = ENEMY_SKILLS.filter(
  (e) => e.recovery === 'permanent-missable' || e.recovery === 'conditional-missable',
).map((e) => e.checkId);

const CHARACTER_IDS: readonly string[] = PARTY_CHARACTERS.map((c) => c.checkId);
const LIMIT_BREAK_IDS: readonly string[] = PARTY_CHARACTERS.flatMap((c) =>
  c.limitBreaks.map((l) => l.checkId),
);
const MISSABLE_LIMIT_IDS: readonly string[] = PARTY_CHARACTERS.flatMap((c) =>
  c.limitBreaks.filter((l) => l.recovery === 'permanent-missable').map((l) => l.checkId),
);
const ULTIMATE_WEAPON_IDS: readonly string[] = PARTY_CHARACTERS.map(
  (c) => c.ultimateWeapon.checkId,
);
const MISSABLE_ULTIMATE_WEAPON_IDS: readonly string[] = PARTY_CHARACTERS.filter(
  (c) => c.ultimateWeapon.recovery === 'permanent-missable',
).map((c) => c.ultimateWeapon.checkId);

const CHOCOBO_STEP_IDS: readonly string[] = CHOCOBO_BREED_STEPS.map((s) => s.checkId);
const FORT_CONDOR_IDS: readonly string[] = FORT_CONDOR_BATTLES.filter(
  (b): b is typeof b & { checkId: string } => b.playable && Boolean(b.checkId),
).map((b) => b.checkId);
const MANDATORY_FORT_CONDOR_IDS: readonly string[] = ['condor-19', 'condor-mandatory'];
const HUGE_MATERIA_IDS: readonly string[] = HUGE_MATERIA_MISSIONS.map((h) => h.checkId);
const FLYER_IDS: readonly string[] = TURTLES_PARADISE_FLYERS.map((f) => f.checkId);
const MISSABLE_FLYER_IDS: readonly string[] = TURTLES_PARADISE_FLYERS.filter(
  (f) => f.recovery === 'permanent-missable',
).map((f) => f.checkId);

const ACHIEVEMENT_CHECK_IDS: readonly string[] = ACHIEVEMENTS.map((a) => a.checkId);
const MISSABLE_ACHIEVEMENT_IDS: readonly string[] = ACHIEVEMENTS.filter(
  (a) => a.recovery === 'permanent-missable',
).map((a) => a.checkId);

/** Explicitly separated Legacy Steam 2013 (App 39140) Achievement IDs (36 total). */
export const LEGACY_ACHIEVEMENT_IDS: readonly string[] = LEGACY_STEAM_2013_ACHIEVEMENTS.map(
  (a) => a.checkId,
);

// Deduplicate canonical IDs already tracked in dedicated catalogs
const SHARED_CANONICAL_SET: ReadonlySet<string> = new Set([
  ...STEP_CHECK_IDS,
  ...MATERIA_IDS,
  ...ENEMY_SKILL_IDS,
  ...CHARACTER_IDS,
  ...LIMIT_BREAK_IDS,
  ...ULTIMATE_WEAPON_IDS,
  ...CHOCOBO_STEP_IDS,
  ...FORT_CONDOR_IDS,
  ...HUGE_MATERIA_IDS,
  ...FLYER_IDS,
  ...ACHIEVEMENT_CHECK_IDS,
]);

const ALL_PICKUP_IDS: readonly string[] = Array.from(
  new Set(WALKTHROUGH_STEPS.flatMap((step) => step.pickups.map((p) => p.id))),
);
const UNIQUE_PICKUP_IDS: readonly string[] = ALL_PICKUP_IDS.filter(
  (id) => !SHARED_CANONICAL_SET.has(id),
);
const MISSABLE_PICKUP_IDS: readonly string[] = Array.from(
  new Set(
    WALKTHROUGH_STEPS.flatMap((step) =>
      step.pickups
        .filter((p) => p.recovery === 'permanent-missable' || p.recovery === 'conditional-missable')
        .map((p) => p.id),
    ),
  ),
);
const PERMANENT_PONR_CHECK_IDS: readonly string[] = Array.from(
  new Set(
    WALKTHROUGH_STEPS.flatMap((step) =>
      step.gate?.isPermanentPonr ? step.gate.requiredCheckIds : [],
    ),
  ),
);

export const ALL_PROGRESS_IDS: readonly string[] = Array.from(
  new Set([
    ...STEP_CHECK_IDS,
    ...UNIQUE_PICKUP_IDS,
    ...MATERIA_IDS,
    ...ENEMY_SKILL_IDS,
    ...CHARACTER_IDS,
    ...LIMIT_BREAK_IDS,
    ...ULTIMATE_WEAPON_IDS,
    ...CHOCOBO_STEP_IDS,
    ...FORT_CONDOR_IDS,
    ...HUGE_MATERIA_IDS,
    ...FLYER_IDS,
    ...ACHIEVEMENT_CHECK_IDS,
  ]),
);

export const PROGRESS_ID_SET: ReadonlySet<string> = new Set(ALL_PROGRESS_IDS);
export const TOTAL_TRACKABLES: number = ALL_PROGRESS_IDS.length;

// =========================================================================
// Playstyle Scopes (Story < Platinum < True 100% === ALL_PROGRESS_IDS)
// =========================================================================

export const STORY_IDS: readonly string[] = Array.from(
  new Set([
    ...STEP_CHECK_IDS,
    ...MISSABLE_PICKUP_IDS,
    ...MISSABLE_MATERIA_IDS,
    ...MISSABLE_ENEMY_SKILL_IDS,
    ...MISSABLE_LIMIT_IDS,
    ...MISSABLE_ULTIMATE_WEAPON_IDS,
    ...HUGE_MATERIA_IDS,
    ...MISSABLE_FLYER_IDS,
    ...MANDATORY_FORT_CONDOR_IDS,
    ...MISSABLE_ACHIEVEMENT_IDS,
    ...PERMANENT_PONR_CHECK_IDS,
  ]),
);

export const PLATINUM_IDS: readonly string[] = Array.from(
  new Set([
    ...STORY_IDS,
    ...CHARACTER_IDS,
    ...LIMIT_BREAK_IDS,
    ...ULTIMATE_WEAPON_IDS,
    ...CHOCOBO_STEP_IDS,
    ...SUMMON_AND_TROPHY_MATERIA_IDS,
    ...ACHIEVEMENT_CHECK_IDS,
  ]),
);

export const TRUE_100_IDS: readonly string[] = ALL_PROGRESS_IDS;

const PLAYSTYLE_SETS: Record<PlaystyleMode, ReadonlySet<string>> = {
  story: new Set(STORY_IDS),
  platinum: new Set(PLATINUM_IDS),
  '100%': new Set(TRUE_100_IDS),
};

export function getPlaystyleIds(playstyle: PlaystyleMode): readonly string[] {
  if (playstyle === 'story') return STORY_IDS;
  if (playstyle === 'platinum') return PLATINUM_IDS;
  return TRUE_100_IDS;
}

// =========================================================================
// Spoiler-Safe & Full Label Registry (Covers all canonical + legacy IDs)
// =========================================================================

const safeLabelEntries: [string, string][] = [];
const spoilerLabelEntries: [string, string][] = [];

for (const step of WALKTHROUGH_STEPS) {
  safeLabelEntries.push([step.checkId, `Stop ${step.order}: ${step.title}`]);
  if (step.spoilerTitle) {
    spoilerLabelEntries.push([step.checkId, `Stop ${step.order}: ${step.spoilerTitle}`]);
  }
  for (const pickup of step.pickups) {
    if (!SHARED_CANONICAL_SET.has(pickup.id)) {
      safeLabelEntries.push([pickup.id, pickup.label]);
      if (pickup.spoilerLabel) {
        spoilerLabelEntries.push([pickup.id, pickup.spoilerLabel]);
      }
    }
  }
}

const COLOR_LABEL: Record<string, string> = {
  magic: 'Magic',
  support: 'Support',
  command: 'Command',
  independent: 'Independent',
  summon: 'Summon',
};

for (const mat of MATERIA_CATALOG) {
  safeLabelEntries.push([mat.checkId, `${mat.name} (${COLOR_LABEL[mat.color]} Materia)`]);
}

for (const es of ENEMY_SKILLS) {
  safeLabelEntries.push([es.checkId, `Enemy Skill #${es.no}: ${es.name} (${es.mpCost} MP)`]);
}

for (const ch of PARTY_CHARACTERS) {
  safeLabelEntries.push([ch.checkId, `${ch.name} (${ch.weaponType})`]);
  if (ch.spoilerName) {
    spoilerLabelEntries.push([ch.checkId, `${ch.spoilerName} (${ch.weaponType})`]);
  }
  for (const lim of ch.limitBreaks) {
    safeLabelEntries.push([lim.checkId, `${ch.name} Lv.${lim.level} Limit: ${lim.name}`]);
  }
  safeLabelEntries.push([
    ch.ultimateWeapon.checkId,
    `${ch.name} Ultimate Weapon: ${ch.ultimateWeapon.name}`,
  ]);
}

for (const cs of CHOCOBO_BREED_STEPS) {
  safeLabelEntries.push([cs.checkId, `Chocobo Step ${cs.step}: ${cs.title}`]);
}

for (const fc of FORT_CONDOR_BATTLES) {
  if (fc.playable && fc.checkId) {
    const tag = fc.battleNo === 'mandatory' ? 'Mandatory Huge Materia' : `Battle #${fc.battleNo}`;
    safeLabelEntries.push([fc.checkId, `Fort Condor ${tag}: ${fc.reward}`]);
  }
}

for (const hm of HUGE_MATERIA_MISSIONS) {
  safeLabelEntries.push([hm.checkId, `Huge Materia #${hm.order}: ${hm.name}`]);
}

for (const fl of TURTLES_PARADISE_FLYERS) {
  safeLabelEntries.push([fl.checkId, `Turtle's Paradise Flyer #${fl.flyerNo} (${fl.location})`]);
}

for (const ach of ACHIEVEMENTS) {
  const gs = ach.xboxGamerscore ? ` · ${ach.xboxGamerscore}G` : ' · PS Platinum';
  safeLabelEntries.push([ach.checkId, `${ach.name} (${ach.grade}${gs})`]);
}

for (const leg of LEGACY_STEAM_2013_ACHIEVEMENTS) {
  safeLabelEntries.push([leg.checkId, `${leg.name} (Steam 2013 Legacy)`]);
}

export const PROGRESS_LABEL_BY_ID: Readonly<Record<string, string>> =
  Object.fromEntries(safeLabelEntries);

const SPOILER_LABEL_BY_ID: Readonly<Record<string, string>> =
  Object.fromEntries(spoilerLabelEntries);

export function getProgressLabel(id: string, spoilerSafe: boolean): string {
  if (!spoilerSafe && SPOILER_LABEL_BY_ID[id]) {
    return SPOILER_LABEL_BY_ID[id];
  }
  return PROGRESS_LABEL_BY_ID[id] ?? id;
}

export function getPlaystyleSummary(
  checked: Readonly<Record<string, boolean>>,
  playstyle: PlaystyleMode,
): PlaystyleSummary {
  const ids = getPlaystyleIds(playstyle);
  let done = 0;
  for (const id of ids) {
    if (checked[id] === true) done += 1;
  }
  const total = ids.length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const meta = PLAYSTYLE_META[playstyle];
  return {
    mode: playstyle,
    label: meta.label,
    description: meta.description,
    done,
    total,
    percent,
  };
}

/**
 * Single production `evaluateGate` shared across WalkthroughView, HubView, and audit tests.
 * - Permanent PONR gates (`isPermanentPonr` or `recovery === 'permanent-missable'`) enforce ALL
 *   deduplicated `requiredCheckIds` across EVERY playstyle (including Story / Zero Missables).
 * - Deduplicates via `seen` and checks strict `checked[id] === true`.
 */
export function evaluateGate(
  gate: StepPonrGate | undefined | null,
  checked: Readonly<Record<string, boolean>>,
  playstyle: PlaystyleMode,
): GateEvaluation {
  if (!gate || gate.requiredCheckIds.length === 0) {
    return {
      gateId: gate?.id ?? '',
      remainingIds: [],
      completedIds: [],
      totalScoped: 0,
      isSafe: true,
    };
  }

  const relevantIds =
    playstyle === '100%' || gate.isPermanentPonr || gate.recovery === 'permanent-missable'
      ? gate.requiredCheckIds
      : gate.requiredCheckIds.filter((id) => PLAYSTYLE_SETS[playstyle].has(id));

  if (relevantIds.length === 0) {
    return {
      gateId: gate.id,
      remainingIds: [],
      completedIds: [],
      totalScoped: 0,
      isSafe: true,
    };
  }

  const seen = new Set<string>();
  const completedIds: string[] = [];
  const remainingIds: string[] = [];

  for (const id of relevantIds) {
    if (seen.has(id)) continue;
    seen.add(id);
    if (checked[id] === true) {
      completedIds.push(id);
    } else {
      remainingIds.push(id);
    }
  }

  const totalScoped = completedIds.length + remainingIds.length;
  return {
    gateId: gate.id,
    remainingIds,
    completedIds,
    totalScoped,
    isSafe: remainingIds.length === 0,
  };
}
