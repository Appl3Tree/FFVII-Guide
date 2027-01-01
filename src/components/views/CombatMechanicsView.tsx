import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Feather,
  Flame,
  Info,
  Package,
  Search,
  Shield,
  Sparkles,
  Swords,
} from 'lucide-react';
import {
  ADDED_EFFECT_COMBOS,
  ADDED_EFFECT_OVERVIEW,
  CHOCOBO_BREEDING_RULES,
  CHOCOBO_CAPTURE_FORMATIONS,
  CHOCOBO_GREENS_TABLE,
  CHOCOBO_RACING_RULES,
  DAMAGE_ROW_RULES,
  ELEMENTAL_RULES,
  GELNIKA_FARMING_SETUP,
  GELNIKA_ROOM_SPAWNS,
  LIMIT_GAUGE_RULES,
  LIMIT_UNLOCK_TABLE,
  MECHANICS_SECTION_IDS,
  MECHANICS_SUB_TABS,
  MOOD_COMPARISON,
  RIBBON_MOOD_TIP,
  RIBBON_SUMMARY,
  STATUS_EFFECT_ENTRIES,
  W_ITEM_GUIDE,
  WEAPON_RANGE_ROWS,
  type MechanicsSubTab,
} from '../../data/combatMechanics';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import type { NavigationTarget } from '../../types/guide';

export interface CombatMechanicsViewProps {
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  subTab?: string;
  navNonce?: number;
}

const SUB_TAB_ORDER: readonly MechanicsSubTab[] = [
  'damage-row',
  'moods-limits',
  'statuses-elements',
  'items-sources',
  'chocobo-mechanics',
];

type StatusFilter = 'all' | 'ribbon-blocked' | 'ribbon-unblocked' | 'buff';

function isMechanicsSubTab(value?: string): value is MechanicsSubTab {
  return Boolean(value && (SUB_TAB_ORDER as readonly string[]).includes(value));
}

function resolveSubTabForTarget(
  subTab?: string,
  targetId?: string,
): MechanicsSubTab {
  if (isMechanicsSubTab(subTab)) return subTab;
  if (!targetId) return 'damage-row';

  if (
    targetId === 'mechanics-damage-row' ||
    targetId === MECHANICS_SECTION_IDS.weaponRangeTable ||
    targetId.startsWith('rule-')
  ) {
    return 'damage-row';
  }
  if (
    targetId === 'mechanics-moods-limits' ||
    targetId.startsWith('mood-') ||
    targetId === 'ribbon-mood-trick' ||
    targetId === MECHANICS_SECTION_IDS.limitGaugeRules ||
    targetId === MECHANICS_SECTION_IDS.limitUnlockTable
  ) {
    return 'moods-limits';
  }
  if (
    targetId === 'mechanics-statuses-elements' ||
    targetId === MECHANICS_SECTION_IDS.ribbonProtection ||
    targetId === MECHANICS_SECTION_IDS.statusEffectsTable ||
    targetId === MECHANICS_SECTION_IDS.addedEffectCombos ||
    targetId === MECHANICS_SECTION_IDS.elementalRules
  ) {
    return 'statuses-elements';
  }
  if (
    targetId === 'mechanics-items-sources' ||
    targetId === MECHANICS_SECTION_IDS.wItemDuplication ||
    targetId === MECHANICS_SECTION_IDS.gelnikaFarmingSetup ||
    targetId === MECHANICS_SECTION_IDS.gelnikaSourceRooms
  ) {
    return 'items-sources';
  }
  if (
    targetId === 'mechanics-chocobo-mechanics' ||
    targetId.startsWith('chocobo-')
  ) {
    return 'chocobo-mechanics';
  }
  return 'damage-row';
}

