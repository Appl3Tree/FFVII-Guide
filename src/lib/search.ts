import type { SearchDocument } from '../types/guide';
import {
  ACHIEVEMENTS,
  EDITION_DELTAS,
  LEGACY_STEAM_2013_ACHIEVEMENTS,
} from '../data/achievementsAndEditions';
import { COMBAT_MECHANICS_SEARCH_SUMMARIES } from '../data/combatMechanicsMeta';
import {
  ENEMY_SKILL_COPIES,
  ENEMY_SKILLS,
  MATERIA_CATALOG,
  MATERIA_OVERFLOW_WARNINGS,
  MATERIA_SYNERGY_COMBOS,
} from '../data/materiaAndEnemySkills';
import {
  BARRET_DATE_ROUTE,
  DATE_STARTING_SCORES,
  PARTY_CHARACTERS,
} from '../data/partyAndDate';
import {
  ANCIENT_FOREST_STEPS,
  BATTLE_SQUARE_REWARDS,
  CHOCOBO_BREED_STEPS,
  FORT_CONDOR_BATTLES,
  GELNIKA_SOURCE_MORPHS,
  HUGE_MATERIA_MISSIONS,
  TOWN_SHOPS,
  TURTLES_PARADISE_FLYERS,
} from '../data/sidequestsAndShops';
import { WALKTHROUGH_STEPS } from '../data/walkthrough';

/**
 * Cold-Load-Safe Global Search Index covering ALL 10 SearchDocument['kind'] types:
 *   walkthrough | materia | enemy-skill | character | limit | sidequest | shop | item | enemy | achievement
 *
 * Strictly enforces ZERO spoiler leaks when `spoilerSafe === true`:
 *   Aeris's death/ghost, Cloud's true identity / Zack twist, Cait Sith's Reeve identity,
 *   and final bosses (Jenova·SYNTHESIS, Bizarro·Sephiroth, Safer·Sephiroth).
 */

