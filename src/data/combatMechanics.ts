/**
 * Pure Leaf-Chunk Data Module: Plain-English Combat & Mechanics Reference for Final Fantasy VII (1997 & Modern HD).
 *
 * ZERO imports — completely self-contained so this reference stays out of the cold-load bundle
 * until a player opens the Combat & Mechanics view.
 * 100% spoiler-safe by default; zero checklist progress IDs.
 */

export type MechanicsSubTab =
  | 'damage-row'
  | 'moods-limits'
  | 'statuses-elements'
  | 'items-sources'
  | 'chocobo-mechanics';

export interface MechanicsSubTabInfo {
  readonly id: MechanicsSubTab;
  readonly anchorId: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly summary: string;
}

export interface MechanicsRuleCard {
  readonly id: string;
  readonly subTab: MechanicsSubTab;
  readonly title: string;
  readonly badge: string;
  readonly summary: string;
  readonly bullets: readonly string[];
  readonly tip?: string;
  readonly editionNote?: string;
}

export interface WeaponRangeRow {
  readonly id: string;
  readonly character: string;
  readonly weaponClass: string;
  readonly defaultRange: 'close-range' | 'long-range' | 'mixed';
  readonly rangeLabel: string;
  readonly summary: string;
  readonly exceptions: string;
}

export interface MoodComparisonEntry {
  readonly id: string;
  readonly name: 'Sadness' | 'Fury';
  readonly barColor: string;
  readonly itemToApply: string;
  readonly damageEffect: string;
  readonly accuracyEffect: string;
  readonly limitSpeed: string;
  readonly persistsAfterBattle: boolean;
  readonly curedBy: string;
  readonly bestUsedFor: string;
}

export interface RibbonMoodTip {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly steps: readonly string[];
}

export interface LimitGaugeRule {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
}

export interface LimitUnlockRow {
  readonly id: string;
  readonly character: string;
  readonly lv1To2Uses: string;
  readonly lv2Kills: string;
  readonly lv2To2Uses: string;
  readonly lv3Kills: string;
  readonly lv3To2Uses: string;
  readonly hpFillNormal: {
    readonly lv1: string;
    readonly lv2: string;
    readonly lv3: string;
    readonly lv4: string;
  };
  readonly manual: string;
  readonly manualNote: string;
}

export interface RibbonUnblockedDanger {
  readonly status: string;
  readonly threat: string;
  readonly countermeasure: string;
}

export interface RibbonSummary {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly blockedStatuses: readonly string[];
  readonly criticalUnblockedDangers: readonly RibbonUnblockedDanger[];
  readonly poisonElementNote: string;
  readonly moodMenuTip: string;
}

export interface StatusEffectEntry {
  readonly id: string;
  readonly name: string;
  readonly kind: 'ailment' | 'buff';
  readonly ribbonBlocks: boolean;
  readonly effect: string;
  readonly primaryCures: string;
}

export interface AddedEffectOverview {
  readonly id: string;
  readonly weaponEffect: string;
  readonly armorEffect: string;
  readonly apRule: string;
}

export interface AddedEffectCombo {
  readonly id: string;
  readonly materia: string;
  readonly statuses: readonly string[];
  readonly note: string;
  readonly warning?: string;
}

export interface ElementalArmorTier {
  readonly level: string;
  readonly apRequired: string;
  readonly effect: string;
}

export interface ElementalRules {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly armorTiers: readonly ElementalArmorTier[];
  readonly weaponRule: string;
  readonly hiddenElementTrick: string;
  readonly multiElementPriority: readonly string[];
  readonly ribbonPoisonRule: string;
}

export interface WItemGuide {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly supportedVersions: string;
  readonly requirement: string;
  readonly steps: readonly string[];
  readonly topBattleItems: readonly {
    readonly name: string;
    readonly why: string;
  }[];
  readonly statSourceNote: string;
}

export interface GelnikaFarmingSetup {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly conformerRule: string;
  readonly statCapRule: string;
  readonly recommendedSetup: readonly string[];
}

export interface GelnikaRoomSpawn {
  readonly id: string;
  readonly room: string;
  readonly encounterSummary: string;
  readonly spawns: readonly {
    readonly enemy: string;
    readonly source: string;
    readonly statGain: string;
    readonly extraNote?: string;
  }[];
  readonly tip: string;
}

export interface ChocoboCaptureFormation {
  readonly id: string;
  readonly rating: 'Good' | 'Great' | 'Wonderful';
  readonly region: string;
  readonly billyQuote: string;
  readonly targetFormations: string;
  readonly alternateRegion?: string;
  readonly warning: string;
}

export interface ChocoboGreenEntry {
  readonly id: string;
  readonly name: string;
  readonly price: string;
  readonly vendor: string;
  readonly stableGains: string;
  readonly battleUse: string;
  readonly highlightRole?: string;
}

export interface ChocoboRuleEntry {
  readonly id: string;
  readonly title: string;
  readonly badge: string;
  readonly summary: string;
  readonly bullets: readonly string[];
  readonly tip?: string;
}

/**
 * Shared DOM anchor IDs for top-level tables and sections inside `CombatMechanicsView`.
 * Kept in lockstep with `COMBAT_MECHANICS_SEARCH_SUMMARIES` in `combatMechanicsMeta.ts`.
 */
export const MECHANICS_SECTION_IDS = {
  weaponRangeTable: 'weapon-range-table',
  limitGaugeRules: 'limit-gauge-rules',
  limitUnlockTable: 'limit-unlock-table',
  ribbonProtection: 'ribbon-protection',
  statusEffectsTable: 'status-effects-table',
  addedEffectCombos: 'added-effect-combos',
  elementalRules: 'elemental-rules',
  wItemDuplication: 'w-item-duplication',
  gelnikaFarmingSetup: 'gelnika-farming-setup',
  gelnikaSourceRooms: 'gelnika-source-rooms',
  chocoboCaptureFormations: 'chocobo-capture-formations',
  chocoboGreensTable: 'chocobo-greens-table',
  chocoboBreedingRules: 'chocobo-breeding-rules',
  chocoboRacingTeioh: 'chocobo-racing-teioh',
} as const;

export const MECHANICS_SUB_TABS: readonly MechanicsSubTabInfo[] = [
  {
    id: 'damage-row',
    anchorId: 'mechanics-damage-row',
    label: 'Damage, Row & Bugs',
    shortLabel: 'Damage & Row',
    summary:
      'Front vs. Back Row, weapon reach, Barrier/MBarrier, Back Attacks, Criticals, Deathblow, Hero Drinks, All Lucky 7s, Damage Overflow, and the PS1 vs. Modern HD Magic Defense fix.',
  },
  {
    id: 'moods-limits',
    anchorId: 'mechanics-moods-limits',
    label: 'Moods & Limits',
    shortLabel: 'Moods & Limits',
    summary:
      'Sadness vs. Fury trade-offs, the outside-of-battle Ribbon trick, how the Limit gauge charges, and exact Limit Break unlock counts for all 9 party members.',
  },
  {
    id: 'statuses-elements',
    anchorId: 'mechanics-statuses-elements',
    label: 'Statuses & Elements',
    shortLabel: 'Statuses & Elements',
    summary:
      'Every active ailment and buff, the exact 14 statuses Ribbon blocks (and the 4 major threats it does not), all 10 Added Effect Materia combos, and Elemental Materia rules.',
  },
  {
    id: 'items-sources',
    anchorId: 'mechanics-items-sources',
    label: 'W-Item & Sources',
    shortLabel: 'W-Item & Sources',
    summary:
      'Step-by-step W-Item battle duplication, why Yuffie’s Conformer breaks Morph’s damage penalty, and the exact Sunken Gelnika room spawns for all 6 Stat Sources.',
  },
  {
    id: 'chocobo-mechanics',
    anchorId: 'mechanics-chocobo-mechanics',
    label: 'Chocobo Mechanics',
    shortLabel: 'Chocobos',
    summary:
      'Exact capture formations, all 8 Chocobo Greens, breeding win thresholds, the Black-first bug, Modern HD reload tips, Manual racing controls, and beating Teioh.',
  },
];

// ============================================================================
// SUB-TAB 1: DAMAGE, ROW, CRITICALS & EDITION BUGS
// ============================================================================

