import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { WalkthroughView } from '../src/components/views/WalkthroughView';
import {
  BARRET_DATE_ROUTE,
  DATE_STARTING_SCORES,
} from '../src/data/partyAndDate';
import {
  ALL_PROGRESS_IDS,
  evaluateGate,
  getPlaystyleIds,
  getPlaystyleSummary,
  getProgressLabel,
  PLATINUM_IDS,
  PROGRESS_ID_SET,
  STORY_IDS,
  TOTAL_TRACKABLES,
  TRUE_100_IDS,
} from '../src/data/progressIds';
import { WALKTHROUGH_STEPS } from '../src/data/walkthrough';
import type { StepPonrGate } from '../src/types/guide';

describe('FF7 canonical 309 trackables, evaluateGate, and Barret Date math', () => {
  it('maintains exact canonical trackable totals across Story (136), Platinum (245), and True 100% (309)', () => {
    expect(TOTAL_TRACKABLES).toBe(309);
    expect(ALL_PROGRESS_IDS).toHaveLength(309);
    expect(PROGRESS_ID_SET.size).toBe(309);
    expect(STORY_IDS).toHaveLength(136);
    expect(PLATINUM_IDS).toHaveLength(245);
    expect(TRUE_100_IDS).toHaveLength(309);
    expect(PROGRESS_ID_SET.has('pickup-eskill-copy-1')).toBe(false);
    const shinraGate = WALKTHROUGH_STEPS.find((s) => s.id === 'step-05')?.gate;
    expect(shinraGate?.requiredCheckIds).toContain('mat-enemy-skill');
    expect(shinraGate?.requiredCheckIds).not.toContain('pickup-eskill-copy-1');

    // Strict subset monotonicity: Story ⊂ Platinum ⊂ True 100%
    const platSet = new Set(PLATINUM_IDS);
    const fullSet = new Set(TRUE_100_IDS);
    for (const id of STORY_IDS) {
      expect(platSet.has(id)).toBe(true);
      expect(fullSet.has(id)).toBe(true);
    }
    for (const id of PLATINUM_IDS) {
      expect(fullSet.has(id)).toBe(true);
    }

    // 100% checked reaches exact 100% across all three playstyles
    const allChecked = Object.fromEntries(ALL_PROGRESS_IDS.map((id) => [id, true]));
    for (const mode of ['story', 'platinum', '100%'] as const) {
      const summary = getPlaystyleSummary(allChecked, mode);
      expect(summary.done).toBe(getPlaystyleIds(mode).length);
      expect(summary.percent).toBe(100);
    }

    // Spoiler-safe vs spoiler-revealed label registry
    for (const id of ALL_PROGRESS_IDS) {
      expect(getProgressLabel(id, true).trim().length).toBeGreaterThan(0);
    }
  });

  it('enforces permanent PONR gates across Story, Platinum, and True 100% while scoping optional non-PONR gates by playstyle', () => {
    const midgarRaidStep = WALKTHROUGH_STEPS.find((s) => s.id === 'step-23');
    expect(midgarRaidStep?.gate).toBeDefined();
    const ponrGate = midgarRaidStep!.gate!;

    // Permanent PONR gate requires ALL deduplicated requiredCheckIds even in Story mode
    for (const mode of ['story', 'platinum', '100%'] as const) {
      const empty = evaluateGate(ponrGate, {}, mode);
      expect(empty.isSafe).toBe(false);
      expect(empty.totalScoped).toBe(new Set(ponrGate.requiredCheckIds).size);
      expect(empty.remainingIds).toHaveLength(empty.totalScoped);

      // Missing just uwpn-missing-score blocks advance
      const almostDone = Object.fromEntries(
        ponrGate.requiredCheckIds
          .filter((id) => id !== 'uwpn-missing-score')
          .map((id) => [id, true]),
      );
      const blocked = evaluateGate(ponrGate, almostDone, mode);
      expect(blocked.isSafe).toBe(false);
      expect(blocked.remainingIds).toEqual(['uwpn-missing-score']);

      const allDone = Object.fromEntries(
        ponrGate.requiredCheckIds.map((id) => [id, true]),
      );
      expect(evaluateGate(ponrGate, allDone, mode).isSafe).toBe(true);
    }

    // Non-permanent optional gate scopes out 100%-only IDs in Story mode
    const optionalOnlyId = ALL_PROGRESS_IDS.find(
      (id) => !STORY_IDS.includes(id) && !PLATINUM_IDS.includes(id),
    );
    expect(optionalOnlyId).toBeDefined();

    const softGate: StepPonrGate = {
      id: 'test-soft-gate',
      title: 'Optional Cleanup Check',
      warning: 'Revisitable later.',
      recovery: 'revisitable',
      isPermanentPonr: false,
      requiredCheckIds: ['step-01', optionalOnlyId!, 'step-01'],
    };

    // Deduplicates 'step-01' and filters optionalOnlyId out of Story & Platinum
    const storyEval = evaluateGate(softGate, { 'step-01': true }, 'story');
    expect(storyEval.totalScoped).toBe(1);
    expect(storyEval.isSafe).toBe(true);

    const platEval = evaluateGate(softGate, { 'step-01': true }, 'platinum');
    expect(platEval.totalScoped).toBe(1);
    expect(platEval.isSafe).toBe(true);

    const fullEval = evaluateGate(softGate, { 'step-01': true }, '100%');
    expect(fullEval.totalScoped).toBe(2);
    expect(fullEval.isSafe).toBe(false);
    expect(fullEval.remainingIds).toEqual([optionalOnlyId]);
  });

  it('verifies cumulative Barret Date affection delta continuity and guaranteed winning margin dynamically', () => {
    expect(DATE_STARTING_SCORES).toEqual({
      aeris: 50,
      tifa: 30,
      yuffie: 10,
      barret: 0,
    });
    expect(BARRET_DATE_ROUTE).toHaveLength(27);

    let aeris = DATE_STARTING_SCORES.aeris;
    let tifa = DATE_STARTING_SCORES.tifa;
    let yuffie = DATE_STARTING_SCORES.yuffie;
    let barret = DATE_STARTING_SCORES.barret;

    for (let i = 0; i < BARRET_DATE_ROUTE.length; i += 1) {
      const step = BARRET_DATE_ROUTE[i]!;
      expect(step.order).toBe(i + 1);
      aeris += step.deltas.aeris;
      tifa += step.deltas.tifa;
      yuffie += step.deltas.yuffie;
      barret += step.deltas.barret;

      expect(step.runningTotals).toEqual({ aeris, tifa, yuffie, barret });
    }

    const finalTotals = BARRET_DATE_ROUTE[BARRET_DATE_ROUTE.length - 1]!.runningTotals;
    const highestRival = Math.max(
      finalTotals.aeris,
      finalTotals.tifa,
      finalTotals.yuffie,
    );
    expect(finalTotals.barret).toBeGreaterThan(highestRival);
    expect(finalTotals.barret - highestRival).toBeGreaterThanOrEqual(10);
  });
});