const PROTECTED_SPOILER_PATTERNS: readonly [RegExp, string][] = [
  [/\bAeris['’]?s?\s+(?:tragic\s+)?(?:death|ghost)\b/gi, 'Forgotten Capital climax'],
  [/\bAeris\s+(?:dies|is\s+killed|leaves\s+permanently)\b/gi, 'Disc 1 party cutoff'],
  [/\bSephiroth\s+(?:kills|stabs|murders)\s+Aeris\b/gi, 'Forgotten Capital confrontation'],
  [/\bZack(?:\s+Fair)?['’]?s?\s+parents\b/gi, 'Gongaga cottage couple'],
  [/\bZack(?:\s+Fair)?['’]?s?\b/gi, 'Lifestream flashback'],
  [/\bReeve(?:\s+Tuesti)?\b/gi, 'Shinra official'],
  [/\bSafer[·\-\s]?Sephiroth\b/gi, 'Final Boss'],
  [/\bBizarro[·\-\s]?Sephiroth\b/gi, 'Crater Core Avatar'],
  [/\bJenova[·\-\s]?SYNTHESIS\b/gi, 'Crater Core Guardian'],
  [/\bSuper\s*Nova\b/gi, 'heavy percentage-HP attack'],
  [/\bPale\s*Horse\b/gi, 'status ailment attack'],
];

function sanitizeSafeText(text: string): string {
  let out = text;
  for (const [pattern, replacement] of PROTECTED_SPOILER_PATTERNS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

interface CuratedMetaItem {
  id: string;
  name: string;
  subtitle: string;
  keywords: string;
  badge: string;
}

const CURATED_MISSABLE_ITEMS: readonly CuratedMetaItem[] = [
  { id: 'item-iron-bangle', name: 'Iron Bangle', subtitle: 'Armor · Sector 7 Slums Weapon Shop ONLY (160 Gil — before boarding Reactor No. 5 train!)', keywords: 'armor missable iron bangle sector 7 slums plate fall reactor 5 train shop', badge: 'Missable' },
  { id: 'item-yoshiyuki', name: 'Yoshiyuki', subtitle: 'Cloud Sword · Rocket Town old man ×2 BEFORE Carry Armor · Scales on KO’d allies', keywords: 'weapon sword cloud yoshiyuki rocket town old man missable', badge: 'Missable' },
  { id: 'item-shotgun', name: 'Shotgun', subtitle: 'Vincent Gun · Rocket Town Weapon Shop BEFORE Whirlwind Maze / Gaea’s Cliff (3,100 Gil)', keywords: 'weapon gun vincent shotgun rocket town pre-highwind whirlwind maze missable', badge: 'Missable' },
  { id: 'item-umbrella', name: 'Umbrella', subtitle: 'Aeris Staff · Gold Saucer Speed Square ≥5,000 pts BEFORE Whirlwind Maze / Gaea’s Cliff (switches to Flayer)', keywords: 'weapon staff aeris umbrella speed square 5000 pre-highwind whirlwind maze missable flayer', badge: 'Missable' },
  { id: 'item-javelin', name: 'Javelin', subtitle: 'Cid Spear · Double AP, 5 slots · Gaea’s Cliff chest (one-time dungeon)', keywords: 'weapon spear cid javelin gaeas cliff double ap unique missable', badge: 'Missable' },
  { id: 'item-scimitar', name: 'Scimitar', subtitle: 'Cid Spear · TRIPLE AP Growth · Disc 2 Underwater Reactor dock chest', keywords: 'weapon spear cid scimitar triple ap underwater reactor dock missable', badge: 'Triple AP' },
  { id: 'item-rising-sun', name: 'Rising Sun', subtitle: 'Yuffie Shuriken · Double AP · STEAL from Diamond Weapon (only chance!)', keywords: 'weapon shuriken yuffie rising sun diamond weapon steal double ap missable', badge: 'Missable' },
  { id: 'item-apocalypse', name: 'Apocalypse', subtitle: 'Cloud Sword · TRIPLE AP Growth · Ancient Forest Screen 5 Cave chest', keywords: 'weapon sword cloud apocalypse triple ap ancient forest farming', badge: 'Triple AP' },
  { id: 'item-ziedrich', name: 'Ziedrich (3 Max)', subtitle: 'Armor · 100 DEF / 98 MDEF / Halves Elements · Steal Rude in Gelnika, Rocket Town & Midgar Raid', keywords: 'armor ziedrich rude steal gelnika rocket town midgar raid missable 3 max', badge: '3 Max' },
  { id: 'item-touph-ring', name: 'Touph Ring (2 Max)', subtitle: 'Accessory · Vit +50, Spr +50 · Steal Reno in Gelnika (pre-Midgar!) & Midgar Raid', keywords: 'accessory touph ring reno steal gelnika midgar raid missable 2 max', badge: '2 Max' },
  { id: 'item-minerva-band', name: 'Minerva Band (2 Max)', subtitle: 'Armor · Nulls Fire/Ice/Gravity/Holy · Ancient Forest + Steal Elena (Midgar Raid)', keywords: 'armor minerva band elena steal midgar raid ancient forest missable 2 max', badge: '2 Max' },
  { id: 'item-curse-ring', name: 'Curse Ring (2 Max)', subtitle: 'Accessory · +35 STR/MAG, +15 DEX/VIT/SPR, +10 LCK w/ Death Sentence · Mideel Old Key + Steal Ultimate Weapon (Mideel)', keywords: 'accessory curse ring mideel old key ultimate weapon steal missable 2 max', badge: '2 Max' },
  { id: 'item-aegis-armlet', name: 'Aegis Armlet', subtitle: 'Armor · +50% MDef% · Sole copy in Sector 8 Underground (Disc 2 Midgar Raid)', keywords: 'armor aegis armlet midgar raid sector 8 underground sole copy missable', badge: 'Missable' },
  { id: 'item-mystile', name: 'Mystile (2 Natural / 3 w/ Dupe)', subtitle: 'Armor · +50% EVA / +60% MDef% · Midgar Raid (before Hojo) + Northern Cave (+ Tifa split dupe)', keywords: 'armor mystile evasion midgar raid northern cave tifa dupe missable', badge: '2–3 Max' },
  { id: 'item-imperial-guard', name: 'Imperial Guard (2 Natural / 3 w/ Dupe)', subtitle: 'Armor · Fort Condor Mandatory CMD. Grand Horn drop + Northern Cave chest (+ Cid split dupe)', keywords: 'armor imperial guard fort condor cmd grand horn northern cave cid dupe missable', badge: '2–3 Max' },
  { id: 'item-warrior-bangle', name: 'Warrior Bangle', subtitle: 'Armor · Steal from Eagle Gun on Corel Coal Train (Car 4 — Disc 2)', keywords: 'armor warrior bangle eagle gun corel train steal missable', badge: 'Missable' },
  { id: 'item-vagyrisk-claw', name: 'Vagyrisk Claw', subtitle: 'Item · Steal Bagrisk (Cosmo Area) BEFORE Lv.75 (0% at high level; no Sneak Glove!)', keywords: 'item vagyrisk claw bagrisk cosmo area steal bug level cap missable', badge: 'Steal Bug' },
  { id: 'item-ribbon', name: 'Ribbon', subtitle: 'Accessory · Status Immunity · Temple of Ancients, Gaea’s Cliff, Battle Square + Morph Master Tonberry', keywords: 'accessory ribbon status immunity master tonberry morph temple ancients gaeas cliff', badge: 'Endgame' },
  { id: 'item-sneak-glove', name: 'Sneak Glove', subtitle: 'Accessory · Boosts Steal rate · Wall Market Weapon Shop (129,000 Gil via Key to Sector 5)', keywords: 'accessory sneak glove wall market key to sector 5 steal rate 129000', badge: 'Accessory' },
];

interface CuratedMetaEnemy {
  id: string;
  name: string;
  spoilerName?: string;
  subtitle: string;
  keywords: string;
  spoilerKeywords?: string;
  badge: string;
}

const CURATED_KEY_ENEMIES: readonly CuratedMetaEnemy[] = [
  { id: 'enemy-emerald-weapon', name: 'Emerald Weapon', subtitle: 'Superboss · 1,000,000 HP · Ocean Floor · Weak Lightning · Aire Tam Storm = 1,111 × Materia · Drops Earth Harp', keywords: 'superboss emerald weapon underwater materia earth harp aire tam storm all lucky 7s master materia', badge: 'Superboss' },
  { id: 'enemy-ruby-weapon', name: 'Ruby Weapon', subtitle: 'Superboss · 800,000 HP · Gold Saucer Desert · Start w/ 2 KO’d allies · Weak Paralyze (Dazers/Hades) · Drops Desert Rose', keywords: 'superboss ruby weapon desert rose gold chocobo whirlsand tentacles dazers hades paralyze', badge: 'Superboss' },
  { id: 'enemy-ultimate-weapon', name: 'Ultimate Weapon', subtitle: 'Roaming Boss · 100,000 HP · Steal Curse Ring (Mideel 1st fight!) · Final kill over Cosmo Canyon → Ultima Weapon + Shadow Flare', keywords: 'boss ultimate weapon mideel curse ring reflect ring cosmo canyon ultima weapon shadow flare ancient forest', badge: 'WEAPON' },
  { id: 'enemy-diamond-weapon', name: 'Diamond Weapon', subtitle: 'Disc 2 Boss · 30,000 HP · Midgar Shore · STEAL Rising Sun (Yuffie — only chance!) · Weak to Lightning from turn 1', keywords: 'boss diamond weapon midgar shore rising sun steal yuffie diamond disintegrator', badge: 'Missable Steal' },
  { id: 'enemy-dragon-zombie', name: 'Dragon Zombie', subtitle: 'Northern Cave (Right Path) · 1ST KILL ONLY casts Pandora’s Box! Also repeatable Shadow Flare', keywords: 'enemy dragon zombie northern cave pandoras box shadow flare first kill missable break petrify', badge: '1-Shot E.Skill' },
  { id: 'enemy-magic-pot', name: 'Magic Pot', subtitle: 'Northern Cave (Swamp) · Feed Elixir first! · 8,000 EXP / 1,000 AP each — #1 Lv.99 & AP farm', keywords: 'enemy magic pot northern cave swamp elixir w-item ap farm exp level 99 all materia', badge: 'AP Farm' },
  { id: 'enemy-mover', name: 'Mover', subtitle: 'Northern Cave (Swamp) · 3,000 HP · 0 EXP / 2,400 AP (×3) / 90,000 Gil · Morph → Protect Ring', keywords: 'enemy mover northern cave swamp 2400 ap gil farm protect ring morph', badge: '2,400 AP' },
  { id: 'enemy-master-tonberry', name: 'Master Tonberry', subtitle: 'Northern Cave · 44,444 HP · Morph (w/ Yuffie Conformer) → Unlimited Ribbons!', keywords: 'enemy master tonberry northern cave morph ribbon conformer everyones grudge', badge: 'Ribbon Morph' },
  { id: 'enemy-ghost-ship', name: 'Ghost Ship', subtitle: 'Junon Underwater Tunnel · 6,600 HP · Morph → Guide Book (trade Kalm Traveler → Underwater Materia!)', keywords: 'enemy ghost ship junon underwater reactor morph guide book kalm traveler underwater materia', badge: 'Guide Book' },
  { id: 'enemy-midgar-zolom', name: 'Midgar Zolom', subtitle: 'Chocobo Farm Marshes · 4,000 HP · Teaches Beta (35 MP) after rearing up — link Elemental+Fire in armor!', keywords: 'enemy midgar zolom marshes beta enemy skill elemental fire sadness', badge: 'Beta E.Skill' },
  { id: 'enemy-jersey', name: 'Jersey', subtitle: 'Nibelheim Shinra Mansion · Teaches ???? — DO NOT DAMAGE IT or it stops casting ????', keywords: 'enemy jersey shinra mansion ???? question marks bug do not attack enemy skill', badge: 'E.Skill Bug' },
  { id: 'enemy-bagrisk', name: 'Bagrisk', subtitle: 'Cosmo Area · Lv.19 · Steal Vagyrisk Claw (Slot 3) BEFORE Lv.75 (0% above Lv.77; never wear Sneak Glove!)', keywords: 'enemy bagrisk cosmo area vagyrisk claw steal bug level cap missable', badge: 'Steal Bug' },
];

const QUICK_JUMP_IDS: readonly string[] = [
  'search-walkthrough-step-03',
  'search-walkthrough-step-05',
  'search-walkthrough-step-12',
  'search-walkthrough-step-13',
  'search-walkthrough-step-14',
  'search-walkthrough-step-23',
  'search-walkthrough-step-25',
  'search-eskill-eskill-pandoras-box',
  'search-eskill-eskill-trine',
  'search-eskill-eskill-big-guard',
  'search-materia-mat-knights-of-the-round',
  'search-materia-mat-bahamut-zero',
  'search-materia-mat-final-attack',
  'search-materia-mat-morph',
  'search-sidequest-barret-date-route',
  'search-sidequest-chocobo-step-6',
  'search-sidequest-huge-rocket',
  'search-sidequest-gelnika-sources',
  'search-item-uwpn-missing-score',
  'search-item-uwpn-conformer',
  'search-enemy-enemy-emerald-weapon',
  'search-enemy-enemy-ruby-weapon',
  'search-ach-ach-gaias-guardian',
  'search-ach-ach-best-bromance',
];

const SPOILER_KEYWORDS_BY_DOC_ID: Record<string, string> = {};

function buildCoreDocuments(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  // 1. Walkthrough (26 chronological stops)
  for (const step of WALKTHROUGH_STEPS) {
    const safeBossNames = (step.bosses ?? []).map((b) => sanitizeSafeText(b.name));
    const spoilerBossNames = (step.bosses ?? [])
      .map((b) => b.spoilerName)
      .filter((n): n is string => Boolean(n));
    const extraSpoiler = [
      step.spoilerTitle ?? '',
      step.spoilerSummary ?? '',
      step.gate?.spoilerTitle ?? '',
      step.gate?.spoilerWarning ?? '',
      ...spoilerBossNames,
    ]
      .filter(Boolean)
      .join(' ');

    const docId = `search-walkthrough-${step.id}`;
    if (extraSpoiler) {
      SPOILER_KEYWORDS_BY_DOC_ID[docId] = extraSpoiler;
    }

    docs.push({
      id: docId,
      kind: 'walkthrough',
      view: 'walkthrough',
      title: `Stop ${step.order}: ${sanitizeSafeText(step.title)}`,
      ...(step.spoilerTitle ? { spoilerTitle: `Stop ${step.order}: ${step.spoilerTitle}` } : {}),
      subtitle: `${sanitizeSafeText(step.location)} · ${step.recommendedLevel}${step.gate ? ' · Permanent Cutoff' : ''}`,
      badge: step.gate ? 'Cutoff' : step.disc.replace('-', ' ').toUpperCase(),
      targetId: step.id,
      keywords: sanitizeSafeText(
        [
          step.discTitle,
          step.chapter,
          step.location,
          step.summary,
          step.gate ? `ponr point of no return cutoff ${step.gate.title} ${step.gate.warning}` : '',
          ...safeBossNames,
          ...step.pickups.map((p) => p.label),
          ...(step.inlineShops ?? []).map((s) => s.town),
        ]
          .filter(Boolean)
          .join(' '),
      ),
    });

    // Inline walkthrough bosses also indexed cleanly as enemy entries
    for (const boss of step.bosses ?? []) {
      const bossDocId = `search-enemy-${boss.id}`;
      const bossSpoilerKw = [
        boss.spoilerName ?? '',
        boss.spoilerWeaknesses ?? '',
        boss.spoilerTactics ?? '',
      ]
        .filter(Boolean)
        .join(' ');
      if (bossSpoilerKw) {
        SPOILER_KEYWORDS_BY_DOC_ID[bossDocId] = bossSpoilerKw;
      }
      docs.push({
        id: bossDocId,
        kind: 'enemy',
        view: 'walkthrough',
        title: sanitizeSafeText(boss.name),
        ...(boss.spoilerName ? { spoilerTitle: boss.spoilerName } : {}),
        subtitle: `Stop ${step.order} Boss · HP ${boss.hp} · Weak: ${boss.weaknesses}${boss.steal ? ` · Steal: ${boss.steal}` : ''}`,
        badge: boss.recovery === 'permanent-missable' ? 'Missable' : 'Boss',
        targetId: step.id,
        keywords: sanitizeSafeText(
          `boss ${boss.name} ${step.location} ${boss.weaknesses} ${boss.steal ?? ''} ${boss.drop ?? ''} ${(boss.enemySkills ?? []).join(' ')} ${boss.tactics}`,
        ),
      });
    }
  }

  // 2. Materia (ALL 83 verified Materia + Synergies + Overflow Warnings)
  for (const mat of MATERIA_CATALOG) {
    const safeAcq = sanitizeSafeText(mat.spoilerSafeAcquisition ?? mat.acquisition);
    const docId = `search-materia-${mat.id}`;
    if (mat.spoilerSafeAcquisition && mat.acquisition !== mat.spoilerSafeAcquisition) {
      SPOILER_KEYWORDS_BY_DOC_ID[docId] = mat.acquisition;
    }
    docs.push({
      id: docId,
      kind: 'materia',
      view: 'materia',
      title: `${mat.name} Materia`,
      subtitle: `${mat.color.toUpperCase()} · Max ${mat.maxAp.toLocaleString()} AP · ${mat.abilities[0] ?? ''}`,
      badge: mat.recovery === 'permanent-missable' ? 'Missable' : mat.isMaster ? 'Master' : mat.color,
      targetId: mat.id,
      subTab: 'materia',
      keywords: sanitizeSafeText(
        `materia ${mat.color} ${mat.name} ${mat.abilities.join(' ')} ${mat.statMods} ${safeAcq} ${mat.cutoffNote ?? ''} ${mat.notes ?? ''}`,
      ),
    });
  }

  for (const combo of MATERIA_SYNERGY_COMBOS) {
    docs.push({
      id: `search-combo-${combo.id}`,
      kind: 'materia',
      view: 'materia',
      title: `Combo: ${combo.title} (${combo.pairing})`,
      subtitle: `${combo.slotType} · ${combo.useCase}`,
      badge: 'Combo',
      targetId: combo.id,
      subTab: 'synergies',
      keywords: sanitizeSafeText(`materia synergy combo ${combo.title} ${combo.pairing} ${combo.useCase} ${combo.breakdown}`),
    });
  }

  for (const warn of MATERIA_OVERFLOW_WARNINGS) {
    docs.push({
      id: `search-overflow-${warn.id}`,
      kind: 'materia',
      view: 'materia',
      title: warn.title,
      subtitle: `${warn.trigger} → ${warn.consequence}`,
      badge: '200 Cap',
      targetId: warn.id,
      subTab: 'synergies',
      keywords: sanitizeSafeText(`materia overflow 200 cap bug deletion ${warn.title} ${warn.trigger} ${warn.consequence} ${warn.prevention}`),
    });
  }

  // 3. Enemy Skills (ALL 24 + 4 Orb Copies)
  for (const es of ENEMY_SKILLS) {
    const safeNotes = sanitizeSafeText(es.spoilerSafeNote ?? es.notes ?? '');
    const docId = `search-eskill-${es.id}`;
    if (es.spoilerSafeNote && es.notes && es.notes !== es.spoilerSafeNote) {
      SPOILER_KEYWORDS_BY_DOC_ID[docId] = es.notes;
    }
    docs.push({
      id: docId,
      kind: 'enemy-skill',
      view: 'materia',
      title: `#${es.no} ${es.name} (Enemy Skill)`,
      subtitle: `${es.mpCost} MP · ${es.earliestLearner} (${es.location})${es.needsManipulate ? ' · Needs Manipulate' : ''}`,
      badge: es.recovery === 'permanent-missable' ? 'Missable' : `${es.mpCost} MP`,
      targetId: es.id,
      subTab: 'enemy-skills',
      keywords: sanitizeSafeText(
        `enemy skill eskill ${es.no} ${es.name} ${es.effect} ${es.earliestLearner} ${(es.otherLearners ?? []).join(' ')} ${es.location} ${es.needsManipulate ? 'manipulate' : ''} ${es.cutoffNote ?? ''} ${safeNotes}`,
      ),
    });
  }

  for (const copy of ENEMY_SKILL_COPIES) {
    docs.push({
      id: `search-eskill-copy-${copy.id}`,
      kind: 'enemy-skill',
      view: 'materia',
      title: `Enemy Skill Materia Copy #${copy.copyNo} (${copy.location})`,
      subtitle: copy.exactSpot,
      badge: copy.recovery === 'permanent-missable' ? 'Missable' : `Copy #${copy.copyNo}`,
      targetId: copy.id,
      subTab: 'enemy-skills',
      keywords: sanitizeSafeText(`enemy skill copy orb ${copy.copyNo} ${copy.location} ${copy.exactSpot} ${copy.cutoffNote ?? ''}`),
    });
  }

  // 4. Party Characters (9), Limit Breaks (55), Ultimate Weapons (9) & Barret Date Route
  for (const ch of PARTY_CHARACTERS) {
    const chDocId = `search-char-${ch.id}`;
    if (ch.spoilerName || ch.spoilerRecruitment) {
      SPOILER_KEYWORDS_BY_DOC_ID[chDocId] = `${ch.spoilerName ?? ''} ${ch.spoilerRecruitment ?? ''}`.trim();
    }
    docs.push({
      id: chDocId,
      kind: 'character',
      view: 'party',
      title: sanitizeSafeText(ch.name),
      ...(ch.spoilerName ? { spoilerTitle: ch.spoilerName } : {}),
      subtitle: `${ch.role} · ${ch.weaponType} · ${ch.limitBreaks.length} Limit Breaks`,
      badge: ch.optional ? 'Optional' : ch.joinDisc.replace('-', ' ').toUpperCase(),
      targetId: ch.id,
      subTab: 'roster',
      keywords: sanitizeSafeText(
        `character hero party ${ch.name} ${ch.role} ${ch.weaponType} ${ch.recruitment} ${ch.statProfile} ${ch.ultimateWeapon.name} ${ch.notes ?? ''}`,
      ),
    });

    for (const lim of ch.limitBreaks) {
      docs.push({
        id: `search-limit-${lim.id}`,
        kind: 'limit',
        view: 'party',
        title: `${lim.name} (${ch.name} Lv.${lim.level} Limit)`,
        subtitle: `${lim.unlockRequirement} · ${lim.effect}`,
        badge: lim.recovery === 'permanent-missable' ? 'Missable' : `Lv.${lim.level}`,
        targetId: lim.id,
        subTab: 'roster',
        keywords: sanitizeSafeText(
          `limit break ${ch.name} ${lim.name} level ${lim.level} ${lim.unlockRequirement} ${lim.effect} ${lim.manualAcquisition ?? ''} ${lim.cutoffNote ?? ''}`,
        ),
      });
    }

    const uw = ch.ultimateWeapon;
    docs.push({
      id: `search-item-${uw.checkId}`,
      kind: 'item',
      view: 'party',
      title: `${uw.name} (${ch.name} Ultimate Weapon)`,
      subtitle: `ATK ${uw.attack} · ${uw.slots} · ${uw.growth} · ${uw.location}`,
      badge: uw.recovery === 'permanent-missable' ? 'Missable' : 'Ultimate',
      targetId: uw.checkId,
      subTab: 'roster',
      keywords: sanitizeSafeText(
        `ultimate weapon ${ch.name} ${uw.name} ${uw.location} ${uw.formula} ${uw.specialNotes ?? ''} ${uw.cutoffNote ?? ''}`,
      ),
    });
  }

  // Barret Date Route summary + key choices (computed dynamically from BARRET_DATE_ROUTE)
  const finalDate =
    BARRET_DATE_ROUTE[BARRET_DATE_ROUTE.length - 1]?.runningTotals ?? DATE_STARTING_SCORES;
  const dateMargin =
    finalDate.barret - Math.max(finalDate.aeris, finalDate.tifa, finalDate.yuffie);
  docs.push({
    id: 'search-sidequest-barret-date-route',
    kind: 'character',
    view: 'party',
    title: 'Gold Saucer Date: Guaranteed Barret Route (Best Bromance)',
    subtitle: `Starts: Aeris ${DATE_STARTING_SCORES.aeris} / Tifa ${DATE_STARTING_SCORES.tifa} / Yuffie ${DATE_STARTING_SCORES.yuffie} / Barret ${DATE_STARTING_SCORES.barret} → Ends: Barret ${finalDate.barret} vs. Aeris ${finalDate.aeris} / Tifa ${finalDate.tifa} / Yuffie ${finalDate.yuffie} (+${dateMargin} margin!)`,
    badge: 'Missable',
    targetId: 'date-route',
    subTab: 'date',
    keywords: sanitizeSafeText(
      `gold saucer date affection barret best bromance aeris 50 tifa 30 yuffie 10 marlene flower gongaga cosmo canyon ${BARRET_DATE_ROUTE.map((c) => c.location).join(' ')}`,
    ),
  });
  SPOILER_KEYWORDS_BY_DOC_ID['search-sidequest-barret-date-route'] = 'Zack parents Gongaga';

  // 5. Sidequests (Chocobo Breeding, Fort Condor, Huge Materia, Flyers, Battle Square, Gelnika Sources, Ancient Forest)
  for (const step of CHOCOBO_BREED_STEPS) {
    docs.push({
      id: `search-sidequest-${step.id}`,
      kind: 'sidequest',
      view: 'sidequests',
      title: `Chocobo Breeding Step ${step.step}: ${step.title}`,
      subtitle: `${step.parents} · ${step.nut}`,
      badge: `Step ${step.step}/6`,
      targetId: step.id,
      subTab: 'chocobo',
      keywords: sanitizeSafeText(
        `chocobo breeding gold black blue green wonderful great good carob zeio nut sylkis krakka rng ${step.title} ${step.parents} ${step.outcome} ${step.unlocks} ${step.rngTip}`,
      ),
    });
  }

  for (const fc of FORT_CONDOR_BATTLES) {
    if (!fc.playable) continue;
    const tag = fc.battleNo === 'mandatory' ? 'Mandatory Huge Materia' : `Battle #${fc.battleNo}`;
    const fcDocId = `search-sidequest-${fc.id}`;
    if (fc.spoilerWindow) {
      SPOILER_KEYWORDS_BY_DOC_ID[fcDocId] = fc.spoilerWindow;
    }
    docs.push({
      id: fcDocId,
      kind: 'sidequest',
      view: 'sidequests',
      title: `Fort Condor ${tag} → ${fc.reward}`,
      subtitle: sanitizeSafeText(fc.window),
      badge: fc.battleNo === 'mandatory' ? 'Mandatory' : `#${fc.battleNo}`,
      targetId: fc.id,
      subTab: 'fort-condor',
      keywords: sanitizeSafeText(
        `fort condor minigame battle ${tag} ${fc.window} ${fc.reward} ${fc.missableNote ?? ''} ${fc.cmdGrandHornNote ?? ''}`,
      ),
    });
  }

  for (const hm of HUGE_MATERIA_MISSIONS) {
    docs.push({
      id: `search-sidequest-${hm.id}`,
      kind: 'sidequest',
      view: 'sidequests',
      title: `Huge Materia #${hm.order}: ${hm.name}`,
      subtitle: `${hm.location} · ${hm.timerOrCode}`,
      badge: 'Cutoff',
      targetId: hm.id,
      subTab: 'huge-materia',
      keywords: sanitizeSafeText(
        `huge materia ponr cutoff ${hm.name} ${hm.location} ${hm.timerOrCode} ${hm.missableStealsOrLoot} ${hm.passReward} ${hm.blueHugeRule} bahamut zero`,
      ),
    });
  }

  for (const fl of TURTLES_PARADISE_FLYERS) {
    docs.push({
      id: `search-sidequest-${fl.id}`,
      kind: 'sidequest',
      view: 'sidequests',
      title: `Turtle's Paradise Flyer #${fl.flyerNo} (${fl.location})`,
      subtitle: fl.exactSpot,
      badge: fl.recovery === 'permanent-missable' ? 'Missable' : `Flyer #${fl.flyerNo}`,
      targetId: fl.id,
      subTab: 'flyers',
      keywords: sanitizeSafeText(`turtles paradise flyer ${fl.flyerNo} ${fl.location} ${fl.exactSpot} ${fl.cutoffNote ?? ''} sources megalixir wutai`),
    });
  }

  for (const reward of BATTLE_SQUARE_REWARDS) {
    docs.push({
      id: `search-sidequest-${reward.id}`,
      kind: 'sidequest',
      view: 'sidequests',
      title: `Battle Square: ${reward.name}`,
      subtitle: [reward.tier3Bp ? `Highwind: ${reward.tier3Bp}` : reward.unlockCondition ?? '', reward.notes]
        .filter(Boolean)
        .join(' · '),
      badge: 'Battle Sq',
      targetId: reward.id,
      subTab: 'battle-square',
      keywords: sanitizeSafeText(
        `battle square gold saucer bp prize special battle ${reward.name} ${reward.tier1Bp ?? ''} ${reward.tier2Bp ?? ''} ${reward.tier3Bp ?? ''} ${reward.unlockCondition ?? ''} ${reward.notes}`,
      ),
    });
  }

  docs.push({
    id: 'search-sidequest-gelnika-sources',
    kind: 'sidequest',
    view: 'sidequests',
    title: 'Sunken Gelnika: All 6 Stat Source Morphs (Conformer)',
    subtitle: 'Power, Guard, Magic, Mind, Speed & Luck Sources via Yuffie Conformer + Morph + Mega All',
    badge: '6 Sources',
    targetId: 'gelnika-sources',
    subTab: 'gelnika',
    keywords: sanitizeSafeText(
      `sunken gelnika source morph farming conformer yuffie ${GELNIKA_SOURCE_MORPHS.map((g) => `${g.enemyName} ${g.morphSource} ${g.statBoost}`).join(' ')}`,
    ),
  });

  for (const gm of GELNIKA_SOURCE_MORPHS) {
    docs.push({
      id: `search-sidequest-${gm.id}`,
      kind: 'sidequest',
      view: 'sidequests',
      title: `Gelnika Morph: ${gm.enemyName} → ${gm.morphSource}`,
      subtitle: `${gm.room} · Lv.${gm.level} · ${gm.hp.toLocaleString()} HP · ${gm.statBoost} · Steal: ${gm.steal}`,
      badge: gm.morphSource.replace(' Source', ''),
      targetId: gm.id,
      subTab: 'gelnika',
      keywords: sanitizeSafeText(`sunken gelnika morph source ${gm.enemyName} ${gm.room} ${gm.morphSource} ${gm.statBoost} ${gm.steal}`),
    });
  }

  for (const af of ANCIENT_FOREST_STEPS) {
    docs.push({
      id: `search-sidequest-${af.id}`,
      kind: 'sidequest',
      view: 'sidequests',
      title: `Ancient Forest · ${af.title}`,
      subtitle: `Loot: ${af.loot.join(', ')}`,
      badge: `Screen ${af.screen}/5`,
      targetId: af.id,
      subTab: 'ancient-forest',
      keywords: sanitizeSafeText(`ancient forest puzzle bugs frog beehive ${af.title} ${af.loot.join(' ')} ${af.directions}`),
    });
  }

  // 6. Town Shops (23 Verified Shops)
  for (const shop of TOWN_SHOPS) {
    docs.push({
      id: `search-shop-${shop.id}`,
      kind: 'shop',
      view: 'sidequests',
      title: `Shop: ${shop.town}`,
      subtitle: `${shop.shopKind.toUpperCase()} · ${shop.items.slice(0, 4).map((i) => `${i.name} (${i.price.toLocaleString()}G)`).join(', ')}`,
      badge: shop.cutoffNote ? 'Cutoff' : shop.disc.replace('-', ' ').toUpperCase(),
      targetId: shop.id,
      subTab: 'shops',
      keywords: sanitizeSafeText(
        `shop store town buy gil ${shop.town} ${shop.shopKind} ${shop.cutoffNote ?? ''} ${shop.items.map((i) => `${i.name} ${i.note ?? ''}`).join(' ')}`,
      ),
    });
  }

  // 7. Key Missable Items & Key Enemies (metadata summaries; encyclopedias can also register extras)
  for (const item of CURATED_MISSABLE_ITEMS) {
    docs.push({
      id: `search-item-${item.id}`,
      kind: 'item',
      view: 'sidequests',
      title: sanitizeSafeText(item.name),
      subtitle: sanitizeSafeText(item.subtitle),
      badge: item.badge,
      targetId: item.id,
      subTab: 'items',
      keywords: sanitizeSafeText(`${item.name} ${item.subtitle} ${item.keywords}`),
    });
  }

  for (const enemy of CURATED_KEY_ENEMIES) {
    const enemyDocId = `search-enemy-${enemy.id}`;
    if (enemy.spoilerKeywords || enemy.spoilerName) {
      SPOILER_KEYWORDS_BY_DOC_ID[enemyDocId] = `${enemy.spoilerName ?? ''} ${enemy.spoilerKeywords ?? ''}`.trim();
    }
    docs.push({
      id: enemyDocId,
      kind: 'enemy',
      view: 'enemies',
      title: sanitizeSafeText(enemy.name),
      ...(enemy.spoilerName ? { spoilerTitle: enemy.spoilerName } : {}),
      subtitle: sanitizeSafeText(enemy.subtitle),
      badge: enemy.badge,
      targetId: enemy.id,
      subTab: 'enemies',
      keywords: sanitizeSafeText(`${enemy.name} ${enemy.subtitle} ${enemy.keywords}`),
    });
  }

  // 8. Achievements (32 Modern HD + 36 Legacy Steam 2013 + 6 Edition Deltas)
  for (const ach of ACHIEVEMENTS) {
    const safeTip = sanitizeSafeText(ach.spoilerSafeTip ?? ach.roadmapTip);
    const achDocId = `search-ach-${ach.id}`;
    if (ach.spoilerSafeTip && ach.roadmapTip !== ach.spoilerSafeTip) {
      SPOILER_KEYWORDS_BY_DOC_ID[achDocId] = ach.roadmapTip;
    }
    docs.push({
      id: achDocId,
      kind: 'achievement',
      view: 'achievements',
      title: sanitizeSafeText(ach.name),
      subtitle: `${ach.grade.toUpperCase()}${ach.xboxGamerscore ? ` · ${ach.xboxGamerscore}G` : ' · PS4/PS5 Platinum'} · ${sanitizeSafeText(ach.description)}`,
      badge: ach.recovery === 'permanent-missable' ? 'Missable' : ach.grade,
      targetId: ach.id,
      subTab: 'modern',
      keywords: sanitizeSafeText(
        `trophy achievement ps4 ps5 xbox steam 2026 ${ach.grade} ${ach.name} ${ach.description} ${ach.cutoffNote ?? ''} ${safeTip}`,
      ),
    });
  }

  for (const leg of LEGACY_STEAM_2013_ACHIEVEMENTS) {
    const legacyAlias =
      leg.id === 'legacy-ach-golden-feather' ? 'golden feather' : '';
    docs.push({
      id: `search-legacy-${leg.id}`,
      kind: 'achievement',
      view: 'achievements',
      title: `${leg.name} (Legacy Steam 2013)`,
      subtitle: `App 39140 · ${leg.description}${leg.modernEquivalent ? ` · Modern: ${leg.modernEquivalent}` : ''}`,
      badge: leg.missableNote ? 'Missable' : 'Steam 2013',
      targetId: leg.id,
      subTab: 'legacy',
      keywords: sanitizeSafeText(
        `legacy steam 2013 app 39140 achievement ${leg.category} ${leg.name} ${legacyAlias} ${leg.description} ${leg.missableNote ?? ''} ${leg.modernEquivalent ?? ''}`,
      ),
    });
  }

  for (const delta of EDITION_DELTAS) {
    docs.push({
      id: `search-delta-${delta.id}`,
      kind: 'achievement',
      view: 'achievements',
      title: `Edition Delta: ${delta.topic}`,
      subtitle: delta.modernHd,
      badge: 'Edition',
      targetId: delta.id,
      subTab: 'editions',
      keywords: sanitizeSafeText(
        `edition delta modern hd remaster legacy steam 2013 ps1 original boosters mdef rng ${delta.topic} ${delta.modernHd} ${delta.legacySteam2013} ${delta.ps1Original} ${delta.impactNote}`,
      ),
    });
  }

  // 11. Plain-English Combat, Status & Chocobo Mechanics Reference (lightweight combatMechanicsMeta.ts)
  for (const mech of COMBAT_MECHANICS_SEARCH_SUMMARIES) {
    docs.push({
      id: `search-${mech.id}`,
      kind: 'mechanics',
      title: sanitizeSafeText(mech.title),
      subtitle: sanitizeSafeText(mech.subtitle),
      keywords: sanitizeSafeText(mech.keywords),
      view: 'mechanics',
      subTab: mech.subTab,
      targetId: mech.targetId,
      badge: mech.badge,
    });
  }

  return docs;
}

const CORE_DOCUMENTS: SearchDocument[] = buildCoreDocuments();
const EXTRA_DOCUMENTS: SearchDocument[] = [];
const REGISTERED_EXTRA_IDS = new Set<string>();

export const SEARCH_DOCUMENTS: readonly SearchDocument[] = CORE_DOCUMENTS;

const CORE_BY_ID: Readonly<Record<string, SearchDocument>> = Object.fromEntries(
  CORE_DOCUMENTS.map((doc) => [doc.id, doc]),
);

/**
 * Additive hook for lazily loaded encyclopedias (Enemies & Items) to merge
 * extra search documents on demand without cold-loading heavy catalogs.
 */
export function registerExtraSearchDocuments(
  docs: readonly SearchDocument[],
  spoilerKeywordsMap?: Readonly<Record<string, string>>,
): void {
  for (const raw of docs) {
    if (REGISTERED_EXTRA_IDS.has(raw.id) || CORE_BY_ID[raw.id]) continue;
    REGISTERED_EXTRA_IDS.add(raw.id);
    EXTRA_DOCUMENTS.push({
      ...raw,
      title: sanitizeSafeText(raw.title),
      subtitle: sanitizeSafeText(raw.subtitle),
      keywords: sanitizeSafeText(raw.keywords),
    });
    if (spoilerKeywordsMap?.[raw.id]) {
      SPOILER_KEYWORDS_BY_DOC_ID[raw.id] = spoilerKeywordsMap[raw.id];
    }
  }
}

function normalizeQuotes(text: string): string {
  return text.replace(/[\u2018\u2019]/g, "'");
}

function materializeDoc(doc: SearchDocument, spoilerSafe: boolean): SearchDocument {
  if (spoilerSafe) {
    if (!doc.spoilerTitle) return doc;
    const { spoilerTitle: _omitted, ...safeDoc } = doc;
    void _omitted;
    return safeDoc;
  }
  if (doc.spoilerTitle) {
    return { ...doc, title: doc.spoilerTitle };
  }
  return doc;
}

export function searchDocuments(
  query: string,
  spoilerSafe: boolean,
  limit = 24,
): SearchDocument[] {
  const trimmed = normalizeQuotes(query.trim()).toLowerCase();
  if (!trimmed) {
    const curated: SearchDocument[] = [];
    for (const id of QUICK_JUMP_IDS) {
      const doc = CORE_BY_ID[id];
      if (doc) curated.push(materializeDoc(doc, spoilerSafe));
      if (curated.length >= limit) break;
    }
    return curated;
  }

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const scored: { doc: SearchDocument; score: number }[] = [];

  const scanPool = (pool: readonly SearchDocument[]) => {
    for (const doc of pool) {
      const title = normalizeQuotes(
        !spoilerSafe && doc.spoilerTitle ? doc.spoilerTitle : doc.title,
      ).toLowerCase();
      const subtitle = normalizeQuotes(doc.subtitle).toLowerCase();
      const keywords = normalizeQuotes(doc.keywords).toLowerCase();
      const spoilerKw = !spoilerSafe
        ? normalizeQuotes(SPOILER_KEYWORDS_BY_DOC_ID[doc.id] ?? '').toLowerCase()
        : '';
      const haystack = `${title} ${subtitle} ${keywords} ${spoilerKw}`;

      let matchedAll = true;
      let score = 0;

      for (const tok of tokens) {
        if (!haystack.includes(tok)) {
          matchedAll = false;
          break;
        }
        if (title === tok || title.startsWith(`${tok} `) || title.includes(` ${tok}`)) {
          score += 30;
        } else if (title.includes(tok)) {
          score += 20;
        } else if (subtitle.includes(tok)) {
          score += 10;
        } else if (spoilerKw && spoilerKw.includes(tok)) {
          score += 8;
        } else {
          score += 4;
        }
      }

      if (!matchedAll) continue;
      if (title.includes(trimmed)) score += 40;
      scored.push({ doc: materializeDoc(doc, spoilerSafe), score });
    }
  };

  scanPool(CORE_DOCUMENTS);
  if (EXTRA_DOCUMENTS.length > 0) {
    scanPool(EXTRA_DOCUMENTS);
  }

  scored.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title));
  return scored.slice(0, limit).map((s) => s.doc);
}
