import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  AlertTriangle,
  Flame,
  Search,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  ENEMY_SKILL_COPIES,
  ENEMY_SKILLS,
  MATERIA_CATALOG,
  MATERIA_OVERFLOW_WARNINGS,
  MATERIA_SYNERGY_COMBOS,
} from '../../data/materiaAndEnemySkills';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import type { MateriaColor, NavigationTarget } from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { CheckBoxRow } from '../ui/CheckBoxRow';
import {
  MateriaSynergySchematic,
  type MateriaSchematicFilter,
} from '../ui/MateriaSynergySchematic';
import { RecoveryBadge } from '../ui/RecoveryBadge';

export interface MateriaAndEnemySkillsViewProps {
  checked: Readonly<Record<string, boolean>>;
  onToggleChecked: (id: string, value?: boolean) => void;
  spoilerSafe: boolean;
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  subTab?: string;
  navNonce?: number;
}

type ActiveSubTab = 'materia' | 'enemy-skills' | 'synergies';
const SUB_TAB_ORDER: readonly ActiveSubTab[] = ['materia', 'enemy-skills', 'synergies'];
type MateriaFilter = MateriaSchematicFilter | 'missable' | 'remaining';
type EskillFilter = 'all' | 'missable' | 'manipulate' | 'remaining';

function normalizeSubTab(raw?: string): ActiveSubTab {
  if (raw === 'enemy-skills') return 'enemy-skills';
  if (raw === 'synergies') return 'synergies';
  return 'materia';
}

