import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Compass,
  Flag,
  Package,
  RotateCcw,
  Search,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Trees,
} from 'lucide-react';
import { ITEMS_META } from '../../data/itemsMeta';
import {
  ANCIENT_FOREST_STEPS,
  BATTLE_SQUARE_REWARDS,
  CHOCOBO_BREED_STEPS,
  FORT_CONDOR_BATTLES,
  GELNIKA_SOURCE_MORPHS,
  HUGE_MATERIA_MISSIONS,
  TOWN_SHOPS,
  TURTLES_PARADISE_FLYERS,
} from '../../data/sidequestsAndShops';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import { registerExtraSearchDocuments } from '../../lib/search';
import type {
  DiscEra,
  ItemCategory,
  ItemEncyclopediaEntry,
  NavigationTarget,
  TownShop,
} from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { ChocoboBreedingTreeSchematic } from '../ui/ChocoboBreedingTreeSchematic';
import { RecoveryBadge } from '../ui/RecoveryBadge';

export interface SidequestsAndItemsViewProps {
  checked: Readonly<Record<string, boolean>>;
  onToggleChecked: (id: string, value?: boolean) => void;
  spoilerSafe: boolean;
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  subTab?: string;
  searchQuery?: string;
  navNonce?: number;
}

type ActiveSubTab =
  | 'chocobo'
  | 'condor-huge'
  | 'flyers-gelnika'
  | 'shops'
  | 'items';

const SIDEQUEST_TAB_ORDER: readonly ActiveSubTab[] = [
  'chocobo',
  'condor-huge',
  'flyers-gelnika',
  'shops',
  'items',
];

const PAGE_SIZE = 60;

function normalizeSubTab(raw?: string): ActiveSubTab {
  if (raw === 'fort-condor' || raw === 'huge-materia' || raw === 'condor-huge') {
    return 'condor-huge';
  }
  if (
    raw === 'flyers' ||
    raw === 'battle-square' ||
    raw === 'gelnika' ||
    raw === 'ancient-forest' ||
    raw === 'flyers-gelnika'
  ) {
    return 'flyers-gelnika';
  }
  if (raw === 'shops') return 'shops';
  if (raw === 'items') return 'items';
  return 'chocobo';
}