function renderSubTabIcon(id: MechanicsSubTab) {
  switch (id) {
    case 'damage-row':
      return <Swords className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'moods-limits':
      return <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'statuses-elements':
      return <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'items-sources':
      return <Package className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case 'chocobo-mechanics':
      return <Feather className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
}

export function CombatMechanicsView({
  onNavigate,
  targetId,
  subTab,
  navNonce,
}: CombatMechanicsViewProps) {
  const [activeTab, setActiveTab] = useState<MechanicsSubTab>(() =>
    resolveSubTabForTarget(subTab, targetId),
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [statusQuery, setStatusQuery] = useState('');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!subTab && !targetId) return;
    setActiveTab(resolveSubTabForTarget(subTab, targetId));
    if (targetId === MECHANICS_SECTION_IDS.statusEffectsTable) {
      setStatusFilter('all');
      setStatusQuery('');
    }
  }, [subTab, targetId, navNonce]);

  useTargetHighlight(targetId, navNonce, true);

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % SUB_TAB_ORDER.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + SUB_TAB_ORDER.length) % SUB_TAB_ORDER.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = SUB_TAB_ORDER.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const target = SUB_TAB_ORDER[nextIdx];
    if (target) {
      setActiveTab(target);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const activeTabInfo = useMemo(
    () =>
      MECHANICS_SUB_TABS.find((t) => t.id === activeTab) ??
      MECHANICS_SUB_TABS[0],
    [activeTab],
  );

  const statusCounts = useMemo(() => {
    const ribbonBlocked = STATUS_EFFECT_ENTRIES.filter(
      (s) => s.kind === 'ailment' && s.ribbonBlocks,
    ).length;
    const ribbonUnblocked = STATUS_EFFECT_ENTRIES.filter(
      (s) => s.kind === 'ailment' && !s.ribbonBlocks,
    ).length;
    const buffs = STATUS_EFFECT_ENTRIES.filter((s) => s.kind === 'buff').length;
    return {
      all: STATUS_EFFECT_ENTRIES.length,
      ribbonBlocked,
      ribbonUnblocked,
      buffs,
    };
  }, []);

  const filteredStatuses = useMemo(() => {
    const q = statusQuery.trim().toLowerCase();
    return STATUS_EFFECT_ENTRIES.filter((entry) => {
      if (
        statusFilter === 'ribbon-blocked' &&
        !(entry.kind === 'ailment' && entry.ribbonBlocks)
      ) {
        return false;
      }
      if (
        statusFilter === 'ribbon-unblocked' &&
        !(entry.kind === 'ailment' && !entry.ribbonBlocks)
      ) {
        return false;
      }
      if (statusFilter === 'buff' && entry.kind !== 'buff') {
        return false;
      }
      if (!q) return true;
      return `${entry.name} ${entry.effect} ${entry.primaryCures}`
        .toLowerCase()
        .includes(q);
    });
  }, [statusFilter, statusQuery]);

  return (
    <div className="space-y-6">
      {/* Header & Sub-Tab Bar */}
      <section className="ff7-window ff7-window-hero overflow-hidden">
        <div className="ff7-window-header flex flex-col gap-3 px-4 py-4 sm:px-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ff7-pill">Plain-English Reference</span>
              <span className="rounded border border-blue-200/40 bg-blue-950/60 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-100">
                1997 PS1 &amp; Modern HD · Zero Checklist Impact
              </span>
            </div>
            <h1 className="font-display text-xl font-bold text-white sm:text-2xl">
              Combat, Status &amp; Chocobo Mechanics Reference
            </h1>
            <p className="max-w-3xl text-xs leading-relaxed text-blue-100/95 sm:text-sm">
              Clear, plain-English explanations of how Final Fantasy VII really works under the
              hood: Front and Back Row, Sadness vs. Fury, exact Limit Break unlock counts, what
              Ribbon blocks (and misses), Added Effect and Elemental combos, W-Item duplication,
              Sunken Gelnika Source rooms, and Chocobo breeding and racing rules.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-1 lg:items-end lg:text-right">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-300">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>5 Reference Chapters</span>
            </span>
            <span className="text-[11px] text-blue-100/85">
              Read-only handbook · Keeps all 309 tracked items untouched
            </span>
          </div>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          <div
            role="tablist"
            aria-label="Combat and mechanics reference chapters"
            className="flex flex-wrap gap-2"
          >
            {MECHANICS_SUB_TABS.map((tab, idx) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`ff7-mech-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={tab.anchorId}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`px-3 py-1.5 text-xs ${
                    isSelected ? 'ff7-btn-primary' : 'ff7-btn'
                  }`}
                >
                  {renderSubTabIcon(tab.id)}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="ff7-panel-muted flex items-start gap-2.5 p-3 text-xs text-ink-secondary">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-mako" aria-hidden="true" />
            <p className="leading-relaxed">{activeTabInfo.summary}</p>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* TAB 1: DAMAGE, ROW, CRITICALS & EDITION BUGS                        */}
      {/* =================================================================== */}
      {activeTab === 'damage-row' && (
        <div
          id="mechanics-damage-row"
          role="tabpanel"
          aria-labelledby="ff7-mech-tab-damage-row"
          className="space-y-6 scroll-mt-36 sm:scroll-mt-24"
        >
          <div className="grid gap-4 md:grid-cols-2">
            {DAMAGE_ROW_RULES.map((rule) => (
              <article
                key={rule.id}
                id={rule.id}
                className="ff7-window flex flex-col overflow-hidden scroll-mt-36 sm:scroll-mt-24"
              >
                <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                  <h2 className="font-display text-base font-bold text-white">{rule.title}</h2>
                  <span className="ff7-pill">{rule.badge}</span>
                </div>
                <div className="flex flex-1 flex-col space-y-3 p-4 text-xs">
                  <p className="leading-relaxed text-ink-secondary">{rule.summary}</p>
                  <ul className="list-disc space-y-1.5 pl-4 text-ink-secondary">
                    {rule.bullets.map((b, i) => (
                      <li key={`${rule.id}-b-${i}`} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                  {rule.tip && (
                    <div className="ff7-panel-muted mt-auto p-2.5 leading-relaxed text-ink-secondary">
                      <strong className="text-ink">Tip:</strong> {rule.tip}
                    </div>
                  )}
                  {rule.editionNote && (
                    <p className="text-[11px] font-medium text-mako">
                      Edition Note: {rule.editionNote}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* All 9 Heroes Weapon Range Table */}
          <section
            id={MECHANICS_SECTION_IDS.weaponRangeTable}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label="Weapon range chart for all 9 party members"
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <Swords className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  Weapon Reach by Party Member (Close-Range vs. Long Range)
                </h2>
              </div>
              <span className="font-mono text-xs text-blue-100">
                Long Range Materia removes all Back Row penalties
              </span>
            </div>

            <div className="overflow-x-auto p-4 sm:p-5">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="ff7-panel-muted border-b ff7-divider text-[11px] font-semibold text-ink">
                    <th className="px-3 py-2">Character</th>
                    <th className="px-3 py-2">Weapon Type</th>
                    <th className="px-3 py-2">Reach</th>
                    <th className="px-3 py-2">Summary &amp; Exceptions</th>
                  </tr>
                </thead>
                <tbody className="divide-y ff7-divider">
                  {WEAPON_RANGE_ROWS.map((row) => (
                    <tr key={row.id} className="align-top">
                      <td className="px-3 py-2.5 font-semibold text-ink">{row.character}</td>
                      <td className="px-3 py-2.5 text-ink-secondary">{row.weaponClass}</td>
                      <td className="px-3 py-2.5">
                        <span
                          className={`inline-block rounded px-2 py-0.5 font-mono text-[11px] font-semibold ${
                            row.defaultRange === 'long-range'
                              ? 'bg-emerald-700/15 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-200'
                              : row.defaultRange === 'mixed'
                                ? 'bg-amber-700/15 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200'
                                : 'bg-slate-600/15 text-ink-secondary dark:bg-slate-400/15'
                          }`}
                        >
                          {row.rangeLabel}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 space-y-1 leading-relaxed text-ink-secondary">
                        <p>{row.summary}</p>
                        <p className="text-[11px] text-ink-muted">
                          <strong className="text-ink">Watch out:</strong> {row.exceptions}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: SADNESS, FURY & LIMIT BREAKS                                 */}
      {/* =================================================================== */}
      {activeTab === 'moods-limits' && (
        <div
          id="mechanics-moods-limits"
          role="tabpanel"
          aria-labelledby="ff7-mech-tab-moods-limits"
          className="space-y-6 scroll-mt-36 sm:scroll-mt-24"
        >
          {/* Sadness vs Fury Side-by-Side */}
          <div className="grid gap-4 md:grid-cols-2">
            {MOOD_COMPARISON.map((mood) => (
              <article
                key={mood.id}
                id={mood.id}
                className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
              >
                <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5">
                  <h2 className="font-display text-base font-bold text-white">
                    {mood.name} ({mood.barColor})
                  </h2>
                  <span className="ff7-pill">Apply: {mood.itemToApply}</span>
                </div>
                <div className="space-y-2.5 p-4 text-xs">
                  <div className="ff7-panel grid gap-2 p-3 sm:grid-cols-2">
                    <div>
                      <div className="text-[11px] font-semibold text-ink-muted">
                        Damage Taken
                      </div>
                      <div className="font-semibold text-ink">{mood.damageEffect}</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-ink-muted">
                        Limit Bar Speed
                      </div>
                      <div className="font-semibold text-mako">{mood.limitSpeed}</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-ink-muted">Accuracy</div>
                      <div className="text-ink-secondary">{mood.accuracyEffect}</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold text-ink-muted">Cured By</div>
                      <div className="text-ink-secondary">{mood.curedBy}</div>
                    </div>
                  </div>
                  <p className="leading-relaxed text-ink-secondary">
                    <strong className="text-ink">Best used for:</strong> {mood.bestUsedFor}
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    Stays active after battle ends until healed or replaced by the opposite mood.
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Ribbon Field-Menu Mood Trick */}
          <section
            id={RIBBON_MOOD_TIP.id}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label={RIBBON_MOOD_TIP.title}
          >
            <div className="ff7-window-header flex items-center gap-2 px-4 py-3 sm:px-5">
              <Sparkles className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <h2 className="font-display text-base font-bold text-white">
                {RIBBON_MOOD_TIP.title}
              </h2>
            </div>
            <div className="space-y-2.5 p-4 text-xs sm:p-5">
              <p className="leading-relaxed text-ink-secondary">{RIBBON_MOOD_TIP.summary}</p>
              <ol className="list-decimal space-y-1 pl-4 text-ink-secondary">
                {RIBBON_MOOD_TIP.steps.map((step, idx) => (
                  <li key={`ribbon-mood-${idx}`} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* How Limit Bars Fill */}
          <section
            id={MECHANICS_SECTION_IDS.limitGaugeRules}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label="How the Limit gauge fills"
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                How the Limit Bar Fills &amp; Fastest Grinding Setup
              </h2>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'party', subTab: 'roster' })}
                className="ff7-rail-btn text-xs"
              >
                <span>Open 55 Limit Break Checklist</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid gap-3 p-4 md:grid-cols-2 sm:p-5">
              {LIMIT_GAUGE_RULES.map((item) => (
                <div key={item.id} className="ff7-panel space-y-1 p-3.5 text-xs">
                  <h3 className="font-display text-sm font-bold text-ink">{item.title}</h3>
                  <p className="leading-relaxed text-ink-secondary">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Complete 9-Hero Limit Unlock & Charge Table */}
          <section
            id={MECHANICS_SECTION_IDS.limitUnlockTable}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label="Limit Break unlock requirements for all 9 party members"
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                All 9 Heroes — Exact Limit Break Unlocks &amp; Charge Speed
              </h2>
              <span className="font-mono text-xs text-blue-100">
                HP% shown at Normal mood (halved in Fury · doubled in Sadness)
              </span>
            </div>

            <div className="overflow-x-auto p-4 sm:p-5">
              <table className="w-full min-w-[780px] border-collapse text-left text-xs">
                <thead>
                  <tr className="ff7-panel-muted border-b ff7-divider text-[11px] font-semibold text-ink">
                    <th className="px-3 py-2">Hero</th>
                    <th className="px-3 py-2">Lv.1-2 (Uses)</th>
                    <th className="px-3 py-2">Lv.2-1 (Kills)</th>
                    <th className="px-3 py-2">Lv.2-2 (Uses)</th>
                    <th className="px-3 py-2">Lv.3-1 (Kills)</th>
                    <th className="px-3 py-2">Lv.3-2 (Uses)</th>
                    <th className="px-3 py-2">HP Lost to Fill (Lv.1 / 2 / 3 / 4)</th>
                    <th className="px-3 py-2">Lv.4 Manual</th>
                  </tr>
                </thead>
                <tbody className="divide-y ff7-divider">
                  {LIMIT_UNLOCK_TABLE.map((row) => (
                    <tr key={row.id} className="align-top">
                      <td className="px-3 py-2.5 font-semibold text-ink">{row.character}</td>
                      <td className="px-3 py-2.5 font-mono text-ink-secondary">
                        {row.lv1To2Uses}
                      </td>
                      <td className="px-3 py-2.5 font-mono font-semibold text-mako">
                        {row.lv2Kills}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-ink-secondary">
                        {row.lv2To2Uses}
                      </td>
                      <td className="px-3 py-2.5 font-mono font-semibold text-mako">
                        {row.lv3Kills}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-ink-secondary">
                        {row.lv3To2Uses}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-ink-secondary">
                        {row.hpFillNormal.lv1} / {row.hpFillNormal.lv2} / {row.hpFillNormal.lv3} /{' '}
                        {row.hpFillNormal.lv4}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="font-semibold text-ink">{row.manual}</div>
                        <div className="text-[11px] text-ink-muted">{row.manualNote}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: STATUSES, RIBBON, ADDED EFFECT & ELEMENTAL                   */}
      {/* =================================================================== */}
      {activeTab === 'statuses-elements' && (
        <div
          id="mechanics-statuses-elements"
          role="tabpanel"
          aria-labelledby="ff7-mech-tab-statuses-elements"
          className="space-y-6 scroll-mt-36 sm:scroll-mt-24"
        >
          {/* Ribbon Protection & Gaps */}
          <section
            id={MECHANICS_SECTION_IDS.ribbonProtection}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label={RIBBON_SUMMARY.title}
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  {RIBBON_SUMMARY.title}
                </h2>
              </div>
              <span className="ff7-pill">
                Blocks {RIBBON_SUMMARY.blockedStatuses.length} Ailments
              </span>
            </div>

            <div className="space-y-4 p-4 text-xs sm:p-5">
              <p className="leading-relaxed text-ink-secondary">{RIBBON_SUMMARY.summary}</p>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="ff7-panel space-y-2 p-3.5">
                  <h3 className="font-display text-sm font-bold text-ink">
                    14 Ailments Ribbon Completely Blocks
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {RIBBON_SUMMARY.blockedStatuses.map((status) => (
                      <span
                        key={status}
                        className="rounded bg-emerald-700/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-200"
                      >
                        {status}
                      </span>
                    ))}
                  </div>
                  <p className="text-[11px] leading-relaxed text-ink-muted">
                    {RIBBON_SUMMARY.poisonElementNote}
                  </p>
                  <p className="text-[11px] leading-relaxed text-mako">
                    {RIBBON_SUMMARY.moodMenuTip}
                  </p>
                </div>

                <div className="ff7-panel space-y-2 p-3.5">
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle className="h-4 w-4 text-rose-500" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold text-ink">
                      4 Critical Dangers Ribbon Does NOT Block
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {RIBBON_SUMMARY.criticalUnblockedDangers.map((item) => (
                      <div key={item.status} className="ff7-panel-muted p-2.5">
                        <div className="font-semibold text-ink">{item.status}</div>
                        <p className="text-ink-secondary">{item.threat}</p>
                        <p className="text-[11px] text-mako">
                          <strong>Counter:</strong> {item.countermeasure}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Filterable Status Effects Directory */}
          <section
            id={MECHANICS_SECTION_IDS.statusEffectsTable}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label="Complete FFVII status effects directory"
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                Complete Status Effects Reference ({statusCounts.all} Active Statuses)
              </h2>
              <span className="font-mono text-xs text-blue-100">
                Showing {filteredStatuses.length} of {statusCounts.all}
              </span>
            </div>

            <div className="space-y-3 p-4 sm:p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter status effects">
                  {(
                    [
                      ['all', `All (${statusCounts.all})`],
                      ['ribbon-blocked', `Ribbon Blocks (${statusCounts.ribbonBlocked})`],
                      ['ribbon-unblocked', `Not Blocked (${statusCounts.ribbonUnblocked})`],
                      ['buff', `Helpful Buffs (${statusCounts.buffs})`],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={statusFilter === key}
                      onClick={() => setStatusFilter(key)}
                      className={`px-2.5 py-1 text-xs ${
                        statusFilter === key ? 'ff7-btn-secondary' : 'ff7-btn'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={statusQuery}
                    onChange={(e) => setStatusQuery(e.target.value)}
                    placeholder="Filter status or cure..."
                    aria-label="Filter status effects by name, effect, or cure"
                    className="ff7-input w-full py-1.5 pl-8 pr-3 text-xs"
                  />
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border ff7-divider">
                <table className="w-full min-w-[660px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="ff7-panel-muted border-b ff7-divider text-[11px] font-semibold text-ink">
                      <th className="px-3 py-2">Status</th>
                      <th className="px-3 py-2">Type</th>
                      <th className="px-3 py-2">Ribbon</th>
                      <th className="px-3 py-2">Effect</th>
                      <th className="px-3 py-2">How to Cure / Remove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y ff7-divider">
                    {filteredStatuses.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-4 py-6 text-center text-ink-muted">
                          No status effects match &ldquo;{statusQuery}&rdquo;.
                        </td>
                      </tr>
                    ) : (
                      filteredStatuses.map((entry) => (
                        <tr key={entry.id} className="align-top">
                          <td className="px-3 py-2 font-semibold text-ink">{entry.name}</td>
                          <td className="px-3 py-2 font-mono text-[11px] text-ink-muted">
                            {entry.kind === 'buff' ? 'Buff' : 'Ailment'}
                          </td>
                          <td className="px-3 py-2 font-mono text-[11px]">
                            {entry.kind === 'buff' ? (
                              <span className="text-ink-muted">Allows</span>
                            ) : entry.ribbonBlocks ? (
                              <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                                Blocked
                              </span>
                            ) : (
                              <span className="font-semibold text-rose-700 dark:text-rose-300">
                                NOT Blocked
                              </span>
                            )}
                          </td>
                          <td className="px-3 py-2 leading-relaxed text-ink-secondary">
                            {entry.effect}
                          </td>
                          <td className="px-3 py-2 leading-relaxed text-ink-secondary">
                            {entry.primaryCures}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* All 10 Added Effect Materia Combos */}
          <section
            id={MECHANICS_SECTION_IDS.addedEffectCombos}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label="All 10 Added Effect Materia combinations"
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                All 10 Added Effect Materia Combos
              </h2>
              <span className="ff7-pill">0 AP Still Grants Full Statuses</span>
            </div>

            <div className="space-y-4 p-4 text-xs sm:p-5">
              <div className="grid gap-2.5 sm:grid-cols-3">
                <div className="ff7-panel p-3">
                  <div className="text-[11px] font-semibold text-ink-muted">In Weapon</div>
                  <p className="mt-0.5 text-ink-secondary">{ADDED_EFFECT_OVERVIEW.weaponEffect}</p>
                </div>
                <div className="ff7-panel p-3">
                  <div className="text-[11px] font-semibold text-ink-muted">In Armor</div>
                  <p className="mt-0.5 text-ink-secondary">{ADDED_EFFECT_OVERVIEW.armorEffect}</p>
                </div>
                <div className="ff7-panel p-3">
                  <div className="text-[11px] font-semibold text-ink-muted">Materia Level</div>
                  <p className="mt-0.5 text-ink-secondary">{ADDED_EFFECT_OVERVIEW.apRule}</p>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {ADDED_EFFECT_COMBOS.map((combo) => (
                  <div key={combo.id} className="ff7-panel space-y-1.5 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-ink">
                        Added Effect + {combo.materia}
                      </h3>
                      <span className="font-mono text-[11px] font-semibold text-mako">
                        {combo.statuses.join(', ')}
                      </span>
                    </div>
                    <p className="leading-relaxed text-ink-secondary">{combo.note}</p>
                    {combo.warning && (
                      <p className="text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                        Watch out: {combo.warning}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Elemental Materia & Multi-Element Priority */}
          <section
            id={MECHANICS_SECTION_IDS.elementalRules}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label={ELEMENTAL_RULES.title}
          >
            <div className="ff7-window-header px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                {ELEMENTAL_RULES.title}
              </h2>
            </div>

            <div className="space-y-4 p-4 text-xs sm:p-5">
              <p className="leading-relaxed text-ink-secondary">{ELEMENTAL_RULES.summary}</p>

              <div className="grid gap-3 sm:grid-cols-3">
                {ELEMENTAL_RULES.armorTiers.map((tier) => (
                  <div key={tier.level} className="ff7-panel space-y-1 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-ink">{tier.level}</span>
                      <span className="font-mono text-[11px] text-mako">{tier.apRequired}</span>
                    </div>
                    <p className="text-ink-secondary">{tier.effect}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="ff7-panel space-y-2 p-3.5">
                  <h3 className="font-display text-sm font-bold text-ink">
                    Weapon &amp; Hidden-Element Rules
                  </h3>
                  <p className="leading-relaxed text-ink-secondary">{ELEMENTAL_RULES.weaponRule}</p>
                  <p className="leading-relaxed text-ink-secondary">
                    <strong className="text-ink">Non-Elemental Armor Trick:</strong>{' '}
                    {ELEMENTAL_RULES.hiddenElementTrick}
                  </p>
                </div>

                <div className="ff7-panel space-y-2 p-3.5">
                  <h3 className="font-display text-sm font-bold text-ink">
                    Multi-Element Priority (When Effects Clash)
                  </h3>
                  <ol className="list-decimal space-y-1 pl-4 text-ink-secondary">
                    {ELEMENTAL_RULES.multiElementPriority.map((line, i) => (
                      <li key={`elem-prio-${i}`} className="leading-relaxed">
                        {line}
                      </li>
                    ))}
                  </ol>
                  <p className="text-[11px] text-mako">{ELEMENTAL_RULES.ribbonPoisonRule}</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 4: W-ITEM DUPLICATION & GELNIKA SOURCE FARMING                  */}
      {/* =================================================================== */}
      {activeTab === 'items-sources' && (
        <div
          id="mechanics-items-sources"
          role="tabpanel"
          aria-labelledby="ff7-mech-tab-items-sources"
          className="space-y-6 scroll-mt-36 sm:scroll-mt-24"
        >
          {/* W-Item Duplication Guide */}
          <section
            id={MECHANICS_SECTION_IDS.wItemDuplication}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label={W_ITEM_GUIDE.title}
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">{W_ITEM_GUIDE.title}</h2>
              <span className="ff7-pill">Unpatched on Modern HD</span>
            </div>

            <div className="space-y-4 p-4 text-xs sm:p-5">
              <p className="leading-relaxed text-ink-secondary">{W_ITEM_GUIDE.summary}</p>
              <div className="ff7-panel-muted space-y-1 p-3 text-ink-secondary">
                <p>
                  <strong className="text-ink">Versions:</strong> {W_ITEM_GUIDE.supportedVersions}
                </p>
                <p>
                  <strong className="text-ink">Requirement:</strong> {W_ITEM_GUIDE.requirement}
                </p>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="ff7-panel space-y-2 p-3.5">
                  <h3 className="font-display text-sm font-bold text-ink">
                    Step-by-Step in Battle
                  </h3>
                  <ol className="list-decimal space-y-1.5 pl-4 text-ink-secondary">
                    {W_ITEM_GUIDE.steps.map((st, idx) => (
                      <li key={`witem-s-${idx}`} className="leading-relaxed">
                        {st}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="ff7-panel space-y-2 p-3.5">
                  <h3 className="font-display text-sm font-bold text-ink">
                    Best Battle Items to Duplicate
                  </h3>
                  <ul className="space-y-1.5 text-ink-secondary">
                    {W_ITEM_GUIDE.topBattleItems.map((it) => (
                      <li key={it.name} className="leading-relaxed">
                        <strong className="text-ink">{it.name}:</strong> {it.why}
                      </li>
                    ))}
                  </ul>
                  <p className="ff7-panel-muted p-2.5 text-[11px] leading-relaxed text-ink-secondary">
                    <strong className="text-ink">What about Stat Sources?</strong>{' '}
                    {W_ITEM_GUIDE.statSourceNote}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Yuffie Conformer + Morph Setup */}
          <section
            id={MECHANICS_SECTION_IDS.gelnikaFarmingSetup}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label={GELNIKA_FARMING_SETUP.title}
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                {GELNIKA_FARMING_SETUP.title}
              </h2>
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    view: 'sidequests',
                    subTab: 'flyers-gelnika',
                    targetId: 'gelnika-sources',
                  })
                }
                className="ff7-rail-btn text-xs"
              >
                <span>Open Gelnika Sidequest Table</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 p-4 text-xs sm:p-5">
              <p className="leading-relaxed text-ink-secondary">{GELNIKA_FARMING_SETUP.summary}</p>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="ff7-panel space-y-1.5 p-3.5">
                  <h3 className="font-display text-sm font-bold text-ink">
                    Why Conformer Breaks Morph
                  </h3>
                  <p className="leading-relaxed text-ink-secondary">
                    {GELNIKA_FARMING_SETUP.conformerRule}
                  </p>
                  <p className="leading-relaxed text-mako">
                    {GELNIKA_FARMING_SETUP.statCapRule}
                  </p>
                </div>
                <div className="ff7-panel space-y-1.5 p-3.5">
                  <h3 className="font-display text-sm font-bold text-ink">
                    Recommended Farming Loadout
                  </h3>
                  <ul className="list-disc space-y-1 pl-4 text-ink-secondary">
                    {GELNIKA_FARMING_SETUP.recommendedSetup.map((line, i) => (
                      <li key={`gelnika-setup-${i}`} className="leading-relaxed">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Exact Sunken Gelnika Room-by-Room Spawns */}
          <section
            id={MECHANICS_SECTION_IDS.gelnikaSourceRooms}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label="Exact Sunken Gelnika room spawns for all 6 Stat Sources"
          >
            <div className="ff7-window-header px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                Sunken Gelnika Room-by-Room Source Map (All 6 Stats)
              </h2>
            </div>

            <div className="grid gap-4 p-4 md:grid-cols-2 sm:p-5">
              {GELNIKA_ROOM_SPAWNS.map((room) => (
                <article key={room.id} className="ff7-panel flex flex-col gap-2.5 p-3.5 text-xs">
                  <div>
                    <h3 className="font-display text-sm font-bold text-ink">{room.room}</h3>
                    <p className="text-[11px] text-ink-muted">{room.encounterSummary}</p>
                  </div>

                  {room.spawns.length > 0 ? (
                    <div className="space-y-1.5">
                      {room.spawns.map((sp) => (
                        <div
                          key={`${room.id}-${sp.enemy}`}
                          className="ff7-panel-muted flex flex-wrap items-center justify-between gap-2 px-2.5 py-2"
                        >
                          <div>
                            <span className="font-semibold text-ink">{sp.enemy}</span>
                            {sp.extraNote && (
                              <span className="ml-1.5 text-[11px] text-ink-muted">
                                ({sp.extraNote})
                              </span>
                            )}
                          </div>
                          <span className="font-mono text-[11px] font-semibold text-mako">
                            {sp.source} ({sp.statGain})
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="ff7-panel-muted px-2.5 py-2 font-mono text-[11px] text-mako">
                      Safe Save Point — 0 random encounters
                    </div>
                  )}

                  <p className="mt-auto leading-relaxed text-ink-secondary">{room.tip}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 5: CHOCOBO BREEDING & RACING MECHANICS                          */}
      {/* =================================================================== */}
      {activeTab === 'chocobo-mechanics' && (
        <div
          id="mechanics-chocobo-mechanics"
          role="tabpanel"
          aria-labelledby="ff7-mech-tab-chocobo-mechanics"
          className="space-y-6 scroll-mt-36 sm:scroll-mt-24"
        >
          {/* Capture Formations */}
          <section
            id={MECHANICS_SECTION_IDS.chocoboCaptureFormations}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label="Exact wild Chocobo capture formations"
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <Feather className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-white">
                  Wild Chocobo Capture Formations (Good, Great &amp; Wonderful)
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    view: 'sidequests',
                    subTab: 'chocobo',
                    targetId: 'chocobo-step-1',
                  })
                }
                className="ff7-rail-btn text-xs"
              >
                <span>Open 6-Step Gold Chocobo Checklist</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-4 p-4 md:grid-cols-3 sm:p-5">
              {CHOCOBO_CAPTURE_FORMATIONS.map((cap) => (
                <article key={cap.id} className="ff7-panel flex flex-col gap-2 p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      {cap.rating} Chocobo
                    </h3>
                    <span className="rounded bg-emerald-700/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-200">
                      {cap.region}
                    </span>
                  </div>
                  <p className="italic text-ink-muted">&ldquo;{cap.billyQuote}&rdquo;</p>
                  <p className="leading-relaxed text-ink-secondary">
                    <strong className="text-ink">Look for:</strong> {cap.targetFormations}
                  </p>
                  {cap.alternateRegion && (
                    <p className="text-[11px] text-ink-muted">
                      <strong className="text-ink">Alternate:</strong> {cap.alternateRegion}
                    </p>
                  )}
                  <div className="ff7-panel-muted mt-auto p-2.5 text-[11px] leading-relaxed text-rose-700 dark:text-rose-300">
                    <strong>Avoid:</strong> {cap.warning}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* All 8 Chocobo Greens Table */}
          <section
            id={MECHANICS_SECTION_IDS.chocoboGreensTable}
            className="ff7-window overflow-hidden scroll-mt-36 sm:scroll-mt-24"
            aria-label="All 8 Chocobo Greens prices and effects"
          >
            <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 sm:px-5">
              <h2 className="font-display text-base font-bold text-white">
                All 8 Chocobo Greens — Prices, Capturing &amp; Stat Caps
              </h2>
              <span className="font-mono text-xs text-blue-100">
                10 Sylkis maxes Speed · 25 Sylkis maxes Cooperation (100)
              </span>
            </div>

            <div className="overflow-x-auto p-4 sm:p-5">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="ff7-panel-muted border-b ff7-divider text-[11px] font-semibold text-ink">
                    <th className="px-3 py-2">Green</th>
                    <th className="px-3 py-2">Price &amp; Shop</th>
                    <th className="px-3 py-2">Stable Feeding Effect</th>
                    <th className="px-3 py-2">Battle / Field Use</th>
                  </tr>
                </thead>
                <tbody className="divide-y ff7-divider">
                  {CHOCOBO_GREENS_TABLE.map((g) => (
                    <tr key={g.id} className="align-top">
                      <td className="px-3 py-2.5">
                        <div className="font-semibold text-ink">{g.name}</div>
                        {g.highlightRole && (
                          <span className="mt-0.5 inline-block font-mono text-[10px] font-semibold text-mako">
                            {g.highlightRole}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="font-mono font-semibold text-ink">{g.price}</div>
                        <div className="text-[11px] text-ink-muted">{g.vendor}</div>
                      </td>
                      <td className="px-3 py-2.5 leading-relaxed text-ink-secondary">
                        {g.stableGains}
                      </td>
                      <td className="px-3 py-2.5 leading-relaxed text-ink-secondary">
                        {g.battleUse}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Breeding Rules (Nuts, Win Thresholds, Cooldowns, Black-First Bug, Modern HD RNG) */}
          <section
            id={MECHANICS_SECTION_IDS.chocoboBreedingRules}
            className="space-y-4 scroll-mt-36 sm:scroll-mt-24"
            aria-label="Chocobo breeding rules and bug warnings"
          >
            <h2 className="font-display text-lg font-bold text-ink">
              Breeding Rules, Nuts, Win Thresholds &amp; Reload Quirk
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {CHOCOBO_BREEDING_RULES.map((rule) => (
                <article key={rule.id} className="ff7-window flex flex-col overflow-hidden">
                  <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                    <h3 className="font-display text-base font-bold text-white">{rule.title}</h3>
                    <span className="ff7-pill">{rule.badge}</span>
                  </div>
                  <div className="flex flex-1 flex-col space-y-2.5 p-4 text-xs">
                    <p className="leading-relaxed text-ink-secondary">{rule.summary}</p>
                    <ul className="list-disc space-y-1 pl-4 text-ink-secondary">
                      {rule.bullets.map((b, i) => (
                        <li key={`${rule.id}-b-${i}`} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                    {rule.tip && (
                      <div className="ff7-panel-muted mt-auto p-2.5 leading-relaxed text-ink-secondary">
                        <strong className="text-ink">Tip:</strong> {rule.tip}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Racing Controls, Terrain Bug, Teioh Scaling & Ester's Bundle */}
          <section
            id={MECHANICS_SECTION_IDS.chocoboRacingTeioh}
            className="space-y-4 scroll-mt-36 sm:scroll-mt-24"
            aria-label="Chocobo racing controls, Teioh scaling, and S-Class prizes"
          >
            <h2 className="font-display text-lg font-bold text-ink">
              Chocobo Racing, Terrain Reversal Bug, Teioh &amp; S-Class Prizes
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {CHOCOBO_RACING_RULES.map((rule) => (
                <article key={rule.id} className="ff7-window flex flex-col overflow-hidden">
                  <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                    <h3 className="font-display text-base font-bold text-white">{rule.title}</h3>
                    <span className="ff7-pill">{rule.badge}</span>
                  </div>
                  <div className="flex flex-1 flex-col space-y-2.5 p-4 text-xs">
                    <p className="leading-relaxed text-ink-secondary">{rule.summary}</p>
                    <ul className="list-disc space-y-1 pl-4 text-ink-secondary">
                      {rule.bullets.map((b, i) => (
                        <li key={`${rule.id}-b-${i}`} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                    {rule.tip && (
                      <div className="ff7-panel-muted mt-auto p-2.5 leading-relaxed text-ink-secondary">
                        <strong className="text-ink">Tip:</strong> {rule.tip}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
