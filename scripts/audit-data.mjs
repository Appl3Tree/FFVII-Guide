import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

async function loadTsModule(relPath) {
  const result = await esbuild.build({
    entryPoints: [path.join(root, relPath)],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

function walkFiles(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const [
  matMod,
  partyMod,
  achMod,
  sqMod,
  wtMod,
  progMod,
  enemiesMetaMod,
  itemsMetaMod,
  enemiesEncMod,
  itemsEncMod,
  mechMod,
  mechMetaMod,
] = await Promise.all([
  loadTsModule('src/data/materiaAndEnemySkills.ts'),
  loadTsModule('src/data/partyAndDate.ts'),
  loadTsModule('src/data/achievementsAndEditions.ts'),
  loadTsModule('src/data/sidequestsAndShops.ts'),
  loadTsModule('src/data/walkthrough.ts'),
  loadTsModule('src/data/progressIds.ts'),
  loadTsModule('src/data/enemiesMeta.ts'),
  loadTsModule('src/data/itemsMeta.ts'),
  loadTsModule('src/data/enemiesEncyclopedia.ts'),
  loadTsModule('src/data/itemsEncyclopedia.ts'),
  loadTsModule('src/data/combatMechanics.ts'),
  loadTsModule('src/data/combatMechanicsMeta.ts'),
]);

const {
  MATERIA_CATALOG,
  ENEMY_SKILLS,
  ENEMY_SKILL_COPIES,
  MATERIA_SYNERGY_COMBOS,
  MATERIA_OVERFLOW_WARNINGS,
} = matMod;
const { PARTY_CHARACTERS, BARRET_DATE_ROUTE, DATE_STARTING_SCORES } = partyMod;
const { ACHIEVEMENTS, LEGACY_STEAM_2013_ACHIEVEMENTS, EDITION_DELTAS } = achMod;
const {
  CHOCOBO_BREED_STEPS,
  FORT_CONDOR_BATTLES,
  HUGE_MATERIA_MISSIONS,
  TURTLES_PARADISE_FLYERS,
  BATTLE_SQUARE_REWARDS,
  GELNIKA_SOURCE_MORPHS,
  ANCIENT_FOREST_STEPS,
  TOWN_SHOPS,
} = sqMod;
const { WALKTHROUGH_STEPS } = wtMod;
const {
  ALL_PROGRESS_IDS,
  PROGRESS_ID_SET,
  TOTAL_TRACKABLES,
  STORY_IDS,
  PLATINUM_IDS,
  TRUE_100_IDS,
  PROGRESS_LABEL_BY_ID,
} = progMod;
const { ENEMIES_META } = enemiesMetaMod;
const { ITEMS_META } = itemsMetaMod;
const { ENEMIES_ENCYCLOPEDIA, ENEMY_ID_MAP } = enemiesEncMod;
const { ITEMS_ENCYCLOPEDIA, ITEM_ID_MAP } = itemsEncMod;

const SAFE_KEY_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/;

// 0. Cold-Load Hygiene: core modules & views must NEVER statically import heavy encyclopedias!
for (const relFile of [
  'src/data/progressIds.ts',
  'src/lib/search.ts',
  'src/lib/searchCatalogLoader.ts',
  'src/App.tsx',
  'src/components/CommandPalette.tsx',
  'src/components/views/LifestreamHubView.tsx',
  'src/components/views/WalkthroughView.tsx',
  'src/components/views/SidequestsAndItemsView.tsx',
  'src/components/views/EnemiesAndSuperbossesView.tsx',
]) {
  const src = fs.readFileSync(path.join(root, relFile), 'utf8');
  assert.ok(
    !/^\s*import\s+(?!type\b)[\s\S]*?from\s+['"][^'"]*enemiesEncyclopedia(?:\.ts)?['"]/m.test(src),
    `Cold-load violation: ${relFile} statically imports enemiesEncyclopedia.ts!`,
  );
  assert.ok(
    !/^\s*import\s+(?!type\b)[\s\S]*?from\s+['"][^'"]*itemsEncyclopedia(?:\.ts)?['"]/m.test(src),
    `Cold-load violation: ${relFile} statically imports itemsEncyclopedia.ts!`,
  );
  assert.ok(
    !/^\s*import\s+(?!type\b)[\s\S]*?from\s+['"][^'"]*combatMechanics(?:\.ts)?['"]/m.test(src),
    `Cold-load violation: ${relFile} statically imports combatMechanics.ts!`,
  );
  assert.ok(
    !/^\s*import\s+(?!type\b)[\s\S]*?from\s+['"][^'"]*CombatMechanicsView(?:\.tsx)?['"]/m.test(src),
    `Cold-load violation: ${relFile} statically imports CombatMechanicsView.tsx!`,
  );
}

// 0b. Pure Leaf Chunk Hygiene: heavy encyclopedias & mechanics reference MUST have ZERO runtime imports!
for (const relFile of [
  'src/data/enemiesEncyclopedia.ts',
  'src/data/itemsEncyclopedia.ts',
  'src/data/combatMechanics.ts',
  'src/data/combatMechanicsMeta.ts',
]) {
  const src = fs.readFileSync(path.join(root, relFile), 'utf8');
  assert.ok(
    !/^\s*import\s+(?!type\b)/m.test(src),
    `Leaf-chunk violation: ${relFile} contains a runtime static import!`,
  );
}

// 1. Exact Dataset Counts
assert.equal(MATERIA_CATALOG.length, 83, `Expected 83 Materia, got ${MATERIA_CATALOG.length}`);
assert.equal(MATERIA_CATALOG.filter((m) => m.color === 'magic').length, 22);
assert.equal(MATERIA_CATALOG.filter((m) => m.color === 'support').length, 13);
assert.equal(MATERIA_CATALOG.filter((m) => m.color === 'command').length, 14);
assert.equal(MATERIA_CATALOG.filter((m) => m.color === 'independent').length, 17);
assert.equal(MATERIA_CATALOG.filter((m) => m.color === 'summon').length, 17);
assert.equal(MATERIA_CATALOG.filter((m) => m.isMaster).length, 3);
assert.equal(ENEMY_SKILLS.length, 24, `Expected 24 Enemy Skills, got ${ENEMY_SKILLS.length}`);
assert.equal(ENEMY_SKILL_COPIES.length, 4);
assert.equal(MATERIA_SYNERGY_COMBOS.length, 10);
assert.equal(MATERIA_OVERFLOW_WARNINGS.length, 4);

assert.equal(PARTY_CHARACTERS.length, 9, `Expected 9 Heroes, got ${PARTY_CHARACTERS.length}`);
const allLimits = PARTY_CHARACTERS.flatMap((c) => c.limitBreaks);
assert.equal(allLimits.length, 55, `Expected 55 Limit Breaks, got ${allLimits.length}`);
assert.equal(
  PARTY_CHARACTERS.filter((c) => Boolean(c.ultimateWeapon?.checkId)).length,
  9,
  'Expected 9 Ultimate Weapons',
);
assert.equal(BARRET_DATE_ROUTE.length, 27, `Expected 27 Date choices, got ${BARRET_DATE_ROUTE.length}`);
assert.deepEqual(DATE_STARTING_SCORES, { aeris: 50, tifa: 30, yuffie: 10, barret: 0 });

assert.equal(ACHIEVEMENTS.length, 32, `Expected 32 Modern Trophies, got ${ACHIEVEMENTS.length}`);
assert.equal(
  ACHIEVEMENTS.filter((a) => !a.psOnly).length,
  31,
  'Expected 31 Xbox/Steam 2026 achievements',
);
assert.equal(
  ACHIEVEMENTS.reduce((sum, a) => sum + (a.xboxGamerscore ?? 0), 0),
  1000,
  'Modern Xbox Gamerscore must sum to EXACTLY 1,000G',
);
assert.equal(
  LEGACY_STEAM_2013_ACHIEVEMENTS.length,
  36,
  `Expected 36 Legacy Steam 2013 achievements, got ${LEGACY_STEAM_2013_ACHIEVEMENTS.length}`,
);
assert.equal(EDITION_DELTAS.length, 6, `Expected 6 Edition Deltas, got ${EDITION_DELTAS.length}`);

assert.equal(CHOCOBO_BREED_STEPS.length, 6);
assert.equal(FORT_CONDOR_BATTLES.filter((b) => b.playable).length, 15);
assert.equal(TURTLES_PARADISE_FLYERS.length, 6, `Expected 6 Flyers, got ${TURTLES_PARADISE_FLYERS.length}`);
assert.equal(HUGE_MATERIA_MISSIONS.length, 4, `Expected 4 Huge Materia, got ${HUGE_MATERIA_MISSIONS.length}`);
assert.equal(BATTLE_SQUARE_REWARDS.length, 9);
assert.equal(GELNIKA_SOURCE_MORPHS.length, 6);
assert.equal(ANCIENT_FOREST_STEPS.length, 5);
assert.equal(TOWN_SHOPS.length, 23, `Expected 23 Town Shops, got ${TOWN_SHOPS.length}`);

assert.equal(WALKTHROUGH_STEPS.length, 26, `Expected 26 Walkthrough steps, got ${WALKTHROUGH_STEPS.length}`);
for (let i = 0; i < WALKTHROUGH_STEPS.length; i += 1) {
  assert.equal(WALKTHROUGH_STEPS[i].order, i + 1, `Step order mismatch at index ${i}`);
}

// 2. Canonical 309 Progress IDs: unique, Firestore-safe, labeled
assert.equal(TOTAL_TRACKABLES, 309, `Expected 309 canonical trackables, got ${TOTAL_TRACKABLES}`);
assert.equal(ALL_PROGRESS_IDS.length, 309);
assert.equal(PROGRESS_ID_SET.size, 309);
assert.equal(STORY_IDS.length, 136);
assert.equal(PLATINUM_IDS.length, 245);
assert.equal(TRUE_100_IDS.length, 309);
assert.ok(
  !PROGRESS_ID_SET.has('pickup-eskill-copy-1'),
  'Deduplicated pickup-eskill-copy-1 must not reappear in PROGRESS_ID_SET',
);

for (const id of ALL_PROGRESS_IDS) {
  assert.ok(SAFE_KEY_RE.test(id), `Non-Firestore-safe progress ID: '${id}'`);
  assert.ok(
    typeof PROGRESS_LABEL_BY_ID[id] === 'string' && PROGRESS_LABEL_BY_ID[id].trim().length > 0,
    `Missing progress label for '${id}'`,
  );
}

// 2b. Verify 100% UI Interactive Checkbox Coverage of ALL 309 canonical IDs
const uiCheckboxCoveredIds = new Set([
  ...WALKTHROUGH_STEPS.map((s) => s.checkId),
  ...WALKTHROUGH_STEPS.flatMap((s) => s.pickups.map((p) => p.id)),
  ...MATERIA_CATALOG.map((m) => m.checkId),
  ...ENEMY_SKILLS.map((e) => e.checkId),
  ...PARTY_CHARACTERS.map((c) => c.checkId),
  ...PARTY_CHARACTERS.flatMap((c) => c.limitBreaks.map((l) => l.checkId)),
  ...PARTY_CHARACTERS.map((c) => c.ultimateWeapon.checkId),
  ...CHOCOBO_BREED_STEPS.map((s) => s.checkId),
  ...FORT_CONDOR_BATTLES.filter((b) => b.playable && b.checkId).map((b) => b.checkId),
  ...HUGE_MATERIA_MISSIONS.map((h) => h.checkId),
  ...TURTLES_PARADISE_FLYERS.map((f) => f.checkId),
  ...ACHIEVEMENTS.map((a) => a.checkId),
]);
for (const id of ALL_PROGRESS_IDS) {
  assert.ok(
    uiCheckboxCoveredIds.has(id),
    `Canonical progress ID '${id}' has no interactive UI checkbox source!`,
  );
}
assert.equal(uiCheckboxCoveredIds.size, 309, 'UI checkbox coverage set must match exact 309 canonical IDs');

// 3. Enemies (277) & ENEMIES_META 1:1 Parity
assert.equal(ENEMIES_ENCYCLOPEDIA.length, 277, `Expected 277 Enemies, got ${ENEMIES_ENCYCLOPEDIA.length}`);
assert.equal(ENEMY_ID_MAP.size, 277, 'Duplicate Enemy ID detected');
assert.equal(ENEMIES_META.totalEntries, ENEMIES_ENCYCLOPEDIA.length);
assert.equal(
  ENEMIES_META.normalCount,
  ENEMIES_ENCYCLOPEDIA.filter((e) => e.category === 'normal').length,
);
assert.equal(
  ENEMIES_META.bossCount,
  ENEMIES_ENCYCLOPEDIA.filter((e) => e.category === 'boss').length,
);
assert.equal(
  ENEMIES_META.superbossCount,
  ENEMIES_ENCYCLOPEDIA.filter((e) => e.category === 'superboss').length,
);
assert.equal(
  ENEMIES_META.enemySkillLearnerCount,
  ENEMIES_ENCYCLOPEDIA.filter((e) => e.enemySkills && e.enemySkills.length > 0).length,
);
assert.equal(
  ENEMIES_META.missableStealCount,
  ENEMIES_ENCYCLOPEDIA.filter(
    (e) =>
      Boolean(e.steal) &&
      (e.recovery === 'permanent-missable' || e.recovery === 'conditional-missable') &&
      Boolean(e.missableNote && /steal/i.test(e.missableNote)),
  ).length,
);
assert.equal(
  ENEMIES_META.sourceMorphCount,
  ENEMIES_ENCYCLOPEDIA.filter((e) => Boolean(e.morph && /source/i.test(e.morph))).length,
);

// 3b. Walkthrough linkedEnemyIds & linkedAchievementIds Referential Integrity
const achievementIdSet = new Set(ACHIEVEMENTS.map((a) => a.id));
const uniqueWalkthroughEnemyIds = new Set();
for (const step of WALKTHROUGH_STEPS) {
  const seenInStep = new Set();
  for (const eid of step.linkedEnemyIds ?? []) {
    assert.ok(
      ENEMY_ID_MAP.has(eid),
      `Walkthrough ${step.id} references unknown enemyId '${eid}' in linkedEnemyIds`,
    );
    assert.ok(
      !seenInStep.has(eid),
      `Walkthrough ${step.id} lists duplicate enemyId '${eid}' in linkedEnemyIds`,
    );
    seenInStep.add(eid);
    uniqueWalkthroughEnemyIds.add(eid);
  }
  for (const aid of step.linkedAchievementIds ?? []) {
    assert.ok(
      achievementIdSet.has(aid),
      `Walkthrough ${step.id} references unknown achievementId '${aid}' in linkedAchievementIds`,
    );
  }
}
assert.equal(
  uniqueWalkthroughEnemyIds.size,
  ENEMIES_ENCYCLOPEDIA.length,
  `Expected 100% of ENEMIES_ENCYCLOPEDIA (${ENEMIES_ENCYCLOPEDIA.length}) linked across WALKTHROUGH_STEPS, got ${uniqueWalkthroughEnemyIds.size}`,
);

// 4. Items (342), ITEMS_META 1:1 Parity & 221 item.enemyIds Referential Integrity
assert.equal(ITEMS_ENCYCLOPEDIA.length, 342, `Expected 342 Items, got ${ITEMS_ENCYCLOPEDIA.length}`);
assert.equal(ITEM_ID_MAP.size, 342, 'Duplicate Item ID detected');
assert.equal(ITEMS_META.totalEntries, ITEMS_ENCYCLOPEDIA.length);
assert.equal(
  ITEMS_META.weaponsCount,
  ITEMS_ENCYCLOPEDIA.filter((i) => i.category === 'weapon').length,
);
assert.equal(
  ITEMS_META.armorsCount,
  ITEMS_ENCYCLOPEDIA.filter((i) => i.category === 'armor').length,
);
assert.equal(
  ITEMS_META.accessoriesCount,
  ITEMS_ENCYCLOPEDIA.filter((i) => i.category === 'accessory').length,
);
assert.equal(
  ITEMS_META.consumablesCount,
  ITEMS_ENCYCLOPEDIA.filter((i) => i.category === 'consumable').length,
);
assert.equal(
  ITEMS_META.keyItemsCount,
  ITEMS_ENCYCLOPEDIA.filter((i) => i.category === 'key-item').length,
);
assert.equal(
  ITEMS_META.missableCount,
  ITEMS_ENCYCLOPEDIA.filter(
    (i) => i.recovery === 'permanent-missable' || i.recovery === 'conditional-missable',
  ).length,
);

let totalItemEnemyLinks = 0;
for (const item of ITEMS_ENCYCLOPEDIA) {
  assert.ok(SAFE_KEY_RE.test(item.id), `Invalid item id: ${item.id}`);
  if (item.checkId) {
    assert.ok(
      PROGRESS_ID_SET.has(item.checkId),
      `Item ${item.id} references unknown checkId '${item.checkId}'`,
    );
  }
  for (const eid of item.enemyIds ?? []) {
    totalItemEnemyLinks += 1;
    assert.ok(
      ENEMY_ID_MAP.has(eid),
      `Item '${item.id}' references unknown enemyId '${eid}'`,
    );
  }
}
assert.equal(
  totalItemEnemyLinks,
  221,
  `Expected 221 item.enemyIds links, got ${totalItemEnemyLinks}`,
);

// 5. Glued Strings Audit across Items, Enemies, Materia, Enemy Skills & Walkthrough
const GLUED_TOKEN_RE = /Bonuses|[a-z]\.[A-Z]{2,4}\s*\+|\s{2,}/;
const checkGlued = (label, text) => {
  if (!text) return;
  assert.ok(!GLUED_TOKEN_RE.test(text), `Glued or malformed whitespace string in ${label}: '${text}'`);
};

for (const item of ITEMS_ENCYCLOPEDIA) {
  checkGlued(`item ${item.id}.stats`, item.stats);
  checkGlued(`item ${item.id}.effect`, item.effect);
  checkGlued(`item ${item.id}.sources`, item.sources);
}
for (const enemy of ENEMIES_ENCYCLOPEDIA) {
  checkGlued(`enemy ${enemy.id}.name`, enemy.name);
  checkGlued(`enemy ${enemy.id}.region`, enemy.region);
  for (const loc of enemy.locations) checkGlued(`enemy ${enemy.id}.locations`, loc);
}
for (const mat of MATERIA_CATALOG) {
  checkGlued(`materia ${mat.id}.statMods`, mat.statMods);
  checkGlued(`materia ${mat.id}.acquisition`, mat.acquisition);
}
for (const es of ENEMY_SKILLS) {
  checkGlued(`eskill ${es.id}.effect`, es.effect);
  checkGlued(`eskill ${es.id}.location`, es.location);
}

// 6. Strict ZERO inline `style=` or `.style.` across ALL of `src/` and `index.html`
const filesToScan = [
  path.join(root, 'index.html'),
  ...walkFiles(path.join(root, 'src'), ['.ts', '.tsx', '.css']),
];
for (const filePath of filesToScan) {
  const raw = fs.readFileSync(filePath, 'utf8');
  // Strip block and line comments so explanatory CSS/TS comments do not false-positive
  const content = raw
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1');
  const rel = path.relative(root, filePath);
  assert.ok(!/\bstyle\s*=/i.test(content), `CSP violation: inline style= found in ${rel}`);
  assert.ok(!/\.style\./.test(content), `CSP violation: .style. mutation found in ${rel}`);
}

// 7. When `dist/index.html` exists, verify ZERO cold-load preloads for firebase, encyclopedias, or latin-ext fonts!
const distHtmlPath = path.join(root, 'dist', 'index.html');
if (fs.existsSync(distHtmlPath)) {
  const html = fs.readFileSync(distHtmlPath, 'utf8');
  assert.ok(
    !/rel="modulepreload"[^>]*firebase/i.test(html) &&
      !/<script[^>]*firebase/i.test(html),
    'Cold-load violation: dist/index.html preloads or loads firebase chunk!',
  );
  assert.ok(
    !/encyclopedia-enemies/i.test(html),
    'Cold-load violation: dist/index.html references encyclopedia-enemies chunk!',
  );
  assert.ok(
    !/encyclopedia-items/i.test(html),
    'Cold-load violation: dist/index.html references encyclopedia-items chunk!',
  );
  assert.ok(
    !/combat-mechanics/i.test(html),
    'Cold-load violation: dist/index.html references combat-mechanics chunk!',
  );
  assert.ok(
    !/latin-ext/i.test(html),
    'Cold-load violation: dist/index.html preloads latin-ext font!',
  );

  // 7b. Parse the actual built entry script(s) referenced by dist/index.html and verify
  //     ZERO static ES imports of firebase, encyclopedia-items, or encyclopedia-enemies!
  const entryScriptMatches = Array.from(
    html.matchAll(/<script[^>]*type="module"[^>]*src="([^"]+)"[^>]*>/gi),
  );
  assert.ok(
    entryScriptMatches.length > 0,
    'Expected at least one module entry <script> in dist/index.html',
  );
  for (const match of entryScriptMatches) {
    const rawSrc = match[1];
    const assetRel = rawSrc.replace(/^.*\/(assets\/[^/?#]+)$/, '$1').replace(/^\.\//, '');
    const entryPath = path.join(root, 'dist', assetRel);
    assert.ok(
      fs.existsSync(entryPath),
      `Built entry script referenced by dist/index.html not found: ${entryPath}`,
    );
    const entryCode = fs.readFileSync(entryPath, 'utf8');
    for (const forbiddenChunk of [
      'firebase',
      'encyclopedia-items',
      'encyclopedia-enemies',
      'combat-mechanics',
      'CombatMechanicsView',
    ]) {
      const staticImportRe = new RegExp(
        `\\bimport\\s*(?:(?:\\{[^}]*\\}|\\*\\s+as\\s+[\\w$]+|[\\w$]+(?:\\s*,\\s*(?:\\{[^}]*\\}|\\*\\s+as\\s+[\\w$]+))?)\\s*from\\s*)?['"][^'"]*${forbiddenChunk}[^'"]*['"]`,
        'i',
      );
      assert.ok(
        !staticImportRe.test(entryCode),
        `Cold-load bundle violation: ${assetRel} statically imports '${forbiddenChunk}'!`,
      );
    }
  }
}

// 8. Combat & Mechanics Reference Parity & Glued-String Guard (309 Canonical IDs untouched)
const {
  COMBAT_MECHANICS_ANCHOR_IDS,
  WEAPON_RANGE_ROWS,
  LIMIT_UNLOCK_TABLE,
  ADDED_EFFECT_COMBOS,
  GELNIKA_ROOM_SPAWNS,
  CHOCOBO_GREENS_TABLE,
} = mechMod;
const { COMBAT_MECHANICS_SEARCH_SUMMARIES } = mechMetaMod;

assert.equal(WEAPON_RANGE_ROWS.length, 9, 'Expected 9 heroes in WEAPON_RANGE_ROWS');
assert.equal(LIMIT_UNLOCK_TABLE.length, 9, 'Expected 9 heroes in LIMIT_UNLOCK_TABLE');
assert.equal(ADDED_EFFECT_COMBOS.length, 10, 'Expected 10 Added Effect combos');
assert.equal(GELNIKA_ROOM_SPAWNS.length, 4, 'Expected 4 Sunken Gelnika rooms');
assert.equal(CHOCOBO_GREENS_TABLE.length, 8, 'Expected 8 Chocobo Greens');
assert.deepEqual(
  [...new Set(COMBAT_MECHANICS_SEARCH_SUMMARIES.map((m) => m.targetId))].sort(),
  [...COMBAT_MECHANICS_ANCHOR_IDS].sort(),
  'combatMechanicsMeta targetIds must match COMBAT_MECHANICS_ANCHOR_IDS 1:1',
);
for (const meta of COMBAT_MECHANICS_SEARCH_SUMMARIES) {
  checkGlued(`mechanicsMeta ${meta.id}.title`, meta.title);
  checkGlued(`mechanicsMeta ${meta.id}.subtitle`, meta.subtitle);
}

console.log(
  `[audit:data] PASS — 83 Materia, 24 E.Skills, 9 Heroes, 55 Limits, 9 Ultimates, 27 Date choices, 32 Modern Trophies (1,000G), 36 Legacy Steam, 6 Flyers, 4 Huge Materia, 23 Shops, ${ENEMIES_ENCYCLOPEDIA.length} Enemies (${uniqueWalkthroughEnemyIds.size} linked across 26 Stops), ${ITEMS_ENCYCLOPEDIA.length} Items (${totalItemEnemyLinks} enemy links), 26 Stops, 309 Canonical IDs, plus lazy Combat & Mechanics Reference (${COMBAT_MECHANICS_ANCHOR_IDS.length} anchors), 0 glued strings, 0 inline styles.`,
);