export const DAMAGE_ROW_RULES: readonly MechanicsRuleCard[] = [
  {
    id: 'rule-row',
    subTab: 'damage-row',
    title: 'Front Row vs. Back Row',
    badge: 'Positioning',
    summary:
      'Putting a hero in the Back Row cuts close-range physical damage in half (50%) — both dealt and taken.',
    bullets: [
      'Close-range physical attacks deal 50% damage if either the attacker OR the target stands in the Back Row.',
      'Magic spells, Summons, Enemy Skills, Limit Breaks, Items, and Long-Range weapons ignore row penalties completely.',
      'Equipping Long Range Materia (found in the Mythril Mine) lets any melee hero attack for full 100% physical damage from the Back Row while still taking half physical damage.',
      'Attack, 2x-Cut, Mug, and Added Cut lose 50% damage from the Back Row without a Long-Range weapon or Long Range Materia. By contrast, Deathblow, Morph, Slash-All, and 4x-Cut deal full 100% damage regardless of row (and, along with Flash and Steal, only need Long Range to hit flying or out-of-reach enemies).',
    ],
    tip: 'Keep Yuffie, Vincent, and magic-focused casters in the Back Row all game for free physical defense with zero downside.',
  },
  {
    id: 'rule-defense',
    subTab: 'damage-row',
    title: 'Barrier, MBarrier & Defend',
    badge: 'Defense',
    summary:
      'Physical shields, magic shields, and the Defend command each cut incoming damage in half (50%), with two sneaky caveats.',
    bullets: [
      'Barrier halves incoming physical damage (50%). Casting the Big Guard Enemy Skill gives the entire party Barrier, MBarrier, and Haste in one turn.',
      'MBarrier halves incoming magic damage (50%) — AND also cuts Cure, Cure2, and Cure3 healing spells in half! Regen ticks are NOT affected by MBarrier.',
      'Defend (press Right on the D-pad during your turn) halves incoming physical damage until that hero’s next turn.',
      'Watch out: Poison damage ticks count as an action and cancel Defend early, leaving the hero unprotected before their next turn.',
    ],
    tip: 'When MBarrier is active during tough boss fights, rely on Regen, White Wind, or Mega-Potions/Elixirs so your healing is never cut in half.',
  },
  {
    id: 'rule-back-attack',
    subTab: 'damage-row',
    title: 'Back Attacks & Pincer Attacks',
    badge: 'Formations',
    summary:
      'Getting ambushed from behind flips your rows, empties your ATB bars, and multiplies physical damage taken in the back.',
    bullets: [
      'In a Back Attack, your Front and Back Rows swap places, your party’s ATB bars start at zero so enemies act first, and physical hits to exposed backs deal 2× damage.',
      'Several bosses and enemies have even deadlier rear multipliers — notably Aps at 4×, Air Buster at 4×–5×, and Acrophies at 8×!',
      'In a Pincer Attack ("Attack from both sides!"), party ATB bars also start empty while enemies get a head start, though there is no automatic 2× multiplier unless a fighter is facing away.',
    ],
    tip: 'Before scripted Back Attacks like Air Buster (Reactor No. 5) or Motor Ball (Midgar Highway), move close-range fighters to the Back Row beforehand so the flip places them right up front.',
  },
  {
    id: 'rule-crit-deathblow',
    subTab: 'damage-row',
    title: 'Critical Hits & Deathblow',
    badge: 'Offense',
    summary:
      'Critical hits double physical damage (2×), and three rare 255% accuracy weapons turn Deathblow into a nearly guaranteed crit machine.',
    bullets: [
      'Normal critical hits deal 2× physical damage and scale with your Luck stat, your level minus the enemy’s level, and any weapon critical boost (up to +5% on Umbrella, Hairpin, and Mop).',
      'Morph and Berserk attacks can NEVER land a critical hit.',
      'Deathblow guarantees a critical hit (2×) whenever it connects, and automatically hits enemies suffering from Sleep, Stop, Paralyzed, Confusion, Petrify, or Manipulate.',
      'Normally Deathblow cuts your weapon’s base accuracy to one-third — EXCEPT with the three 255% accuracy weapons, which keep an 85% base hit rate and connect nearly 100% of the time once Dexterity is added: Tifa’s God’s Hand, Vincent’s Sniper CR, and Vincent’s Long Barrel R.',
    ],
    tip: 'Link Added Cut + Deathblow on Tifa (God’s Hand) or Vincent (Sniper CR / Long Barrel R) for a guaranteed critical hit followed immediately by a free normal Attack.',
  },
  {
    id: 'rule-mdef-bug',
    subTab: 'damage-row',
    title: 'PS1 vs. Modern HD Armor Magic Defense Bug',
    badge: 'Edition Diff',
    summary:
      'Armor Magic Defense was completely broken on the 1997 PS1 release and fixed on every Modern HD version.',
    bullets: [
      'On the original 1997 PS1 release (and 1998 PC port), a coding bug causes armor Magic Defense to be completely ignored — only your hero’s Spirit stat and armor MDef% (magic evade) reduce or dodge magic.',
      'On all Modern HD versions (PS4/PS5, Xbox, Switch, Windows 10, Steam 2013 & 2026), the bug is FIXED: total Magic Defense properly adds Spirit + Armor Magic Defense.',
      'High-Magic-Defense armors like Wizard Bracelet, Fourth Bracelet, Escort Guard, Ziedrich, and Mystile are dramatically stronger on Modern HD than older 1997 PS1 guides claim.',
    ],
    editionNote: 'PS1 1997: armor Magic Defense ignored (only Spirit + MDef% work). Modern HD: fixed.',
  },
  {
    id: 'rule-hero-drink',
    subTab: 'damage-row',
    title: 'Hero Drink Stacking',
    badge: 'Boss Buff',
    summary:
      'Drinking four Hero Drinks doubles a hero’s attack, magic, defense, and magic defense — even breaking past the 255 stat cap up to 510.',
    bullets: [
      'Each Hero Drink raises one ally’s physical attack, magic attack, defense, and magic defense by +30% for the rest of the battle.',
      'All four battle modifiers cap at +100%, so 4 Hero Drinks reach the maximum (+30% → +60% → +90% → +100%, with the 4th drink adding the final +10%).',
      'Because the +100% boost multiplies your current stats in battle, even a maxed 255 stat climbs to 510 until the fight ends or the hero is KO’d.',
      'Hero Drinks stack with the Dragon Force Enemy Skill (+50% defense and magic defense) up to the same +100% ceiling — so Dragon Force plus 2 Hero Drinks maxes both defenses.',
    ],
    tip: 'Duplicate Hero Drinks to 99 with W-Item before challenging Emerald Weapon and Ruby Weapon.',
  },
  {
    id: 'rule-lucky-7s',
    subTab: 'damage-row',
    title: 'All Lucky 7s (7,777 HP)',
    badge: 'Secret Mechanic',
    summary:
      'Hitting exactly 7,777 current HP unleashes 64 automatic hits of 7,777 damage each — 497,728 free damage!',
    bullets: [
      'Whenever a living hero’s current HP lands on exactly 7,777, they immediately perform 64 automatic Attack strikes of 7,777 damage each (497,728 total damage, shared across the party once per battle).',
      'While staying at 7,777 HP, any normal attack or healing spell above 0 also turns into 7,777 (watch out: Poison damage ticks on yourself also become 7,777!).',
      'After the battle ends, any survivor still sitting at 7,777 HP drops to 1 HP. (In Battle Square, 7,777 HP carries into the next round without repeating the 64-hit barrage.)',
      'Classic Emerald Weapon setup: raise a hero to 9,999 Max HP and equip exactly 2 Materia → Aire Tam Storm deals 2,222 damage (1,111 × 2) → instant 7,777 HP!',
    ],
    tip: 'Remove Regen and cure Poison before triggering All Lucky 7s so your HP stays locked on 7,777 until the barrage triggers.',
  },
  {
    id: 'rule-overflow',
    subTab: 'damage-row',
    title: 'Damage Overflow (Missing Score & Death Penalty)',
    badge: 'Glitch Mechanic',
    summary:
      'Pushing damage past FFVII’s 32-bit signed number limit (2,147,483,647) wraps it negative and instantly KOs almost any boss in one hit.',
    bullets: [
      'FFVII calculates damage using a 32-bit signed integer (maximum 2,147,483,647). Exceeding that limit wraps the number negative, bypassing the 9,999 damage cap and instantly KOing the target (unless it wraps twice back to positive, or the boss absorbs that element).',
      'Barret’s Missing Score can reach overflow when loaded with 8 mastered high-AP Materia like Knights of the Round (up to 4,000,000 total AP). Note: Master Magic/Command/Summon, Enemy Skill, and Underwater count as 0 AP.',
      'Vincent’s Death Penalty scales with Vincent’s lifetime enemy kills (up to 65,408 kills), allowing him to overflow bosses with Hero Drinks and critical hits.',
      'Important exception: Ruby Weapon (480 Defense) has too much Defense to overflow in normal play — neither Missing Score nor Death Penalty can one-shot Ruby Weapon with overflow.',
    ],
    tip: 'Overflow is a fun endgame stunt, not required for any trophy or boss. Standard Hero Drink + Knights of the Round / Mime / Dazers setups defeat Ruby and Emerald Weapon far faster than grinding tens of thousands of kills.',
  },
];

