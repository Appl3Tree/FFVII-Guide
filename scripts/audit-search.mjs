import assert from 'node:assert/strict';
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

// Bundle search + lazy encyclopedias together in a single esbuild entry so
// registerExtraSearchDocuments mutates the exact shared search registry instance!
async function loadSearchRuntime() {
  const entrySource = `
    export { SEARCH_DOCUMENTS, searchDocuments, registerExtraSearchDocuments } from './src/lib/search.ts';
    export { WALKTHROUGH_STEPS } from './src/data/walkthrough.ts';
    export { ENEMIES_ENCYCLOPEDIA, registerEnemySearchDocuments } from './src/data/enemiesEncyclopedia.ts';
    export { ITEMS_ENCYCLOPEDIA, registerItemSearchDocuments } from './src/data/itemsEncyclopedia.ts';
  `;
  const result = await esbuild.build({
    stdin: {
      contents: entrySource,
      resolveDir: root,
      loader: 'ts',
    },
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

const {
  SEARCH_DOCUMENTS,
  searchDocuments,
  registerExtraSearchDocuments,
  WALKTHROUGH_STEPS,
  ENEMIES_ENCYCLOPEDIA,
  ITEMS_ENCYCLOPEDIA,
  registerEnemySearchDocuments,
  registerItemSearchDocuments,
} = await loadSearchRuntime();

// Invoke pure leaf-chunk registrars via callback (zero static import of search.ts in encyclopedias!)
registerEnemySearchDocuments(registerExtraSearchDocuments);
registerItemSearchDocuments(registerExtraSearchDocuments);

// Also verify standalone cold-load search works cleanly without encyclopedias
const coldSearch = await loadTsModule('src/lib/search.ts');
assert.ok(
  coldSearch.SEARCH_DOCUMENTS.length >= 400,
  `Expected >= 400 cold-load search docs, got ${coldSearch.SEARCH_DOCUMENTS.length}`,
);

// 1. ALL 11 SearchDocument kinds populated & zero duplicate IDs
const kinds = new Set(SEARCH_DOCUMENTS.map((d) => d.kind));
assert.deepEqual(
  [...kinds].sort(),
  [
    'achievement',
    'character',
    'enemy',
    'enemy-skill',
    'item',
    'limit',
    'materia',
    'mechanics',
    'shop',
    'sidequest',
    'walkthrough',
  ],
  'SEARCH_DOCUMENTS must span ALL 11 SearchDocument kinds',
);

const seenIds = new Set();
for (const doc of SEARCH_DOCUMENTS) {
  assert.ok(doc.id && !seenIds.has(doc.id), `Duplicate or empty search doc id: ${doc.id}`);
  seenIds.add(doc.id);
  assert.ok(doc.title.trim().length > 0, `Empty title on ${doc.id}`);
  assert.ok(doc.subtitle.trim().length > 0, `Empty subtitle on ${doc.id}`);
  assert.ok(doc.keywords.trim().length > 0, `Empty keywords on ${doc.id}`);
}

// 2. ZERO Spoiler Leaks across Protected Terms when spoilerSafe === true
const PROTECTED_SPOILER_TERMS = [
  'Aeris dies',
  'killed by Sephiroth',
  'Safer·Sephiroth',
  'Bizarro·Sephiroth',
  'Jenova·SYNTHESIS',
  'Super Nova',
  'Pale Horse',
  'Zack',
  'Reeve',
  'never in SOLDIER',
];

function assertNoProtectedTerms(sourceLabel, text) {
  for (const term of PROTECTED_SPOILER_TERMS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i');
    assert.ok(
      !re.test(text),
      `SPOILER LEAK in ${sourceLabel}: found protected term '${term}'`,
    );
  }
}

for (const doc of SEARCH_DOCUMENTS) {
  assertNoProtectedTerms(`core search doc '${doc.id}'`, `${doc.title} ${doc.subtitle} ${doc.keywords}`);
}

for (const step of WALKTHROUGH_STEPS) {
  const safeProse = [
    step.discTitle,
    step.chapter,
    step.title,
    step.location,
    step.summary,
    step.editionNote ?? '',
    ...step.directions,
    ...step.pickups.map((p) => `${p.label} ${p.location} ${p.note ?? ''}`),
    ...(step.bosses ?? []).map((b) => `${b.name} ${b.tactics} ${b.missableWarning ?? ''}`),
    step.gate ? `${step.gate.title} ${step.gate.warning}` : '',
  ].join(' ');
  assertNoProtectedTerms(`walkthrough safe prose '${step.id}'`, safeProse);
}

for (const enemy of ENEMIES_ENCYCLOPEDIA) {
  const safeName = enemy.spoilerSafeName ?? enemy.name;
  const safeTactics = enemy.spoilerSafeTactics ?? enemy.tactics ?? '';
  assertNoProtectedTerms(`enemy safe name '${enemy.id}'`, safeName);
  assertNoProtectedTerms(`enemy safe tactics '${enemy.id}'`, safeTactics);
}

for (const item of ITEMS_ENCYCLOPEDIA) {
  assertNoProtectedTerms(`item safe name '${item.id}'`, item.name);
}

// 3. Protected Spoiler Queries MUST Return 0 Hits in spoilerSafe=true!
for (const secretQuery of PROTECTED_SPOILER_TERMS) {
  const safeHits = searchDocuments(secretQuery, true, 50);
  assert.equal(
    safeHits.length,
    0,
    `Expected 0 results for protected query '${secretQuery}' when spoilerSafe=true, got ${safeHits.length} (${safeHits[0]?.id ?? ''})`,
  );
}

// And spoilerSafe=false MUST reveal full final boss & plot titles!
const saferHitsOff = searchDocuments('Safer·Sephiroth', false, 20);
assert.ok(
  saferHitsOff.some(
    (d) => d.targetId === 'enemy-final-phase-3' && d.title === 'Safer·Sephiroth',
  ),
  'Expected Safer·Sephiroth (enemy-final-phase-3) to appear when spoilerSafe=false',
);
const bizarroHitsOff = searchDocuments('Bizarro·Sephiroth', false, 20);
assert.ok(
  bizarroHitsOff.some(
    (d) => d.targetId === 'enemy-final-phase-2' && d.title === 'Bizarro·Sephiroth',
  ),
  'Expected Bizarro·Sephiroth (enemy-final-phase-2) to appear when spoilerSafe=false',
);
const jenovaHitsOff = searchDocuments('Jenova·SYNTHESIS', false, 20);
assert.ok(
  jenovaHitsOff.some(
    (d) => d.targetId === 'enemy-final-phase-1' && d.title === 'Jenova·SYNTHESIS',
  ),
  'Expected Jenova·SYNTHESIS (enemy-final-phase-1) to appear when spoilerSafe=false',
);
const superNovaHitsOff = searchDocuments('Super Nova', false, 20);
assert.ok(
  superNovaHitsOff.some((d) => d.targetId === 'enemy-final-phase-3'),
  'Expected Super Nova to match enemy-final-phase-3 when spoilerSafe=false',
);
const zackHitsOff = searchDocuments('Zack', false, 20);
assert.ok(zackHitsOff.length > 0, 'Expected Zack to match when spoilerSafe=false');
const reeveHitsOff = searchDocuments('Reeve', false, 20);
assert.ok(reeveHitsOff.length > 0, 'Expected Reeve to match when spoilerSafe=false');

// Verify safe title vs spoiler title swap on Final Boss (and safe doc omits spoilerTitle!)
const safeFinalBoss = searchDocuments('Final Boss Planet Core', true, 20).find(
  (d) => d.targetId === 'enemy-final-phase-3',
);
assert.ok(
  safeFinalBoss &&
    safeFinalBoss.title === 'Final Boss (Planet Core)' &&
    safeFinalBoss.spoilerTitle === undefined,
  'Expected Final Boss (Planet Core) without spoilerTitle payload in spoilerSafe=true',
);

// 4. Empty & Whitespace Queries Return Curated Quick Jumps
const quickJumps = searchDocuments('', true, 24);
assert.equal(quickJumps.length, 24);
assert.deepEqual(searchDocuments('   ', true, 24), quickJumps);
assert.equal(searchDocuments('', true, 6).length, 6);

// 5. High-Recall 44 Player Queries across Cold-Load + Lazy-Registered Search Docs (spoilerSafe=true)
const PLAYER_QUERIES = [
  ['Knights of the Round', 'mat-knights-of-the-round'],
  ['Bahamut ZERO', 'mat-bahamut-zero'],
  ['Master Magic', 'mat-master-magic'],
  ['Master Command', 'mat-master-command'],
  ['Master Summon', 'mat-master-summon'],
  ['Final Attack', 'mat-final-attack'],
  ['W-Item', 'mat-w-item'],
  ['W-Summon', 'mat-w-summon'],
  ['Underwater', 'mat-underwater'],
  ['Morph', 'mat-morph'],
  ['Added Effect', 'mat-added-effect'],
  ['Kujata', 'mat-kujata'],
  ['Pandora', 'eskill-pandoras-box'],
  ['Trine', 'eskill-trine'],
  ['Big Guard', 'eskill-big-guard'],
  ['Beta', 'eskill-beta'],
  ['White Wind', 'eskill-white-wind'],
  ['Shadow Flare', 'eskill-shadow-flare'],
  ['Chocobuckle', 'eskill-chocobuckle'],
  ['Omnislash', 'limit-omnislash'],
  ['Great Gospel', 'limit-great-gospel'],
  ['Missing Score', 'uwpn-missing-score'],
  ['HP Shout', 'uwpn-hp-shout'],
  ['Conformer', 'uwpn-conformer'],
  ['Death Penalty', 'uwpn-death-penalty'],
  ['Venus Gospel', 'uwpn-venus-gospel'],
  ['Best Bromance', 'ach-best-bromance'],
  ['Barret Date', 'date-route'],
  ['Gold Chocobo', 'chocobo-step-6'],
  ['Carob Nut', 'chocobo-step-3'],
  ['Zeio Nut', 'chocobo-step-6'],
  ['Rocket Town Huge Materia', 'huge-rocket'],
  ['Turtle Paradise Flyer 2', 'flyer-2'],
  ['Gelnika Source', 'gelnika-sources'],
  ['Ancient Forest', 'aforest-1'],
  ['Emerald Weapon', 'enemy-emerald-weapon'],
  ['Ruby Weapon', 'enemy-ruby-weapon'],
  ['Ultimate Weapon', 'enemy-ultimate-weapon'],
  ['Diamond Weapon', 'enemy-diamond-weapon'],
  ['Magic Pot', 'enemy-magic-pot'],
  ['Ghost Ship', 'enemy-ghost-ship'],
  ['Vagyrisk Claw', 'item-vagyrisk-claw'],
  ['Ziedrich', 'item-ziedrich'],
  ['Apocalypse', 'item-apocalypse'],
  ['Iron Bangle', 'item-iron-bangle'],
  ['Gaia Guardian', 'ach-gaias-guardian'],
  ['Sadness', 'mood-sadness'],
  ['Fury', 'mood-fury'],
  ['All Lucky 7s', 'rule-lucky-7s'],
  ['Magic Defense bug', 'rule-mdef-bug'],
  ['Hero Drink stacking', 'rule-hero-drink'],
  ['Ribbon', 'ribbon-protection'],
  ['Added Effect', 'added-effect-combos'],
  ['W-Item duplication', 'w-item-duplication'],
  ['Sylkis Greens', 'chocobo-greens-table'],
  ['Teioh', 'chocobo-racing-teioh'],
  ['God’s Hand Deathblow', 'rule-crit-deathblow'],
];

for (const [query, expectedTargetId] of PLAYER_QUERIES) {
  const hits = searchDocuments(query, true, 30);
  assert.ok(
    hits.some((h) => h.targetId === expectedTargetId),
    `Player query '${query}' (spoilerSafe=true) failed to recall targetId '${expectedTargetId}' (got: ${hits.slice(0, 5).map((h) => h.targetId).join(', ')})`,
  );
}

console.log(
  `[audit:search] PASS — ${SEARCH_DOCUMENTS.length} core + lazy enemy/item search docs verified, 0 spoiler leaks across ${PROTECTED_SPOILER_TERMS.length} protected terms, ${PLAYER_QUERIES.length} player queries recalled.`,
);
