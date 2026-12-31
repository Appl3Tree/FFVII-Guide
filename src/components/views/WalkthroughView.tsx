import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Compass,
  Eye,
  Filter,
  RotateCcw,
  Search,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Sun,
  Swords,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievementsAndEditions';
import { ENEMY_SKILLS, MATERIA_CATALOG } from '../../data/materiaAndEnemySkills';
import { PARTY_CHARACTERS } from '../../data/partyAndDate';
import { evaluateGate, getProgressLabel } from '../../data/progressIds';
import { WALKTHROUGH_STEPS } from '../../data/walkthrough';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import { useWakeLock } from '../../hooks/useWakeLock';
import { getScrollBehavior } from '../../lib/scroll';
import { registerExtraSearchDocuments } from '../../lib/search';
import { resolveSpoilerText } from '../../lib/spoiler';
import type {
  DiscEra,
  EnemyEncyclopediaEntry,
  NavigationTarget,
  PlaystyleMode,
  WalkthroughStep,
} from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { PreCutoffGateCard } from '../ui/PreCutoffGateCard';
import { RecoveryBadge } from '../ui/RecoveryBadge';

export interface WalkthroughViewProps {
  checked: Readonly<Record<string, boolean>>;
  onToggleChecked: (id: string, value?: boolean) => void;
  playstyle: PlaystyleMode;
  focusMode: boolean;
  onToggleFocusMode: () => void;
  spoilerSafe: boolean;
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  navNonce?: number;
}

type DiscFilter = 'all' | DiscEra;

const MATERIA_BY_ID = new Map(MATERIA_CATALOG.map((m) => [m.id, m]));
const ESKILL_BY_ID = new Map(ENEMY_SKILLS.map((e) => [e.id, e]));
const CHARACTER_BY_ID = new Map(PARTY_CHARACTERS.map((c) => [c.id, c]));
const ACHIEVEMENT_BY_ID = new Map(ACHIEVEMENTS.map((a) => [a.id, a]));

const PRIORITY_CLASS: Record<'essential' | 'recommended' | 'optional', string> = {
  essential: 'ff7-materia-command',
  recommended: 'recovery-revisitable',
  optional: 'recovery-automatic',
};

const DISC_JUMP_GROUPS: readonly { disc: DiscEra; label: string }[] = [
  { disc: 'disc-1', label: 'Disc 1 · Midgar to Forgotten Capital' },
  { disc: 'disc-2', label: 'Disc 2 · Huge Materia & Midgar Raid' },
  { disc: 'disc-3', label: 'Disc 3 · Northern Cave & Weapons' },
];