function formatEnemyChip(enemyId: string): string {
  return enemyId
    .replace(/^enemy-/, '')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function SidequestsAndItemsView({
  checked,
  onToggleChecked,
  spoilerSafe,
  onNavigate,
  targetId,
  subTab,
  searchQuery,
  navNonce,
}: SidequestsAndItemsViewProps) {
  const [activeTab, setActiveTab] = useState<ActiveSubTab>(() =>
    normalizeSubTab(subTab),
  );
  const [shopDisc, setShopDisc] = useState<'all' | DiscEra>('all');
  const [shopKind, setShopKind] = useState<'all' | TownShop['shopKind']>('all');
  const [itemCategory, setItemCategory] = useState<'all' | ItemCategory>('all');
  const [itemMissableOnly, setItemMissableOnly] = useState(false);
  const [query, setQuery] = useState(searchQuery ?? '');
  const [currentPage, setCurrentPage] = useState(1);
  const handledJumpNonceRef = useRef<number | undefined>(undefined);

  // Lazily loaded Items & Gear encyclopedia — NEVER imported statically!
  const [itemsCatalog, setItemsCatalog] = useState<readonly ItemEncyclopediaEntry[] | null>(
    null,
  );
  const [itemsLoading, setItemsLoading] = useState(false);
  const [itemsError, setItemsError] = useState(false);
  const [itemsReloadNonce, setItemsReloadNonce] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Sync deep-link tab & reset filters cleanly
  useEffect(() => {
    if (!subTab && !targetId && !searchQuery) return;
    if (subTab) {
      setActiveTab(normalizeSubTab(subTab));
    } else if (targetId?.startsWith('item-')) {
      setActiveTab('items');
    } else if (targetId?.startsWith('shop-')) {
      setActiveTab('shops');
    } else if (targetId?.startsWith('condor-') || targetId?.startsWith('huge-')) {
      setActiveTab('condor-huge');
    } else if (
      targetId?.startsWith('flyer-') ||
      targetId?.startsWith('bsq-') ||
      targetId?.startsWith('gelnika') ||
      targetId?.startsWith('aforest-')
    ) {
      setActiveTab('flyers-gelnika');
    } else if (targetId?.startsWith('chocobo-')) {
      setActiveTab('chocobo');
    }
    setShopDisc('all');
    setShopKind('all');
    setItemCategory('all');
    setItemMissableOnly(false);
    setQuery(searchQuery ?? '');
    setCurrentPage(1);
  }, [subTab, targetId, searchQuery, navNonce]);

  // Trigger lazy import ONLY when the Items & Gear tab opens
  useEffect(() => {
    if (activeTab !== 'items' || itemsCatalog !== null) return;
    let cancelled = false;
    setItemsLoading(true);
    setItemsError(false);
    void import('../../data/itemsEncyclopedia')
      .then((mod) => {
        mod.registerItemSearchDocuments(registerExtraSearchDocuments);
        if (!cancelled) {
          setItemsCatalog(mod.ITEMS_ENCYCLOPEDIA);
          setItemsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setItemsError(true);
          setItemsLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, itemsCatalog, itemsReloadNonce]);

  function switchTab(next: ActiveSubTab) {
    setActiveTab(next);
    // Clean filter resets on tab switch!
    setShopDisc('all');
    setShopKind('all');
    setItemCategory('all');
    setItemMissableOnly(false);
    setQuery('');
    setCurrentPage(1);
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % SIDEQUEST_TAB_ORDER.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + SIDEQUEST_TAB_ORDER.length) % SIDEQUEST_TAB_ORDER.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = SIDEQUEST_TAB_ORDER.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const target = SIDEQUEST_TAB_ORDER[nextIdx];
    if (target) {
      switchTab(target);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const filteredShops = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOWN_SHOPS.filter((shop) => {
      if (shopDisc !== 'all' && shop.disc !== shopDisc) return false;
      if (shopKind !== 'all' && shop.shopKind !== shopKind) return false;
      if (!q) return true;
      return `${shop.town} ${shop.shopKind} ${shop.cutoffNote ?? ''} ${shop.items.map((i) => `${i.name} ${i.note ?? ''}`).join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [shopDisc, shopKind, query]);

  const filteredItems = useMemo(() => {
    if (!itemsCatalog) return [];
    const q = query.trim().toLowerCase();
    return itemsCatalog.filter((item) => {
      if (itemCategory !== 'all' && item.category !== itemCategory) return false;
      if (
        itemMissableOnly &&
        item.recovery !== 'permanent-missable' &&
        item.recovery !== 'conditional-missable'
      ) {
        return false;
      }
      if (!q) return true;
      const name = !spoilerSafe && item.spoilerName ? item.spoilerName : item.name;
      return `${name} ${item.subCategory} ${item.stats} ${item.effect} ${item.sources} ${item.cutoffNote ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [itemsCatalog, itemCategory, itemMissableOnly, query, spoilerSafe]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  // Auto-jump bounded pagination ONCE per navNonce once tab & filters have reset and catalog loaded
  useEffect(() => {
    if (activeTab !== 'items' || !targetId || !itemsCatalog) return;
    if (handledJumpNonceRef.current === navNonce) return;
    if (
      itemCategory !== 'all' ||
      itemMissableOnly ||
      query !== (searchQuery ?? '')
    ) {
      return;
    }

    const idx = filteredItems.findIndex((i) => i.id === targetId);
    handledJumpNonceRef.current = navNonce;
    if (idx >= 0) {
      setCurrentPage(Math.floor(idx / PAGE_SIZE) + 1);
    }
  }, [
    activeTab,
    targetId,
    navNonce,
    itemsCatalog,
    itemCategory,
    itemMissableOnly,
    query,
    searchQuery,
    filteredItems,
  ]);

  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pagedItems = filteredItems.slice(pageStart, pageStart + PAGE_SIZE);
  const targetReady =
    activeTab !== 'items' ||
    (itemsCatalog !== null &&
      (!targetId || pagedItems.some((i) => i.id === targetId)));
  useTargetHighlight(targetId, navNonce, targetReady);

  const counts = useMemo(() => {
    const chocoboDone = CHOCOBO_BREED_STEPS.filter((s) => checked[s.checkId] === true).length;
    const hugeDone = HUGE_MATERIA_MISSIONS.filter((h) => checked[h.checkId] === true).length;
    const playableCondor = FORT_CONDOR_BATTLES.filter((b) => b.playable && b.checkId);
    const condorDone = playableCondor.filter(
      (b) => b.checkId && checked[b.checkId] === true,
    ).length;
    const flyersDone = TURTLES_PARADISE_FLYERS.filter((f) => checked[f.checkId] === true).length;
    return {
      chocoboDone,
      hugeDone,
      condorDone,
      condorTotal: playableCondor.length,
      flyersDone,
    };
  }, [checked]);


  return (
    <div className="space-y-5">
      {/* Header & 5 Sub-Tabs */}
      <section className="ff7-window overflow-hidden">
        <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <Package className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                Sidequests, Shops (23) &amp; Items Encyclopedia ({ITEMS_META.totalEntries})
              </h1>
              <p className="text-xs text-blue-100">
                Gold Chocobo lineage, Fort Condor, 4 Huge Materia, 6 Flyers, Battle Square,
                Gelnika Sources &amp; Ancient Forest
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-emerald-300">
            Chocobo {counts.chocoboDone}/6 · Huge {counts.hugeDone}/4 · Flyers {counts.flyersDone}/6
          </span>
        </div>

        <div className="flex flex-wrap gap-2 p-4" role="tablist" aria-label="Sidequests and items">
          <button
            id="ff7-sq-tab-chocobo"
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'chocobo'}
            aria-controls="ff7-sq-panel-chocobo"
            tabIndex={activeTab === 'chocobo' ? 0 : -1}
            onClick={() => switchTab('chocobo')}
            onKeyDown={(e) => handleTabKeyDown(e, 0)}
            className={
              activeTab === 'chocobo'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Gold Chocobo ({counts.chocoboDone}/6)</span>
          </button>
          <button
            id="ff7-sq-tab-condor-huge"
            ref={(el) => {
              tabRefs.current[1] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'condor-huge'}
            aria-controls="ff7-sq-panel-condor-huge"
            tabIndex={activeTab === 'condor-huge' ? 0 : -1}
            onClick={() => switchTab('condor-huge')}
            onKeyDown={(e) => handleTabKeyDown(e, 1)}
            className={
              activeTab === 'condor-huge'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Flag className="h-4 w-4" aria-hidden="true" />
            <span>
              Fort Condor ({counts.condorDone}/{counts.condorTotal}) &amp; Huge Materia (
              {counts.hugeDone}/4)
            </span>
          </button>
          <button
            id="ff7-sq-tab-flyers-gelnika"
            ref={(el) => {
              tabRefs.current[2] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'flyers-gelnika'}
            aria-controls="ff7-sq-panel-flyers-gelnika"
            tabIndex={activeTab === 'flyers-gelnika' ? 0 : -1}
            onClick={() => switchTab('flyers-gelnika')}
            onKeyDown={(e) => handleTabKeyDown(e, 2)}
            className={
              activeTab === 'flyers-gelnika'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Trees className="h-4 w-4" aria-hidden="true" />
            <span>Flyers ({counts.flyersDone}/6), Battle Sq &amp; Gelnika</span>
          </button>
          <button
            id="ff7-sq-tab-shops"
            ref={(el) => {
              tabRefs.current[3] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'shops'}
            aria-controls="ff7-sq-panel-shops"
            tabIndex={activeTab === 'shops' ? 0 : -1}
            onClick={() => switchTab('shops')}
            onKeyDown={(e) => handleTabKeyDown(e, 3)}
            className={
              activeTab === 'shops'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>{TOWN_SHOPS.length} Town Shops</span>
          </button>
          <button
            id="ff7-sq-tab-items"
            ref={(el) => {
              tabRefs.current[4] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'items'}
            aria-controls="ff7-sq-panel-items"
            tabIndex={activeTab === 'items' ? 0 : -1}
            onClick={() => switchTab('items')}
            onKeyDown={(e) => handleTabKeyDown(e, 4)}
            className={
              activeTab === 'items'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Package className="h-4 w-4" aria-hidden="true" />
            <span>Items &amp; Gear ({ITEMS_META.totalEntries})</span>
          </button>
        </div>
      </section>

      {/* SUB-TAB 1: GOLD CHOCOBO BREEDING */}
      {activeTab === 'chocobo' && (
        <div
          id="ff7-sq-panel-chocobo"
          role="tabpanel"
          aria-labelledby="ff7-sq-tab-chocobo"
          className="space-y-4"
        >
          <section className="ff7-window p-4">
            <ChocoboBreedingTreeSchematic
              checked={checked}
              onSelectStep={(stepId) =>
                onNavigate({ view: 'sidequests', subTab: 'chocobo', targetId: stepId })
              }
            />
          </section>

          {/* Modern HD Krakka Green RNG & R1+R2 Manual Stamina Tips */}
          <section className="ff7-window grid gap-3 p-4 md:grid-cols-2">
            <div className="ff7-panel space-y-1.5 p-3.5 text-xs">
              <h2 className="font-display text-sm font-bold uppercase tracking-wide text-mako">
                Modern HD · Krakka Green RNG Fix
              </h2>
              <p className="text-ink-secondary">
                Modern HD ports use a deterministic seed that makes old PS1 soft-reset RNG loops
                unreliable. Always save <strong>OUTSIDE</strong> the barn before moving or breeding
                a Chocobo. If the wrong gender or color hatches, reload, feed{' '}
                <strong>1× Krakka Green</strong> (or exit/re-enter the barn) to advance the RNG
                table, and try again!
              </p>
            </div>
            <div className="ff7-panel space-y-1.5 p-3.5 text-xs">
              <h2 className="font-display text-sm font-bold uppercase tracking-wide text-mako">
                Chocobo Square · Manual R1 + R2 Stamina Trick
              </h2>
              <p className="text-ink-secondary">
                Before the race starts, switch control mode to <strong>Manual</strong> and hold{' '}
                <strong>R1 + R2</strong> (or all 4 shoulder buttons L1+L2+R1+R2) throughout the
                entire race. Your Chocobo regenerates stamina nonstop, letting even C/B-rank birds
                sprint effortlessly to Class S!
              </p>
            </div>
          </section>

          {/* 6 Interactive Breeding Step Cards */}
          <div className="space-y-3">
            {CHOCOBO_BREED_STEPS.map((step) => (
              <article
                key={step.id}
                id={step.id}
                className="ff7-window scroll-mt-36 space-y-2.5 p-4 lg:scroll-mt-24"
              >
                <CheckBoxRow
                  id={`chocobo-${step.checkId}`}
                  checked={checked[step.checkId] === true}
                  onToggle={() => onToggleChecked(step.checkId)}
                  monoTag={`STEP ${step.step}/6`}
                  label={step.title}
                  subtitle={step.outcome}
                />
                <div className="grid gap-2 pl-1 text-xs sm:grid-cols-2">
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Parents:</strong> {step.parents}
                  </p>
                  <p className="text-ink-secondary">
                    <strong className="text-mako">Nut / Greens:</strong> {step.nut}
                  </p>
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Racing / Prep:</strong> {step.raceRequirement}
                  </p>
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Unlocks:</strong> {step.unlocks}
                  </p>
                </div>
                <p className="rounded bg-blue-950/10 px-3 py-1.5 text-xs text-ink-secondary dark:bg-emerald-400/10">
                  <strong className="text-mako">RNG / Pro Tip:</strong> {step.rngTip}
                </p>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: FORT CONDOR & 4 HUGE MATERIA */}
      {activeTab === 'condor-huge' && (
        <div
          id="ff7-sq-panel-condor-huge"
          role="tabpanel"
          aria-labelledby="ff7-sq-tab-condor-huge"
          className="space-y-5"
        >
          {/* 4 Huge Materia Missions */}
          <section className="ff7-window overflow-hidden">
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-emerald-300" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-white">
                  All 4 Disc 2 Huge Materia Missions (Bahamut ZERO Cutoff!)
                </h2>
              </div>
              <span className="font-mono text-xs font-bold text-emerald-300">
                PS: ○, □, ×, × · Xbox &amp; Switch: B, X, A, A · Mobile: A, X, B, B
              </span>
            </div>

            <div className="space-y-3 p-5">
              <div className="ff7-ponr-banner rounded-lg p-3 text-xs">
                <strong>Blue Huge Materia Rule:</strong> Corel awards <strong>Green</strong>, Fort
                Condor awards <strong>Yellow</strong>, and Underwater awards <strong>Red</strong>;
                Shinra No. 26 Rocket awards <strong>Blue</strong> ONLY if all 3 prior missions
                succeeded (otherwise Rocket substitutes the missed color, forfeiting{' '}
                <strong>Blue / Bahamut ZERO</strong>!). Passcode:{' '}
                <strong>Circle, Square, X, X</strong> (PlayStation) /{' '}
                <strong>B, X, A, A</strong> (Xbox &amp; Switch) /{' '}
                <strong>A, X, B, B</strong> (Mobile) — i.e., [OK], [Switch], [Cancel], [Cancel] on
                PC/remapped controls.
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {HUGE_MATERIA_MISSIONS.map((hm) => (
                  <article
                    key={hm.id}
                    id={hm.id}
                    className="ff7-panel scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
                  >
                    <CheckBoxRow
                      id={`huge-${hm.checkId}`}
                      checked={checked[hm.checkId] === true}
                      onToggle={() => onToggleChecked(hm.checkId)}
                      monoTag={`HUGE #${hm.order}`}
                      label={hm.name}
                      badge={<RecoveryBadge status="permanent-missable" compact />}
                      subtitle={`${hm.location} · ${hm.timerOrCode}`}
                    />
                    <p className="text-ink-secondary">
                      <strong className="text-mako">Missable Loot / Steals:</strong>{' '}
                      {hm.missableStealsOrLoot}
                    </p>
                    <p className="text-ink-secondary">
                      <strong className="text-ink">Pass Reward:</strong> {hm.passReward}
                    </p>
                    <p className="text-meteor">
                      <strong>If Failed:</strong> {hm.failConsequence}
                    </p>
                    <p className="text-[11px] italic text-ink-muted">{hm.blueHugeRule}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Full Fort Condor Battle Windows Table (15 Playable Checkboxes!) */}
          <section className="ff7-window overflow-hidden">
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
              <h2 className="font-display text-lg font-bold text-white">
                Fort Condor Battle Windows ({counts.condorDone}/{counts.condorTotal} Playable
                Cleared)
              </h2>
              <span className="font-mono text-xs text-blue-100">
                Highlights: Vagyrisk Claw · Imperial Guard · Phoenix
              </span>
            </div>

            <div className="space-y-2 p-4">
              <p className="text-xs text-ink-secondary">
                All <strong>15 playable Fort Condor windows</strong> are tracked in True 100%.
                For <strong>Imperial Guard</strong> on the Mandatory Disc 2 battle, let one enemy
                reach the shack to fight <strong>CMD. Grand Horn</strong> directly in normal
                battle — then climb outside to claim <strong>Phoenix</strong> Materia!
              </p>

              <div className="space-y-2 pt-1">
                {FORT_CONDOR_BATTLES.map((fc) => {
                  const tag =
                    fc.battleNo === 'mandatory'
                      ? 'MANDATORY'
                      : `BATTLE #${String(fc.battleNo).padStart(2, '0')}`;
                  if (fc.playable && fc.checkId) {
                    const checkId = fc.checkId;
                    return (
                      <div
                        key={fc.id}
                        id={fc.id}
                        className="scroll-mt-36 lg:scroll-mt-24"
                      >
                        <CheckBoxRow
                          id={`fc-${checkId}`}
                          checked={checked[checkId] === true}
                          onToggle={() => onToggleChecked(checkId)}
                          compact
                          monoTag={tag}
                          label={fc.reward}
                          badge={
                            fc.missableNote ? (
                              <RecoveryBadge status="permanent-missable" compact />
                            ) : undefined
                          }
                          subtitle={
                            <span>
                              <strong>Window:</strong>{' '}
                              <SpoilerText
                                safeText={fc.window}
                                spoilerText={fc.spoilerWindow}
                                spoilerSafe={spoilerSafe}
                              />
                              {fc.missableNote && (
                                <span className="block font-semibold text-meteor">
                                  {fc.missableNote}
                                </span>
                              )}
                              {fc.cmdGrandHornNote && (
                                <span className="block text-mako">
                                  {fc.cmdGrandHornNote}
                                </span>
                              )}
                            </span>
                          }
                        />
                      </div>
                    );
                  }

                  return (
                    <div
                      key={fc.id}
                      id={fc.id}
                      className="ff7-panel-muted scroll-mt-36 flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs text-ink-muted lg:scroll-mt-24"
                    >
                      <span>
                        <strong className="font-mono">{tag} (Unplayable Story Window):</strong>{' '}
                        <SpoilerText
                          safeText={fc.window}
                          spoilerText={fc.spoilerWindow}
                          spoilerSafe={spoilerSafe}
                        />
                      </span>
                      <span>{fc.reward}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 3: FLYERS, BATTLE SQUARE, GELNIKA & ANCIENT FOREST */}
      {activeTab === 'flyers-gelnika' && (
        <div
          id="ff7-sq-panel-flyers-gelnika"
          role="tabpanel"
          aria-labelledby="ff7-sq-tab-flyers-gelnika"
          className="space-y-5"
        >
          {/* 6 Turtle's Paradise Flyers */}
          <section className="ff7-window overflow-hidden">
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
              <h2 className="font-display text-lg font-bold text-white">
                All 6 Turtle’s Paradise Flyers ({counts.flyersDone}/6 Read)
              </h2>
              <span className="font-mono text-xs text-emerald-300">
                Reward: All 6 Stat Sources + 1× Megalixir (Wutai Bar)
              </span>
            </div>
            <div className="grid gap-2.5 p-5 md:grid-cols-2">
              {TURTLES_PARADISE_FLYERS.map((fl) => (
                <div
                  key={fl.id}
                  id={fl.id}
                  className="scroll-mt-36 lg:scroll-mt-24"
                >
                  <CheckBoxRow
                    id={`flyer-${fl.checkId}`}
                    checked={checked[fl.checkId] === true}
                    onToggle={() => onToggleChecked(fl.checkId)}
                    monoTag={`FLYER #${fl.flyerNo}`}
                    label={fl.location}
                    badge={<RecoveryBadge status={fl.recovery} compact />}
                    subtitle={
                      <span>
                        {fl.exactSpot}
                        {fl.cutoffNote && (
                          <span className="block font-semibold text-meteor">
                            {fl.cutoffNote}
                          </span>
                        )}
                      </span>
                    }
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Battle Square Reward Tiers */}
          <section className="ff7-window overflow-hidden">
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
              <h2 className="font-display text-lg font-bold text-white">
                Gold Saucer Battle Square Prize Tiers &amp; Special Battle
              </h2>
              <span className="font-mono text-xs text-blue-100">
                BP resets to 0 when you leave Battle Square!
              </span>
            </div>
            <div className="grid gap-3 p-5 md:grid-cols-2">
              {BATTLE_SQUARE_REWARDS.map((reward) => (
                <article
                  key={reward.id}
                  id={reward.id}
                  className="ff7-panel scroll-mt-36 space-y-2 p-3.5 text-xs lg:scroll-mt-24"
                >
                  {reward.checkId ? (
                    <CheckBoxRow
                      id={`bsq-${reward.id}-${reward.checkId}`}
                      checked={checked[reward.checkId] === true}
                      onToggle={() => {
                        if (reward.checkId) onToggleChecked(reward.checkId);
                      }}
                      compact
                      label={reward.name}
                      badge={
                        <span className="ff7-pill ff7-materia-command">
                          {reward.category}
                        </span>
                      }
                    />
                  ) : (
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-ink">
                        {reward.name}
                      </h3>
                      <span className="ff7-pill ff7-materia-support">{reward.category}</span>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2 font-mono text-[11px] text-mako">
                    {reward.tier1Bp && <span>Disc 1: {reward.tier1Bp}</span>}
                    {reward.tier2Bp && <span>Tiny Bronco: {reward.tier2Bp}</span>}
                    {reward.tier3Bp && <span>Highwind: {reward.tier3Bp}</span>}
                    {reward.unlockCondition && <span>{reward.unlockCondition}</span>}
                  </div>
                  <p className="text-ink-secondary">{reward.notes}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Sunken Gelnika 6 Source Morph Table */}
          <section
            id="gelnika-sources"
            className="ff7-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
              <h2 className="font-display text-lg font-bold text-white">
                Sunken Gelnika · All 6 Permanent Stat Source Morphs
              </h2>
              <span className="font-mono text-xs text-emerald-300">
                Equip Yuffie’s Conformer + Morph (100% Full Damage!)
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b bg-[var(--bg-panel-muted)] font-mono text-[11px] uppercase text-ink-muted ff7-divider">
                    <th className="px-3 py-2.5">Enemy</th>
                    <th className="px-3 py-2.5">Room</th>
                    <th className="px-3 py-2.5">Lv / HP</th>
                    <th className="px-3 py-2.5">Steal</th>
                    <th className="px-3 py-2.5">Morph Source</th>
                    <th className="px-3 py-2.5">Stat Boost</th>
                  </tr>
                </thead>
                <tbody>
                  {GELNIKA_SOURCE_MORPHS.map((gm) => (
                    <tr
                      key={gm.id}
                      id={gm.id}
                      className="scroll-mt-36 border-b transition-colors hover:bg-[var(--bg-hover)] lg:scroll-mt-24 ff7-divider"
                    >
                      <td className="px-3 py-2.5 font-bold text-ink">{gm.enemyName}</td>
                      <td className="px-3 py-2.5 text-ink-secondary">{gm.room}</td>
                      <td className="px-3 py-2.5 font-mono text-ink-secondary">
                        Lv.{gm.level} · {gm.hp.toLocaleString()} HP
                      </td>
                      <td className="px-3 py-2.5 text-ink-secondary">{gm.steal}</td>
                      <td className="px-3 py-2.5 font-bold text-mako">{gm.morphSource}</td>
                      <td className="px-3 py-2.5 font-mono text-ink">{gm.statBoost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Ancient Forest 5-Screen Step-by-Step Puzzle Guide */}
          <section className="ff7-window overflow-hidden">
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
              <div className="flex items-center gap-2">
                <Compass className="h-5 w-5 text-emerald-300" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-white">
                  Ancient Forest · 5-Screen Puzzle Walkthrough
                </h2>
              </div>
              <span className="font-mono text-xs text-blue-100">
                Press Square / X / Y anytime to reset to entrance
              </span>
            </div>
            <div className="space-y-3 p-5">
              {ANCIENT_FOREST_STEPS.map((af) => (
                <article
                  key={af.id}
                  id={af.id}
                  className="ff7-panel scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      Screen {af.screen}/5 · {af.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {af.loot.map((item) => (
                        <span key={item} className="ff7-pill ff7-materia-magic">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="leading-relaxed text-ink-secondary">{af.directions}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* SUB-TAB 4: 23 TOWN SHOPS */}
      {activeTab === 'shops' && (
        <div
          id="ff7-sq-panel-shops"
          role="tabpanel"
          aria-labelledby="ff7-sq-tab-shops"
          className="space-y-4"
        >
          <section className="ff7-window space-y-3 p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', `All Discs (${TOWN_SHOPS.length})`],
                  ['disc-1', 'Disc 1'],
                  ['disc-2', 'Disc 2'],
                  ['disc-3', 'Disc 3'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={shopDisc === id}
                  onClick={() => setShopDisc(id)}
                  className={
                    shopDisc === id
                      ? 'ff7-btn-primary py-1 text-xs'
                      : 'ff7-btn py-1 text-xs'
                  }
                >
                  {label}
                </button>
              ))}

              <select
                value={shopKind}
                onChange={(e) => setShopKind(e.target.value as 'all' | TownShop['shopKind'])}
                aria-label="Filter shops by kind"
                className="ff7-select py-1 text-xs"
              >
                <option value="all">All Shop Kinds</option>
                <option value="weapon">Weapon</option>
                <option value="armor">Armor</option>
                <option value="item">Item</option>
                <option value="materia">Materia</option>
                <option value="accessory">Accessory</option>
                <option value="mixed">Mixed</option>
              </select>

              <div className="relative min-w-[200px] flex-1">
                <Search
                  className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search town or item stock (e.g. Shotgun, Iron Bangle, Exit)..."
                  aria-label="Search 23 town shops"
                  className="ff7-input py-1.5 pl-8 text-xs"
                />
              </div>
            </div>
          </section>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredShops.map((shop) => (
              <article
                key={shop.id}
                id={shop.id}
                className="ff7-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
              >
                <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                  <h2 className="font-display text-base font-bold text-white">
                    {shop.town}
                  </h2>
                  <div className="flex items-center gap-1.5">
                    <span className={`ff7-pill era-${shop.disc}`}>
                      {shop.disc.replace('-', ' ').toUpperCase()}
                    </span>
                    <span className="font-mono text-[11px] uppercase text-emerald-300">
                      {shop.shopKind}
                    </span>
                  </div>
                </div>
                <div className="space-y-2.5 p-4 text-xs">
                  {shop.cutoffNote && (
                    <div className="flex items-start gap-2 rounded bg-[#be123c] px-2.5 py-1.5 font-semibold text-white">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{shop.cutoffNote}</span>
                    </div>
                  )}
                  <ul className="space-y-1.5">
                    {shop.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-1 last:border-b-0 ff7-divider"
                      >
                        <span className="space-x-1.5">
                          <strong className="text-ink">{item.name}</strong>
                          {item.missableBeforeHighwind && (
                            <span className="ff7-pill recovery-permanent-missable">
                              Pre-Highwind Missable
                            </span>
                          )}
                          {item.note && (
                            <span className="text-ink-muted">— {item.note}</span>
                          )}
                        </span>
                        <span className="font-mono font-semibold text-mako">
                          {item.price.toLocaleString()} G
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 5: LAZY ITEMS & GEAR ENCYCLOPEDIA */}
      {activeTab === 'items' && (
        <div
          id="ff7-sq-panel-items"
          role="tabpanel"
          aria-labelledby="ff7-sq-tab-items"
          className="space-y-4"
        >
          <section className="ff7-window space-y-3 p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', `All ${ITEMS_META.totalEntries}`],
                  ['weapon', `Weapons ${ITEMS_META.weaponsCount}`],
                  ['armor', `Armors ${ITEMS_META.armorsCount}`],
                  ['accessory', `Accessories ${ITEMS_META.accessoriesCount}`],
                  ['consumable', `Consumables ${ITEMS_META.consumablesCount}`],
                  ['key-item', `Key Items ${ITEMS_META.keyItemsCount}`],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={itemCategory === id}
                  onClick={() => {
                    setItemCategory(id);
                    setCurrentPage(1);
                  }}
                  className={
                    itemCategory === id
                      ? 'ff7-btn-primary py-1 text-xs'
                      : 'ff7-btn py-1 text-xs'
                  }
                >
                  {label}
                </button>
              ))}

              <button
                type="button"
                aria-pressed={itemMissableOnly}
                onClick={() => {
                  setItemMissableOnly((prev) => !prev);
                  setCurrentPage(1);
                }}
                className={
                  itemMissableOnly
                    ? 'ff7-btn-danger py-1 text-xs'
                    : 'ff7-btn py-1 text-xs'
                }
              >
                Missable ({ITEMS_META.missableCount})
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[220px] flex-1">
                <Search
                  className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder={`Search ${ITEMS_META.totalEntries} weapons, armors, accessories, consumables & key items...`}
                  aria-label={`Search ${ITEMS_META.totalEntries} items and equipment`}
                  className="ff7-input py-1.5 pl-8 text-xs"
                />
              </div>
              <span className="font-mono text-xs text-ink-muted">
                {filteredItems.length === 0
                  ? '0 results'
                  : `Showing ${pageStart + 1}–${pageStart + pagedItems.length} of ${filteredItems.length} (Page ${safePage}/${totalPages})`}
              </span>
            </div>
          </section>

          {itemsError ? (
            <div
              role="alert"
              className="ff7-ponr-card flex flex-col items-center gap-3 p-6 text-center text-sm"
            >
              <AlertTriangle
                className="h-6 w-6 text-rose-700 dark:text-rose-300"
                aria-hidden="true"
              />
              <p className="font-semibold text-ink">
                Could not load the {ITEMS_META.totalEntries}-entry Items &amp; Equipment
                Encyclopedia. Check your connection and retry.
              </p>
              <button
                type="button"
                onClick={() => setItemsReloadNonce((n) => n + 1)}
                className="ff7-btn-primary py-1.5 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry Loading</span>
              </button>
            </div>
          ) : itemsLoading || !itemsCatalog ? (
            <div className="ff7-window p-6 text-center text-sm text-ink-secondary">
              Loading {ITEMS_META.totalEntries}-entry Items &amp; Equipment Encyclopedia...
            </div>
          ) : (
            <>
              <div className="grid gap-3 md:grid-cols-2">
                {pagedItems.map((item) => (
                  <article
                    key={item.id}
                    id={item.id}
                    className="ff7-window scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
                  >
                    {item.checkId ? (
                      <CheckBoxRow
                        id={`item-chk-${item.id}`}
                        checked={checked[item.checkId] === true}
                        onToggle={() => {
                          if (item.checkId) onToggleChecked(item.checkId);
                        }}
                        compact
                        label={
                          <SpoilerText
                            safeText={item.name}
                            spoilerText={item.spoilerName}
                            spoilerSafe={spoilerSafe}
                          />
                        }
                        badge={
                          <span className="flex flex-wrap items-center gap-1.5">
                            <span className="ff7-pill ff7-materia-summon">Ultimate</span>
                            <RecoveryBadge status={item.recovery} compact />
                          </span>
                        }
                        subtitle={`${item.subCategory} · ${item.stats} · ${item.cost}`}
                      />
                    ) : (
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-base font-bold text-ink">
                            <SpoilerText
                              safeText={item.name}
                              spoilerText={item.spoilerName}
                              spoilerSafe={spoilerSafe}
                            />
                          </h3>
                          <p className="font-mono text-[11px] text-mako">
                            {item.subCategory} · {item.stats} · {item.cost}
                          </p>
                        </div>
                        <RecoveryBadge status={item.recovery} compact />
                      </div>
                    )}

                    <p className="text-ink-secondary">
                      <strong className="text-ink">Effect:</strong> {item.effect}
                    </p>
                    <p className="text-ink-secondary">
                      <strong className="text-ink">Sources:</strong> {item.sources}
                    </p>

                    {item.cutoffNote && (
                      <p className="rounded bg-[#be123c] px-2.5 py-1 font-semibold text-white">
                        {item.cutoffNote}
                      </p>
                    )}

                    {/* Bidirectional Links to Enemies Encyclopedia */}
                    {item.enemyIds && item.enemyIds.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[11px] font-semibold text-ink-muted">
                          Enemies:
                        </span>
                        {item.enemyIds.map((eid) => (
                          <button
                            key={eid}
                            type="button"
                            onClick={() =>
                              onNavigate({
                                view: 'enemies',
                                subTab: 'enemies',
                                targetId: eid,
                              })
                            }
                            className="ff7-btn px-2 py-0.5 text-[11px]"
                          >
                            <span>{formatEnemyChip(eid)}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <nav
                  aria-label="Items pagination"
                  className="ff7-window flex flex-wrap items-center justify-between gap-2 p-3"
                >
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="ff7-btn py-1.5 text-xs"
                  >
                    ← Previous 60
                  </button>
                  <div className="flex flex-wrap items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNo) => (
                      <button
                        key={pageNo}
                        type="button"
                        aria-current={pageNo === safePage ? 'page' : undefined}
                        onClick={() => setCurrentPage(pageNo)}
                        className={
                          pageNo === safePage
                            ? 'ff7-btn-primary px-2.5 py-1 text-xs'
                            : 'ff7-btn px-2.5 py-1 text-xs'
                        }
                      >
                        {pageNo}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="ff7-btn py-1.5 text-xs"
                  >
                    Next 60 →
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
