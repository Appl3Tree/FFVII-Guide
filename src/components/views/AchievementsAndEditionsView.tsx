import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  GitCompare,
  Monitor,
  Search,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDITION_DELTAS,
  LEGACY_STEAM_2013_ACHIEVEMENTS,
} from '../../data/achievementsAndEditions';
import { TOTAL_TRACKABLES } from '../../data/progressIds';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import type {
  AchievementGrade,
  EditionFocus,
  LegacySteamAchievement,
  NavigationTarget,
} from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { RecoveryBadge } from '../ui/RecoveryBadge';

export interface AchievementsAndEditionsViewProps {
  checked: Readonly<Record<string, boolean>>;
  onToggleChecked: (id: string, value?: boolean) => void;
  editionFocus: EditionFocus;
  spoilerSafe: boolean;
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  subTab?: string;
  navNonce?: number;
}

type ActiveSubTab = 'modern' | 'legacy' | 'editions';
const ACH_TAB_ORDER: readonly ActiveSubTab[] = ['modern', 'legacy', 'editions'];
type ModernFilter = 'all' | AchievementGrade | 'missable' | 'remaining';
type LegacyFilter = 'all' | LegacySteamAchievement['category'];

const GRADE_STYLE: Record<AchievementGrade, string> = {
  platinum: 'ff7-materia-independent',
  gold: 'ff7-materia-command',
  silver: 'ff7-materia-support',
  bronze: 'ff7-materia-magic',
};

function normalizeSubTab(raw?: string, fallbackFocus?: EditionFocus): ActiveSubTab {
  if (raw === 'legacy') return 'legacy';
  if (raw === 'editions') return 'editions';
  if (raw === 'modern') return 'modern';
  return fallbackFocus === 'legacy-steam-ps1' ? 'legacy' : 'modern';
}