export const WEAPON_RANGE_ROWS: readonly WeaponRangeRow[] = [
  {
    id: 'range-cloud',
    character: 'Cloud',
    weaponClass: 'Swords',
    defaultRange: 'close-range',
    rangeLabel: 'All Close-Range',
    summary: 'Every sword is close-range.',
    exceptions: 'None — keep Cloud in the Front Row or equip Long Range Materia.',
  },
  {
    id: 'range-barret',
    character: 'Barret',
    weaponClass: 'Gun-Arms',
    defaultRange: 'mixed',
    rangeLabel: '10 Long / 5 Close',
    summary: 'Most gun-arms are Long Range, but 5 melee arms are close-range.',
    exceptions:
      'Close-range: Cannon Ball, Atomic Scissors, Chainsaw, Drill Arm, and Rocket Punch. Note: Pile Banger (chest popup says "Pile Bunker") has a punch animation, and most modern databases list it as Long Range while one older guide lists close-range.',
  },
  {
    id: 'range-tifa',
    character: 'Tifa',
    weaponClass: 'Gloves',
    defaultRange: 'close-range',
    rangeLabel: 'All Close-Range',
    summary: 'Every glove is close-range.',
    exceptions: 'None — God’s Hand has 255% accuracy for Deathblow, still close-range.',
  },
  {
    id: 'range-aeris',
    character: 'Aeris',
    weaponClass: 'Staves',
    defaultRange: 'close-range',
    rangeLabel: 'All 11 Close-Range',
    summary: 'All 11 staves are close-range even though Aeris starts in the Back Row.',
    exceptions: 'None — keep her in the Back Row for casting and healing, or equip Long Range if attacking physically.',
  },
  {
    id: 'range-red-xiii',
    character: 'Red XIII',
    weaponClass: 'Headdresses',
    defaultRange: 'mixed',
    rangeLabel: '13 Close / 1 Long',
    summary: '13 of 14 headdresses are close-range.',
    exceptions: 'Hairpin (hidden behind the Wutai secret wall) is Long Range with +5% critical rate and 0 Materia slots.',
  },
  {
    id: 'range-yuffie',
    character: 'Yuffie',
    weaponClass: 'Shurikens',
    defaultRange: 'long-range',
    rangeLabel: 'All Long Range',
    summary: 'Every shuriken is Long Range.',
    exceptions: 'None — keep Yuffie in the Back Row all game for full damage (including Conformer + Morph!) at half physical damage taken.',
  },
  {
    id: 'range-cait-sith',
    character: 'Cait Sith',
    weaponClass: 'Megaphones',
    defaultRange: 'close-range',
    rangeLabel: 'All Close-Range',
    summary: 'Every megaphone is close-range.',
    exceptions: 'None — keep Cait Sith in the Back Row if focusing on magic or Slots.',
  },
  {
    id: 'range-vincent',
    character: 'Vincent',
    weaponClass: 'Guns',
    defaultRange: 'long-range',
    rangeLabel: 'All Long Range',
    summary: 'Every gun is Long Range.',
    exceptions: 'None — keep Vincent in the Back Row all game (Sniper CR and Long Barrel R also pair with Deathblow at 255% accuracy).',
  },
  {
    id: 'range-cid',
    character: 'Cid',
    weaponClass: 'Spears',
    defaultRange: 'close-range',
    rangeLabel: 'All Close-Range',
    summary: 'Every spear is close-range.',
    exceptions: 'None — keep Cid in the Front Row or equip Long Range Materia.',
  },
];

// ============================================================================
// SUB-TAB 2: SADNESS, FURY & LIMIT BREAKS
// ============================================================================

export const MOOD_COMPARISON: readonly MoodComparisonEntry[] = [
  {
    id: 'mood-sadness',
    name: 'Sadness',
    barColor: 'Blue Limit Bar',
    itemToApply: 'Tranquilizer',
    damageEffect: '-30% ALL incoming damage (both physical AND magic)',
    accuracyEffect: 'Zero accuracy penalty',
    limitSpeed: 'Half speed (0.5×)',
    persistsAfterBattle: true,
    curedBy: 'Hyper (switches to Fury), Esuna, Remedy, Breath of the Earth',
    bestUsedFor:
      'Surviving heavy-hitting bosses like Midgar Zolom’s Beta, Demons Gate, Carry Armor, and WEAPON superbosses.',
  },
  {
    id: 'mood-fury',
    name: 'Fury',
    barColor: 'Red Limit Bar',
    itemToApply: 'Hyper',
    damageEffect: 'Zero damage reduction',
    accuracyEffect: '-30% hit rate on both physical attacks AND magic spells',
    limitSpeed: 'Double speed (2×)',
    persistsAfterBattle: true,
    curedBy: 'Tranquilizer (switches to Sadness), Esuna, Remedy, Breath of the Earth',
    bestUsedFor:
      'Fast Limit Break unlocking and charging Level 3–4 Limits quickly against enemies with predictable attacks.',
  },
];

export const RIBBON_MOOD_TIP: RibbonMoodTip = {
  id: 'ribbon-mood-trick',
  title: 'Ribbon Field-Menu Mood Trick',
  summary:
    'Ribbon blocks both Sadness and Fury during battle — even blocking your own Hyper, Tranquilizer, Esuna, and Remedy!',
  steps: [
    'Open the regular Item menu OUTSIDE of battle (on the field or world map).',
    'Use Hyper (for Fury) or Tranquilizer (for Sadness) on your character — outside of battle, this works even while Ribbon is equipped!',
    'Enter battle with Ribbon equipped: your chosen mood carries into the fight, and no enemy attack can strip or flip it.',
  ],
};

export const LIMIT_GAUGE_RULES: readonly LimitGaugeRule[] = [
  {
    id: 'limit-rule-enemy-only',
    title: 'Only Enemy Damage Counts',
    detail:
      'Hitting yourself or attacking your own allies adds zero Limit charge. Only damage dealt by enemies fills the bar.',
  },
  {
    id: 'limit-rule-hp-ratio',
    title: 'Lower Max HP Charges Limits Faster',
    detail:
      'Limit gain scales directly with HP Lost divided by Max HP (doubled in Fury, halved in Sadness). Tiny scratches below 1/300 of Max HP (33 damage or less at 9,999 HP) round down to 0 charge even in Fury!',
  },
  {
    id: 'limit-rule-fast-grind',
    title: 'Fastest Limit Grinding Setup',
    detail:
      'Give the hero Fury (Hyper) plus Cover Materia so they jump in front of physical hits for allies, and unequip HP Plus so each enemy strike takes a bigger slice of their Max HP. On Modern HD versions, pressing R3 (Battle Enhancement) fills Limit gauges instantly.',
  },
  {
    id: 'limit-rule-no-escape',
    title: 'Escaping Cancels Credit',
    detail:
      'If you Escape or Run from a battle, zero enemy kills and zero Limit Break uses from that fight count toward unlocking new Limits.',
  },
  {
    id: 'limit-rule-unlock-pattern',
    title: 'How Each Limit Tier Unlocks',
    detail:
      'The second Limit in every tier (1-2, 2-2, 3-2) unlocks by USING the first Limit of that tier (1-1, 2-1, 3-1). The next tier (2-1, 3-1) unlocks via cumulative enemy killing blows landed by that hero. Teaching a Level 4 Manual requires unlocking EVERY earlier Limit for that hero first!',
  },
];

