import { useMemo, useRef, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Package,
  ShieldAlert,
  Sparkles,
  StickyNote,
  Swords,
  Trophy,
  Users,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievementsAndEditions';
import { ENEMIES_META } from '../../data/enemiesMeta';
import { ITEMS_META } from '../../data/itemsMeta';
import { ENEMY_SKILLS, MATERIA_CATALOG } from '../../data/materiaAndEnemySkills';
import { PARTY_CHARACTERS } from '../../data/partyAndDate';
import {
  evaluateGate,
  getPlaystyleSummary,
  getProgressLabel,
  PLAYSTYLE_META,
  TOTAL_TRACKABLES,
} from '../../data/progressIds';
import {
  CHOCOBO_BREED_STEPS,
  HUGE_MATERIA_MISSIONS,
  TURTLES_PARADISE_FLYERS,
} from '../../data/sidequestsAndShops';
import { WALKTHROUGH_STEPS } from '../../data/walkthrough';
import { resolveSpoilerText } from '../../lib/spoiler';
import { MAX_NOTES_LENGTH } from '../../lib/storage';
import type {
  EditionFocus,
  NavigationTarget,
  PlaystyleMode,
} from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import { DiscRoutePonrSchematic } from '../ui/DiscRoutePonrSchematic';
import { MeteorBusterCrest } from '../ui/MeteorBusterCrest';

export interface LifestreamHubViewProps {
  checked: Readonly<Record<string, boolean>>;
  onToggleChecked: (id: string, value?: boolean) => void;
  playstyle: PlaystyleMode;
  onChangePlaystyle: (mode: PlaystyleMode) => void;
  editionFocus: EditionFocus;
  onChangeEditionFocus: (edition: EditionFocus) => void;
  spoilerSafe: boolean;
  notes: string;
  onUpdateNotes: (notes: string) => void;
  onNavigate: (target: NavigationTarget) => void;
}

const PLAYSTYLE_ORDER: readonly PlaystyleMode[] = ['story', 'platinum', '100%'];

interface CriticalWatchCard {
  id: string;
  title: string;
  cutoff: string;
  ids: readonly string[];
  target: NavigationTarget;
  ctaLabel: string;
}

const CRITICAL_WATCH_CARDS: readonly CriticalWatchCard[] = [
  {
    id: 'watch-bromance',
    title: 'Best Bromance · Barret Date',
    cutoff: 'Gold Saucer 2nd Visit (Disc 1 Stop 13 Cutoff)',
    ids: ['ach-best-bromance'],
    target: { view: 'party', subTab: 'date', targetId: 'date-route' },
    ctaLabel: 'Open 27-Choice Date Route',
  },
  {
    id: 'watch-midgar-uwpn',
    title: 'Midgar Raid Ultimate Weapons',
    cutoff: 'Disc 2 Midgar Raid (Stop 23 — Barret MUST be in party!)',
    ids: ['uwpn-missing-score', 'uwpn-hp-shout'],
    target: { view: 'walkthrough', targetId: 'step-23' },
    ctaLabel: 'Jump to Stop 23 Raid',
  },
  {
    id: 'watch-eskills',
    title: 'Missable Enemy Skills',
    cutoff: 'Trine (3 bosses only) & Pandora’s Box (1st Dragon Zombie kill ONLY!)',
    ids: ['eskill-trine', 'eskill-pandoras-box'],
    target: { view: 'materia', subTab: 'enemy-skills', targetId: 'eskill-pandoras-box' },
    ctaLabel: 'Open 24 Enemy Skills',
  },
  {
    id: 'watch-flyers-huge',
    title: 'Flyers (#2 & #6) & 4 Huge Materia',
    cutoff: 'Shinra HQ 1F, Wutai pre-Raid & all 4 Disc 2 Huge Materia missions',
    ids: [
      'flyer-2',
      'flyer-6',
      'huge-corel',
      'huge-condor',
      'huge-underwater',
      'huge-rocket',
    ],
    target: { view: 'sidequests', subTab: 'huge-materia', targetId: 'huge-rocket' },
    ctaLabel: 'Open Sidequests & Huge Materia',
  },
];

export function LifestreamHubView({
  checked,
  onToggleChecked,
  playstyle,
  onChangePlaystyle,
  editionFocus,
  onChangeEditionFocus,
  spoilerSafe,
  notes,
  onUpdateNotes,
  onNavigate,
}: LifestreamHubViewProps) {
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handlePlaystyleKeyDown(
    e: KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % PLAYSTYLE_ORDER.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + PLAYSTYLE_ORDER.length) % PLAYSTYLE_ORDER.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = PLAYSTYLE_ORDER.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const target = PLAYSTYLE_ORDER[nextIdx];
    if (target) {
      onChangePlaystyle(target);
      radioRefs.current[nextIdx]?.focus();
    }
  }

  const summaries = useMemo(
    () => ({
      story: getPlaystyleSummary(checked, 'story'),
      platinum: getPlaystyleSummary(checked, 'platinum'),
      '100%': getPlaystyleSummary(checked, '100%'),
    }),
    [checked],
  );

  const activeSummary = summaries[playstyle];

  const activeStop = useMemo(
    () => WALKTHROUGH_STEPS.find((s) => !checked[s.checkId]) ?? WALKTHROUGH_STEPS[WALKTHROUGH_STEPS.length - 1],
    [checked],
  );

  const allStepsCleared = useMemo(
    () => WALKTHROUGH_STEPS.every((s) => checked[s.checkId] === true),
    [checked],
  );

  const nextPonrGate = useMemo(() => {
    for (const step of WALKTHROUGH_STEPS) {
      if (!step.gate) continue;
      const evalRes = evaluateGate(step.gate, checked, playstyle);
      if (!evalRes.isSafe) {
        return {
          step,
          gate: step.gate,
          evalRes,
        };
      }
    }
    return null;
  }, [checked, playstyle]);

  const sectionStats = useMemo(() => {
    const stepsDone = WALKTHROUGH_STEPS.filter((s) => checked[s.checkId] === true).length;
    const matDone = MATERIA_CATALOG.filter((m) => checked[m.checkId] === true).length;
    const esDone = ENEMY_SKILLS.filter((e) => checked[e.checkId] === true).length;
    const heroesDone = PARTY_CHARACTERS.filter((c) => checked[c.checkId] === true).length;
    const uwpnDone = PARTY_CHARACTERS.filter(
      (c) => checked[c.ultimateWeapon.checkId] === true,
    ).length;
    const chocoboDone = CHOCOBO_BREED_STEPS.filter((s) => checked[s.checkId] === true).length;
    const hugeDone = HUGE_MATERIA_MISSIONS.filter((h) => checked[h.checkId] === true).length;
    const flyersDone = TURTLES_PARADISE_FLYERS.filter((f) => checked[f.checkId] === true).length;
    const achDone = ACHIEVEMENTS.filter((a) => checked[a.checkId] === true).length;

    return {
      stepsDone,
      matDone,
      esDone,
      heroesDone,
      uwpnDone,
      chocoboDone,
      hugeDone,
      flyersDone,
      achDone,
    };
  }, [checked]);

  return (
    <div className="space-y-5">
      {/* Hero Midgar Mako Command Window */}
      <section className="ff7-window ff7-window-hero overflow-hidden">
        <div className="ff7-window-header px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <MeteorBusterCrest className="h-14 w-14 shrink-0" />
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-300">
                  Midgar Mako Terminal · 1997 Classic &amp; Modern HD
                </p>
                <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Final Fantasy VII · Zero-Missable 100% Guide
                </h1>
              </div>
            </div>

            {activeStop && (
              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: 'walkthrough', targetId: activeStop.id })
                }
                className="ff7-btn-primary px-4 py-2.5 text-sm"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>
                  {allStepsCleared
                    ? 'Review All 26 Stops'
                    : `Resume Stop ${String(activeStop.order).padStart(2, '0')}`}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-4 p-5">
          {/* Active Stop Summary + Next PONR Gate */}
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Resume Active Stop Card */}
            {activeStop && (
              <div className="ff7-panel flex flex-col justify-between gap-3 p-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`ff7-pill era-${activeStop.disc}`}>
                      {activeStop.disc.replace('-', ' ').toUpperCase()}
                    </span>
                    <span className="font-mono text-xs font-bold text-mako">
                      {allStepsCleared
                        ? 'RUN COMPLETE · 26/26 STOPS'
                        : `ACTIVE STOP #${String(activeStop.order).padStart(2, '0')} OF 26`}
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-ink">
                    <SpoilerText
                      safeText={activeStop.title}
                      spoilerText={activeStop.spoilerTitle}
                      spoilerSafe={spoilerSafe}
                    />
                  </h2>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    <SpoilerText
                      safeText={activeStop.summary}
                      spoilerText={activeStop.spoilerSummary}
                      spoilerSafe={spoilerSafe}
                    />
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 ff7-divider">
                  <span className="font-mono text-xs text-ink-muted">
                    {activeStop.location} · {activeStop.recommendedLevel}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ view: 'walkthrough', targetId: activeStop.id })
                    }
                    className="ff7-btn-secondary py-1.5 text-xs"
                  >
                    <span>Open Stop</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Next Permanent PONR Gate Card */}
            {nextPonrGate ? (
              <div className="ff7-ponr-card flex flex-col justify-between gap-3 p-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#be123c] px-2.5 py-0.5 text-xs font-bold text-white">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        NEXT POINT OF NO RETURN ·{' '}
                        {nextPonrGate.evalRes.remainingIds.length} REMAINING
                      </span>
                    </span>
                    <span className="font-mono text-xs font-bold text-ink-secondary">
                      Stop #{String(nextPonrGate.step.order).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-ink">
                    <SpoilerText
                      safeText={nextPonrGate.gate.title}
                      spoilerText={nextPonrGate.gate.spoilerTitle}
                      spoilerSafe={spoilerSafe}
                    />
                  </h2>
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    <SpoilerText
                      safeText={nextPonrGate.gate.warning}
                      spoilerText={nextPonrGate.gate.spoilerWarning}
                      spoilerSafe={spoilerSafe}
                    />
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 ff7-divider">
                  <span className="font-mono text-xs font-semibold text-ink-secondary">
                    {nextPonrGate.evalRes.completedIds.length} /{' '}
                    {nextPonrGate.evalRes.totalScoped} gate checks cleared
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({
                        view: 'walkthrough',
                        targetId: nextPonrGate.step.id,
                      })
                    }
                    className="ff7-btn-danger py-1.5 text-xs"
                  >
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect Gate</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="ff7-gate-safe flex flex-col justify-center gap-2 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-6 w-6 text-emerald-700 dark:text-emerald-300"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg font-bold text-ink">
                    All 12 Permanent Cutoffs Cleared!
                  </h2>
                </div>
                <p className="text-xs text-ink-secondary">
                  Zero permanently missable items, Enemy Skills, flyers, or Huge Materia remain
                  unchecked across Disc 1, Disc 2, and Disc 3.
                </p>
              </div>
            )}
          </div>

          {/* Playstyle Selector (Story / Platinum / True 100%) with Live Progress Bars */}
          <div className="ff7-panel-muted space-y-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-bold uppercase tracking-wide text-ink">
                  Active Playstyle Scope
                </h2>
                <p className="text-xs text-ink-secondary">
                  Permanent Point of No Return missable gates stay enforced across every mode —
                  choose your completion target.
                </p>
              </div>
              <span className="font-mono text-xs font-bold text-mako">
                {activeSummary.done} / {activeSummary.total} ({activeSummary.percent}%) ·{' '}
                {TOTAL_TRACKABLES} Tracked Checks
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Choose playthrough completion scope"
              className="grid gap-3 md:grid-cols-3"
            >
              {PLAYSTYLE_ORDER.map((mode, idx) => {
                const summary = summaries[mode];
                const meta = PLAYSTYLE_META[mode];
                const isActive = playstyle === mode;
                return (
                  <button
                    key={mode}
                    ref={(el) => {
                      radioRefs.current[idx] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => onChangePlaystyle(mode)}
                    onKeyDown={(e) => handlePlaystyleKeyDown(e, idx)}
                    className={`flex flex-col gap-2 rounded-lg border-2 p-3.5 text-left transition-colors ${
                      isActive
                        ? 'border-emerald-700 bg-emerald-500/15 dark:border-emerald-400 dark:bg-emerald-500/20'
                        : 'ff7-panel border-transparent hover:border-blue-900/60 dark:hover:border-blue-300/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-ink">
                        {meta.shortLabel}
                      </span>
                      <span className="font-mono text-xs font-bold text-mako">
                        {summary.done}/{summary.total} ({summary.percent}%)
                      </span>
                    </div>
                    <progress
                      className="ff7-progress ff7-progress-sm"
                      max={Math.max(summary.total, 1)}
                      value={summary.done}
                      aria-label={`${meta.label} progress`}
                    />
                    <p className="text-[11px] leading-relaxed text-ink-secondary">
                      {meta.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Edition Emphasis Toggle */}
          <div className="ff7-panel flex flex-wrap items-center justify-between gap-3 p-3.5">
            <div className="space-y-0.5">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                Edition Emphasis
              </p>
              <p className="text-xs text-ink-secondary">
                {editionFocus === 'modern-hd'
                  ? 'Modern HD (PS4/PS5, Xbox, Switch, Steam 2026 App 3837340): L3 3× Speed, R3 Battle Enhancement & L3+R3 No Encounters are 100% trophy-safe. Use Krakka Green for Chocobo RNG.'
                  : 'Legacy Steam 2013 (App 39140 · 36 Achievements) & PS1 Original: Separate 36-achievement table (includes Lv.1 Limit & 99,999,999 Gil grinds) + original PS1 MDef armor bug notes.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Edition focus">
              <button
                type="button"
                aria-pressed={editionFocus === 'modern-hd'}
                onClick={() => onChangeEditionFocus('modern-hd')}
                className={
                  editionFocus === 'modern-hd'
                    ? 'ff7-btn-primary py-1.5 text-xs'
                    : 'ff7-btn py-1.5 text-xs'
                }
              >
                Modern HD Remaster (32 / 31)
              </button>
              <button
                type="button"
                aria-pressed={editionFocus === 'legacy-steam-ps1'}
                onClick={() => onChangeEditionFocus('legacy-steam-ps1')}
                className={
                  editionFocus === 'legacy-steam-ps1'
                    ? 'ff7-btn-secondary py-1.5 text-xs'
                    : 'ff7-btn py-1.5 text-xs'
                }
              >
                Legacy Steam 2013 (36) / PS1
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Critical Missable Watch Cards Bound to REAL Canonical IDs */}
      <section className="ff7-window overflow-hidden">
        <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-white">
              4 Critical Permanent-Missable Watch Cards
            </h2>
          </div>
          <span className="font-mono text-xs text-emerald-200">
            Synced with Master Checklist
          </span>
        </div>

        <div className="grid gap-4 p-5 md:grid-cols-2">
          {CRITICAL_WATCH_CARDS.map((card) => {
            const doneCount = card.ids.filter((id) => checked[id] === true).length;
            const allDone = doneCount === card.ids.length;
            return (
              <div
                key={card.id}
                className={`flex flex-col justify-between gap-3 rounded-lg p-4 ${
                  allDone ? 'ff7-gate-safe' : 'ff7-ponr-card'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      {card.title}
                    </h3>
                    <span
                      className={`ff7-pill ${
                        allDone
                          ? 'recovery-revisitable'
                          : 'recovery-permanent-missable'
                      }`}
                    >
                      {doneCount}/{card.ids.length} {allDone ? 'Secured' : 'At Risk'}
                    </span>
                  </div>
                  <p className="text-xs text-ink-secondary">{card.cutoff}</p>

                  <div className="space-y-1.5 pt-1">
                    {card.ids.map((id) => (
                      <CheckBoxRow
                        key={id}
                        id={`hub-${card.id}-${id}`}
                        checked={checked[id] === true}
                        onToggle={() => onToggleChecked(id)}
                        label={getProgressLabel(id, spoilerSafe)}
                        compact
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(card.target)}
                  className="ff7-btn-secondary w-full py-1.5 text-xs"
                >
                  <span>{card.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Disc 1 -> Disc 2 -> Disc 3 & 12 Permanent PONR Schematic */}
      <section className="ff7-window overflow-hidden">
        <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-white">
              Disc 1–3 Route &amp; 12 Permanent Cutoffs
            </h2>
          </div>
          <span className="text-xs text-blue-100">
            Click any Disc band or cutoff card to jump directly to its Walkthrough stop
          </span>
        </div>
        <div className="p-4">
          <DiscRoutePonrSchematic
            checked={checked}
            playstyle={playstyle}
            spoilerSafe={spoilerSafe}
            onJumpToStep={(stepId) =>
              onNavigate({ view: 'walkthrough', targetId: stepId })
            }
          />
        </div>
      </section>

      {/* Quick Section Navigation Cards */}
      <section className="ff7-window overflow-hidden">
        <div className="ff7-window-header px-5 py-3">
          <h2 className="font-display text-lg font-bold text-white">
            Companion Sections &amp; Live Trackers
          </h2>
        </div>
        <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'walkthrough' })}
            className="ff7-panel flex flex-col gap-2 p-4 text-left transition-colors hover:border-emerald-500"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <Compass className="h-4 w-4 text-mako" aria-hidden="true" />
                Walkthrough (26 Stops)
              </span>
              <span className="font-mono text-xs font-bold text-mako">
                {sectionStats.stepsDone}/26
              </span>
            </div>
            <progress
              className="ff7-progress ff7-progress-sm"
              max={26}
              value={sectionStats.stepsDone}
            />
            <p className="text-xs text-ink-secondary">
              Disc 1–3 chronological route, inline shops, bosses, pickups &amp; 12 permanent cutoff
              gates.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'materia', subTab: 'materia' })}
            className="ff7-panel flex flex-col gap-2 p-4 text-left transition-colors hover:border-emerald-500"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <Sparkles className="h-4 w-4 text-mako" aria-hidden="true" />
                Materia &amp; Enemy Skills
              </span>
              <span className="font-mono text-xs font-bold text-mako">
                {sectionStats.matDone}/83 · {sectionStats.esDone}/24
              </span>
            </div>
            <progress
              className="ff7-progress ff7-progress-sm"
              max={107}
              value={sectionStats.matDone + sectionStats.esDone}
            />
            <p className="text-xs text-ink-secondary">
              All 83 Materia, 3 Master paths, 24 Enemy Skills, Godo orb rule &amp; 200-cap warnings.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'party', subTab: 'roster' })}
            className="ff7-panel flex flex-col gap-2 p-4 text-left transition-colors hover:border-emerald-500"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <Users className="h-4 w-4 text-mako" aria-hidden="true" />
                Party, Limits &amp; Date
              </span>
              <span className="font-mono text-xs font-bold text-mako">
                {sectionStats.heroesDone}/9 · {sectionStats.uwpnDone}/9 UW
              </span>
            </div>
            <progress
              className="ff7-progress ff7-progress-sm"
              max={18}
              value={sectionStats.heroesDone + sectionStats.uwpnDone}
            />
            <p className="text-xs text-ink-secondary">
              9 heroes, 55 Limit Breaks, 9 Ultimate Weapon formulas &amp; 27-choice Barret Date route.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'sidequests', subTab: 'chocobo' })}
            className="ff7-panel flex flex-col gap-2 p-4 text-left transition-colors hover:border-emerald-500"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <Package className="h-4 w-4 text-mako" aria-hidden="true" />
                Sidequests &amp; Items
              </span>
              <span className="font-mono text-xs font-bold text-mako">
                {sectionStats.chocoboDone}/6 · {ITEMS_META.totalEntries} Items
              </span>
            </div>
            <progress
              className="ff7-progress ff7-progress-sm"
              max={16}
              value={
                sectionStats.chocoboDone +
                sectionStats.hugeDone +
                sectionStats.flyersDone
              }
            />
            <p className="text-xs text-ink-secondary">
              Gold Chocobo tree, Fort Condor, 4 Huge Materia, 6 Flyers, Gelnika, 23 Shops &amp;{' '}
              {ITEMS_META.totalEntries} Items.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'enemies', subTab: 'enemies' })}
            className="ff7-panel flex flex-col gap-2 p-4 text-left transition-colors hover:border-emerald-500"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <Swords className="h-4 w-4 text-mako" aria-hidden="true" />
                Enemies &amp; Superbosses
              </span>
              <span className="font-mono text-xs font-bold text-mako">
                {ENEMIES_META.totalEntries} Entries
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-mono text-ink-muted">
              <span>{ENEMIES_META.bossCount} Bosses</span>
              <span>·</span>
              <span>{ENEMIES_META.superbossCount} Weapons</span>
              <span>·</span>
              <span>{ENEMIES_META.enemySkillLearnerCount} E.Skills</span>
            </div>
            <p className="text-xs text-ink-secondary">
              Field guide with Emerald, Ruby &amp; Ultimate Weapon guides, steals &amp; Source
              Morphs.
            </p>
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate({
                view: 'achievements',
                subTab: editionFocus === 'legacy-steam-ps1' ? 'legacy' : 'modern',
              })
            }
            className="ff7-panel flex flex-col gap-2 p-4 text-left transition-colors hover:border-emerald-500"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-base font-bold text-ink">
                <Trophy className="h-4 w-4 text-mako" aria-hidden="true" />
                Trophies &amp; Editions
              </span>
              <span className="font-mono text-xs font-bold text-mako">
                {sectionStats.achDone}/32
              </span>
            </div>
            <progress
              className="ff7-progress ff7-progress-sm"
              max={32}
              value={sectionStats.achDone}
            />
            <p className="text-xs text-ink-secondary">
              32 PS Trophies / 31 Xbox (1,000G), Legacy Steam 2013 (36), &amp; 6 Edition Deltas.
            </p>
          </button>
        </div>
      </section>

      {/* Personal Scratchpad Notes */}
      <section className="ff7-window overflow-hidden">
        <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
          <div className="flex items-center gap-2">
            <StickyNote className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-white">
              Personal Run Scratchpad
            </h2>
          </div>
          <span className="font-mono text-xs text-blue-100">
            {notes.length.toLocaleString()} / {MAX_NOTES_LENGTH.toLocaleString()} chars · Auto-saved
          </span>
        </div>
        <div className="space-y-2 p-5">
          <label htmlFor="hub-scratchpad-notes" className="sr-only">
            Personal run notes
          </label>
          <textarea
            id="hub-scratchpad-notes"
            value={notes}
            onChange={(e) => onUpdateNotes(e.target.value)}
            maxLength={MAX_NOTES_LENGTH}
            rows={4}
            placeholder="Track your current party, Materia AP goals, Chocobo parent genders, or Enemy Skill orb assignments..."
            className="ff7-input font-mono text-xs"
          />
          <p className="flex items-center gap-1.5 text-xs text-ink-muted">
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Notes sync with your local save, JSON backups, and optional cloud profile. Active stop:{' '}
              {activeStop
                ? resolveSpoilerText(activeStop.title, activeStop.spoilerTitle, spoilerSafe, false)
                : 'Complete'}
              .
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}