export function MateriaAndEnemySkillsView({
  checked,
  onToggleChecked,
  spoilerSafe,
  targetId,
  subTab,
  navNonce,
}: MateriaAndEnemySkillsViewProps) {
  const [activeTab, setActiveTab] = useState<ActiveSubTab>(() =>
    normalizeSubTab(subTab),
  );
  const [materiaFilter, setMateriaFilter] = useState<MateriaFilter>('all');
  const [eskillFilter, setEskillFilter] = useState<EskillFilter>('all');
  const [query, setQuery] = useState('');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Sync deep-link tab & clear filters so targeted element is always rendered
  useEffect(() => {
    if (!subTab && !targetId) return;
    if (subTab) {
      setActiveTab(normalizeSubTab(subTab));
    } else if (targetId?.startsWith('eskill')) {
      setActiveTab('enemy-skills');
    } else if (
      targetId?.startsWith('combo-') ||
      targetId?.startsWith('overflow-')
    ) {
      setActiveTab('synergies');
    } else if (targetId?.startsWith('mat-')) {
      setActiveTab('materia');
    }
    setMateriaFilter('all');
    setEskillFilter('all');
    setQuery('');
  }, [subTab, targetId, navNonce]);

  useTargetHighlight(targetId, navNonce, true);

  function switchTab(next: ActiveSubTab) {
    setActiveTab(next);
    // Clean filter resets when switching sub-tabs!
    setMateriaFilter('all');
    setEskillFilter('all');
    setQuery('');
  }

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
      switchTab(target);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const materiaCounts = useMemo(() => {
    const owned = MATERIA_CATALOG.filter((m) => checked[m.checkId] === true).length;
    const byColor: Record<MateriaColor, number> = {
      magic: MATERIA_CATALOG.filter((m) => m.color === 'magic').length,
      support: MATERIA_CATALOG.filter((m) => m.color === 'support').length,
      command: MATERIA_CATALOG.filter((m) => m.color === 'command').length,
      independent: MATERIA_CATALOG.filter((m) => m.color === 'independent').length,
      summon: MATERIA_CATALOG.filter((m) => m.color === 'summon').length,
    };
    const master = MATERIA_CATALOG.filter((m) => m.isMaster).length;
    const missable = MATERIA_CATALOG.filter(
      (m) =>
        m.recovery === 'permanent-missable' || m.recovery === 'conditional-missable',
    ).length;
    return { owned, byColor, master, missable };
  }, [checked]);

  const filteredMateria = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATERIA_CATALOG.filter((m) => {
      if (materiaFilter === 'master' && !m.isMaster) return false;
      if (
        materiaFilter === 'missable' &&
        m.recovery !== 'permanent-missable' &&
        m.recovery !== 'conditional-missable'
      ) {
        return false;
      }
      if (materiaFilter === 'remaining' && checked[m.checkId] === true) return false;
      if (
        materiaFilter !== 'all' &&
        materiaFilter !== 'master' &&
        materiaFilter !== 'missable' &&
        materiaFilter !== 'remaining' &&
        m.color !== materiaFilter
      ) {
        return false;
      }
      if (!q) return true;
      const acq = spoilerSafe
        ? (m.spoilerSafeAcquisition ?? m.acquisition)
        : m.acquisition;
      return `${m.name} ${m.color} ${m.abilities.join(' ')} ${m.statMods} ${acq} ${m.cutoffNote ?? ''} ${m.notes ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [materiaFilter, query, checked, spoilerSafe]);

  const eskillCounts = useMemo(() => {
    const learned = ENEMY_SKILLS.filter((e) => checked[e.checkId] === true).length;
    const missable = ENEMY_SKILLS.filter(
      (e) =>
        e.recovery === 'permanent-missable' || e.recovery === 'conditional-missable',
    ).length;
    const manipulate = ENEMY_SKILLS.filter((e) => e.needsManipulate).length;
    return { learned, missable, manipulate };
  }, [checked]);

  const filteredEskills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENEMY_SKILLS.filter((es) => {
      if (
        eskillFilter === 'missable' &&
        es.recovery !== 'permanent-missable' &&
        es.recovery !== 'conditional-missable'
      ) {
        return false;
      }
      if (eskillFilter === 'manipulate' && !es.needsManipulate) return false;
      if (eskillFilter === 'remaining' && checked[es.checkId] === true) return false;
      if (!q) return true;
      const note = spoilerSafe ? (es.spoilerSafeNote ?? es.notes ?? '') : (es.notes ?? '');
      return `${es.no} ${es.name} ${es.effect} ${es.earliestLearner} ${(es.otherLearners ?? []).join(' ')} ${es.location} ${es.cutoffNote ?? ''} ${note}`
        .toLowerCase()
        .includes(q);
    });
  }, [eskillFilter, query, checked, spoilerSafe]);

  return (
    <div className="space-y-5">
      {/* Header & Sub-Tabs */}
      <section className="ff7-window overflow-hidden">
        <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                Materia (83) &amp; Enemy Skills (24)
              </h1>
              <p className="text-xs text-blue-100">
                5-color catalog, 3 Master synthesis paths, 4 Enemy Skill orbs, linked combos &amp;
                Triple-AP farms
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-emerald-300">
            {materiaCounts.owned}/83 Materia · {eskillCounts.learned}/24 E.Skills
          </span>
        </div>

        <div className="flex flex-wrap gap-2 p-4" role="tablist" aria-label="Materia sections">
          <button
            id="ff7-materia-tab-materia"
            ref={(el) => {
              tabRefs.current[0] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'materia'}
            aria-controls="ff7-materia-panel-materia"
            tabIndex={activeTab === 'materia' ? 0 : -1}
            onClick={() => switchTab('materia')}
            onKeyDown={(e) => handleTabKeyDown(e, 0)}
            className={
              activeTab === 'materia'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>83 Materia Catalog ({materiaCounts.owned}/83)</span>
          </button>
          <button
            id="ff7-materia-tab-enemy-skills"
            ref={(el) => {
              tabRefs.current[1] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'enemy-skills'}
            aria-controls="ff7-materia-panel-enemy-skills"
            tabIndex={activeTab === 'enemy-skills' ? 0 : -1}
            onClick={() => switchTab('enemy-skills')}
            onKeyDown={(e) => handleTabKeyDown(e, 1)}
            className={
              activeTab === 'enemy-skills'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Zap className="h-4 w-4" aria-hidden="true" />
            <span>24 Enemy Skills ({eskillCounts.learned}/24)</span>
          </button>
          <button
            id="ff7-materia-tab-synergies"
            ref={(el) => {
              tabRefs.current[2] = el;
            }}
            type="button"
            role="tab"
            aria-selected={activeTab === 'synergies'}
            aria-controls="ff7-materia-panel-synergies"
            tabIndex={activeTab === 'synergies' ? 0 : -1}
            onClick={() => switchTab('synergies')}
            onKeyDown={(e) => handleTabKeyDown(e, 2)}
            className={
              activeTab === 'synergies'
                ? 'ff7-btn-primary py-2 text-xs'
                : 'ff7-btn py-2 text-xs'
            }
          >
            <Flame className="h-4 w-4" aria-hidden="true" />
            <span>Linked Combos &amp; AP Farms (10)</span>
          </button>
        </div>
      </section>

      {/* SUB-TAB 1: 83 MATERIA CATALOG */}
      {activeTab === 'materia' && (
        <div
          id="ff7-materia-panel-materia"
          role="tabpanel"
          aria-labelledby="ff7-materia-tab-materia"
          className="space-y-4"
        >
          {/* Interactive 5-Color + Master Synthesis Schematic */}
          <section className="ff7-window p-4">
            <MateriaSynergySchematic
              checked={checked}
              activeFilter={materiaFilter}
              onSelectFilter={(f) => setMateriaFilter(f)}
            />
          </section>

          {/* 200-Slot Materia Inventory Overflow Warning Banner */}
          <div className="ff7-ponr-banner flex flex-wrap items-center justify-between gap-3 rounded-lg p-4">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div className="space-y-0.5 text-xs">
                <p className="font-display text-sm font-bold uppercase tracking-wide">
                  200-Slot Materia Cap Warning — Silent Permanent Deletion!
                </p>
                <p>
                  Keep Materia inventory below <strong>180/200</strong> before catching{' '}
                  <strong>Kujata</strong> or winning <strong>Final Attack</strong> in Battle Square
                  — at 200/200, both are silently deleted forever! Note:{' '}
                  <strong>Underwater</strong> comes pre-MASTERED at 0 AP and never spawns a second
                  copy (and is silently deleted first if you master another Materia at 200/200 while
                  unequipped).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => switchTab('synergies')}
              className="ff7-btn-danger py-1.5 text-xs"
            >
              Read 4 Overflow Rules
            </button>
          </div>

          {/* Filter Pills & Search */}
          <section className="ff7-window space-y-3 p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', `All ${MATERIA_CATALOG.length}`],
                  ['magic', `Magic ${materiaCounts.byColor.magic}`],
                  ['support', `Support ${materiaCounts.byColor.support}`],
                  ['command', `Command ${materiaCounts.byColor.command}`],
                  ['independent', `Independent ${materiaCounts.byColor.independent}`],
                  ['summon', `Summon ${materiaCounts.byColor.summon}`],
                  ['master', `Master ${materiaCounts.master}`],
                  ['missable', `Missable (${materiaCounts.missable})`],
                  ['remaining', 'Remaining'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={materiaFilter === id}
                  onClick={() => setMateriaFilter(id)}
                  className={
                    materiaFilter === id
                      ? 'ff7-btn-primary py-1 text-xs'
                      : 'ff7-btn py-1 text-xs'
                  }
                >
                  {label}
                </button>
              ))}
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
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Materia name, spell, stat mod, or location..."
                  aria-label="Search 83 Materia catalog"
                  className="ff7-input py-1.5 pl-8 text-xs"
                />
              </div>
              <span className="font-mono text-xs text-ink-muted">
                Showing {filteredMateria.length} of {MATERIA_CATALOG.length}
              </span>
            </div>

            <progress
              className="ff7-progress ff7-progress-sm"
              max={MATERIA_CATALOG.length}
              value={materiaCounts.owned}
              aria-label="Owned Materia progress"
            />
          </section>

          {/* 83 Materia Cards */}
          <div className="grid gap-3 md:grid-cols-2">
            {filteredMateria.map((mat) => (
              <article
                key={mat.id}
                id={mat.id}
                className="ff7-window scroll-mt-36 space-y-2.5 p-4 lg:scroll-mt-24"
              >
                <CheckBoxRow
                  id={`catalog-${mat.checkId}`}
                  checked={checked[mat.checkId] === true}
                  onToggle={() => onToggleChecked(mat.checkId)}
                  label={mat.name}
                  badge={
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className={`ff7-pill ff7-materia-${mat.color}`}>
                        {mat.isMaster ? 'MASTER' : mat.color.toUpperCase()}
                      </span>
                      <span className={`ff7-pill era-${mat.disc}`}>
                        {mat.disc.replace('-', ' ').toUpperCase()}
                      </span>
                      <RecoveryBadge status={mat.recovery} compact />
                    </span>
                  }
                />

                <div className="space-y-1.5 pl-1 text-xs">
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Abilities:</strong> {mat.abilities.join(' · ')}
                  </p>
                  <p className="font-mono text-[11px] text-mako">
                    AP Tiers: {mat.apLevels.map((n) => n.toLocaleString()).join(' / ')} (Max{' '}
                    {mat.maxAp.toLocaleString()} AP)
                  </p>
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Stat Mods:</strong> {mat.statMods}
                  </p>
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Acquisition:</strong>{' '}
                    <SpoilerText
                      safeText={mat.spoilerSafeAcquisition ?? mat.acquisition}
                      spoilerText={mat.spoilerSafeAcquisition ? mat.acquisition : undefined}
                      spoilerSafe={spoilerSafe}
                    />
                  </p>
                  {mat.cutoffNote && (
                    <p className="rounded bg-[#be123c] px-2.5 py-1 font-semibold text-white">
                      Cutoff: {mat.cutoffNote}
                    </p>
                  )}
                  {mat.notes && <p className="text-[11px] italic text-ink-muted">{mat.notes}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: 24 ENEMY SKILLS */}
      {activeTab === 'enemy-skills' && (
        <div
          id="ff7-materia-panel-enemy-skills"
          role="tabpanel"
          aria-labelledby="ff7-materia-tab-enemy-skills"
          className="space-y-4"
        >
          {/* CRITICAL Godo / Already-Learned-Orb Blocking Warning */}
          <section className="ff7-ponr-card space-y-2 p-4">
            <div className="flex items-start gap-2.5">
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-rose-700 dark:text-rose-300"
                aria-hidden="true"
              />
              <div className="space-y-1 text-xs leading-relaxed">
                <h2 className="font-display text-base font-bold text-ink">
                  CRITICAL: Already-Learned Orb Blocking &amp; Godo’s Pagoda Trine Rule!
                </h2>
                <p className="text-ink-secondary">
                  In FF VII (1997), if a character equips <strong>two</strong> Enemy Skill Materia
                  and <strong>Orb #1 already knows a skill</strong> (e.g., <strong>Trine</strong>{' '}
                  from Materia Keeper), <strong>Orb #2 is BLOCKED from learning it</strong> on that
                  character! Always equip unlearned Enemy Skill orbs on characters who are NOT
                  wearing an orb that already knows the skill.
                </p>
                <p className="text-ink-secondary">
                  To get <strong>Trine</strong> on all 4 Enemy Skill orbs: grab Copy #1 (Shinra HQ
                  68F), Copy #2 (Junon Training Room), and Copy #3 (Forgotten Capital) BEFORE
                  fighting <strong>Stilva</strong> (Gaea’s Cliff), AND save{' '}
                  <strong>Godo (Wutai Pagoda 5F)</strong> until Disc 2 after collecting Copy #4
                  (Chocobo Sage’s House) so Copy #4 can still learn Trine!
                </p>
              </div>
            </div>
          </section>

          {/* 4 Enemy Skill Materia Copy Locations */}
          <section className="ff7-window overflow-hidden">
            <div className="ff7-window-header px-5 py-3">
              <h2 className="font-display text-base font-bold text-white">
                All 4 Enemy Skill Materia Orb Copy Locations
              </h2>
            </div>
            <div className="grid gap-3 p-4 sm:grid-cols-2">
              {ENEMY_SKILL_COPIES.map((copy) => (
                <div
                  key={copy.id}
                  id={copy.id}
                  className="ff7-panel scroll-mt-36 space-y-1 p-3 text-xs lg:scroll-mt-24"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-ink">
                      Copy #{copy.copyNo} · {copy.location}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className={`ff7-pill era-${copy.disc}`}>
                        {copy.disc.replace('-', ' ').toUpperCase()}
                      </span>
                      <RecoveryBadge status={copy.recovery} compact />
                    </div>
                  </div>
                  <p className="text-ink-secondary">{copy.exactSpot}</p>
                  {copy.cutoffNote && (
                    <p className="font-semibold text-meteor">{copy.cutoffNote}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Enemy Skill Filter Bar */}
          <section className="ff7-window space-y-3 p-4">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ['all', `All ${ENEMY_SKILLS.length}`],
                  ['missable', `Missable (${eskillCounts.missable})`],
                  ['manipulate', `Needs Manipulate (${eskillCounts.manipulate})`],
                  ['remaining', 'Remaining'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={eskillFilter === id}
                  onClick={() => setEskillFilter(id)}
                  className={
                    eskillFilter === id
                      ? 'ff7-btn-primary py-1 text-xs'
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
                  placeholder="Search Enemy Skill, learner, location..."
                  aria-label="Search 24 Enemy Skills"
                  className="ff7-input py-1.5 pl-8 text-xs"
                />
              </div>
            </div>

            <progress
              className="ff7-progress ff7-progress-sm"
              max={ENEMY_SKILLS.length}
              value={eskillCounts.learned}
              aria-label="Learned Enemy Skills progress"
            />
          </section>

          {/* All 24 Enemy Skill Cards */}
          <div className="grid gap-3 md:grid-cols-2">
            {filteredEskills.map((es) => (
              <article
                key={es.id}
                id={es.id}
                className="ff7-window scroll-mt-36 space-y-2 p-4 lg:scroll-mt-24"
              >
                <CheckBoxRow
                  id={`eskill-row-${es.checkId}`}
                  checked={checked[es.checkId] === true}
                  onToggle={() => onToggleChecked(es.checkId)}
                  monoTag={`#${String(es.no).padStart(2, '0')} · ${es.mpCost} MP`}
                  label={es.name}
                  badge={
                    <span className="flex flex-wrap items-center gap-1.5">
                      <RecoveryBadge status={es.recovery} compact />
                      {es.needsManipulate && (
                        <span className="ff7-pill ff7-materia-command">Needs Manipulate</span>
                      )}
                    </span>
                  }
                />

                <div className="space-y-1 pl-1 text-xs">
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Effect:</strong> {es.effect}
                  </p>
                  <p className="text-ink-secondary">
                    <strong className="text-mako">Earliest Learner:</strong> {es.earliestLearner} (
                    {es.location})
                  </p>
                  {es.otherLearners && es.otherLearners.length > 0 && (
                    <p className="text-ink-secondary">
                      <strong className="text-ink">Other Learners:</strong>{' '}
                      {es.otherLearners.join(', ')}
                    </p>
                  )}
                  {es.cutoffNote && (
                    <p className="rounded bg-[#be123c] px-2.5 py-1 font-semibold text-white">
                      {es.cutoffNote}
                    </p>
                  )}
                  {(es.spoilerSafeNote || es.notes) && (
                    <p className="text-[11px] italic text-ink-muted">
                      <SpoilerText
                        safeText={es.spoilerSafeNote ?? es.notes ?? ''}
                        spoilerText={es.spoilerSafeNote ? es.notes : undefined}
                        spoilerSafe={spoilerSafe}
                      />
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: LINKED COMBOS, TRIPLE-AP FARMS & OVERFLOW RULES */}
      {activeTab === 'synergies' && (
        <div
          id="ff7-materia-panel-synergies"
          role="tabpanel"
          aria-labelledby="ff7-materia-tab-synergies"
          className="space-y-5"
        >
          {/* Magic Pot & Mover Triple-AP Farm Guide */}
          <section className="ff7-window overflow-hidden">
            <div className="ff7-window-header px-5 py-3">
              <h2 className="font-display text-lg font-bold text-white">
                Endgame Triple-AP &amp; Lv.99 Farm · Northern Cave Swamp
              </h2>
            </div>
            <div className="grid gap-4 p-5 md:grid-cols-2">
              <div className="ff7-panel space-y-2 p-4 text-xs">
                <h3 className="font-display text-base font-bold text-mako">
                  1. Equip Triple-AP Weapons
                </h3>
                <ul className="list-disc space-y-1.5 pl-4 text-ink-secondary">
                  <li>
                    <strong>Cloud · Apocalypse</strong> (3 unlinked slots, <strong>3× AP</strong>)
                    — Ancient Forest Screen 5 Cave chest.
                  </li>
                  <li>
                    <strong>Cid · Scimitar</strong> (2 unlinked slots, <strong>3× AP</strong>) —
                    Disc 2 Underwater Reactor dock chest (MISSABLE!).
                  </li>
                  <li>
                    <strong>3rd Hero · Double-AP Weapon</strong> (e.g., Yuffie’s{' '}
                    <em>Rising Sun</em> or Red XIII’s <em>Platinum Barrette</em>) +{' '}
                    <strong>Rune Armlet</strong> (4 slots, 2× AP) in armor!
                  </li>
                  <li>
                    <strong>NEVER</strong> farm Materia AP on endgame Ultimate Weapons — 8 of 9
                    Ultimate Weapons (all except Aeris’s <em>Princess Guard</em>) have{' '}
                    <strong>0× AP Growth</strong>!
                  </li>
                </ul>
              </div>

              <div className="ff7-panel space-y-2 p-4 text-xs">
                <h3 className="font-display text-base font-bold text-mako">
                  2. Magic Pot &amp; Mover Loop (Northern Cave Left → Up Swamp)
                </h3>
                <ul className="list-disc space-y-1.5 pl-4 text-ink-secondary">
                  <li>
                    <strong>Magic Pot:</strong> Invincible until you feed it an{' '}
                    <strong>Elixir</strong> (duplicate to 99× using <strong>W-Item</strong>!).
                    Yields <strong>8,000 EXP / 1,000 AP</strong> each (<strong>3,000 AP</strong> on
                    Apocalypse/Scimitar!).
                  </li>
                  <li>
                    <strong>Mover (Trio):</strong> 3,000 HP each, weak to nothing special — kill all
                    3 for <strong>2,400 base AP (7,200 AP on 3× weapons!)</strong> +{' '}
                    <strong>90,000 Gil</strong>!
                  </li>
                  <li>
                    <strong>Mastered All Materia:</strong> Needs only 35,000 AP and sells for{' '}
                    <strong>1,400,000 Gil</strong> — easiest road to max Gil!
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* All 10 Linked-Slot Synergy Combos */}
          <section className="ff7-window overflow-hidden">
            <div className="ff7-window-header px-5 py-3">
              <h2 className="font-display text-lg font-bold text-white">
                Top 10 Linked-Slot Materia Synergies
              </h2>
            </div>
            <div className="grid gap-3 p-5 md:grid-cols-2">
              {MATERIA_SYNERGY_COMBOS.map((combo) => (
                <article
                  key={combo.id}
                  id={combo.id}
                  className="ff7-panel scroll-mt-36 space-y-2 p-4 lg:scroll-mt-24"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      {combo.title}
                    </h3>
                    <span className="ff7-pill ff7-materia-support">{combo.slotType}</span>
                  </div>
                  <p className="font-mono text-xs font-bold text-mako">{combo.pairing}</p>
                  <p className="text-xs font-semibold text-ink">{combo.useCase}</p>
                  <p className="text-xs leading-relaxed text-ink-secondary">{combo.breakdown}</p>
                  {combo.caveat && (
                    <p className="text-[11px] font-semibold text-meteor">
                      Caveat: {combo.caveat}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* All 4 Materia Inventory Overflow & Auto-Deletion Traps */}
          <section className="ff7-window overflow-hidden">
            <div className="ff7-window-header px-5 py-3">
              <h2 className="font-display text-lg font-bold text-white">
                200-Slot Inventory Overflow &amp; Auto-Deletion Traps (4)
              </h2>
            </div>
            <div className="grid gap-3 p-5 md:grid-cols-2">
              {MATERIA_OVERFLOW_WARNINGS.map((warn) => (
                <article
                  key={warn.id}
                  id={warn.id}
                  className="ff7-ponr-card scroll-mt-36 space-y-1.5 p-4 text-xs lg:scroll-mt-24"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">{warn.title}</h3>
                    <span className="ff7-pill recovery-permanent-missable">
                      {warn.severity.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-ink-secondary">
                    <strong className="text-ink">Trigger:</strong> {warn.trigger}
                  </p>
                  <p className="text-ink-secondary">
                    <strong className="text-meteor">Consequence:</strong> {warn.consequence}
                  </p>
                  <p className="text-ink-secondary">
                    <strong className="text-mako">Prevention:</strong> {warn.prevention}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