export const LIMIT_UNLOCK_TABLE: readonly LimitUnlockRow[] = [
  {
    id: 'limit-cloud',
    character: 'Cloud',
    lv1To2Uses: '8',
    lv2Kills: '120',
    lv2To2Uses: '7',
    lv3Kills: '320',
    lv3To2Uses: '6',
    hpFillNormal: { lv1: '46.5%', lv2: '107.6%', lv3: '144.4%', lv4: '168.0%' },
    manual: 'Omnislash',
    manualNote: 'Gold Saucer Battle Square prize (51,200 BP on Disc 1; 32,000 BP on Disc 2–3).',
  },
  {
    id: 'limit-barret',
    character: 'Barret',
    lv1To2Uses: '9',
    lv2Kills: '80',
    lv2To2Uses: '8',
    lv3Kills: '160',
    lv3To2Uses: '6',
    hpFillNormal: { lv1: '42.8%', lv2: '79.7%', lv3: '124.2%', lv4: '149.4%' },
    manual: 'Catastrophe',
    manualNote: 'Speak to the woman in the westernmost hut in North Corel after the Disc 2 Corel coal train sequence (awarded even if the train crashed).',
  },
  {
    id: 'limit-tifa',
    character: 'Tifa',
    lv1To2Uses: '9',
    lv2Kills: '96',
    lv2To2Uses: '7',
    lv3Kills: '192',
    lv3To2Uses: '6',
    hpFillNormal: { lv1: '39.8%', lv2: '110.9%', lv3: '169.0%', lv4: '187.9%' },
    manual: 'Final Heaven',
    manualNote: 'Play the Main Theme on Tifa’s Nibelheim piano with Tifa in the party after Mideel.',
  },
  {
    id: 'limit-aeris',
    character: 'Aeris',
    lv1To2Uses: '8',
    lv2Kills: '80',
    lv2To2Uses: '6',
    lv3Kills: '160',
    lv3To2Uses: '5',
    hpFillNormal: { lv1: '66.4%', lv2: '94.3%', lv3: '106.9%', lv4: '144.8%' },
    manual: 'Great Gospel',
    manualNote:
      'Disc 1 missable! Trade Mythril to the Weapon Seller near Gongaga and open the small upstairs chest before the Disc 1 party cutoff.',
  },
  {
    id: 'limit-red-xiii',
    character: 'Red XIII',
    lv1To2Uses: '8',
    lv2Kills: '72',
    lv2To2Uses: '7',
    lv3Kills: '144',
    lv3To2Uses: '6',
    hpFillNormal: { lv1: '64.7%', lv2: '99.6%', lv3: '129.2%', lv4: '161.4%' },
    manual: 'Cosmo Memory',
    manualNote: 'Defeat Lost Number inside the Nibelheim Shinra Mansion safe.',
  },
  {
    id: 'limit-yuffie',
    character: 'Yuffie',
    lv1To2Uses: '8',
    lv2Kills: '64',
    lv2To2Uses: '7',
    lv3Kills: '128',
    lv3To2Uses: '6',
    hpFillNormal: { lv1: '66.4%', lv2: '99.6%', lv3: '132.8%', lv4: '159.3%' },
    manual: 'All Creation',
    manualNote: 'Defeat Godo on the 5th floor of the Wutai Pagoda.',
  },
  {
    id: 'limit-cait-sith',
    character: 'Cait Sith',
    lv1To2Uses: '—',
    lv2Kills: '40',
    lv2To2Uses: '—',
    lv3Kills: '—',
    lv3To2Uses: '—',
    hpFillNormal: { lv1: '53.1%', lv2: '59.8%', lv3: '—', lv4: '—' },
    manual: 'None (2 Limits total)',
    manualNote: 'Cait Sith has only Dice (Lv.1) and Slots (Lv.2, unlocked at 40 kills).',
  },
  {
    id: 'limit-vincent',
    character: 'Vincent',
    lv1To2Uses: '—',
    lv2Kills: '40',
    lv2To2Uses: '—',
    lv3Kills: '96',
    lv3To2Uses: '—',
    hpFillNormal: { lv1: '67.1%', lv2: '81.0%', lv3: '105.9%', lv4: '141.4%' },
    manual: 'Chaos',
    manualNote:
      '1 Limit per tier. Visit Lucrecia’s Cave on Disc 2, then return later (after fighting 10+ battles or on Disc 3) for Chaos.',
  },
  {
    id: 'limit-cid',
    character: 'Cid',
    lv1To2Uses: '7',
    lv2Kills: '60',
    lv2To2Uses: '6',
    lv3Kills: '136',
    lv3To2Uses: '5',
    hpFillNormal: { lv1: '66.4%', lv2: '93.0%', lv3: '126.2%', lv4: '159.3%' },
    manual: 'Highwind',
    manualNote: 'Chest inside the Sunken Gelnika Cargo Room (Disc 2–3).',
  },
];

// ============================================================================
// SUB-TAB 3: STATUSES, RIBBON, ADDED EFFECT & ELEMENTAL
// ============================================================================

export const RIBBON_SUMMARY: RibbonSummary = {
  id: MECHANICS_SECTION_IDS.ribbonProtection,
  title: 'What Ribbon Blocks — And What Still Gets Through',
  summary:
    'Ribbon blocks exactly 14 status ailments (including Death-sentence and Berserk), plus Poison-element damage — but it is NOT complete invincibility.',
  blockedStatuses: [
    'Sleep',
    'Poison',
    'Sadness',
    'Fury',
    'Confusion',
    'Silence',
    'Frog',
    'Small',
    'Slow-numb',
    'Petrify',
    'Death-sentence',
    'Berserk',
    'Paralyzed',
    'Darkness',
  ],
  criticalUnblockedDangers: [
    {
      status: 'Death',
      threat: 'Instant KO attacks bypass Ribbon completely.',
      countermeasure:
        'Link Added Effect + Destruct (or Odin) in Armor, cast Death Force Enemy Skill, or equip Safety Bit.',
    },
    {
      status: 'Slow',
      threat: 'Cuts your ATB speed in half even while wearing Ribbon.',
      countermeasure: 'Cancel immediately with Haste, Big Guard, or DeSpell.',
    },
    {
      status: 'Stop',
      threat: 'Freezes your ATB bar completely even while wearing Ribbon.',
      countermeasure:
        'Link Added Effect + Choco/Mog or Contain in Armor (avoid Time in Armor because it also blocks Haste on yourself!).',
    },
    {
      status: 'Imprisoned',
      threat: 'Traps a hero in Pyramid, Bottomswell’s Waterpolo, or Carry Armor’s Arm Grab.',
      countermeasure: 'Destroy the trap or arm holding your teammate to free them.',
    },
  ],
  poisonElementNote:
    'Ribbon also grants Poison-element immunity unless you specifically equip gear or Materia that Absorbs Poison (Absorb takes priority over Ribbon’s Poison-element block).',
  moodMenuTip:
    'Because Ribbon blocks Sadness and Fury inside battle, use Tranquilizer or Hyper from the outside-of-battle Item menu if you want to enter a boss fight in Sadness or Fury.',
};

