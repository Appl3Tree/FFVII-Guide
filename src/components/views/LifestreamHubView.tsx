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
    ctaLabel: 'See Which Answers to Pick',
  },
  {
    id: 'watch-midgar-uwpn',
    title: 'Midgar Raid Ultimate Weapons',
    cutoff: 'Bring Barret to the Sister Ray stairs during the Disc 2 Midgar Raid (Stop 23).',
    ids: ['uwpn-missing-score', 'uwpn-hp-shout'],
    target: { view: 'walkthrough', targetId: 'step-23' },
    ctaLabel: 'Jump to Stop 23 Raid',
  },
  {
    id: 'watch-eskills',
    title: 'Missable Enemy Skills',
    cutoff: 'Only three enemies teach Trine. You get just one chance to learn Pandora’s Box.',
    ids: ['eskill-trine', 'eskill-pandoras-box'],
    target: { view: 'materia', subTab: 'enemy-skills', targetId: 'eskill-pandoras-box' },
    ctaLabel: 'Open 24 Enemy Skills',
  },
  {
    id: 'watch-flyers-huge',
    title: 'Turtle’s Paradise Flyers & Huge Materia',
    cutoff: 'Read Flyers #2 and #6 before leaving Shinra HQ and Wutai. Complete all four Huge Materia missions on Disc 2.',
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
                        NEXT CUTOFF ·{' '}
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
                    {nextPonrGate.evalRes.totalScoped} items checked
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
                    <span>Open Checklist</span>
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
                  You’ve checked everything on the cutoff checklists across all three discs.
                </p>
              </div>
            )}
          </div>

          {/* Playstyle Selector (Story / Platinum / True 100%) with Live Progress Bars */}
          <div className="ff7-panel-muted space-y-3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-bold uppercase tracking-wide text-ink">
                  Choose a Playstyle
                </h2>
                <p className="text-xs text-ink-secondary">
                  Every playstyle reminds you what to get before you lose access for good.
                </p>
              </div>
              <span className="font-mono text-xs font-bold text-mako">
                {activeSummary.done} / {activeSummary.total} ({activeSummary.percent}%) ·{' '}
                {TOTAL_TRACKABLES} items in the full checklist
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
                Your Game Edition
              </p>
              <p className="text-xs text-ink-secondary">
                {editionFocus === 'modern-hd'
                  ? 'Use this for the modern HD remaster, including the 2026 Steam release. Its built-in boosts don’t block trophies or achievements.'
                  : 'Use this for the 2013 Steam release’s 36 achievements or to check differences in the original PlayStation game.'}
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
              Easy-to-Miss Items and Trophies
            </h2>
          </div>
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
            Choose a disc or cutoff to jump to that part of the walkthrough.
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
            Browse the Guide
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
              Follow the story with directions, shop and boss tips, and 12 cutoff checklists.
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
              Where to find all 83 Materia and how to learn all 24 Enemy Skills.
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
                {sectionStats.heroesDone}/9 joined
              </span>
            </div>
            <progress
              className="ff7-progress ff7-progress-sm"
              max={18}
              value={sectionStats.heroesDone + sectionStats.uwpnDone}
            />
            <p className="text-xs text-ink-secondary">
              Meet all 9 party members, learn 55 Limit Breaks, find 9 ultimate weapons, and see which answers to pick for Barret’s date.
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
              Sidequest guides, stock lists for 23 shops, and locations for {ITEMS_META.totalEntries} items.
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
              <span>{ENEMIES_META.enemySkillLearnerCount} Enemy Skill Sources</span>
            </div>
            <p className="text-xs text-ink-secondary">
              Find enemy stats, boss strategies, and which items each enemy drops or carries.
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
              32 PlayStation trophies, 31 Xbox achievements (1,000 Gamerscore), 36 Steam 2013 achievements, and 6 edition differences.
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
              Your Notes
            </h2>
          </div>
          <span className="font-mono text-xs text-blue-100">
            {notes.length.toLocaleString()} / {MAX_NOTES_LENGTH.toLocaleString()} characters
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
            placeholder="Write down anything you want to remember for your playthrough..."
            className="ff7-input font-mono text-xs"
          />
          <p className="flex items-center gap-1.5 text-xs text-ink-muted">
            <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Notes are saved on this device and included in backup files. They sync if you sign in. Current stop:{' '}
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