export function WalkthroughView({
  checked,
  onToggleChecked,
  playstyle,
  focusMode,
  onToggleFocusMode,
  spoilerSafe,
  onNavigate,
  targetId,
  navNonce,
}: WalkthroughViewProps) {
  const [discFilter, setDiscFilter] = useState<DiscFilter>('all');
  const [uncheckedOnly, setUncheckedOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [focusedStepId, setFocusedStepId] = useState<string | null>(null);
  const [enemyMap, setEnemyMap] = useState<ReadonlyMap<string, EnemyEncyclopediaEntry> | null>(
    null,
  );
  const [enemyLoading, setEnemyLoading] = useState(false);
  const [enemyError, setEnemyError] = useState(false);
  const enemyLoadInFlightRef = useRef(false);
  const mountedRef = useRef(true);
  const jumpSelectRef = useRef<HTMLSelectElement>(null);
  const wakeLock = useWakeLock(focusMode);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const ensureEnemiesLoaded = useCallback(() => {
    if (enemyMap || enemyLoadInFlightRef.current) return;
    enemyLoadInFlightRef.current = true;
    setEnemyLoading(true);
    setEnemyError(false);
    void import('../../data/enemiesEncyclopedia')
      .then((mod) => {
        mod.registerEnemySearchDocuments(registerExtraSearchDocuments);
        if (mountedRef.current) {
          setEnemyMap(mod.ENEMY_ID_MAP);
          setEnemyLoading(false);
        }
      })
      .catch(() => {
        if (mountedRef.current) {
          setEnemyError(true);
          setEnemyLoading(false);
        }
      })
      .finally(() => {
        enemyLoadInFlightRef.current = false;
      });
  }, [enemyMap]);

  function handleToggleFocusMode() {
    setFocusedStepId(null);
    onToggleFocusMode();
  }

  function handleToggleStepComplete(step: WalkthroughStep) {
    const becomingChecked = checked[step.checkId] !== true;
    if (becomingChecked && focusedStepId === step.id) {
      setFocusedStepId(null);
    }
    onToggleChecked(step.checkId);
  }

  function jumpFocusToStep(stepId: string | null) {
    setFocusedStepId(stepId);
    const targetStep =
      (stepId ? WALKTHROUGH_STEPS.find((s) => s.id === stepId) : activeUncheckedStep) ??
      WALKTHROUGH_STEPS[0];
    if (targetStep && typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetStep.id);
        el?.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
      });
    }
  }

  // When deep-linking to a specific step, ensure filters never hide it
  useEffect(() => {
    if (!targetId) return;
    setDiscFilter('all');
    setUncheckedOnly(false);
    setQuery('');
    if (WALKTHROUGH_STEPS.some((s) => s.id === targetId)) {
      setFocusedStepId(targetId);
    }
  }, [targetId, navNonce]);

  const activeUncheckedStep = useMemo(
    () => WALKTHROUGH_STEPS.find((s) => !checked[s.checkId]) ?? WALKTHROUGH_STEPS[0],
    [checked],
  );

  const visibleSteps = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (focusMode && !q) {
      const targetFocus =
        (focusedStepId
          ? WALKTHROUGH_STEPS.find((s) => s.id === focusedStepId)
          : undefined) ?? activeUncheckedStep;
      return targetFocus ? [targetFocus] : WALKTHROUGH_STEPS;
    }

    return WALKTHROUGH_STEPS.filter((step) => {
      if (discFilter !== 'all' && step.disc !== discFilter) return false;
      if (uncheckedOnly && checked[step.checkId] === true) return false;
      if (!q) return true;
      const haystack = [
        `stop ${step.order}`,
        step.title,
        !spoilerSafe ? step.spoilerTitle ?? '' : '',
        step.location,
        step.chapter,
        step.summary,
        !spoilerSafe ? step.spoilerSummary ?? '' : '',
        ...step.pickups.map((p) => p.label),
        ...(step.bosses ?? []).map((b) => `${b.name} ${b.steal ?? ''}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [
    discFilter,
    uncheckedOnly,
    query,
    focusMode,
    focusedStepId,
    activeUncheckedStep,
    checked,
    spoilerSafe,
  ]);

  useTargetHighlight(targetId, navNonce, true);

  const completedStops = WALKTHROUGH_STEPS.filter((s) => checked[s.checkId] === true).length;

  function handleJumpStripClick(step: WalkthroughStep) {
    setDiscFilter('all');
    setUncheckedOnly(false);
    setQuery('');
    if (focusMode) {
      setFocusedStepId(step.id);
    }
    onNavigate({ view: 'walkthrough', targetId: step.id });
  }

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <section className="ff7-window overflow-hidden">
        <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                Disc 1–3 Chronological Walkthrough (26 Stops)
              </h1>
              <p className="text-xs text-blue-100">
                Zero-missable route with inline shops, boss tactics, stop checklists &amp; 12
                Permanent Cutoff Gates
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-emerald-300">
            {completedStops} / {WALKTHROUGH_STEPS.length} Stops Cleared
          </span>
        </div>

        <div className="space-y-3 p-4">
          {/* Disc Filter + Focus Mode + Unchecked Filter + Search */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', `All (${WALKTHROUGH_STEPS.length})`],
                ['disc-1', 'Disc 1 (15)'],
                ['disc-2', 'Disc 2 (8)'],
                ['disc-3', 'Disc 3 (3)'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={!focusMode && discFilter === id}
                onClick={() => {
                  setDiscFilter(id);
                  if (focusMode) handleToggleFocusMode();
                }}
                className={
                  !focusMode && discFilter === id
                    ? 'ff7-btn-primary py-1.5 text-xs'
                    : 'ff7-btn py-1.5 text-xs'
                }
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              aria-pressed={focusMode}
              onClick={handleToggleFocusMode}
              className={
                focusMode ? 'ff7-btn-secondary py-1.5 text-xs' : 'ff7-btn py-1.5 text-xs'
              }
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{focusMode ? 'Focus Mode: ON (1 Stop)' : 'Focus Mode'}</span>
            </button>

            {focusMode && wakeLock.status === 'active' && (
              <span
                role="status"
                className="ff7-pill recovery-revisitable inline-flex items-center gap-1"
                title="Screen Wake Lock is active while Focus Mode is on"
              >
                <Sun className="h-3 w-3" aria-hidden="true" />
                <span>Screen Awake</span>
              </span>
            )}

            {focusMode && wakeLock.status === 'error' && wakeLock.error && (
              <span
                role="status"
                className="ff7-pill recovery-conditional-missable"
                title={wakeLock.error}
              >
                Wake Lock Unavailable
              </span>
            )}

            <button
              type="button"
              aria-pressed={uncheckedOnly}
              onClick={() => setUncheckedOnly((prev) => !prev)}
              className={
                uncheckedOnly ? 'ff7-btn-secondary py-1.5 text-xs' : 'ff7-btn py-1.5 text-xs'
              }
            >
              <Filter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unchecked Only</span>
            </button>

            <div className="relative min-w-[200px] flex-1">
              <Search
                className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter stops, bosses, pickups, towns..."
                aria-label="Filter walkthrough stops"
                className="ff7-input py-1.5 pl-8 text-xs"
              />
            </div>
          </div>

          {/* Compact Stop Jump Selector */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const selectedId = jumpSelectRef.current?.value;
              const target = WALKTHROUGH_STEPS.find((s) => s.id === selectedId);
              if (target) handleJumpStripClick(target);
            }}
            className="ff7-panel-muted flex flex-wrap items-center gap-2 p-2.5"
          >
            <label
              htmlFor="walkthrough-stop-jump"
              className="text-xs font-semibold text-ink-secondary"
            >
              Jump to Stop
            </label>
            <select
              id="walkthrough-stop-jump"
              ref={jumpSelectRef}
              defaultValue={activeUncheckedStep?.id ?? WALKTHROUGH_STEPS[0]?.id}
              className="ff7-select min-w-[220px] flex-1 py-1.5 text-xs"
            >
              {DISC_JUMP_GROUPS.map((group) => (
                <optgroup key={group.disc} label={group.label}>
                  {WALKTHROUGH_STEPS.filter((s) => s.disc === group.disc).map((step) => {
                    const done = checked[step.checkId] === true;
                    const gateSafe = step.gate
                      ? evaluateGate(step.gate, checked, playstyle).isSafe
                      : true;
                    const statusSuffix = done
                      ? ' — Done'
                      : step.gate?.isPermanentPonr && !gateSafe
                        ? ' — Cutoff Pending'
                        : '';
                    const safeTitle = resolveSpoilerText(
                      step.title,
                      step.spoilerTitle,
                      spoilerSafe,
                      false,
                    );
                    return (
                      <option key={step.id} value={step.id}>
                        #{String(step.order).padStart(2, '0')} · {safeTitle}
                        {statusSuffix}
                      </option>
                    );
                  })}
                </optgroup>
              ))}
            </select>
            <button type="submit" className="ff7-btn-secondary py-1.5 text-xs">
              <span>Go to Stop</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      {/* Walkthrough Stop Cards */}
      {visibleSteps.length === 0 ? (
        <div className="ff7-window p-6 text-center text-sm text-ink-secondary">
          No walkthrough stops match your current filter.{' '}
          <button
            type="button"
            onClick={() => {
              setDiscFilter('all');
              setUncheckedOnly(false);
              setQuery('');
              if (focusMode) handleToggleFocusMode();
            }}
            className="ff7-btn-primary ml-2 py-1 text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        visibleSteps.map((step) => {
          const linkedMateria = (step.linkedMateriaIds ?? [])
            .map((id) => MATERIA_BY_ID.get(id))
            .filter((m): m is NonNullable<typeof m> => Boolean(m));
          const linkedEskills = (step.linkedEnemySkillIds ?? [])
            .map((id) => ESKILL_BY_ID.get(id))
            .filter((e): e is NonNullable<typeof e> => Boolean(e));
          const linkedHeroes = (step.linkedCharacterIds ?? [])
            .map((id) => CHARACTER_BY_ID.get(id))
            .filter((c): c is NonNullable<typeof c> => Boolean(c));
          const linkedEnemyIds = step.linkedEnemyIds ?? [];
          const linkedAchievements = (step.linkedAchievementIds ?? [])
            .map((id) => ACHIEVEMENT_BY_ID.get(id))
            .filter((a): a is NonNullable<typeof a> => Boolean(a));
          const gateEval = step.gate
            ? evaluateGate(step.gate, checked, playstyle)
            : undefined;
          const pickupsCleared = step.pickups.filter(
            (p) => checked[p.id] === true,
          ).length;

          return (
            <article
              key={step.id}
              id={step.id}
              className="ff7-window scroll-mt-36 overflow-hidden lg:scroll-mt-24"
            >
              {/* Stop Header */}
              <div className="ff7-window-header px-5 py-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`ff7-pill era-${step.disc}`}>
                      {step.disc.replace('-', ' ').toUpperCase()}
                    </span>
                    <span className="font-mono text-xs font-bold text-emerald-300">
                      STOP {String(step.order).padStart(2, '0')} / 26
                    </span>
                    <span className="text-xs text-blue-100">· {step.chapter}</span>
                    {step.isOneTimeDungeon && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#be123c] px-2 py-0.5 text-[11px] font-bold text-white">
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        One-Time Dungeon
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-blue-100">
                    {step.location} · {step.recommendedLevel}
                  </span>
                </div>

                <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                  <SpoilerText
                    safeText={step.title}
                    spoilerText={step.spoilerTitle}
                    spoilerSafe={spoilerSafe}
                  />
                </h2>
              </div>

              <div className="space-y-4 p-5">
                {/* Master Stop Completion CheckBox (enforces PONR gate before advancing) */}
                <CheckBoxRow
                  id={`wt-${step.checkId}`}
                  checked={checked[step.checkId] === true}
                  disabled={
                    Boolean(gateEval && !gateEval.isSafe) &&
                    checked[step.checkId] !== true
                  }
                  disabledReason={
                    gateEval && !gateEval.isSafe
                      ? `Blocked by Permanent Cutoff Gate below (${gateEval.remainingIds.length} required ${gateEval.remainingIds.length === 1 ? 'check' : 'checks'} remaining).`
                      : undefined
                  }
                  onToggle={() => handleToggleStepComplete(step)}
                  monoTag={`STOP ${String(step.order).padStart(2, '0')}`}
                  label={
                    <SpoilerText
                      safeText={`Mark Stop ${step.order} Complete: ${step.title}`}
                      spoilerText={
                        step.spoilerTitle
                          ? `Mark Stop ${step.order} Complete: ${step.spoilerTitle}`
                          : undefined
                      }
                      spoilerSafe={spoilerSafe}
                    />
                  }
                  subtitle={
                    <SpoilerText
                      safeText={step.summary}
                      spoilerText={step.spoilerSummary}
                      spoilerSafe={spoilerSafe}
                    />
                  }
                />

                {/* Step-by-Step Directions */}
                <div className="ff7-panel-muted space-y-2 p-3.5">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-mako">
                    Step-by-Step Route Directions
                  </h3>
                  <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-ink-secondary">
                    {step.directions.map((dir, i) => (
                      <li key={i}>{dir}</li>
                    ))}
                  </ol>
                  {step.editionNote && (
                    <p className="mt-2 rounded border border-blue-800/30 bg-blue-500/10 px-3 py-2 text-xs text-ink dark:border-blue-300/35">
                      <strong className="font-semibold">Edition Note:</strong>{' '}
                      {step.editionNote}
                    </p>
                  )}
                </div>

                {/* Pickups Checklist (Real Interactive CheckBoxRows on Canonical IDs) */}
                {step.pickups.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                        Route Pickups &amp; Missables ({pickupsCleared}/{step.pickups.length})
                      </h3>
                    </div>
                    <div className="grid gap-2 md:grid-cols-2">
                      {step.pickups.map((pickup) => (
                        <CheckBoxRow
                          key={pickup.id}
                          id={`wt-pickup-${step.id}-${pickup.id}`}
                          checked={checked[pickup.id] === true}
                          onToggle={() => onToggleChecked(pickup.id)}
                          compact
                          label={
                            <SpoilerText
                              safeText={pickup.label}
                              spoilerText={pickup.spoilerLabel}
                              spoilerSafe={spoilerSafe}
                            />
                          }
                          badge={<RecoveryBadge status={pickup.recovery} compact />}
                          subtitle={
                            <span>
                              <strong>{pickup.location}</strong>
                              {pickup.note && (
                                <>
                                  {' — '}
                                  <SpoilerText
                                    safeText={pickup.note}
                                    spoilerText={pickup.spoilerNote}
                                    spoilerSafe={spoilerSafe}
                                  />
                                </>
                              )}
                            </span>
                          }
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Inline Collapsible Town Shops */}
                {step.inlineShops && step.inlineShops.length > 0 && (
                  <details className="ff7-details">
                    <summary>
                      <span className="flex items-center gap-2">
                        <ShoppingBag className="h-4 w-4 text-mako" aria-hidden="true" />
                        <span>
                          Inline Town Shops &amp; Priority Buys ({step.inlineShops.length})
                        </span>
                      </span>
                      <ChevronDown
                        className="ff7-details-chevron h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="space-y-3 p-3.5">
                      {step.inlineShops.map((shop, idx) => (
                        <div key={`${shop.town}-${idx}`} className="ff7-panel space-y-2 p-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h4 className="font-display text-sm font-bold text-ink">
                                {shop.town}
                              </h4>
                              <p className="text-[11px] text-ink-muted">{shop.shopKinds}</p>
                            </div>
                            {shop.targetShopId && (
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate({
                                    view: 'sidequests',
                                    subTab: 'shops',
                                    targetId: shop.targetShopId,
                                  })
                                }
                                className="ff7-btn py-1 text-[11px]"
                              >
                                <span>Full Shop Stock</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                          {shop.cutoffWarning && (
                            <p className="rounded bg-[#be123c] px-2.5 py-1 text-xs font-semibold text-white">
                              {shop.cutoffWarning}
                            </p>
                          )}
                          <ul className="space-y-1.5 text-xs">
                            {shop.recommendedBuys.map((buy) => (
                              <li
                                key={buy.name}
                                className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-1 last:border-b-0 ff7-divider"
                              >
                                <span className="flex flex-wrap items-center gap-1.5">
                                  <span
                                    className={`ff7-pill ${PRIORITY_CLASS[buy.priority]}`}
                                  >
                                    {buy.priority}
                                  </span>
                                  <strong className="text-ink">{buy.name}</strong>
                                  <span className="text-ink-secondary">— {buy.note}</span>
                                </span>
                                <span className="font-mono font-semibold text-mako">
                                  {buy.cost}
                                </span>
                              </li>
                            ))}
                          </ul>
                          {shop.tip && (
                            <p className="text-[11px] italic text-ink-muted">
                              Tip: {shop.tip}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                {/* Inline Collapsible Boss Tactics, Steals & Enemy Skills */}
                {step.bosses && step.bosses.length > 0 && (
                  <details className="ff7-details">
                    <summary>
                      <span className="flex items-center gap-2">
                        <Swords className="h-4 w-4 text-meteor" aria-hidden="true" />
                        <span>
                          Boss Tactics, Steals &amp; Enemy Skills ({step.bosses.length})
                        </span>
                      </span>
                      <ChevronDown
                        className="ff7-details-chevron h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="space-y-3 p-3.5">
                      {step.bosses.map((boss) => (
                        <div key={boss.id} className="ff7-boss-card space-y-2 rounded-lg p-3.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display text-base font-bold text-ink">
                              <SpoilerText
                                safeText={boss.name}
                                spoilerText={boss.spoilerName}
                                spoilerSafe={spoilerSafe}
                              />
                            </h4>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-mono text-xs font-bold text-mako">
                                HP {boss.hp}
                              </span>
                              <RecoveryBadge status={boss.recovery} compact />
                            </div>
                          </div>

                          <div className="grid gap-1.5 text-xs sm:grid-cols-2">
                            <p className="text-ink-secondary">
                              <strong className="text-ink">Weaknesses:</strong>{' '}
                              <SpoilerText
                                safeText={boss.weaknesses}
                                spoilerText={boss.spoilerWeaknesses}
                                spoilerSafe={spoilerSafe}
                              />
                            </p>
                            {boss.resistances && (
                              <p className="text-ink-secondary">
                                <strong className="text-ink">Resistances:</strong>{' '}
                                {boss.resistances}
                              </p>
                            )}
                            {boss.steal && (
                              <p className="text-ink-secondary">
                                <strong className="text-mako">Steal:</strong> {boss.steal}
                              </p>
                            )}
                            {boss.drop && (
                              <p className="text-ink-secondary">
                                <strong className="text-ink">Drop:</strong> {boss.drop}
                              </p>
                            )}
                            {boss.morph && (
                              <p className="text-ink-secondary">
                                <strong className="text-ink">Morph:</strong> {boss.morph}
                              </p>
                            )}
                            {boss.enemySkills && boss.enemySkills.length > 0 && (
                              <p className="text-ink-secondary">
                                <strong className="text-mako">Enemy Skills:</strong>{' '}
                                {boss.enemySkills.join(', ')}
                              </p>
                            )}
                          </div>

                          {boss.recommendedParty && (
                            <p className="text-xs text-ink-secondary">
                              <strong className="text-ink">Party Setup:</strong>{' '}
                              {boss.recommendedParty}
                            </p>
                          )}
                          <p className="text-xs leading-relaxed text-ink-secondary">
                            <strong className="text-ink">Tactics:</strong>{' '}
                            <SpoilerText
                              safeText={boss.tactics}
                              spoilerText={boss.spoilerTactics}
                              spoilerSafe={spoilerSafe}
                            />
                          </p>
                          {boss.missableWarning && (
                            <p className="rounded bg-[#be123c] px-2.5 py-1 text-xs font-semibold text-white">
                              {boss.missableWarning}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                {/* Inline Lazy-Loaded Area Enemies & Encounters Dossier (0 B Cold Load!) */}
                {linkedEnemyIds.length > 0 && (
                  <details
                    className="ff7-details"
                    onToggle={(e) => {
                      if (e.currentTarget.open) ensureEnemiesLoaded();
                    }}
                  >
                    <summary>
                      <span className="flex items-center gap-2">
                        <ShieldAlert className="h-4 w-4 text-mako" aria-hidden="true" />
                        <span>
                          Stop Area Enemies &amp; Encounters ({linkedEnemyIds.length}{' '}
                          {linkedEnemyIds.length === 1 ? 'foe' : 'foes'} here)
                        </span>
                      </span>
                      <ChevronDown
                        className="ff7-details-chevron h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="p-3.5">
                      {enemyError ? (
                        <div
                          role="alert"
                          className="ff7-ponr-card flex flex-wrap items-center justify-between gap-2.5 p-3 text-xs"
                        >
                          <div className="flex items-center gap-2 text-ink">
                            <AlertTriangle
                              className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300"
                              aria-hidden="true"
                            />
                            <span className="font-semibold">
                              Could not load area enemy details. Check your connection and retry.
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={ensureEnemiesLoaded}
                            className="ff7-btn-primary py-1 text-xs"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Retry</span>
                          </button>
                        </div>
                      ) : enemyLoading || !enemyMap ? (
                        <p
                          role="status"
                          className="py-4 text-center text-xs text-ink-secondary"
                        >
                          Loading area enemy details...
                        </p>
                      ) : (
                        <div className="grid gap-2.5 md:grid-cols-2">
                          {linkedEnemyIds
                            .map((id) => enemyMap.get(id))
                            .filter((enemy): enemy is EnemyEncyclopediaEntry =>
                              Boolean(enemy),
                            )
                            .map((enemy) => (
                              <div
                                key={`${step.id}-${enemy.id}`}
                                className="ff7-panel flex flex-col justify-between gap-2 p-3 text-xs"
                              >
                                <div className="space-y-1.5">
                                  <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div className="min-w-0 flex-1">
                                      <h4 className="font-display text-sm font-bold text-ink">
                                        <SpoilerText
                                          safeText={enemy.spoilerSafeName ?? enemy.name}
                                          spoilerText={
                                            enemy.spoilerSafeName ? enemy.name : undefined
                                          }
                                          spoilerSafe={spoilerSafe}
                                        />
                                      </h4>
                                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                                        <span
                                          className={`ff7-pill ${
                                            enemy.category === 'superboss'
                                              ? 'recovery-permanent-missable'
                                              : enemy.category === 'boss'
                                                ? 'ff7-materia-command'
                                                : 'ff7-materia-support'
                                          }`}
                                        >
                                          {enemy.category.toUpperCase()}
                                        </span>
                                        {enemy.recovery && (
                                          <RecoveryBadge status={enemy.recovery} compact />
                                        )}
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onNavigate({
                                          view: 'enemies',
                                          subTab: 'enemies',
                                          targetId: enemy.id,
                                        })
                                      }
                                      className="ff7-btn shrink-0 py-1 text-[11px]"
                                    >
                                      <span>Field Guide</span>
                                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                                    </button>
                                  </div>

                                  <div className="flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-[11px] font-semibold text-mako">
                                    {enemy.level !== undefined && (
                                      <span>Lv.{enemy.level}</span>
                                    )}
                                    <span>HP {enemy.hp}</span>
                                    {enemy.mp && <span>MP {enemy.mp}</span>}
                                  </div>

                                  <div className="space-y-1 text-ink-secondary">
                                    {enemy.weaknesses && (
                                      <p>
                                        <strong className="text-ink">Weaknesses:</strong>{' '}
                                        {enemy.weaknesses}
                                      </p>
                                    )}
                                    {enemy.steal && (
                                      <p>
                                        <strong className="text-mako">Steal:</strong>{' '}
                                        {enemy.steal}
                                      </p>
                                    )}
                                    {enemy.morph && (
                                      <p>
                                        <strong className="text-mako">Morph:</strong>{' '}
                                        {enemy.morph}
                                      </p>
                                    )}
                                    {enemy.drop && (
                                      <p>
                                        <strong className="text-ink">Drop:</strong> {enemy.drop}
                                      </p>
                                    )}
                                    {enemy.enemySkills && enemy.enemySkills.length > 0 && (
                                      <div className="flex flex-wrap items-center gap-1 pt-0.5">
                                        <strong className="text-ink">Enemy Skills:</strong>
                                        {enemy.enemySkills.map((sk) => (
                                          <span
                                            key={sk}
                                            className="ff7-pill ff7-materia-magic"
                                          >
                                            {sk}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                    {enemy.tactics && (
                                      <p className="leading-relaxed">
                                        <strong className="text-ink">Tactics:</strong>{' '}
                                        <SpoilerText
                                          safeText={enemy.spoilerSafeTactics ?? enemy.tactics}
                                          spoilerText={
                                            enemy.spoilerSafeTactics
                                              ? enemy.tactics
                                              : undefined
                                          }
                                          spoilerSafe={spoilerSafe}
                                        />
                                      </p>
                                    )}
                                  </div>
                                </div>

                                {enemy.missableNote && (
                                  <p className="flex items-start gap-1.5 rounded bg-[#be123c] px-2 py-1 text-[11px] font-semibold text-white">
                                    <AlertTriangle
                                      className="mt-0.5 h-3 w-3 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>{enemy.missableNote}</span>
                                  </p>
                                )}
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  </details>
                )}

                {/* Inline At-Use Materia Dossier (REAL Checkboxes + Stats/Effects + Optional Jump) */}
                {linkedMateria.length > 0 && (
                  <details className="ff7-details">
                    <summary>
                      <span className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-mako" aria-hidden="true" />
                        <span>
                          Stop Materia ({linkedMateria.length} linked at this stop)
                        </span>
                      </span>
                      <ChevronDown
                        className="ff7-details-chevron h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="space-y-2.5 p-3.5">
                      {linkedMateria.map((mat) => (
                        <div key={mat.id} className="ff7-panel space-y-2 p-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <CheckBoxRow
                                id={`wt-mat-${step.id}-${mat.id}`}
                                checked={checked[mat.checkId] === true}
                                onToggle={() => onToggleChecked(mat.checkId)}
                                compact
                                label={mat.name}
                                badge={
                                  <span className="flex flex-wrap items-center gap-1.5">
                                    <span className={`ff7-pill ff7-materia-${mat.color}`}>
                                      {mat.color.toUpperCase()}
                                    </span>
                                    <RecoveryBadge status={mat.recovery} compact />
                                  </span>
                                }
                                subtitle={
                                  <span>
                                    <strong>Abilities:</strong> {mat.abilities.join(' · ')} ·{' '}
                                    <strong>Max AP:</strong> {mat.maxAp.toLocaleString()} ·{' '}
                                    <strong>Stats:</strong> {mat.statMods}
                                  </span>
                                }
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onNavigate({
                                  view: 'materia',
                                  subTab: 'materia',
                                  targetId: mat.id,
                                })
                              }
                              className="ff7-btn shrink-0 py-1 text-[11px]"
                            >
                              <span>Catalog</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                          <p className="text-xs text-ink-secondary">
                            <strong className="text-ink">Acquisition:</strong>{' '}
                            <SpoilerText
                              safeText={mat.spoilerSafeAcquisition ?? mat.acquisition}
                              spoilerText={
                                mat.spoilerSafeAcquisition ? mat.acquisition : undefined
                              }
                              spoilerSafe={spoilerSafe}
                            />
                            {mat.cutoffNote && (
                              <span className="ml-1.5 font-semibold text-meteor">
                                ({mat.cutoffNote})
                              </span>
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                {/* Inline At-Use Enemy Skill Dossier (REAL Checkboxes + Learners + Optional Jump) */}
                {linkedEskills.length > 0 && (
                  <details className="ff7-details">
                    <summary>
                      <span className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-mako" aria-hidden="true" />
                        <span>
                          Stop Enemy Skills ({linkedEskills.length} learnable here)
                        </span>
                      </span>
                      <ChevronDown
                        className="ff7-details-chevron h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="space-y-2.5 p-3.5">
                      {linkedEskills.map((es) => (
                        <div key={es.id} className="ff7-panel space-y-1.5 p-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <CheckBoxRow
                                id={`wt-es-${step.id}-${es.id}`}
                                checked={checked[es.checkId] === true}
                                onToggle={() => onToggleChecked(es.checkId)}
                                compact
                                monoTag={`#${String(es.no).padStart(2, '0')} · ${es.mpCost} MP`}
                                label={es.name}
                                badge={
                                  <span className="flex flex-wrap items-center gap-1.5">
                                    <RecoveryBadge status={es.recovery} compact />
                                    {es.needsManipulate && (
                                      <span className="ff7-pill ff7-materia-command">
                                        Manipulate
                                      </span>
                                    )}
                                  </span>
                                }
                                subtitle={
                                  <span>
                                    <strong>Effect:</strong> {es.effect} ·{' '}
                                    <strong>Learner:</strong> {es.earliestLearner} ({es.location})
                                  </span>
                                }
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onNavigate({
                                  view: 'materia',
                                  subTab: 'enemy-skills',
                                  targetId: es.id,
                                })
                              }
                              className="ff7-btn shrink-0 py-1 text-[11px]"
                            >
                              <span>E.Skills</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                          {es.cutoffNote && (
                            <p className="text-xs font-semibold text-meteor">
                              Cutoff: {es.cutoffNote}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                {/* Inline At-Use Hero Dossier (REAL Hero + Ultimate Weapon Checkboxes + Optional Jump) */}
                {linkedHeroes.length > 0 && (
                  <details className="ff7-details">
                    <summary>
                      <span className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-mako" aria-hidden="true" />
                        <span>
                          Stop Party &amp; Ultimate Weapons ({linkedHeroes.length} hero{' '}
                          {linkedHeroes.length === 1 ? 'spotlight' : 'spotlights'})
                        </span>
                      </span>
                      <ChevronDown
                        className="ff7-details-chevron h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="space-y-2.5 p-3.5">
                      {linkedHeroes.map((hero) => (
                        <div key={hero.id} className="ff7-panel space-y-2 p-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1 space-y-1.5">
                              <CheckBoxRow
                                id={`wt-char-${step.id}-${hero.id}`}
                                checked={checked[hero.checkId] === true}
                                onToggle={() => onToggleChecked(hero.checkId)}
                                compact
                                label={
                                  <SpoilerText
                                    safeText={hero.name}
                                    spoilerText={hero.spoilerName}
                                    spoilerSafe={spoilerSafe}
                                  />
                                }
                                subtitle={
                                  <span>
                                    <strong>{hero.role}</strong> · {hero.weaponType} ·{' '}
                                    <SpoilerText
                                      safeText={hero.recruitment}
                                      spoilerText={hero.spoilerRecruitment}
                                      spoilerSafe={spoilerSafe}
                                    />
                                  </span>
                                }
                              />
                              <CheckBoxRow
                                id={`wt-uwpn-${step.id}-${hero.ultimateWeapon.checkId}`}
                                checked={checked[hero.ultimateWeapon.checkId] === true}
                                onToggle={() =>
                                  onToggleChecked(hero.ultimateWeapon.checkId)
                                }
                                compact
                                monoTag={`ATK ${hero.ultimateWeapon.attack}`}
                                label={`Ultimate Weapon: ${hero.ultimateWeapon.name}`}
                                badge={
                                  <RecoveryBadge
                                    status={hero.ultimateWeapon.recovery}
                                    compact
                                  />
                                }
                                subtitle={`${hero.ultimateWeapon.location} · Formula: ${hero.ultimateWeapon.formula}`}
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onNavigate({
                                  view: 'party',
                                  subTab: 'roster',
                                  targetId: hero.id,
                                })
                              }
                              className="ff7-btn shrink-0 py-1 text-[11px]"
                            >
                              <span>Limits &amp; Bio</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                {/* Inline Stop Trophies Dossier (REAL Interactive Checkboxes + Optional Jump) */}
                {linkedAchievements.length > 0 && (
                  <details className="ff7-details">
                    <summary>
                      <span className="flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-mako" aria-hidden="true" />
                        <span>Stop Trophies ({linkedAchievements.length})</span>
                      </span>
                      <ChevronDown
                        className="ff7-details-chevron h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="space-y-2 p-3.5">
                      {linkedAchievements.map((ach) => (
                        <div key={ach.id} className="ff7-panel p-3">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <CheckBoxRow
                                id={`wt-ach-${step.id}-${ach.id}`}
                                checked={checked[ach.checkId] === true}
                                onToggle={() => onToggleChecked(ach.checkId)}
                                compact
                                monoTag={`${ach.grade.toUpperCase()}${
                                  ach.xboxGamerscore ? ` · ${ach.xboxGamerscore}G` : ' · PS4/PS5'
                                }`}
                                label={ach.name}
                                badge={<RecoveryBadge status={ach.recovery} compact />}
                                subtitle={
                                  <span>
                                    {ach.description}{' '}
                                    <strong className="text-ink">Tip:</strong>{' '}
                                    <SpoilerText
                                      safeText={ach.spoilerSafeTip ?? ach.roadmapTip}
                                      spoilerText={
                                        ach.spoilerSafeTip ? ach.roadmapTip : undefined
                                      }
                                      spoilerSafe={spoilerSafe}
                                    />
                                  </span>
                                }
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onNavigate({
                                  view: 'achievements',
                                  subTab: 'modern',
                                  targetId: ach.id,
                                })
                              }
                              className="ff7-btn shrink-0 py-1 text-[11px]"
                            >
                              <span>Trophies</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                {/* Pre-Cutoff / Permanent PONR Gate Card */}
                {step.gate && (
                  <PreCutoffGateCard
                    gate={step.gate}
                    playstyle={playstyle}
                    checked={checked as Record<string, boolean>}
                    spoilerSafe={spoilerSafe}
                    evaluation={gateEval}
                    resolveLabel={getProgressLabel}
                    onToggleChecked={onToggleChecked}
                  />
                )}
              </div>
            </article>
          );
        })
      )}

      {/* Focus Mode Bottom Navigation Bar: Previous / Return to Active Stop / Preview Next */}
      {focusMode && !query.trim() && visibleSteps.length === 1 && visibleSteps[0] && (() => {
        const currentFocus = visibleSteps[0];
        const currentIdx = WALKTHROUGH_STEPS.findIndex((s) => s.id === currentFocus.id);
        const prevStep = currentIdx > 0 ? WALKTHROUGH_STEPS[currentIdx - 1] : null;
        const nextStep =
          currentIdx >= 0 && currentIdx < WALKTHROUGH_STEPS.length - 1
            ? WALKTHROUGH_STEPS[currentIdx + 1]
            : null;
        const isViewingNonActive =
          Boolean(activeUncheckedStep) && currentFocus.id !== activeUncheckedStep.id;

        return (
          <nav
            aria-label="Focus Mode stop navigation"
            className="ff7-window flex flex-wrap items-center justify-between gap-2 p-3.5"
          >
            <button
              type="button"
              disabled={!prevStep}
              onClick={() => {
                if (prevStep) jumpFocusToStep(prevStep.id);
              }}
              className="ff7-btn py-1.5 text-xs"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {prevStep
                  ? `Previous Stop (#${String(prevStep.order).padStart(2, '0')})`
                  : 'First Stop'}
              </span>
            </button>

            {isViewingNonActive && activeUncheckedStep && (
              <button
                type="button"
                onClick={() => jumpFocusToStep(null)}
                className="ff7-btn-secondary py-1.5 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  Return to Active Stop (#{String(activeUncheckedStep.order).padStart(2, '0')})
                </span>
              </button>
            )}

            <button
              type="button"
              disabled={!nextStep}
              onClick={() => {
                if (nextStep) jumpFocusToStep(nextStep.id);
              }}
              className="ff7-btn-primary py-1.5 text-xs"
            >
              <span>
                {nextStep
                  ? `Preview Next Stop (#${String(nextStep.order).padStart(2, '0')})`
                  : 'Final Stop'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </nav>
        );
      })()}
    </div>
  );
}