export const STATUS_EFFECT_ENTRIES: readonly StatusEffectEntry[] = [
  // 14 Ribbon-blocked ailments
  {
    id: 'status-sleep',
    name: 'Sleep',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Cannot act until the timer expires or any physical attack wakes the target.',
    primaryCures: 'Physical hit, Esuna, Remedy, White Wind, Angel Whisper',
  },
  {
    id: 'status-poison',
    name: 'Poison',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Loses about 3% (1/32) of Max HP as Poison-element damage every few seconds; ticks also cancel Defend.',
    primaryCures: 'Antidote, Poisona, Esuna, Remedy, White Wind, Angel Whisper',
  },
  {
    id: 'status-sadness',
    name: 'Sadness',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Cuts all incoming physical and magic damage by 30%, but slows Limit bar charge to half speed (0.5×). Persists after battle.',
    primaryCures: 'Hyper, Esuna, Remedy, Breath of the Earth',
  },
  {
    id: 'status-fury',
    name: 'Fury',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Doubles Limit bar charge speed (2×), but lowers physical and magic hit rate by 30%. Persists after battle.',
    primaryCures: 'Tranquilizer, Esuna, Remedy, Breath of the Earth',
  },
  {
    id: 'status-confusion',
    name: 'Confusion',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Hero loses control and attacks allies or casts random spells on the wrong side until cured or struck physically.',
    primaryCures: 'Physical hit, Esuna, Remedy, White Wind, Angel Whisper',
  },
  {
    id: 'status-silence',
    name: 'Silence',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Blocks Magic, W-Magic, Summon, W-Summon, and Enemy Skill commands.',
    primaryCures: 'Echo Screen, Esuna, Remedy, White Wind, Angel Whisper',
  },
  {
    id: 'status-frog',
    name: 'Frog',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Cuts physical damage to one-quarter (25%) and restricts commands to Attack, Item, and Toad. Persists even after KO.',
    primaryCures: 'Maiden’s Kiss, Toad, Esuna, Remedy, White Wind, Angel Whisper',
  },
  {
    id: 'status-small',
    name: 'Small',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Drops physical attack damage dealt to 1 HP (magic still hits at full power). Persists even after KO.',
    primaryCures: 'Cornucopia, Shrivel, Mini, Esuna, Remedy, White Wind, Angel Whisper',
  },
  {
    id: 'status-slow-numb',
    name: 'Slow-numb',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Starts a countdown that turns the hero into stone (Petrify) when it reaches zero.',
    primaryCures: 'Soft, Esuna, Remedy, White Wind, Angel Whisper',
  },
  {
    id: 'status-petrify',
    name: 'Petrify',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Turned to stone and counted as KO’d (Game Over if the whole party is Petrified); immune to damage until cured.',
    primaryCures: 'Soft, Esuna, Remedy, White Wind, Angel Whisper',
  },
  {
    id: 'status-death-sentence',
    name: 'Death-sentence',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Counts down from 60 and triggers instant Death at 0. Ribbon DOES block Death-sentence!',
    primaryCures: 'Cannot be cured once ticking — prevent with Ribbon, Safety Bit, or Death Force, or end the battle first.',
  },
  {
    id: 'status-berserk',
    name: 'Berserk',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Boosts physical attack power by 1.5×, but forces automatic random Attack commands and prevents critical hits.',
    primaryCures: 'Esuna, Remedy, White Wind, Angel Whisper',
  },
  {
    id: 'status-paralyzed',
    name: 'Paralyzed',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Temporarily unable to act; Limit gauge cannot charge while Paralyzed.',
    primaryCures: 'Esuna, Remedy, White Wind, Angel Whisper (or wait for it to wear off)',
  },
  {
    id: 'status-darkness',
    name: 'Darkness',
    kind: 'ailment',
    ribbonBlocks: true,
    effect: 'Halves weapon accuracy for party members (due to a bug, enemies afflicted with Darkness do not lose accuracy).',
    primaryCures: 'Eye drop, Esuna, Remedy, White Wind, Angel Whisper',
  },
  // 5 Non-Ribbon ailments / enemy states
  {
    id: 'status-death',
    name: 'Death',
    kind: 'ailment',
    ribbonBlocks: false,
    effect: 'KO’d at 0 HP; clears active statuses except Frog and Small. Ribbon does NOT block instant Death.',
    primaryCures: 'Phoenix Down, Life, Life2, Angel Whisper, Phoenix',
  },
  {
    id: 'status-slow',
    name: 'Slow',
    kind: 'ailment',
    ribbonBlocks: false,
    effect: 'Cuts ATB fill speed and status timers in half (0.5×). Ribbon does NOT block Slow.',
    primaryCures: 'Haste (cancels Slow), DeSpell, White Wind, Angel Whisper',
  },
  {
    id: 'status-stop',
    name: 'Stop',
    kind: 'ailment',
    ribbonBlocks: false,
    effect: 'Freezes ATB bar and status timers completely so the target cannot act. Ribbon does NOT block Stop.',
    primaryCures: 'DeSpell, White Wind, Angel Whisper (or wait for it to expire)',
  },
  {
    id: 'status-imprisoned',
    name: 'Imprisoned',
    kind: 'ailment',
    ribbonBlocks: false,
    effect: 'Traps a hero in Pyramid, Bottomswell’s Waterpolo, or Carry Armor’s Arm Grab and counts them as KO’d until freed.',
    primaryCures: 'Destroy the trap or mechanical arm holding the trapped party member.',
  },
  {
    id: 'status-manipulate',
    name: 'Manipulate',
    kind: 'ailment',
    ribbonBlocks: false,
    effect: 'Lets you command an enemy’s actions (key for learning Enemy Skills); breaks if the enemy takes a physical hit.',
    primaryCures: 'Physical hit, White Wind, or Sleep / Stop / Petrify / Paralyzed',
  },
  // 10 Key Buffs
  {
    id: 'status-haste',
    name: 'Haste',
    kind: 'buff',
    ribbonBlocks: false,
    effect: 'Doubles ATB fill speed (2×) so the hero acts twice as often.',
    primaryCures: 'Slow (cancels Haste), DeSpell',
  },
  {
    id: 'status-regen',
    name: 'Regen',
    kind: 'buff',
    ribbonBlocks: false,
    effect: 'Steadily restores about 3% (1/32) of Max HP per tick; healing is NOT halved by MBarrier.',
    primaryCures: 'DeSpell (or expires)',
  },
  {
    id: 'status-barrier',
    name: 'Barrier',
    kind: 'buff',
    ribbonBlocks: false,
    effect: 'Halves incoming physical damage (50%).',
    primaryCures: 'DeBarrier, DeSpell (or expires)',
  },
  {
    id: 'status-mbarrier',
    name: 'MBarrier',
    kind: 'buff',
    ribbonBlocks: false,
    effect: 'Halves incoming magic damage (50%) — and also halves Cure, Cure2, and Cure3 healing spells!',
    primaryCures: 'DeBarrier, DeSpell (or expires)',
  },
  {
    id: 'status-reflect',
    name: 'Reflect',
    kind: 'buff',
    ribbonBlocks: false,
    effect: 'Bounces eligible spells back to the opposite side (up to 4 spells from the spell, or 1 spell from Reflect Ring).',
    primaryCures: 'DeBarrier, DeSpell',
  },
  {
    id: 'status-shield',
    name: 'Shield',
    kind: 'buff',
    ribbonBlocks: false,
    effect: 'Grants temporary immunity to physical hits and absorbs all 9 standard elements (also blocks healing spells!).',
    primaryCures: 'DeBarrier, DeSpell (or expires)',
  },
  {
    id: 'status-peerless',
    name: 'Peerless',
    kind: 'buff',
    ribbonBlocks: false,
    effect: 'Temporary invincibility to all damage and statuses except Imprisoned (from Aeris’s Planet Protector and Great Gospel).',
    primaryCures: 'Expires automatically after a set duration.',
  },
  {
    id: 'status-death-force',
    name: 'Death Force',
    kind: 'buff',
    ribbonBlocks: false,
    effect: 'Grants immunity to instant Death and Death-sentence until KO or end of battle (via Death Force Enemy Skill).',
    primaryCures: 'DeSpell, White Wind',
  },
  {
    id: 'status-resist',
    name: 'Resist',
    kind: 'buff',
    ribbonBlocks: false,
    effect: 'Locks a character’s current statuses in place, blocking all new ailments and buffs (except Imprisoned).',
    primaryCures: 'DeSpell, White Wind',
  },
  {
    id: 'status-lucky-girl',
    name: 'Lucky Girl',
    kind: 'buff',
    ribbonBlocks: false,
    effect: 'Makes every physical attack an automatic critical hit (2× damage) until KO or battle end (from Cait Sith’s Slots).',
    primaryCures: 'Lasts until KO or the battle ends.',
  },
];

export const ADDED_EFFECT_OVERVIEW: AddedEffectOverview = {
  id: 'added-effect-overview',
  weaponEffect: 'Weapon link: 20% chance to inflict every linked status on normal physical Attack hits.',
  armorEffect: 'Armor link: 100% immunity to every linked status.',
  apRule:
    'The linked Materia’s level does NOT matter! Even a brand-new 0 AP Materia unlocks every single status in its combo.',
};

