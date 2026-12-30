import type { EnemyEncyclopediaEntry } from '../types/guide';

/**
 * Cold-load-safe static metadata for the Final Fantasy VII (1997) Enemy Encyclopedia.
 * NEVER imports `enemiesEncyclopedia.ts` so the heavy lazy chunk stays 0 B on initial load.
 */
export interface EnemiesMeta {
  readonly totalEntries: number;
  readonly normalCount: number;
  readonly bossCount: number;
  readonly superbossCount: number;
  readonly enemySkillLearnerCount: number;
  readonly missableStealCount: number;
  readonly sourceMorphCount: number;
  readonly noInGameBestiaryNote: string;
}

export const ENEMIES_META: EnemiesMeta = {
  totalEntries: 208,
  normalCount: 157,
  bossCount: 48,
  superbossCount: 3,
  enemySkillLearnerCount: 40,
  missableStealCount: 18,
  sourceMorphCount: 15,
  noInGameBestiaryNote:
    'Final Fantasy VII (1997) has no in-game numbered Bestiary. Entries are organized chronologically by Disc, story region, and encounter category rather than fabricated Bestiary numbers.',
};

/**
 * Canonical predicate matching `ENEMIES_META.missableStealCount` (excludes enemies whose
 * missable flag is solely for a drop or Enemy Skill rather than their Steal slot).
 */
export function isMissableStealEnemy(
  enemy: Pick<EnemyEncyclopediaEntry, 'steal' | 'recovery' | 'missableNote'>,
): boolean {
  return (
    Boolean(enemy.steal) &&
    (enemy.recovery === 'permanent-missable' || enemy.recovery === 'conditional-missable') &&
    Boolean(enemy.missableNote && /\bsteal\b/i.test(enemy.missableNote))
  );
}
