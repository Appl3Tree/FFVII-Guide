/**
 * Cold-load-safe static metadata for the Final Fantasy VII (1997) Items & Equipment Encyclopedia.
 * NEVER imports `itemsEncyclopedia.ts` so the heavy lazy chunk stays 0 B on initial load.
 */
export interface ItemsMeta {
  readonly totalEntries: number;
  readonly weaponsCount: number;
  readonly armorsCount: number;
  readonly accessoriesCount: number;
  readonly consumablesCount: number;
  readonly keyItemsCount: number;
  readonly missableCount: number;
}

export const ITEMS_META: ItemsMeta = {
  totalEntries: 342,
  weaponsCount: 127,
  armorsCount: 32,
  accessoriesCount: 32,
  consumablesCount: 100,
  keyItemsCount: 51,
  missableCount: 69,
};
