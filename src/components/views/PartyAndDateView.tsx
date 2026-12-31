import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Heart,
  Search,
  ShieldAlert,
  Swords,
  Users,
} from 'lucide-react';
import {
  BARRET_DATE_ROUTE,
  DATE_STARTING_SCORES,
  PARTY_CHARACTERS,
} from '../../data/partyAndDate';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import type {
  AffectionVector,
  NavigationTarget,
} from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { RecoveryBadge } from '../ui/RecoveryBadge';

export interface PartyAndDateViewProps {
  checked: Readonly<Record<string, boolean>>;
  onToggleChecked: (id: string, value?: boolean) => void;
  spoilerSafe: boolean;
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  subTab?: string;
  navNonce?: number;
}

type ActiveSubTab = 'roster' | 'date';
const PARTY_TAB_ORDER: readonly ActiveSubTab[] = ['roster', 'date'];
type RosterFilter = 'all' | 'core' | 'optional' | 'missable';

function formatDelta(n: number): string {
  if (n > 0) return `+${n}`;
  return String(n);
}

export function PartyAndDateView({
  checked,
  onToggleChecked,
  spoilerSafe,
  targetId,
  subTab,
  navNonce,
}: PartyAndDateViewProps) {
  const [activeTab, setActiveTab] = useState<ActiveSubTab>(() =>
    subTab === 'date' ? 'date' : 'roster',
  );
  const [rosterFilter, setRosterFilter] = useState<RosterFilter>('all');
  const [query, setQuery] = useState('');
  const [expandedHeroes, setExpandedHeroes] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const limitOwnerId = useMemo(() => {
    if (!targetId?.startsWith('limit-')) return null;
    return (
      PARTY_CHARACTERS.find((c) => c.limitBreaks.some((l) => l.id === targetId))?.id ??
      null
    );
  }, [targetId]);

  useEffect(() => {
    if (!subTab && !targetId) return;
    if (subTab === 'date' || targetId === 'date-route' || targetId?.startsWith('date-')) {
      setActiveTab('date');
    } else {
      setActiveTab('roster');
      if (targetId) {
        const owner = PARTY_CHARACTERS.find(
          (c) =>
            c.id === targetId ||
            c.ultimateWeapon.checkId === targetId ||
            c.limitBreaks.some((l) => l.id === targetId),
        );
        if (owner && (owner.id === targetId || targetId.startsWith('limit-'))) {
          setExpandedHeroes((prev) => ({ ...prev, [owner.id]: true }));
        }
      }
    }
    setRosterFilter('all');
    setQuery('');
  }, [subTab, targetId, navNonce]);

  const targetReady =
    !targetId ||
    activeTab === 'date' ||
    !limitOwnerId ||
    expandedHeroes[limitOwnerId] === true;
  useTargetHighlight(targetId, navNonce, targetReady);

  function switchTab(next: ActiveSubTab) {
    setActiveTab(next);
    setRosterFilter('all');
    setQuery('');
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (idx + 1) % PARTY_TAB_ORDER.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + PARTY_TAB_ORDER.length) % PARTY_TAB_ORDER.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = PARTY_TAB_ORDER.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const target = PARTY_TAB_ORDER[nextIdx];
    if (target) {
      switchTab(target);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const stats = useMemo(() => {
    const heroesDone = PARTY_CHARACTERS.filter((c) => checked[c.checkId] === true).length;
    const allLimits = PARTY_CHARACTERS.flatMap((c) => c.limitBreaks);
    const limitsDone = allLimits.filter((l) => checked[l.checkId] === true).length;
    const uwpnsDone = PARTY_CHARACTERS.filter(
      (c) => checked[c.ultimateWeapon.checkId] === true,
    ).length;
    return {
      heroesDone,
      limitsDone,
      totalLimits: allLimits.length,
      uwpnsDone,
    };
  }, [checked]);

  const filteredHeroes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PARTY_CHARACTERS.filter((ch) => {
      if (rosterFilter === 'core' && ch.optional) return false;
      if (rosterFilter === 'optional' && !ch.optional) return false;
      if (
        rosterFilter === 'missable' &&
        ch.ultimateWeapon.recovery !== 'permanent-missable' &&
        !ch.limitBreaks.some((l) => l.recovery === 'permanent-missable')
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        ch.name,
        !spoilerSafe ? ch.spoilerName ?? '' : '',
        ch.role,
        ch.weaponType,
        ch.ultimateWeapon.name,
        ch.ultimateWeapon.location,
        ...ch.limitBreaks.map((l) => `${l.name} ${l.effect}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [rosterFilter, query, spoilerSafe]);

  // Dynamically compute final Barret Date affection summary from BARRET_DATE_ROUTE
  const dateSummary = useMemo(() => {
    const lastChoice = BARRET_DATE_ROUTE[BARRET_DATE_ROUTE.length - 1];
    const finalTotals: AffectionVector = lastChoice
      ? lastChoice.runningTotals
      : DATE_STARTING_SCORES;
    const highestRival = Math.max(
      finalTotals.aeris,
      finalTotals.tifa,
      finalTotals.yuffie,
    );
    const margin = finalTotals.barret - highestRival;
    return { finalTotals, margin };
  }, []);

  const allExpanded = useMemo(
    () => PARTY_CHARACTERS.every((c) => expandedHeroes[c.id] === true),
    [expandedHeroes],
  );

  function toggleAllLimits() {
    if (allExpanded) {
      setExpandedHeroes({});
    } else {
      const next: Record<string, boolean> = {};
      for (const ch of PARTY_CHARACTERS) next[ch.id] = true;
      setExpandedHeroes(next);
    }
  }

  return (
    <div className="space-y-5">
      {/* Header & Sub-Tabs */}
      <section className="ff7-window overflow-hidden">
        <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <Users className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                Party (9), Limit Breaks (55), Ultimate Weapons &amp; Barret Date
              </h1>
              <p className="text-xs text-blue-100">
                See how to recruit each character, learn their Limit Breaks, find their best weapons, and get Barret’s date.
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-emerald-300">
            {stats.heroesDone}/9 Heroes · {stats.limitsDone}/{stats.totalLimits} Limits ·{' '}
            {stats.uwpnsDone}/9 Ultimate Weapons
          </span>
        </div>

        <div className="flex flex-wrap gap-2 p-4" role="tablist" aria-label="Party sections">
          <button
            id="ff7-party-tab-roster"
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'roster'}
            aria-controls="ff7-party-panel-roster"
            tabIndex={activeTab === 'roster' ? 0 : -1}
            onClick={() => switchTab('roster')}
            onKeyDown={(e) => handleTabKeyDown(e, 0)}
            className={
              activeTab === 'roster'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Swords className="h-4 w-4" aria-hidden="true" />
            <span>9 Heroes, 55 Limits &amp; Ultimate Weapons</span>
          </button>
          <button
            id="ff7-party-tab-date"
            ref={(el) => {
              tabRefs.current[1] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'date'}
            aria-controls="date-route"
            tabIndex={activeTab === 'date' ? 0 : -1}
            onClick={() => switchTab('date')}
            onKeyDown={(e) => handleTabKeyDown(e, 1)}
            className={
              activeTab === 'date'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Heart className="h-4 w-4" aria-hidden="true" />
            <span>Barret Date Planner · Best Bromance ({BARRET_DATE_ROUTE.length} Choices)</span>
          </button>
        </div>
      </section>

      {/* SUB-TAB 1: 9 HEROES, 55 LIMITS & 9 ULTIMATE WEAPONS */}
      {activeTab === 'roster' && (
        <div
          id="ff7-party-panel-roster"
          role="tabpanel"
          aria-labelledby="ff7-party-tab-roster"
          className="space-y-4"
        >
          {/* Controls & Live Progress */}
          <section className="ff7-window space-y-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', 'All 9 Heroes'],
                    ['core', '7 Story Recruits'],
                    ['optional', 'Optional 2 (Yuffie & Vincent)'],
                    ['missable', 'Missable Limit Breaks & Weapons'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={rosterFilter === id}
                    onClick={() => setRosterFilter(id)}
                    className={
                      rosterFilter === id
                        ? 'ff7-btn-primary py-1 text-xs'
                        : 'ff7-btn py-1 text-xs'
                    }
                  >
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleAllLimits}
                className="ff7-btn-secondary py-1 text-xs"
              >
                {allExpanded ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Collapse All 55 Limits</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Expand All 55 Limits</span>
                  </>
                )}
              </button>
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
                placeholder="Search hero, Limit Break, or Ultimate Weapon..."
                aria-label="Search party roster, limits, and ultimate weapons"
                className="ff7-input py-1.5 pl-8 text-xs"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="ff7-panel-muted space-y-1 p-2.5">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-ink-muted">Party Recruited</span>
                  <span className="font-bold text-ink">{stats.heroesDone}/9</span>
                </div>
                <progress
                  className="ff7-progress ff7-progress-sm"
                  max={9}
                  value={stats.heroesDone}
                />
              </div>
              <div className="ff7-panel-muted space-y-1 p-2.5">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-ink-muted">All Limit Breaks</span>
                  <span className="font-bold text-ink">
                    {stats.limitsDone}/{stats.totalLimits}
                  </span>
                </div>
                <progress
                  className="ff7-progress ff7-progress-sm"
                  max={stats.totalLimits}
                  value={stats.limitsDone}
                />
              </div>
              <div className="ff7-panel-muted space-y-1 p-2.5">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-ink-muted">Ultimate Weapons</span>
                  <span className="font-bold text-ink">{stats.uwpnsDone}/9</span>
                </div>
                <progress
                  className="ff7-progress ff7-progress-sm"
                  max={9}
                  value={stats.uwpnsDone}
                />
              </div>
            </div>
          </section>

          {/* Hero Cards */}
          {filteredHeroes.map((ch) => {
            const heroLimitsDone = ch.limitBreaks.filter(
              (l) => checked[l.checkId] === true,
            ).length;
            const isExpanded = expandedHeroes[ch.id] === true;
            const uw = ch.ultimateWeapon;

            return (
              <article
                key={ch.id}
                id={ch.id}
                className="ff7-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
              >
                <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`ff7-pill era-${ch.joinDisc}`}>
                      {ch.joinDisc.replace('-', ' ').toUpperCase()}
                    </span>
                    <h2 className="font-display text-lg font-bold text-white">
                      <SpoilerText
                        safeText={ch.name}
                        spoilerText={ch.spoilerName}
                        spoilerSafe={spoilerSafe}
                      />
                    </h2>
                    {ch.optional && (
                      <span className="ff7-pill ff7-materia-command">Optional Recruit</span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-emerald-300">
                    {ch.weaponType} · {heroLimitsDone}/{ch.limitBreaks.length} Limits
                  </span>
                </div>

                <div className="space-y-4 p-5">
                  {/* Hero Recruitment CheckBox */}
                  <CheckBoxRow
                    id={`hero-${ch.checkId}`}
                    checked={checked[ch.checkId] === true}
                    onToggle={() => onToggleChecked(ch.checkId)}
                    label={
                      <SpoilerText
                        safeText={`${ch.name} — ${ch.role}`}
                        spoilerText={
                          ch.spoilerName ? `${ch.spoilerName} — ${ch.role}` : undefined
                        }
                        spoilerSafe={spoilerSafe}
                      />
                    }
                    subtitle={
                      <span>
                        <strong>How to Recruit:</strong>{' '}
                        <SpoilerText
                          safeText={ch.recruitment}
                          spoilerText={ch.spoilerRecruitment}
                          spoilerSafe={spoilerSafe}
                        />{' '}
                        · <strong>Strengths:</strong> {ch.statProfile}
                      </span>
                    }
                  />

                  {ch.notes && (
                    <p className="text-xs italic text-ink-muted">{ch.notes}</p>
                  )}

                  {/* Ultimate Weapon Card with Hidden Damage Formula & 0-AP-Growth Warning */}
                  <div
                    id={uw.checkId}
                    className={`scroll-mt-36 space-y-2 rounded-lg p-3.5 lg:scroll-mt-24 ${
                      uw.recovery === 'permanent-missable'
                        ? 'ff7-ponr-card'
                        : 'ff7-panel-muted'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold uppercase tracking-widest text-mako">
                        Ultimate Weapon
                      </span>
                      {uw.growth.startsWith('None') ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-800 px-2 py-0.5 text-[11px] font-bold text-white dark:bg-amber-300 dark:text-slate-950">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          <span>Materia Earns No AP</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2 py-0.5 text-[11px] font-bold text-white dark:bg-emerald-400 dark:text-slate-950">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>The Only Ultimate Weapon With Normal AP Growth</span>
                        </span>
                      )}
                    </div>

                    <CheckBoxRow
                      id={`uwpn-${uw.checkId}`}
                      checked={checked[uw.checkId] === true}
                      onToggle={() => onToggleChecked(uw.checkId)}
                      monoTag={`ATK ${uw.attack} · ACC ${uw.accuracy} · MAG +${uw.magicBonus}`}
                      label={uw.name}
                      badge={<RecoveryBadge status={uw.recovery} compact />}
                      subtitle={
                        <span>
                          <strong>Slots:</strong> {uw.slots} ({uw.growth}) ·{' '}
                          <strong>Location:</strong> {uw.location}
                        </span>
                      }
                    />

                    <div className="space-y-1 pl-1 text-xs">
                      <p className="text-ink-secondary">
                        <strong className="text-ink">How Damage Scales:</strong>{' '}
                        <code className="rounded bg-blue-950/10 px-1.5 py-0.5 text-[11px] dark:bg-slate-950/70">
                          {uw.formula}
                        </code>
                      </p>
                      {uw.specialNotes && (
                        <p className="text-ink-secondary">{uw.specialNotes}</p>
                      )}
                      {uw.cutoffNote && (
                        <p className="rounded bg-[#be123c] px-2.5 py-1 font-semibold text-white">
                          Cutoff: {uw.cutoffNote}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Expandable Per-Hero Limit Break Table (ALL 55 Checkboxes!) */}
                  <div className="ff7-panel overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedHeroes((prev) => ({
                          ...prev,
                          [ch.id]: !prev[ch.id],
                        }))
                      }
                      className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm font-bold text-ink transition-colors hover:bg-[var(--bg-hover)]"
                    >
                      <span>
                        Limit Breaks ({heroLimitsDone}/{ch.limitBreaks.length} unlocked — Lv.1 to
                        Lv.4 Manual)
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="space-y-2 border-t p-3.5 ff7-divider">
                        {ch.limitBreaks.map((lim) => (
                          <div
                            key={lim.id}
                            id={lim.id}
                            className="scroll-mt-36 lg:scroll-mt-24"
                          >
                            <CheckBoxRow
                              id={`limit-${lim.checkId}`}
                              checked={checked[lim.checkId] === true}
                              onToggle={() => onToggleChecked(lim.checkId)}
                              compact
                              monoTag={`Lv.${lim.level}-${lim.slot}`}
                              label={lim.name}
                              badge={
                                <span className="flex flex-wrap items-center gap-1.5">
                                  {lim.level === 4 && (
                                    <span className="ff7-pill ff7-materia-summon">
                                      Lv.4 Manual
                                    </span>
                                  )}
                                  <RecoveryBadge status={lim.recovery} compact />
                                </span>
                              }
                              subtitle={
                                <span className="space-y-0.5 block">
                                  <span>
                                    <strong>Unlock:</strong> {lim.unlockRequirement} ·{' '}
                                    <strong>Effect:</strong> {lim.effect}
                                  </span>
                                  {lim.manualAcquisition && (
                                    <span className="block text-mako">
                                      <strong>Manual:</strong> {lim.manualAcquisition}
                                    </span>
                                  )}
                                  {lim.cutoffNote && (
                                    <span className="block font-semibold text-meteor">
                                      <strong>Cutoff:</strong> {lim.cutoffNote}
                                    </span>
                                  )}
                                </span>
                              }
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* SUB-TAB 2: BARRET DATE PLANNER (BEST BROMANCE) */}
      {activeTab === 'date' && (
        <div
          id="date-route"
          role="tabpanel"
          aria-labelledby="ff7-party-tab-date"
          className="scroll-mt-36 space-y-4 lg:scroll-mt-24"
        >
          {/* Affection Score Summary Plate & Interactive Best Bromance Trophy Checkbox */}
          <section className="ff7-window space-y-4 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="ff7-pill recovery-permanent-missable">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PERMANENTLY MISSABLE · DISC 1 STOP 13 CUTOFF</span>
                </span>
                <h2 className="font-display text-xl font-bold text-ink">
                  How to Get the Barret Date (Best Bromance)
                </h2>
                <p className="text-xs text-ink-secondary">
                  Your choices change a hidden score for each party member. Barret needs more points
                  than everyone else before your second Gold Saucer visit. For tied scores, the game
                  picks Aeris first, then Tifa, Yuffie, and finally Barret. No glitches needed.
                </p>
              </div>
              <span className="ff7-pill recovery-revisitable">
                Barret Wins by {dateSummary.margin} Points
              </span>
            </div>

            {/* Interactive Best Bromance Trophy Checkbox */}
            <CheckBoxRow
              id="date-ach-best-bromance"
              checked={checked['ach-best-bromance'] === true}
              onToggle={() => onToggleChecked('ach-best-bromance')}
              monoTag="BRONZE · 15G"
              label="Best Bromance Trophy — Go on a date with Barret in the Gold Saucer"
              badge={<RecoveryBadge status="permanent-missable" compact />}
              subtitle="Triggers immediately when Barret knocks on Cloud’s Haunted Hotel door during Gold Saucer 2nd Visit (Stop 13)."
            />

            {/* Starting vs Final Affection Score Plate (Computed Dynamically!) */}
            <div className="grid gap-3 md:grid-cols-2">
              <div className="ff7-panel-muted space-y-2 p-3.5">
                <p className="font-display text-xs font-bold uppercase tracking-widest text-ink-muted">
                  Hidden Starting Affection (New Game)
                </p>
                <div className="grid grid-cols-4 gap-2 text-center font-mono text-xs">
                  <div className="ff7-panel p-2">
                    <span className="block text-ink-muted">Aeris</span>
                    <strong className="text-base text-ink">{DATE_STARTING_SCORES.aeris}</strong>
                  </div>
                  <div className="ff7-panel p-2">
                    <span className="block text-ink-muted">Tifa</span>
                    <strong className="text-base text-ink">{DATE_STARTING_SCORES.tifa}</strong>
                  </div>
                  <div className="ff7-panel p-2">
                    <span className="block text-ink-muted">Yuffie</span>
                    <strong className="text-base text-ink">{DATE_STARTING_SCORES.yuffie}</strong>
                  </div>
                  <div className="ff7-panel p-2">
                    <span className="block text-ink-muted">Barret</span>
                    <strong className="text-base text-meteor">
                      {DATE_STARTING_SCORES.barret}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="ff7-gate-safe space-y-2 rounded-lg p-3.5">
                <p className="font-display text-xs font-bold uppercase tracking-widest text-mako">
                  Final Scores Following All {BARRET_DATE_ROUTE.length} Choices
                </p>
                <div className="grid grid-cols-4 gap-2 text-center font-mono text-xs">
                  <div className="ff7-panel p-2">
                    <span className="block text-ink-muted">Aeris</span>
                    <strong className="text-base text-ink">
                      {dateSummary.finalTotals.aeris}
                    </strong>
                  </div>
                  <div className="ff7-panel p-2">
                    <span className="block text-ink-muted">Tifa</span>
                    <strong className="text-base text-ink">
                      {dateSummary.finalTotals.tifa}
                    </strong>
                  </div>
                  <div className="ff7-panel p-2">
                    <span className="block text-ink-muted">Yuffie</span>
                    <strong className="text-base text-ink">
                      {dateSummary.finalTotals.yuffie}
                    </strong>
                  </div>
                  <div className="rounded border-2 border-emerald-700 bg-emerald-700 p-2 text-white dark:border-emerald-300 dark:bg-emerald-400 dark:text-slate-950">
                    <span className="block font-bold">Barret</span>
                    <strong className="text-base">
                      {dateSummary.finalTotals.barret}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Complete Chronological 27-Choice Affection Table */}
          <section className="ff7-window overflow-hidden">
            <div className="ff7-window-header px-5 py-3">
              <h3 className="font-display text-base font-bold text-white">
                Barret’s {BARRET_DATE_ROUTE.length} Choices in Order
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b bg-[var(--bg-panel-muted)] font-mono text-[11px] uppercase text-ink-muted ff7-divider">
                    <th className="px-3 py-2.5">#</th>
                    <th className="px-3 py-2.5">Location</th>
                    <th className="px-3 py-2.5">What to Say or Do</th>
                    <th className="px-3 py-2.5 text-center">Point Change (Aeris / Tifa / Yuffie / Barret)</th>
                    <th className="px-3 py-2.5 text-center">Total (Aeris / Tifa / Yuffie / Barret)</th>
                  </tr>
                </thead>
                <tbody>
                  {BARRET_DATE_ROUTE.map((step) => (
                    <tr
                      key={step.id}
                      id={step.id}
                      className="scroll-mt-36 border-b align-top transition-colors hover:bg-[var(--bg-hover)] lg:scroll-mt-24 ff7-divider"
                    >
                      <td className="px-3 py-2.5 font-mono font-bold text-mako">
                        {String(step.order).padStart(2, '0')}
                      </td>
                      <td className="px-3 py-2.5 font-semibold text-ink">
                        {step.location}
                      </td>
                      <td className="px-3 py-2.5 space-y-1">
                        <p className="text-ink-muted">{step.prompt}</p>
                        <p className="font-semibold text-ink">{step.optimalAction}</p>
                        {(step.note || step.spoilerNote) && (
                          <p className="text-[11px] italic text-ink-secondary">
                            <SpoilerText
                              safeText={step.note ?? ''}
                              spoilerText={step.spoilerNote}
                              spoilerSafe={spoilerSafe}
                            />
                          </p>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-center font-mono">
                        <span>{formatDelta(step.deltas.aeris)}</span> /{' '}
                        <span>{formatDelta(step.deltas.tifa)}</span> /{' '}
                        <span>{formatDelta(step.deltas.yuffie)}</span> /{' '}
                        <strong className="text-mako">{formatDelta(step.deltas.barret)}</strong>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-center font-mono">
                        <span>{step.runningTotals.aeris}</span> /{' '}
                        <span>{step.runningTotals.tifa}</span> /{' '}
                        <span>{step.runningTotals.yuffie}</span> /{' '}
                        <strong className="rounded bg-emerald-700 px-1.5 py-0.5 text-white dark:bg-emerald-400 dark:text-slate-950">
                          {step.runningTotals.barret}
                        </strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
