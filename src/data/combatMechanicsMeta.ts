/**
 * Cold-load-safe lightweight search metadata for the Combat & Mechanics Reference.
 * NEVER imports `combatMechanics.ts` so the detailed reference chunk stays 0 B on initial load.
 */

export type CombatMechanicsSubTab =
  | 'damage-row'
  | 'moods-limits'
  | 'statuses-elements'
  | 'items-sources'
  | 'chocobo-mechanics';

export interface CombatMechanicsSearchMeta {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly keywords: string;
  readonly subTab: CombatMechanicsSubTab;
  readonly targetId: string;
  readonly badge: string;
}

export const COMBAT_MECHANICS_SEARCH_SUMMARIES: readonly CombatMechanicsSearchMeta[] = [
  // Sub-tab overviews (5)
  {
    id: 'mechanics-damage-row',
    title: 'Damage, Row, Criticals & Edition Bugs',
    subtitle: 'Combat Reference · Back Row, Barrier/MBarrier, Back Attacks, Deathblow, Lucky 7s, Overflow & HD MDef Fix',
    keywords:
      'combat mechanics damage front row back row long range barrier mbarrier defend back attack pincer critical deathblow magic defense bug ps1 modern hd hero drink lucky 7s overflow',
    subTab: 'damage-row',
    targetId: 'mechanics-damage-row',
    badge: 'Mechanics',
  },
  {
    id: 'mechanics-moods-limits',
    title: 'Sadness, Fury & Limit Break Mechanics',
    subtitle: 'Combat Reference · Blue/Red Limit Bars, Ribbon Menu Trick, Gauge Charge Rules & All 9 Hero Unlock Counts',
    keywords:
      'combat mechanics sadness fury tranquilizer hyper ribbon mood trick limit break gauge charge fill formula unlock kills uses manual all 9 characters',
    subTab: 'moods-limits',
    targetId: 'mechanics-moods-limits',
    badge: 'Mechanics',
  },
  {
    id: 'mechanics-statuses-elements',
    title: 'Statuses, Ribbon, Added Effect & Elemental',
    subtitle: 'Combat Reference · 29 Active Statuses, Exact 14 Ribbon Blocks, 10 Added Effect Combos & Element Priority',
    keywords:
      'combat mechanics status effects ailments buffs ribbon blocks death slow stop imprisoned added effect combos elemental materia armor absorb nullify hidden element',
    subTab: 'statuses-elements',
    targetId: 'mechanics-statuses-elements',
    badge: 'Mechanics',
  },
  {
    id: 'mechanics-items-sources',
    title: 'W-Item Duplication & Gelnika Source Farming',
    subtitle: 'Combat Reference · Battle Item Duplication Steps, Conformer Morph & Exact Sunken Gelnika Room Spawns',
    keywords:
      'combat mechanics w-item duplication trick duplicate elixir megalixir hero drink dazers sylkis greens sunken gelnika stat source farming morph conformer yuffie',
    subTab: 'items-sources',
    targetId: 'mechanics-items-sources',
    badge: 'Farming',
  },
  {
    id: 'mechanics-chocobo-mechanics',
    title: 'Chocobo Breeding & Racing Mechanics',
    subtitle: 'Combat Reference · Capture Formations, 8 Greens, Win Thresholds, Black-First Bug, Manual Controls & Teioh',
    keywords:
      'combat mechanics chocobo breeding racing capture formations good great wonderful bandersnatch greens sylkis reagan curiel krakka carob zeio nut wins teioh manual r1 r2',
    subTab: 'chocobo-mechanics',
    targetId: 'mechanics-chocobo-mechanics',
    badge: 'Chocobos',
  },

  // Sub-tab 1: Damage, Row & Bugs (9)
  {
    id: 'rule-row',
    title: 'Front Row vs. Back Row Rules',
    subtitle: 'Back Row halves close-range physical damage dealt & taken (50%) · Magic, Limits & Long Range ignore rows',
    keywords:
      'front row back row 50% half physical damage long range materia mythril mine close range melee command materia 4x-cut',
    subTab: 'damage-row',
    targetId: 'rule-row',
    badge: 'Positioning',
  },
  {
    id: 'weapon-range-table',
    title: 'Weapon Range Chart (All 9 Heroes)',
    subtitle: 'Yuffie & Vincent all Long Range · Aeris all 11 staves close-range · Red XIII Hairpin · Barret 5 melee arms',
    keywords:
      'weapon range chart cloud barret tifa aeris red xiii hairpin yuffie cait sith vincent cid cannon ball atomic scissors chainsaw drill arm rocket punch pile banger bunker',
    subTab: 'damage-row',
    targetId: 'weapon-range-table',
    badge: 'Reference',
  },
  {
    id: 'rule-defense',
    title: 'Barrier, MBarrier & Defend',
    subtitle: 'Barrier & Defend halve physical hits · MBarrier halves magic AND Cure/Cure2/Cure3 (Regen unaffected)',
    keywords:
      'barrier mbarrier defend big guard half damage magic shield cure healing regen poison cancels defend',
    subTab: 'damage-row',
    targetId: 'rule-defense',
    badge: 'Defense',
  },
  {
    id: 'rule-back-attack',
    title: 'Back Attacks & Pincer Attacks',
    subtitle: 'Flips rows, resets ATB to 0 & deals 2× back damage (Aps 4×, Air Buster 4×–5×, Acrophies 8×)',
    keywords:
      'back attack pincer attack from both sides row flip atb reset 2x multiplier aps air buster acrophies motor ball',
    subTab: 'damage-row',
    targetId: 'rule-back-attack',
    badge: 'Formations',
  },
  {
    id: 'rule-crit-deathblow',
    title: 'Critical Hits & Deathblow (255% Weapons)',
    subtitle: '2× physical crit · God’s Hand, Sniper CR & Long Barrel R bypass Deathblow’s 1/3 accuracy cut',
    keywords:
      'critical hit crit luck deathblow d.blow 255 accuracy gods hand sniper cr long barrel r tifa vincent added cut morph berserk cannot crit',
    subTab: 'damage-row',
    targetId: 'rule-crit-deathblow',
    badge: 'Offense',
  },
  {
    id: 'rule-mdef-bug',
    title: 'PS1 vs. Modern HD Armor Magic Defense Bug',
    subtitle: '1997 PS1 ignores armor Magic Defense completely · Fixed on PS4/PS5, Xbox, Switch & Steam 2013/2026',
    keywords:
      'magic defense mdef bug ps1 1997 modern hd fixed spirit wizard bracelet escort guard ziedrich mystile fourth bracelet',
    subTab: 'damage-row',
    targetId: 'rule-mdef-bug',
    badge: 'Edition Diff',
  },
  {
    id: 'rule-hero-drink',
    title: 'Hero Drink Stacking (+100% Cap)',
    subtitle: '+30% attack, magic, defense & magic defense per drink · 4 drinks max out +100% (up to 510 stat!)',
    keywords:
      'hero drink stack 4 drinks 30% 100% cap 255 510 dragon force enemy skill emerald weapon ruby weapon buff',
    subTab: 'damage-row',
    targetId: 'rule-hero-drink',
    badge: 'Boss Buff',
  },
  {
    id: 'rule-lucky-7s',
    title: 'All Lucky 7s (7,777 HP Barrage)',
    subtitle: '64 automatic hits of 7,777 (497,728 total) · Emerald Weapon 9,999 HP + 2 Materia setup · Drops to 1 HP after',
    keywords:
      'all lucky 7s 7777 hp 64 hits 497728 emerald weapon aire tam storm 2 materia 9999 hp 2222 1 hp battle square',
    subTab: 'damage-row',
    targetId: 'rule-lucky-7s',
    badge: 'Secret',
  },
  {
    id: 'rule-overflow',
    title: 'Damage Overflow (Missing Score & Death Penalty)',
    subtitle: 'Exceeds 2,147,483,647 to wrap negative for instant KO · Ruby Weapon (480 DEF) cannot be overflowed',
    keywords:
      'damage overflow glitch 32-bit signed 2147483647 barret missing score ap vincent death penalty kills ruby weapon 480 defense exception',
    subTab: 'damage-row',
    targetId: 'rule-overflow',
    badge: 'Glitch',
  },

  // Sub-tab 2: Moods & Limits (5)
  {
    id: 'mood-sadness',
    title: 'Sadness Status (Blue Limit Bar)',
    subtitle: 'Tranquilizer · -30% ALL incoming physical & magic damage · 0.5× Limit charge · Zero accuracy penalty',
    keywords:
      'sadness blue limit bar tranquilizer -30% damage reduction half limit speed midgar zolom beta demons gate weapon defense',
    subTab: 'moods-limits',
    targetId: 'mood-sadness',
    badge: 'Mood',
  },
  {
    id: 'mood-fury',
    title: 'Fury Status (Red Limit Bar)',
    subtitle: 'Hyper · 2× Limit gauge speed · -30% physical & magic hit rate · Best for fast Limit unlocking',
    keywords:
      'fury red limit bar hyper double 2x limit charge speed -30% accuracy hit rate penalty grind unlock limits',
    subTab: 'moods-limits',
    targetId: 'mood-fury',
    badge: 'Mood',
  },
  {
    id: 'ribbon-mood-trick',
    title: 'Ribbon Field-Menu Mood Trick',
    subtitle: 'Use Hyper or Tranquilizer OUTSIDE battle while wearing Ribbon so enemies can never strip your mood',
    keywords:
      'ribbon blocks sadness fury battle field menu outside battle hyper tranquilizer esuna remedy trick',
    subTab: 'moods-limits',
    targetId: 'ribbon-mood-trick',
    badge: 'Pro Tip',
  },
  {
    id: 'limit-gauge-rules',
    title: 'How the Limit Break Gauge Fills',
    subtitle: 'Enemy damage only · Scales on HP Lost / Max HP · Cover + Fury grinding · Escaped battles do not count',
    keywords:
      'limit break gauge fill formula enemy damage hp lost max hp cover materia fury grind escaped battle no credit unlock rules',
    subTab: 'moods-limits',
    targetId: 'limit-gauge-rules',
    badge: 'Limits',
  },
  {
    id: 'limit-unlock-table',
    title: 'Limit Break Unlock Table (All 9 Heroes)',
    subtitle: 'Exact Limit uses, cumulative enemy kills, HP% to fill & Level 4 Manual locations for every party member',
    keywords:
      'limit break unlock table uses kills cloud omnislash barret catastrophe tifa final heaven aeris great gospel red xiii cosmo memory yuffie all creation cait sith slots vincent chaos cid highwind',
    subTab: 'moods-limits',
    targetId: 'limit-unlock-table',
    badge: 'Table',
  },

  // Sub-tab 3: Statuses & Elements (4)
  {
    id: 'ribbon-protection',
    title: 'Ribbon Protection: 14 Blocked vs. 4 Major Dangers',
    subtitle: 'Blocks 14 ailments (including Death-sentence & Berserk) · Does NOT block Death, Slow, Stop or Imprisoned',
    keywords:
      'ribbon immunity blocks 14 statuses death sentence berserk does not block death slow stop imprisoned pyramid waterpolo carry armor poison element',
    subTab: 'statuses-elements',
    targetId: 'ribbon-protection',
    badge: 'Ribbon',
  },
  {
    id: 'status-effects-table',
    title: 'Complete Status Effects & Buffs Table',
    subtitle: 'All 29 active gameplay ailments & buffs with exact effects, cures & Ribbon protection flags',
    keywords:
      'status effects table sleep poison confusion silence frog small slow-numb petrify death-sentence berserk paralyzed darkness death slow stop imprisoned manipulate haste regen barrier mbarrier reflect shield peerless death force resist lucky girl',
    subTab: 'statuses-elements',
    targetId: 'status-effects-table',
    badge: 'Table',
  },
  {
    id: 'added-effect-combos',
    title: 'Added Effect Materia Combos (All 10 Pairings)',
    subtitle: '20% weapon inflict / 100% armor immunity at 0 AP · Time blocks Haste! · Hades grants 6 statuses',
    keywords:
      'added effect materia combos poison seal mystify transform time haste warning destruct contain choco/mog hades odin 20% 100% 0 ap',
    subTab: 'statuses-elements',
    targetId: 'added-effect-combos',
    badge: 'Combos',
  },
  {
    id: 'elemental-rules',
    title: 'Elemental Materia & Multi-Element Priority',
    subtitle: 'Armor Halve / Nullify / Absorb tiers · Hidden element Ultima Beam block · Immune beats Absorb',
    keywords:
      'elemental materia armor lv1 halve lv2 nullify lv3 absorb hidden element ultima beam ultimate weapon funny breath immune beats absorb weak resist cancel',
    subTab: 'statuses-elements',
    targetId: 'elemental-rules',
    badge: 'Elements',
  },

  // Sub-tab 4: W-Item & Sources (3)
  {
    id: 'w-item-duplication',
    title: 'W-Item Battle Duplication Guide',
    subtitle: 'Multiply Elixir, Megalixir, Hero Drink, Turbo Ether, Dazers & Sylkis Greens up to 99 on PS1 & Modern HD',
    keywords:
      'w-item duplication trick bug glitch 99 elixir megalixir hero drink turbo ether dazers sylkis greens cancel stat sources',
    subTab: 'items-sources',
    targetId: 'w-item-duplication',
    badge: 'Dupe Trick',
  },
  {
    id: 'gelnika-farming-setup',
    title: 'Yuffie Conformer + Morph Setup (255 Stat Cap)',
    subtitle: 'Conformer removes Morph’s 1/8 damage cut for full 100% damage · Mega All + Ribbon / Hades Armor setup',
    keywords:
      'yuffie conformer morph 1/8 penalty full damage 255 stat cap 510 mega all sneak attack ribbon hades added effect sunken gelnika',
    subTab: 'items-sources',
    targetId: 'gelnika-farming-setup',
    badge: 'Farming',
  },
  {
    id: 'gelnika-source-rooms',
    title: 'Sunken Gelnika Stat Source Room Spawns',
    subtitle: 'East Hallway safe · Research: Power/Guard/Magic · West Hallway ONLY: Speed & Luck · Cargo: Mind + Unknowns',
    keywords:
      'sunken gelnika room spawns power source guard source magic source mind source speed source luck source unknown poodler bad rap serpent aqualung west hallway research cargo',
    subTab: 'items-sources',
    targetId: 'gelnika-source-rooms',
    badge: 'Spawns',
  },

  // Sub-tab 5: Chocobo Mechanics (4)
  {
    id: 'chocobo-capture-formations',
    title: 'Chocobo Capture Formations (Good, Great, Wonderful)',
    subtitle: 'Gold Saucer 2× Spencer · Mideel 1–2× Spiral · Icicle 1–2× Jumping ONLY (avoid Bandersnatch!)',
    keywords:
      'chocobo capture formations good great wonderful gold saucer spencer flapbeat mideel spiral rocket town valron kyuvilduns icicle jumping bandersnatch terrible',
    subTab: 'chocobo-mechanics',
    targetId: 'chocobo-capture-formations',
    badge: 'Capture',
  },
  {
    id: 'chocobo-greens-table',
    title: 'Chocobo Greens Table (All 8 Greens & Sylkis Caps)',
    subtitle: 'Curiel & Reagan for capturing · Krakka for HD reload seed · 10 Sylkis maxes Speed / 25 maxes Co-Op 100',
    keywords:
      'chocobo greens table gysahl krakka tantal pahsana curiel mimett reagan sylkis chocobo sage 10 25 cooperation stamina dash run speed',
    subTab: 'chocobo-mechanics',
    targetId: 'chocobo-greens-table',
    badge: 'Table',
  },
  {
    id: 'chocobo-breeding-rules',
    title: 'Chocobo Breeding Rules, Win Thresholds & Bugs',
    subtitle: '4+ Blue/Green · 9+ Black · 12+ Gold · Black-first selection bug · Cooldowns · Modern HD reload fix',
    keywords:
      'chocobo breeding rules combined race wins 4 9 12 carob nut vlakorados zeio nut goblin saraha nut black first bug modern hd reload cooldown 0-win 62 krakka',
    subTab: 'chocobo-mechanics',
    targetId: 'chocobo-breeding-rules',
    badge: 'Breeding',
  },
  {
    id: 'chocobo-racing-teioh',
    title: 'Chocobo Racing Controls, Terrain Bug & Beating Teioh',
    subtitle: 'Manual mode + R1+R2 refill · Short Course · Green ignores Space & Water · Teioh +10% Speed / +25% Stamina · Ester 10-win bundle',
    keywords:
      'chocobo racing manual controls r1 r2 stamina refill short course long course terrain bug green space water blue uphill teioh joe scaling s-class magic counter attack ester 10 wins bundle',
    subTab: 'chocobo-mechanics',
    targetId: 'chocobo-racing-teioh',
    badge: 'Racing',
  },
];
