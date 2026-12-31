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
  totalEntries: 277,
  normalCount: 226,
  bossCount: 48,
  superbossCount: 3,
  enemySkillLearnerCount: 40,
  missableStealCount: 19,
  sourceMorphCount: 15,
  noInGameBestiaryNote:
    'The original Final Fantasy VII doesn’t have a numbered bestiary. Use the disc and area to find the enemies you’re facing.',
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