export const ADDED_EFFECT_COMBOS: readonly AddedEffectCombo[] = [
  {
    id: 'ae-poison',
    materia: 'Poison',
    statuses: ['Poison'],
    note: 'In armor, also grants Poison-element immunity unless you specifically Absorb Poison.',
  },
  {
    id: 'ae-seal',
    materia: 'Seal',
    statuses: ['Sleep', 'Silence'],
    note: 'Strong early armor defense for healers so spellcasters never get silenced or put to sleep.',
  },
  {
    id: 'ae-mystify',
    materia: 'Mystify',
    statuses: ['Confusion', 'Berserk'],
    note: 'Prevents allies from turning on your own party before you have three Ribbons.',
  },
  {
    id: 'ae-transform',
    materia: 'Transform',
    statuses: ['Frog', 'Small'],
    note: 'Great in Temple of the Ancients and Battle Square where Frog/Mini traps waste turns.',
  },
  {
    id: 'ae-time',
    materia: 'Time',
    statuses: ['Slow', 'Stop'],
    note: 'Inflicts Slow and Stop on a weapon, or blocks both in armor.',
    warning:
      'Time + Added Effect in Armor also blocks Haste on yourself! Use Choco/Mog or Contain instead if you want Stop immunity while keeping Haste.',
  },
  {
    id: 'ae-destruct',
    materia: 'Destruct',
    statuses: ['Death'],
    note: 'Also protects against Death-sentence in armor. Best way to stay safe from instant Death while keeping Ribbon in your accessory slot.',
  },
  {
    id: 'ae-contain',
    materia: 'Contain',
    statuses: ['Confusion', 'Stop', 'Petrify'],
    note: 'Grants Stop immunity in armor WITHOUT blocking Haste on yourself!',
  },
  {
    id: 'ae-choco-mog',
    materia: 'Choco/Mog',
    statuses: ['Stop'],
    note: 'Cleanest early-game Stop immunity in armor without blocking Haste.',
  },
  {
    id: 'ae-hades',
    materia: 'Hades',
    statuses: ['Sleep', 'Poison', 'Confusion', 'Silence', 'Frog', 'Small'],
    note: 'Grants 6 statuses at once — works like a mini-Ribbon in armor (great for Sunken Gelnika) or a massive status barrage on a weapon!',
    warning:
      'Does NOT include Slow or Paralyzed, even though casting the Hades summon inflicts them.',
  },
  {
    id: 'ae-odin',
    materia: 'Odin',
    statuses: ['Death'],
    note: 'Also protects against Death-sentence in armor, matching Destruct + Added Effect.',
  },
];

export const ELEMENTAL_RULES: ElementalRules = {
  id: MECHANICS_SECTION_IDS.elementalRules,
  title: 'Elemental Materia & Multi-Element Priority',
  summary:
    'Link Elemental with an elemental Materia in Armor to halve, nullify, or absorb that element — or link a non-elemental Materia to block Hidden-element attacks.',
  armorTiers: [
    {
      level: 'Lv.1',
      apRequired: '0 AP',
      effect: 'Halves incoming damage of that element (50%).',
    },
    {
      level: 'Lv.2',
      apRequired: '10,000 AP',
      effect: 'Nullifies incoming damage of that element (0% / Immune).',
    },
    {
      level: 'Lv.3 & Master',
      apRequired: '40,000 AP (Master 80,000)',
      effect: 'Absorbs incoming damage of that element — healing your HP instead!',
    },
  ],
  weaponRule:
    'In a Weapon, Elemental adds the linked element to physical attacks (Attack, 2x-Cut, 4x-Cut, etc.) — watch out for enemies that absorb or nullify that element.',
  hiddenElementTrick:
    'Linking Elemental in Armor with a non-elemental Magic, Summon, Command, or Independent Materia (NOT blue Support Materia!) protects against Hidden-element attacks like Ultimate Weapon’s Ultima Beam and Dorky Face’s Funny Breath (Lv.2+ nullifies them completely!).',
  multiElementPriority: [
    'Immune (Nullify) BEATS Absorb: if an attack uses two elements and you nullify one while absorbing the other, Immune wins and you take 0 damage instead of healing.',
    'Weak (2×) + Resist (0.5×) cancel each other out back to normal 1× damage.',
    'Full priority order: Death Weakness → Recover → Immune (Nullify) → Absorb → Weak / Resist → Normal.',
  ],
  ribbonPoisonRule:
    'Ribbon (and Poison/Hades + Added Effect in Armor) grants Poison-element immunity — UNLESS you also Absorb Poison, in which case Poison absorption still heals you.',
};

// ============================================================================
// SUB-TAB 4: W-ITEM DUPLICATION & GELNIKA SOURCE FARMING
// ============================================================================

export const W_ITEM_GUIDE: WItemGuide = {
  id: MECHANICS_SECTION_IDS.wItemDuplication,
  title: 'W-Item Battle Duplication Trick',
  summary:
    'Quickly multiply any battle-usable item up to 99 during any fight using the W-Item Materia.',
  supportedVersions:
    'Works on the English 1997 PS1 release and ALL Modern HD ports (PS4/PS5, Xbox, Switch, Windows 10, Steam 2013 & 2026).',
  requirement:
    'Equip W-Item Materia (Midgar Sector 8 underground tunnels at the end of Disc 2, or Bone Village on Disc 3 if missed) and start with at least 2 copies of the item you want to duplicate.',
  steps: [
    'In battle, open the W-Item menu and pick the item you want to duplicate (Item #1).',
    'Confirm Item #1 on any valid target (an ally or enemy).',
    'Pick any second item (Item #2) and highlight a target — then press Cancel instead of confirming.',
    'Your count for Item #1 immediately increases by +1! Repeat Step 3 over and over until you hit 99.',
  ],
  topBattleItems: [
    {
      name: 'Elixir',
      why: 'Full HP/MP restore — and feed them to Magic Pots in the Northern Cave for massive AP.',
    },
    {
      name: 'Megalixir',
      why: 'Restores the entire party’s HP and MP to full during WEAPON fights.',
    },
    {
      name: 'Hero Drink',
      why: 'Drink 4 in battle to reach +100% attack, magic, defense, and magic defense (up to 510!).',
    },
    {
      name: 'Turbo Ether',
      why: 'Full MP recovery without touching your Elixir stock.',
    },
    {
      name: 'Dazers',
      why: 'Inflicts Paralyzed — the single easiest way to lock down Ruby Weapon.',
    },
    {
      name: 'Sylkis Greens',
      why: 'Duplicate during any wild Chocobo battle to save hundreds of thousands of Gil at the Chocobo Sage!',
    },
  ],
  statSourceNote:
    'Standard W-Item only duplicates items usable in battle, so Stat Sources (Power, Guard, Magic, Mind, Speed, Luck Source) CANNOT be duplicated with basic W-Item alone. An advanced Morph + W-Item queue trick exists (landing a killing Morph while the W-Item cursor waits on a 1-count dummy item), but farming the Sunken Gelnika with Yuffie’s Conformer is much simpler and completely dependable.',
};

export const GELNIKA_FARMING_SETUP: GelnikaFarmingSetup = {
  id: MECHANICS_SECTION_IDS.gelnikaFarmingSetup,
  title: 'Sunken Gelnika Morph Farming Setup',
  summary:
    'Every permanent Stat Source is infinitely farmable inside the Sunken Gelnika — and Yuffie’s Conformer makes Morph hit at full power.',
  conformerRule:
    'Normal Morph cuts your physical damage to 1/8 (12.5%) and can never land a critical hit, making late-game monsters painfully slow to finish. Yuffie’s Conformer (found in the Sunken Gelnika Cargo Room) overwrites Morph’s damage penalty completely and hits for 100% full damage!',
  statCapRule:
    'All 6 primary stats (Strength, Vitality, Magic, Spirit, Dexterity, Luck) permanently cap at 255 via Sources — and can still be doubled to 510 in battle using 4 Hero Drinks.',
  recommendedSetup: [
    'Put Yuffie in the Back Row with Conformer (Long Range) + Morph + Mega All so she morphs every monster in the encounter at once, or link Sneak Attack + Morph for instant opening hits.',
    'Equip Ribbon on your party — or link Hades + Added Effect in Armor — to shut down heavy status spam from Bad Rap and Unknown monsters.',
    'Bring Big Guard (Barrier + MBarrier + Haste) and duplicated Elixirs/Megalixirs so you can chain fights nonstop without returning to the Save Point.',
  ],
};

