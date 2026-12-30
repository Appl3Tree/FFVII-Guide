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

const [wtMod, progMod] = await Promise.all([
  loadTsModule('src/data/walkthrough.ts'),
  loadTsModule('src/data/progressIds.ts'),
]);

const { WALKTHROUGH_STEPS } = wtMod;
const {
  PROGRESS_ID_SET,
  PROGRESS_LABEL_BY_ID,
  STORY_IDS,
  PLATINUM_IDS,
  TRUE_100_IDS,
  evaluateGate,
} = progMod;

const storySet = new Set(STORY_IDS);
const platSet = new Set(PLATINUM_IDS);
const fullSet = new Set(TRUE_100_IDS);

// 1. Validate EXACT 12 Permanent PONR Gates
const gatedSteps = WALKTHROUGH_STEPS.filter((s) => Boolean(s.gate));
const EXPECTED_GATE_IDS = [
  'gate-sector7-pillar',
  'gate-shinra-hq-disc1',
  'gate-junon-parade-cargo',
  'gate-corel-prison-ramuh',
  'gate-gold-saucer-date',
  'gate-temple-ancients',
  'gate-gaeas-cliff',
  'gate-whirlwind-maze',
  'gate-mideel-curse-ring',
  'gate-wutai-and-huge-materia',
  'gate-midgar-raid-disc2',
  'gate-northern-crater-pandora',
];

assert.equal(
  gatedSteps.length,
  EXPECTED_GATE_IDS.length,
  `Expected ${EXPECTED_GATE_IDS.length} PONR gates, got ${gatedSteps.length}`,
);

const gateById = new Map();
for (const step of gatedSteps) {
  const gate = step.gate;
  assert.ok(!gateById.has(gate.id), `Duplicate gate id: ${gate.id}`);
  gateById.set(gate.id, { step, gate });
  assert.equal(gate.isPermanentPonr, true, `Gate ${gate.id} MUST have isPermanentPonr: true`);
  assert.ok(gate.requiredCheckIds.length > 0, `Gate ${gate.id} has empty requiredCheckIds`);
}

for (const expectedId of EXPECTED_GATE_IDS) {
  assert.ok(gateById.has(expectedId), `Missing expected PONR gate '${expectedId}'`);
}

// 2. Every requiredCheckId is registered, labeled, in all 3 playstyles, and enforced strictly by evaluateGate
for (const { step, gate } of gateById.values()) {
  for (const reqId of gate.requiredCheckIds) {
    assert.ok(
      PROGRESS_ID_SET.has(reqId),
      `Gate ${gate.id} (${step.id}) references unregistered checkId '${reqId}'`,
    );
    assert.ok(
      PROGRESS_LABEL_BY_ID[reqId],
      `Gate ${gate.id} checkId '${reqId}' missing label`,
    );
    assert.ok(storySet.has(reqId), `Permanent PONR gate ${gate.id} ID '${reqId}' missing from STORY_IDS`);
    assert.ok(platSet.has(reqId), `Permanent PONR gate ${gate.id} ID '${reqId}' missing from PLATINUM_IDS`);
    assert.ok(fullSet.has(reqId), `Permanent PONR gate ${gate.id} ID '${reqId}' missing from TRUE_100_IDS`);
  }

  for (const mode of ['story', 'platinum', '100%']) {
    const emptyEval = evaluateGate(gate, {}, mode);
    assert.equal(emptyEval.isSafe, false, `Gate ${gate.id} released empty in ${mode} mode`);
    assert.equal(emptyEval.totalScoped, new Set(gate.requiredCheckIds).size);

    for (const missingId of gate.requiredCheckIds) {
      const partial = {};
      for (const id of gate.requiredCheckIds) {
        if (id !== missingId) partial[id] = true;
      }
      const res = evaluateGate(gate, partial, mode);
      assert.equal(
        res.isSafe,
        false,
        `Gate ${gate.id} (${mode}) released while '${missingId}' unchecked`,
      );
      assert.deepEqual(res.remainingIds, [missingId]);
    }

    const allChecked = Object.fromEntries(gate.requiredCheckIds.map((id) => [id, true]));
    assert.equal(evaluateGate(gate, allChecked, mode).isSafe, true);
  }
}

