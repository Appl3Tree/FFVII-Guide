import { registerExtraSearchDocuments } from './search';

let catalogLoadPromise: Promise<void> | null = null;

/**
 * Lazily loads the 208-entry Enemy Encyclopedia and 260-entry Item Encyclopedia
 * on demand (e.g. when typing a non-empty query in CommandPalette) and merges
 * both catalogs into the global search index with ZERO cold-load bytes.
 *
 * Uses Promise.allSettled so whichever chunk succeeds is still registered; if
 * either dynamic import rejects, the cached promise is cleared so retries work cleanly.
 */
export function ensureSearchCatalogsLoaded(): Promise<void> {
  if (!catalogLoadPromise) {
    const pending = Promise.allSettled([
      import('../data/enemiesEncyclopedia'),
      import('../data/itemsEncyclopedia'),
    ]).then(([enemiesResult, itemsResult]) => {
      if (enemiesResult.status === 'fulfilled') {
        enemiesResult.value.registerEnemySearchDocuments(
          registerExtraSearchDocuments,
        );
      }
      if (itemsResult.status === 'fulfilled') {
        itemsResult.value.registerItemSearchDocuments(
          registerExtraSearchDocuments,
        );
      }
      if (
        enemiesResult.status === 'rejected' ||
        itemsResult.status === 'rejected'
      ) {
        if (catalogLoadPromise === pending) {
          catalogLoadPromise = null;
        }
        throw new Error('Failed to load one or more search encyclopedia catalogs.');
      }
    });
    catalogLoadPromise = pending;
  }
  return catalogLoadPromise;
}