describe('walkthrough unlock order in Focus Mode', () => {
  it('keeps future mechanics off early cards and explains Enemy Skill at Shinra HQ', () => {
    const checked: Record<string, boolean> = {};
    for (const step of WALKTHROUGH_STEPS.slice(0, 5)) {
      const page = renderToStaticMarkup(createElement(WalkthroughView, {
        checked,
        onToggleChecked: () => {},
        playstyle: 'story',
        focusMode: true,
        onToggleFocusMode: () => {},
        spoilerSafe: true,
        onNavigate: () => {},
      }));
      if (step.order < 5) expect(page).not.toMatch(/\bEnemy Skills?\b|\bE\.Skill\b/);
      if (step.order < 4) expect(page).not.toContain('Steal Materia');
      expect(page).not.toMatch(/Ultimate Weapons|Chocobo Breeding|Knights of the Round|Ruby Weapon|Emerald Weapon/);
      if (step.order === 1) {
        expect(page).toMatch(/Magic in battle to cast Ice or Bolt/);
        expect(page).toContain('Limit gauge');
        expect(page).not.toContain('Max AP:');
      }
      if (step.order === 5) {
        expect(page).toContain('Enemy Skill Materia from inside the sample tank');
        expect(page).toContain('E.Skill in combat');
      }
      checked[step.checkId] = true;
    }
  });
});