export const GELNIKA_ROOM_SPAWNS: readonly GelnikaRoomSpawn[] = [
  {
    id: 'gelnika-east-hallway',
    room: 'East Hallway (Save Point)',
    encounterSummary: 'Zero random encounters — 100% safe recovery and save room.',
    spawns: [],
    tip: 'Use this hallway to save, swap Materia, and spend newly farmed Sources without getting ambushed.',
  },
  {
    id: 'gelnika-research-room',
    room: 'Research Room',
    encounterSummary: 'Best dedicated room for Power, Guard, and Magic Sources (no Serpent diluting spawns).',
    spawns: [
      { enemy: 'Unknown', source: 'Power Source', statGain: 'Strength +1' },
      { enemy: 'Unknown 2', source: 'Guard Source', statGain: 'Vitality +1' },
      { enemy: 'Unknown 3', source: 'Magic Source', statGain: 'Magic +1' },
    ],
    tip: 'Watch out for Unknown 2 and Unknown 3 status attacks — wear Ribbon or Hades + Added Effect in Armor.',
  },
  {
    id: 'gelnika-west-hallway',
    room: 'West Hallway',
    encounterSummary: 'The ONLY room in the ship where Poodler and Bad Rap spawn — NEVER in the Cargo Room!',
    spawns: [
      { enemy: 'Poodler', source: 'Speed Source', statGain: 'Dexterity +1' },
      {
        enemy: 'Bad Rap',
        source: 'Luck Source',
        statGain: 'Luck +1',
        extraNote: 'Spawns in groups of 2–4; Mega All + Morph on Yuffie clears the whole pack at once.',
      },
    ],
    tip: 'Older walkthroughs mistakenly send players to the Cargo Room for Poodler — stay strictly in the West Hallway for Speed and Luck Sources.',
  },
  {
    id: 'gelnika-cargo-room',
    room: 'Cargo Room',
    encounterSummary: 'Home of Serpent (Mind Source) plus all three Unknown monsters.',
    spawns: [
      {
        enemy: 'Serpent',
        source: 'Mind Source',
        statGain: 'Spirit +1',
        extraNote: 'Also teaches the Aqualung Enemy Skill if you missed it earlier!',
      },
      { enemy: 'Unknown', source: 'Power Source', statGain: 'Strength +1' },
      { enemy: 'Unknown 2', source: 'Guard Source', statGain: 'Vitality +1' },
      { enemy: 'Unknown 3', source: 'Magic Source', statGain: 'Magic +1' },
    ],
    tip: 'Grab Yuffie’s Conformer, Cid’s Highwind manual, and Hades/Double Cut Materia here before starting your farming loop.',
  },
];

// ============================================================================
// SUB-TAB 5: CHOCOBO BREEDING & RACING MECHANICS
// ============================================================================

export const CHOCOBO_CAPTURE_FORMATIONS: readonly ChocoboCaptureFormation[] = [
  {
    id: 'capture-good',
    rating: 'Good',
    region: 'Gold Saucer Area (Grass tracks)',
    billyQuote: 'Mmm, this seems like a good Chocobo.',
    targetFormations:
      '2× Spencer (safest visual cue) OR Chocobo in front + 2× Flapbeat in back.',
    warning:
      'Flapbeat trap: 2× Flapbeat in FRONT with the Chocobo in BACK is only Average! Stick to 2× Spencer if you want zero guesswork.',
  },
  {
    id: 'capture-great',
    rating: 'Great',
    region: 'Mideel Area (Grass tracks — best odds)',
    billyQuote: 'This is a great Chocobo.',
    targetFormations: '1× Spiral or 2× Spiral.',
    alternateRegion:
      'Rocket Town Area (2× Valron or 2× Kyuvilduns) also yields Great Chocobos, though Mideel has better encounter odds.',
    warning:
      'Head Hunter formations in Mideel are Poor rating and will not work for the guaranteed breeding chain.',
  },
  {
    id: 'capture-wonderful',
    rating: 'Wonderful',
    region: 'Icicle Area (Snow tracks)',
    billyQuote: 'This... is a wonderful Chocobo!',
    targetFormations: '1× Jumping or 2× Jumping ONLY.',
    warning:
      'Bandersnatch formations are Rating 8 (Terrible — the worst rating in the game) and appear over 4× more often than Wonderful. Catching one wastes a pen slot and can never breed a guaranteed Gold Chocobo.',
  },
];

export const CHOCOBO_GREENS_TABLE: readonly ChocoboGreenEntry[] = [
  {
    id: 'green-gysahl',
    name: 'Gysahl Greens',
    price: '100 Gil',
    vendor: 'Chocobo Farm (Choco Billy)',
    stableGains: 'Tiny boosts to Dash, Run, Stamina, and Cooperation (+1).',
    battleUse: 'Distracts a wild Chocobo for 2 turns.',
  },
  {
    id: 'green-krakka',
    name: 'Krakka Greens',
    price: '250 Gil',
    vendor: 'Chocobo Farm (Choco Billy)',
    stableGains: 'Small Intelligence boost (+1–2) and Cooperation (+1).',
    battleUse: 'Cuts wild flee chance to 1 in 3 for 1 turn.',
    highlightRole: 'Best cheap green for advancing the Modern HD reload seed (feed 1, 2, 3... after reloading).',
  },
  {
    id: 'green-tantal',
    name: 'Tantal Greens',
    price: '400 Gil',
    vendor: 'Chocobo Farm (Choco Billy)',
    stableGains: 'Small boosts to Dash, Run, Stamina, Intelligence (+1), and Cooperation (+1).',
    battleUse: 'Distracts a wild Chocobo for 3 turns.',
  },
  {
    id: 'green-pahsana',
    name: 'Pahsana Greens',
    price: '800 Gil',
    vendor: 'Chocobo Farm (Choco Billy)',
    stableGains: 'Solid Intelligence boost (+1–8), Cooperation (+1–2), and helps normalize sprint behavior.',
    battleUse: 'Cuts wild flee chance to 20%.',
  },
  {
    id: 'green-curiel',
    name: 'Curiel Greens',
    price: '1,000 Gil',
    vendor: 'Chocobo Farm (Choco Billy)',
    stableGains: 'Good Stamina boost (+3–10), small Dash/Run boost, and Cooperation (+2).',
    battleUse: 'Distracts a wild Chocobo for 4–5 turns.',
    highlightRole: 'Best Farm-bought capture green before reaching the Chocobo Sage.',
  },
  {
    id: 'green-mimett',
    name: 'Mimett Greens',
    price: '1,500 Gil',
    vendor: 'Chocobo Farm (also Battle Square)',
    stableGains:
      'Good Dash/Run boost, Cooperation (+2), and the ONLY green that raises Acceleration (25% chance of +1, max 80).',
    battleUse: 'Distracts 1 turn; also unlocks Chocobuckle and Mideel’s Contain Materia.',
  },
  {
    id: 'green-reagan',
    name: 'Reagan Greens',
    price: '3,000 Gil',
    vendor: 'Chocobo Sage (also Battle Square)',
    stableGains: 'Strong percentage boosts to Dash (+5%), Run (+5%), Stamina (+1%), and Cooperation (+3).',
    battleUse: 'Distracts for 8 turns AND cuts flee chance to 12.5% (1 in 8).',
    highlightRole: 'Best overall capture green in the game!',
  },
  {
    id: 'green-sylkis',
    name: 'Sylkis Greens',
    price: '5,000 Gil',
    vendor: 'Chocobo Sage',
    stableGains:
      'Huge percentage boosts to Dash (+10%), Run (+10%), Stamina (+2%), Intelligence (+1–4), and Cooperation (+4).',
    battleUse: 'Distracts 1 turn (and can be duplicated to 99 with W-Item during wild Chocobo battles!).',
    highlightRole:
      '10 Sylkis Greens maxes Dash/Run Speed for any racer; 25 Sylkis Greens maxes Speed + Cooperation (100) and pushes Stamina/Intelligence high enough to beat Teioh!',
  },
];

