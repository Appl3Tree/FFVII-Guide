import { describe, expect, it } from 'vitest';
import { searchDocuments } from '../src/lib/search';
import { ensureSearchCatalogsLoaded } from '../src/lib/searchCatalogLoader';

describe('Fresh-session global Command Palette catalog search', () => {
  it('keeps heavy encyclopedias unloaded initially, then resolves Fourth Bracelet and full enemy/item catalogs once ensureSearchCatalogsLoaded resolves', async () => {
    // Cold-load check: Fourth Bracelet is not in the curated cold-load subset
    const beforeHits = searchDocuments('Fourth Bracelet', true, 24);
    expect(beforeHits.some((doc) => doc.targetId === 'item-fourth-bracelet')).toBe(
      false,
    );

    // Single cached promise on concurrent / repeat invocations
    const p1 = ensureSearchCatalogsLoaded();
    const p2 = ensureSearchCatalogsLoaded();
    expect(p1).toBe(p2);
    await p1;

    // Item catalog hit
    const itemHits = searchDocuments('Fourth Bracelet', true, 24);
    const fourthBracelet = itemHits.find(
      (doc) => doc.targetId === 'item-fourth-bracelet',
    );
    expect(fourthBracelet).toBeDefined();
    expect(fourthBracelet?.kind).toBe('item');
    expect(fourthBracelet?.view).toBe('sidequests');
    expect(fourthBracelet?.subTab).toBe('items');

    // Enemy catalog hit (non-curated normal enemy)
    const enemyHits = searchDocuments('Crazy Saw', true, 24);
    const crazySaw = enemyHits.find((doc) => doc.targetId === 'enemy-crazy-saw');
    expect(crazySaw).toBeDefined();
    expect(crazySaw?.kind).toBe('enemy');
    expect(crazySaw?.view).toBe('enemies');

    // Idempotent repeat call must not duplicate registered documents
    await ensureSearchCatalogsLoaded();
    const repeatHits = searchDocuments('Fourth Bracelet', true, 24).filter(
      (doc) => doc.targetId === 'item-fourth-bracelet',
    );
    expect(repeatHits).toHaveLength(1);

    // Spoiler-safe invariant still strictly holds after full 468-entry indexing
    expect(searchDocuments('Safer·Sephiroth', true, 24)).toHaveLength(0);
    expect(searchDocuments('Super Nova', true, 24)).toHaveLength(0);
    expect(searchDocuments('Zack', true, 24)).toHaveLength(0);
  });
});