export function AchievementsAndEditionsView({
  checked,
  onToggleChecked,
  editionFocus,
  spoilerSafe,
  onNavigate,
  targetId,
  subTab,
  navNonce,
}: AchievementsAndEditionsViewProps) {
  const [activeTab, setActiveTab] = useState<ActiveSubTab>(() =>
    normalizeSubTab(subTab, editionFocus),
  );
  const [modernFilter, setModernFilter] = useState<ModernFilter>('all');
  const [legacyFilter, setLegacyFilter] = useState<LegacyFilter>('all');
  const [query, setQuery] = useState('');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!subTab && !targetId) return;
    if (subTab) {
      setActiveTab(normalizeSubTab(subTab, editionFocus));
    } else if (targetId?.startsWith('legacy-')) {
      setActiveTab('legacy');
    } else if (targetId?.startsWith('delta-')) {
      setActiveTab('editions');
    } else if (targetId?.startsWith('ach-')) {
      setActiveTab('modern');
    }
    setModernFilter('all');
    setLegacyFilter('all');
    setQuery('');
  }, [subTab, targetId, navNonce, editionFocus]);

  useTargetHighlight(targetId, navNonce, true);

  function switchTab(next: ActiveSubTab) {
    setActiveTab(next);
    setModernFilter('all');
    setLegacyFilter('all');
    setQuery('');
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % ACH_TAB_ORDER.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + ACH_TAB_ORDER.length) % ACH_TAB_ORDER.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = ACH_TAB_ORDER.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const target = ACH_TAB_ORDER[nextIdx];
    if (target) {
      switchTab(target);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const modernStats = useMemo(() => {
    const done = ACHIEVEMENTS.filter((a) => checked[a.checkId] === true).length;
    const gsTotal = ACHIEVEMENTS.reduce((s, a) => s + (a.xboxGamerscore ?? 0), 0);
    const gsDone = ACHIEVEMENTS.reduce(
      (s, a) => s + (checked[a.checkId] === true ? (a.xboxGamerscore ?? 0) : 0),
      0,
    );
    const missable = ACHIEVEMENTS.filter(
      (a) => a.recovery === 'permanent-missable',
    ).length;
    return { done, gsTotal, gsDone, missable };
  }, [checked]);

  const legacyDone = useMemo(
    () =>
      LEGACY_STEAM_2013_ACHIEVEMENTS.filter((a) => checked[a.checkId] === true).length,
    [checked],
  );

  const filteredModern = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACHIEVEMENTS.filter((ach) => {
      if (modernFilter === 'missable' && ach.recovery !== 'permanent-missable') {
        return false;
      }
      if (modernFilter === 'remaining' && checked[ach.checkId] === true) return false;
      if (
        modernFilter !== 'all' &&
        modernFilter !== 'missable' &&
        modernFilter !== 'remaining' &&
        ach.grade !== modernFilter
      ) {
        return false;
      }
      if (!q) return true;
      const tip = spoilerSafe ? (ach.spoilerSafeTip ?? ach.roadmapTip) : ach.roadmapTip;
      return `${ach.name} ${ach.description} ${ach.grade} ${ach.cutoffNote ?? ''} ${tip}`
        .toLowerCase()
        .includes(q);
    });
  }, [modernFilter, query, checked, spoilerSafe]);

  const filteredLegacy = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEGACY_STEAM_2013_ACHIEVEMENTS.filter((leg) => {
      if (legacyFilter !== 'all' && leg.category !== legacyFilter) return false;
      if (!q) return true;
      return `${leg.name} ${leg.description} ${leg.category} ${leg.missableNote ?? ''} ${leg.modernEquivalent ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [legacyFilter, query]);

  return (
    <div className="space-y-5">
      {/* Header & Sub-Tabs */}
      <section className="ff7-window overflow-hidden">
        <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                Trophies (32), Legacy Steam 2013 (36) &amp; Edition Deltas (6)
              </h1>
              <p className="text-xs text-blue-100">
                Modern HD PS4/PS5 (32) · Xbox &amp; Steam 2026 App 3837340 (31 /{' '}
                {modernStats.gsTotal.toLocaleString()}G) · Separate Legacy Steam 2013 table
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-emerald-300">
            {modernStats.done}/32 Modern · {modernStats.gsDone.toLocaleString()}/
            {modernStats.gsTotal.toLocaleString()}G
          </span>
        </div>

        <div className="flex flex-wrap gap-2 p-4" role="tablist" aria-label="Achievements tabs">
          <button
            id="ff7-ach-tab-modern"
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'modern'}
            aria-controls="ff7-ach-panel-modern"
            tabIndex={activeTab === 'modern' ? 0 : -1}
            onClick={() => switchTab('modern')}
            onKeyDown={(e) => handleTabKeyDown(e, 0)}
            className={
              activeTab === 'modern'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span>Modern HD Trophies ({modernStats.done}/32 · 1,000G)</span>
          </button>
          <button
            id="ff7-ach-tab-legacy"
            ref={(el) => {
              tabRefs.current[1] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'legacy'}
            aria-controls="ff7-ach-panel-legacy"
            tabIndex={activeTab === 'legacy' ? 0 : -1}
            onClick={() => switchTab('legacy')}
            onKeyDown={(e) => handleTabKeyDown(e, 1)}
            className={
              activeTab === 'legacy'
                ? 'ff7-btn-secondary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Monitor className="h-4 w-4" aria-hidden="true" />
            <span>Legacy Steam 2013 · App 39140 ({legacyDone}/36)</span>
          </button>
          <button
            id="ff7-ach-tab-editions"
            ref={(el) => {
              tabRefs.current[2] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'editions'}
            aria-controls="ff7-ach-panel-editions"
            tabIndex={activeTab === 'editions' ? 0 : -1}
            onClick={() => switchTab('editions')}
            onKeyDown={(e) => handleTabKeyDown(e, 2)}
            className={
              activeTab === 'editions'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <GitCompare className="h-4 w-4" aria-hidden="true" />
            <span>6 Edition Deltas (HD vs Steam 2013 vs PS1)</span>
          </button>
        </div>
      </section>

      {/* SUB-TAB 1: 32 MODERN HD TROPHIES / 31 XBOX 1,000G */}
      {activeTab === 'modern' && (
        <div
          id="ff7-ach-panel-modern"
          role="tabpanel"
          aria-labelledby="ff7-ach-tab-modern"
          className="space-y-4"
        >
          {/* Trophy-Safe Built-In Boosters Banner */}
          <section className="ff7-gate-safe flex items-start gap-3 rounded-lg p-4 text-xs">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h2 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                100% Trophy &amp; Achievement-Safe Built-In Boosters (Modern HD Remaster)
              </h2>
              <p className="text-ink-secondary">
                All three built-in Modern HD toggles — <strong>L3 (3× Speed)</strong>,{' '}
                <strong>R3 (Battle Enhancement: Max HP/MP + Instant Limit)</strong>, and{' '}
                <strong>L3 + R3 (No Random Encounters)</strong> — NEVER disable Trophies or
                Achievements on PS4/PS5, Xbox, Switch, or Steam 2026 (App 3837340)!
              </p>
            </div>
          </section>

          {/* Filters & Progress */}
          <section className="ff7-window space-y-3 p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', 'All 32'],
                  ['platinum', 'Platinum (1)'],
                  ['gold', 'Gold (5 · 70G)'],
                  ['silver', 'Silver (13 · 35G)'],
                  ['bronze', 'Bronze (13 · 15G)'],
                  ['missable', `Missable (${modernStats.missable})`],
                  ['remaining', 'Remaining'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={modernFilter === id}
                  onClick={() => setModernFilter(id)}
                  className={
                    modernFilter === id
                      ? 'ff7-btn-primary py-1 text-xs'
                      : 'ff7-btn py-1 text-xs'
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Modern trophies, Gamerscore, or roadmap tips..."
                aria-label="Search Modern HD trophies"
                className="ff7-input py-1.5 pl-8 text-xs"
              />
            </div>

            <progress
              className="ff7-progress ff7-progress-sm"
              max={ACHIEVEMENTS.length}
              value={modernStats.done}
              aria-label="Modern trophy completion"
            />
          </section>

          {/* 32 Trophy Cards */}
          <div className="grid gap-3 md:grid-cols-2">
            {filteredModern.map((ach) => (
              <article
                key={ach.id}
                id={ach.id}
                className="ff7-window scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <CheckBoxRow
                      id={`ach-row-${ach.checkId}`}
                      checked={checked[ach.checkId] === true}
                      onToggle={() => onToggleChecked(ach.checkId)}
                      label={ach.name}
                      badge={
                        <span className="flex flex-wrap items-center gap-1.5">
                          <span className={`ff7-pill ${GRADE_STYLE[ach.grade]}`}>
                            {ach.grade.toUpperCase()}
                            {ach.xboxGamerscore ? ` · ${ach.xboxGamerscore}G` : ' · PS Only'}
                          </span>
                          <RecoveryBadge status={ach.recovery} compact />
                        </span>
                      }
                      subtitle={ach.description}
                    />
                  </div>
                  {ach.linkedView && (
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: ach.linkedView! })}
                      className="ff7-btn shrink-0 py-1 text-[11px]"
                    >
                      <span>Open Guide</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <p className="pl-1 leading-relaxed text-ink-secondary">
                  <strong className="text-mako">Roadmap:</strong>{' '}
                  <SpoilerText
                    safeText={ach.spoilerSafeTip ?? ach.roadmapTip}
                    spoilerText={ach.spoilerSafeTip ? ach.roadmapTip : undefined}
                    spoilerSafe={spoilerSafe}
                  />
                </p>
                {ach.cutoffNote && (
                  <p className="rounded bg-[#be123c] px-2.5 py-1 font-semibold text-white">
                    Cutoff: {ach.cutoffNote}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SEPARATED LEGACY STEAM 2013 (APP 39140 · 36 ACHIEVEMENTS) */}
      {activeTab === 'legacy' && (
        <div
          id="ff7-ach-panel-legacy"
          role="tabpanel"
          aria-labelledby="ff7-ach-tab-legacy"
          className="space-y-4"
        >
          <section className="ff7-gate-pending space-y-2 rounded-lg p-4 text-xs">
            <div className="flex items-center gap-2">
              <Sparkles
                className="h-4 w-4 text-amber-800 dark:text-amber-300"
                aria-hidden="true"
              />
              <h2 className="font-display text-base font-bold text-ink">
                Legacy PC / Steam 2013 (App 39140) — Separate 36-Achievement List
              </h2>
            </div>
            <p className="text-ink-secondary">
              This table is kept separate from the Modern 32 PS4/PS5 / 31 Xbox &amp; Steam 2026
              (App 3837340) checklist and does <strong>not</strong> inflate the {TOTAL_TRACKABLES}
              -item True 100% completion counter. Legacy Steam 2013 includes per-hero Lv.1 Limit
              Break
              achievements plus extra completion grinds (such as <strong>Master of Gil</strong>{' '}
              99,999,999 Gil) without Modern HD’s built-in L3/R3 boosters.
            </p>
          </section>

          <section className="ff7-window space-y-3 p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', `All ${LEGACY_STEAM_2013_ACHIEVEMENTS.length}`],
                  ['story', 'Story'],
                  ['limit-lv1', 'Lv.1 Limits'],
                  ['completion', 'Completion'],
                  ['minigame', 'Minigame'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={legacyFilter === id}
                  onClick={() => setLegacyFilter(id)}
                  className={
                    legacyFilter === id
                      ? 'ff7-btn-secondary py-1 text-xs'
                      : 'ff7-btn py-1 text-xs'
                  }
                >
                  {label}
                </button>
              ))}

              <div className="relative min-w-[200px] flex-1">
                <Search
                  className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Legacy Steam 2013 achievements..."
                  aria-label="Search Legacy Steam 2013 achievements"
                  className="ff7-input py-1.5 pl-8 text-xs"
                />
              </div>
            </div>
          </section>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredLegacy.map((leg) => (
              <article
                key={leg.id}
                id={leg.id}
                className="ff7-window scroll-mt-36 space-y-2 p-4 text-xs lg:scroll-mt-24"
              >
                <CheckBoxRow
                  id={`legacy-row-${leg.checkId}`}
                  checked={checked[leg.checkId] === true}
                  onToggle={() => onToggleChecked(leg.checkId)}
                  compact
                  monoTag={leg.category.toUpperCase()}
                  label={leg.name}
                  badge={
                    <span className="ff7-pill ff7-materia-support">Steam 2013</span>
                  }
                  subtitle={leg.description}
                />
                {leg.modernEquivalent && (
                  <p className="pl-1 text-ink-muted">
                    <strong className="text-ink">Modern Equivalent:</strong>{' '}
                    {leg.modernEquivalent}
                  </p>
                )}
                {leg.missableNote && (
                  <p className="rounded bg-[#be123c] px-2.5 py-1 font-semibold text-white">
                    {leg.missableNote}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: 6 EDITION DELTAS */}
      {activeTab === 'editions' && (
        <div
          id="ff7-ach-panel-editions"
          role="tabpanel"
          aria-labelledby="ff7-ach-tab-editions"
          className="space-y-4"
        >
          {EDITION_DELTAS.map((delta) => (
            <article
              key={delta.id}
              id={delta.id}
              className="ff7-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
            >
              <div className="ff7-window-header px-5 py-3">
                <h2 className="font-display text-lg font-bold text-white">
                  {delta.topic}
                </h2>
              </div>
              <div className="space-y-3 p-5 text-xs">
                <div className="grid gap-3 md:grid-cols-3">
                  <div className="ff7-panel space-y-1 p-3">
                    <p className="font-display text-xs font-bold uppercase tracking-wide text-mako">
                      Modern HD Remaster (PS4/Xbox/Switch/Steam 2026)
                    </p>
                    <p className="leading-relaxed text-ink-secondary">{delta.modernHd}</p>
                  </div>
                  <div className="ff7-panel space-y-1 p-3">
                    <p className="font-display text-xs font-bold uppercase tracking-wide text-steel">
                      Legacy Steam 2013 (App 39140)
                    </p>
                    <p className="leading-relaxed text-ink-secondary">
                      {delta.legacySteam2013}
                    </p>
                  </div>
                  <div className="ff7-panel space-y-1 p-3">
                    <p className="font-display text-xs font-bold uppercase tracking-wide text-ink-muted">
                      PS1 Original (1997)
                    </p>
                    <p className="leading-relaxed text-ink-secondary">{delta.ps1Original}</p>
                  </div>
                </div>
                <p className="ff7-panel-muted p-3 text-ink-secondary">
                  <strong className="text-ink">100% Route Impact:</strong> {delta.impactNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