export const CHOCOBO_BREEDING_RULES: readonly ChocoboRuleEntry[] = [
  {
    id: 'breed-win-thresholds',
    title: 'Combined Race-Win Thresholds',
    badge: '100% Odds',
    summary:
      'Wins are added together across BOTH parents — racing Class does not matter, only combined wins!',
    bullets: [
      '4+ combined wins: 100% Blue (River) or Green (Mountain) when mating Good/Great + Good/Great with a Carob Nut.',
      '9+ combined wins: 100% Black (River + Mountain) when mating Blue + Green with a Carob Nut.',
      '12+ combined wins: 100% Gold (Ocean) when mating Black + Wonderful with a Zeio Nut (ALWAYS pick Black first!).',
    ],
    tip: 'You do not need both parents in S-Class — for example, 6 wins on Parent A plus 6 wins on Parent B hits the 12-win Gold threshold cleanly.',
  },
  {
    id: 'breed-cooldowns',
    title: 'Battle Cooldowns (Non-Escaped Fights Only)',
    badge: 'Timers',
    summary: 'Escaped battles never advance breeding timers — always finish the fights.',
    bullets: [
      'Parents need 3–10 non-escaped battles after mating before they can breed again.',
      'Newborn Chocobos need 3–18 non-escaped battles to mature before they can mate.',
    ],
    tip: 'Fight quick encounters on the grasslands right outside the Chocobo Farm and check back with Choco Billy.',
  },
  {
    id: 'breed-nut-sources',
    title: 'Nut Sources & Shop Nut Rules',
    badge: 'Items',
    summary: 'Carob and Zeio Nuts come from wild monsters, while shop nuts only help with Blue + Green.',
    bullets: [
      'Carob Nut: 50.8% steal OR drop from Vlakorados (grasslands south of Bone Village in the Icicle Area), or 500 GP at Wonder Square.',
      'Zeio Nut: 12.7% steal OR drop from Goblin on Goblin Island (northeast forested island).',
      'Shop nuts can NEVER make Blue, Green, or Gold — however, mating Blue + Green with Saraha, Lasan, or Pram Nut gives a flat 50% Black chance (and Pepio, Luchile, or Porov Nut gives 25% Black) regardless of race wins!',
    ],
  },
  {
    id: 'breed-black-first-bug',
    title: 'Black-First Selection Bug (Gold Breeding)',
    badge: 'Critical Bug',
    summary: 'Picking Wonderful first breaks the Gold Chocobo check completely!',
    bullets: [
      'When mating a Black Chocobo and a Wonderful Chocobo with a Zeio Nut, ALWAYS choose the Black Chocobo as Parent #1 and Wonderful as Parent #2.',
      'If you select Wonderful first, a script bug skips the Gold branch and drops your Gold odds to 0% even with 12+ combined wins.',
    ],
  },
  {
    id: 'breed-modern-reload',
    title: 'Modern HD Save-Reload Quirk',
    badge: 'Edition Diff',
    summary:
      'On Modern HD ports, simply reloading outside the barn repeats the exact same gender and color every time.',
    bullets: [
      'All wild stats and gender (50/50) are rolled when Choco Billy moves a captured bird from the outside pen into a stall.',
      'On PC/Steam, PS4/PS5, Xbox, and Switch, reloading a save without changing anything replays the exact same random seed.',
      'To get a fresh roll after reloading: exit and re-enter the barn, feed 1 more Krakka Green than last time (1, then 2, then 3...), or fight 1 random battle outside before moving or mating!',
    ],
  },
  {
    id: 'breed-zero-win-note',
    title: '0-Win Speed Breeding Route (Optional)',
    badge: 'Advanced',
    summary: 'It is possible to breed a Gold Chocobo right after getting the Highwind with zero racing.',
    bullets: [
      'An exact hard-reset route using 62 Krakka Greens, 2× Carob Nuts, 1× Saraha Nut (for the 50% Black roll without 9 wins), and 1× Zeio Nut can produce a Gold Chocobo before Cloud even returns.',
      'However, that method is sensitive to walking timing outside the barn and yields lower starting racing stats. The standard racing route is far more forgiving and earns GP plus S-Class Materia along the way.',
    ],
  },
];

export const CHOCOBO_RACING_RULES: readonly ChocoboRuleEntry[] = [
  {
    id: 'race-manual-controls',
    title: 'Manual Mode Controls & Stamina Refill',
    badge: 'Controls',
    summary: 'Switch to Manual mode and hold R1 + R2 continuously to refill your Stamina bar all race long.',
    bullets: [
      'Press Select (or Assist) at the start of the race to switch from Auto to Manual control.',
      'Hold R1 + R2 continuously (Xbox: RB + RT; Switch: R + ZR) throughout the entire race to slowly regenerate Stamina!',
      'Tap Square to raise your cruising Run speed, tap Cross to slow down, and hold Circle to Sprint (Dash) at maximum speed.',
      'Steer left and right with the D-pad — higher Cooperation (max 100 from 25 Sylkis Greens) makes steering crisp and responsive.',
    ],
  },
  {
    id: 'race-course-terrain',
    title: 'Short vs. Long Course & The Terrain Bug',
    badge: 'Track Rules',
    summary: 'Short Course gives identical prizes and promotion in less time, and Green Chocobos benefit from a track bug.',
    bullets: [
      'Both courses award identical prizes and identical rank promotion: 3 wins per rank (C → B → A → S; wins do not need to be consecutive). Pick Short Course every time for faster races!',
      'Due to a terrain-reversal bug, Green Chocobos ignore slowdown in BOTH the Space section (Short Course) AND the Water section (Long Course).',
      'Blue Chocobos climb uphill spiral turns better, while Black and Gold Chocobos ignore ALL terrain slowdowns.',
    ],
    tip: 'On Modern HD versions, 3× Speed speeds up slow C-Class races (the race never ends until 2nd place finishes), though switching back to 1× makes final-stretch sprinting against Teioh easier.',
  },
  {
    id: 'race-teioh-scaling',
    title: 'How Joe & Teioh Scale Against You',
    badge: 'Rival',
    summary: 'Teioh is always faster and has more Stamina than your bird — yet Manual stamina refill beats him consistently.',
    bullets: [
      'Joe and his Black Chocobo Teioh only appear when YOU are riding your own Chocobo in B, A, or S Class — they NEVER appear in spectator betting races!',
      'Teioh scales dynamically to +10% higher Speed (up to 194 km/h) and +25% higher Stamina (up to 1,249) than your Chocobo, exceeding your own 176 km/h and 999 caps.',
      'Joe does not sprint early and never uses the R1 + R2 stamina refill trick: stay out front, hold R1 + R2 nonstop, and hold Sprint through the final stretch to beat him!',
    ],
  },
  {
    id: 'race-s-class-prizes',
    title: 'S-Class Prizes & Ester’s 10-Win Bundle',
    badge: 'Rewards',
    summary: 'S-Class holds rare Materia and gear, plus a one-time 5-item reward bundle from Ester.',
    bullets: [
      'Key S-Class board prizes: Magic Counter (500 GP, S-Class board ONLY), Sneak Attack, Enemy Away, Sprint Shoes, Cat’s Bell, Chocobracelet, Precious Watch, and Counter Attack.',
      'Label bug warning: the prize shown as "Counter" on the board is actually purple Counter Attack Materia — NOT the Northern Cave’s blue Counter Support Materia!',
      'Winning 10 S-Class races on one Chocobo (some guides say consecutive — aim for a streak to be safe) awards Ester’s one-time bundle: Sprint Shoes, Precious Watch, Cat’s Bell, Chocobracelet, and Counter Attack Materia.',
      'Important: Ester’s 10-win bundle does NOT include Magic Counter — win Magic Counter directly from an S-Class race board.',
    ],
  },
];

/**
 * Complete list of anchor IDs rendered by `CombatMechanicsView` across all 5 sub-tabs.
 * Used to verify 1:1 targetId parity with `combatMechanicsMeta.ts`.
 */
export const COMBAT_MECHANICS_ANCHOR_IDS: readonly string[] = [
  ...MECHANICS_SUB_TABS.map((t) => t.anchorId),
  ...DAMAGE_ROW_RULES.map((r) => r.id),
  MECHANICS_SECTION_IDS.weaponRangeTable,
  ...MOOD_COMPARISON.map((m) => m.id),
  RIBBON_MOOD_TIP.id,
  MECHANICS_SECTION_IDS.limitGaugeRules,
  MECHANICS_SECTION_IDS.limitUnlockTable,
  RIBBON_SUMMARY.id,
  MECHANICS_SECTION_IDS.statusEffectsTable,
  MECHANICS_SECTION_IDS.addedEffectCombos,
  ELEMENTAL_RULES.id,
  W_ITEM_GUIDE.id,
  GELNIKA_FARMING_SETUP.id,
  MECHANICS_SECTION_IDS.gelnikaSourceRooms,
  MECHANICS_SECTION_IDS.chocoboCaptureFormations,
  MECHANICS_SECTION_IDS.chocoboGreensTable,
  MECHANICS_SECTION_IDS.chocoboBreedingRules,
  MECHANICS_SECTION_IDS.chocoboRacingTeioh,
];