// 3. Zero Pre-Trigger Paradoxes:
//    - No gate requires its own step completion checkId (`step-XX`)
//    - No gate requires any future step's completion or future-only pickup checkId
const earliestPickupOrder = new Map();
for (const step of WALKTHROUGH_STEPS) {
  earliestPickupOrder.set(step.checkId, step.order);
  for (const pickup of step.pickups) {
    if (!earliestPickupOrder.has(pickup.id)) {
      earliestPickupOrder.set(pickup.id, step.order);
    }
  }
}

for (const { step, gate } of gateById.values()) {
  assert.ok(
    !gate.requiredCheckIds.includes(step.checkId),
    `Pre-trigger paradox: Gate ${gate.id} requires its own step completion '${step.checkId}'`,
  );
  for (const reqId of gate.requiredCheckIds) {
    assert.ok(
      !/^step-\d+$/.test(reqId),
      `Pre-trigger paradox: Gate ${gate.id} should guard missable pickups/skills, not step check '${reqId}'`,
    );
    const earliestOrder = earliestPickupOrder.get(reqId);
    if (earliestOrder !== undefined) {
      assert.ok(
        earliestOrder <= step.order,
        `Pre-trigger paradox: Gate ${gate.id} (Stop ${step.order}) requires future check '${reqId}' first introduced on Stop ${earliestOrder}`,
      );
    }
  }
}

// 4. Every Critical Permanent Missable MUST be Guarded Before Its Cutoff!
const REQUIRED_GUARDED_MISSABLES = [
  ['Trine', 'eskill-trine', 'gate-northern-crater-pandora'],
  ["Pandora's Box", 'eskill-pandoras-box', 'gate-northern-crater-pandora'],
  ['Great Gospel', 'limit-great-gospel', 'gate-temple-ancients'],
  ['Missing Score', 'uwpn-missing-score', 'gate-midgar-raid-disc2'],
  ['HP Shout', 'uwpn-hp-shout', 'gate-midgar-raid-disc2'],
  ['Princess Guard', 'uwpn-princess-guard', 'gate-temple-ancients'],
  ['Javelin', 'pickup-javelin', 'gate-gaeas-cliff'],
  ['Flyer #2 (Shinra HQ 1F)', 'flyer-2', 'gate-shinra-hq-disc1'],
  ['Flyer #6 (Wutai)', 'flyer-6', 'gate-wutai-and-huge-materia'],
  ['Ifrit', 'mat-ifrit', 'gate-junon-parade-cargo'],
  ['Ramuh', 'mat-ramuh', 'gate-corel-prison-ramuh'],
  ['Bahamut', 'mat-bahamut', 'gate-temple-ancients'],
  ['Neo Bahamut', 'mat-neo-bahamut', 'gate-whirlwind-maze'],
  ['Phoenix', 'mat-phoenix', 'gate-wutai-and-huge-materia'],
  ['W-Item', 'mat-w-item', 'gate-midgar-raid-disc2'],
  ['Best Bromance (Barret Date)', 'ach-best-bromance', 'gate-gold-saucer-date'],
  ['Consummate Cross-dresser', 'ach-consummate-cross-dresser', 'gate-sector7-pillar'],
  ['Bahamut ZERO', 'mat-bahamut-zero', 'gate-wutai-and-huge-materia'],
];

for (const [name, checkId, expectedGateId] of REQUIRED_GUARDED_MISSABLES) {
  const entry = gateById.get(expectedGateId);
  assert.ok(entry, `Expected gate '${expectedGateId}' for ${name} not found`);
  assert.ok(
    entry.gate.requiredCheckIds.includes(checkId),
    `Permanent missable '${name}' (${checkId}) is NOT guarded by '${expectedGateId}'!`,
  );
}

console.log(
  `[audit:missables] PASS — All ${gatedSteps.length} Permanent PONR gates verified across Story/Platinum/100%, 0 pre-trigger paradoxes, all ${REQUIRED_GUARDED_MISSABLES.length} critical permanent missables guarded.`,
);
