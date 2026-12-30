import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Info,
  RotateCcw,
  Search,
  ShieldAlert,
  Swords,
} from 'lucide-react';
import { ENEMIES_META } from '../../data/enemiesMeta';
import { useTargetHighlight } from '../../hooks/useTargetHighlight';
import { registerExtraSearchDocuments } from '../../lib/search';
import type {
  DiscEra,
  EnemyEncyclopediaEntry,
  NavigationTarget,
} from '../../types/guide';
import { SpoilerText } from '../SpoilerText';
import { RecoveryBadge } from '../ui/RecoveryBadge';

export interface EnemiesAndSuperbossesViewProps {
  spoilerSafe: boolean;
  onNavigate: (target: NavigationTarget) => void;
  targetId?: string;
  navNonce?: number;
}

type EnemyFilter =
  | 'all'
  | 'boss'
  | 'superboss'
  | 'eskill'
  | 'missable-steal'
  | 'source-morph';

const PAGE_SIZE = 60;

export function EnemiesAndSuperbossesView({
  spoilerSafe,
  onNavigate,
  targetId,
  navNonce,
}: EnemiesAndSuperbossesViewProps) {
  const [enemies, setEnemies] = useState<readonly EnemyEncyclopediaEntry[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [filter, setFilter] = useState<EnemyFilter>('all');
  const [discFilter, setDiscFilter] = useState<'all' | DiscEra>('all');
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const handledJumpNonceRef = useRef<number | undefined>(undefined);

  // Lazy load full enemy encyclopedia on mount (ZERO cold-load bytes!)
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);
    void import('../../data/enemiesEncyclopedia')
      .then((mod) => {
        mod.registerEnemySearchDocuments(registerExtraSearchDocuments);
        if (!cancelled) {
          setEnemies(mod.ENEMIES_ENCYCLOPEDIA);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(true);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [reloadNonce]);

  // Reset filters on deep link so targeted enemy is guaranteed visible
  useEffect(() => {
    if (!targetId) return;
    setFilter('all');
    setDiscFilter('all');
    setQuery('');
    setCurrentPage(1);
  }, [targetId, navNonce]);

  const superbosses = useMemo(
    () => (enemies ?? []).filter((e) => e.category === 'superboss'),
    [enemies],
  );

  const filteredEnemies = useMemo(() => {
    if (!enemies) return [];
    const q = query.trim().toLowerCase();
    return enemies.filter((e) => {
      if (filter === 'boss' && e.category !== 'boss') return false;
      if (filter === 'superboss' && e.category !== 'superboss') return false;
      if (filter === 'eskill' && (!e.enemySkills || e.enemySkills.length === 0)) {
        return false;
      }
      if (
        filter === 'missable-steal' &&
        !(
          e.steal &&
          (e.recovery === 'permanent-missable' ||
            e.recovery === 'conditional-missable') &&
          e.missableNote &&
          /steal/i.test(e.missableNote)
        )
      ) {
        return false;
      }
      if (filter === 'source-morph' && !(e.morph && /source/i.test(e.morph))) {
        return false;
      }
      if (discFilter !== 'all' && e.disc !== discFilter) return false;
      if (!q) return true;
      const displayName = spoilerSafe ? (e.spoilerSafeName ?? e.name) : e.name;
      const displayTactics = spoilerSafe
        ? (e.spoilerSafeTactics ?? e.tactics ?? '')
        : (e.tactics ?? '');
      return [
        displayName,
        e.region,
        e.locations.join(' '),
        e.weaknesses ?? '',
        e.steal ?? '',
        e.morph ?? '',
        e.drop ?? '',
        (e.enemySkills ?? []).join(' '),
        e.missableNote ?? '',
        displayTactics,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [enemies, filter, discFilter, query, spoilerSafe]);

  const totalPages = Math.max(1, Math.ceil(filteredEnemies.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  // Auto-jump bounded pagination ONCE per navNonce once filters have reset & catalog loaded
  useEffect(() => {
    if (!targetId || !enemies) return;
    if (handledJumpNonceRef.current === navNonce) return;
    if (filter !== 'all' || discFilter !== 'all' || query !== '') return;

    const idx = filteredEnemies.findIndex((e) => e.id === targetId);
    handledJumpNonceRef.current = navNonce;
    if (idx >= 0) {
      setCurrentPage(Math.floor(idx / PAGE_SIZE) + 1);
    }
  }, [targetId, navNonce, enemies, filter, discFilter, query, filteredEnemies]);

  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pagedEnemies = filteredEnemies.slice(pageStart, pageStart + PAGE_SIZE);
  const targetReady =
    !loading &&
    enemies !== null &&
    (!targetId || pagedEnemies.some((e) => e.id === targetId));
  useTargetHighlight(targetId, navNonce, targetReady);

  return (
    <div className="space-y-5">
      {/* Header + Explicit No In-Game Bestiary Banner */}
      <section className="ff7-window overflow-hidden">
        <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <Swords className="h-5 w-5 text-emerald-300" aria-hidden="true" />
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                Enemies, Story Bosses &amp; Weapon Superbosses ({ENEMIES_META.totalEntries})
              </h1>
              <p className="text-xs text-blue-100">
                Disc 1–3 Regional Field Guide · {ENEMIES_META.bossCount} Bosses ·{' '}
                {ENEMIES_META.superbossCount} Weapon Superbosses ·{' '}
                {ENEMIES_META.enemySkillLearnerCount} E.Skill Learners
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-emerald-300">
            {ENEMIES_META.missableStealCount} Missable Steals · {ENEMIES_META.sourceMorphCount}{' '}
            Source Morphs
          </span>
        </div>

        <div className="p-4">
          <div className="ff7-panel-muted flex items-start gap-2.5 p-3.5 text-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-mako" aria-hidden="true" />
            <p className="leading-relaxed text-ink-secondary">
              <strong className="text-ink">No In-Game Numbered Bestiary:</strong>{' '}
              {ENEMIES_META.noInGameBestiaryNote}
            </p>
          </div>
        </div>
      </section>

      {/* Highlighted 3 Weapon Superboss Dossiers */}
      {superbosses.length > 0 && (
        <section className="ff7-window overflow-hidden">
          <div className="ff7-window-header flex flex-wrap items-center justify-between gap-2 px-5 py-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-emerald-300" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-white">
                3 Weapon Superboss Dossiers
              </h2>
            </div>
            <span className="font-mono text-xs text-emerald-300">
              Ultima Weapon · Desert Rose → Gold Chocobo · Earth Harp → 3 Master Materia
            </span>
          </div>
          <div className="grid gap-3 p-5 lg:grid-cols-3">
            {superbosses.map((boss) => (
              <div key={`pin-${boss.id}`} className="ff7-boss-card flex flex-col justify-between gap-2.5 rounded-lg p-4 text-xs">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      {boss.name}
                    </h3>
                    <span className="ff7-pill recovery-permanent-missable">
                      HP {boss.hp}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-mako">
                    {boss.region} · {boss.locations[0]}
                  </p>
                  {boss.weaknesses && (
                    <p className="text-ink-secondary">
                      <strong className="text-ink">Weak:</strong> {boss.weaknesses}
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
                  {boss.tactics && (
                    <p className="leading-relaxed text-ink-secondary">{boss.tactics}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      view: 'enemies',
                      subTab: 'enemies',
                      targetId: boss.id,
                    })
                  }
                  className="ff7-btn-secondary w-full py-1.5 text-xs"
                >
                  Inspect Full Card
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Filter Pills, Disc Filter & Search */}
      <section className="ff7-window space-y-3 p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['all', `All ${ENEMIES_META.totalEntries}`],
              ['boss', `Story Bosses (${ENEMIES_META.bossCount})`],
              ['superboss', `Superbosses (${ENEMIES_META.superbossCount})`],
              ['eskill', `E.Skill Learners (${ENEMIES_META.enemySkillLearnerCount})`],
              ['missable-steal', `Missable Steals (${ENEMIES_META.missableStealCount})`],
              ['source-morph', `Source Morphs (${ENEMIES_META.sourceMorphCount})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => {
                setFilter(id);
                setCurrentPage(1);
              }}
              className={
                filter === id ? 'ff7-btn-primary py-1 text-xs' : 'ff7-btn py-1 text-xs'
              }
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={discFilter}
            onChange={(e) => {
              setDiscFilter(e.target.value as 'all' | DiscEra);
              setCurrentPage(1);
            }}
            aria-label="Filter enemies by Disc"
            className="ff7-select py-1.5 text-xs"
          >
            <option value="all">All Discs</option>
            <option value="disc-1">Disc 1</option>
            <option value="disc-2">Disc 2</option>
            <option value="disc-3">Disc 3</option>
          </select>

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
              placeholder="Search enemy, region, steal, morph, drop, or Enemy Skill..."
              aria-label={`Search ${ENEMIES_META.totalEntries} enemies and bosses`}
              className="ff7-input py-1.5 pl-8 text-xs"
            />
          </div>

          <span className="font-mono text-xs text-ink-muted">
            {filteredEnemies.length === 0
              ? '0 results'
              : `Showing ${pageStart + 1}–${pageStart + pagedEnemies.length} of ${filteredEnemies.length} (Page ${safePage}/${totalPages})`}
          </span>
        </div>
      </section>

      {/* Enemy Field Guide Cards (60/page Bounded Pagination) */}
      {loadError ? (
        <div
          role="alert"
          className="ff7-ponr-card flex flex-col items-center gap-3 p-6 text-center text-sm"
        >
          <AlertTriangle
            className="h-6 w-6 text-rose-700 dark:text-rose-300"
            aria-hidden="true"
          />
          <p className="font-semibold text-ink">
            Could not load the {ENEMIES_META.totalEntries}-entry Enemies, Bosses &amp; Superbosses
            Field Guide. Check your connection and retry.
          </p>
          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            className="ff7-btn-primary py-1.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry Loading</span>
          </button>
        </div>
      ) : loading || !enemies ? (
        <div className="ff7-window p-6 text-center text-sm text-ink-secondary">
          Loading {ENEMIES_META.totalEntries}-entry Enemies, Bosses &amp; Superbosses Field
          Guide...
        </div>
      ) : (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            {pagedEnemies.map((enemy) => (
              <article
                key={enemy.id}
                id={enemy.id}
                className={`scroll-mt-36 space-y-2 rounded-lg p-4 text-xs lg:scroll-mt-24 ${
                  enemy.category === 'superboss'
                    ? 'ff7-boss-card border-2'
                    : 'ff7-window'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">
                      <SpoilerText
                        safeText={enemy.spoilerSafeName ?? enemy.name}
                        spoilerText={enemy.spoilerSafeName ? enemy.name : undefined}
                        spoilerSafe={spoilerSafe}
                      />
                    </h3>
                    <p className="font-mono text-[11px] text-ink-muted">
                      {enemy.region} · {enemy.locations.join(', ')}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`ff7-pill era-${enemy.disc}`}>
                      {enemy.disc.replace('-', ' ').toUpperCase()}
                    </span>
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
                    {enemy.recovery && <RecoveryBadge status={enemy.recovery} compact />}
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-mako">
                  {enemy.level !== undefined && <span>Lv.{enemy.level}</span>}
                  <span>HP {enemy.hp}</span>
                  {enemy.mp && <span>MP {enemy.mp}</span>}
                  {enemy.exp !== undefined && <span>EXP {enemy.exp.toLocaleString()}</span>}
                  {enemy.ap !== undefined && <span>AP {enemy.ap.toLocaleString()}</span>}
                  {enemy.gil !== undefined && <span>{enemy.gil.toLocaleString()} G</span>}
                </div>

                <div className="space-y-1 text-ink-secondary">
                  {enemy.weaknesses && (
                    <p>
                      <strong className="text-ink">Weaknesses:</strong> {enemy.weaknesses}
                    </p>
                  )}
                  {enemy.resistances && (
                    <p>
                      <strong className="text-ink">Resistances:</strong> {enemy.resistances}
                    </p>
                  )}
                  {enemy.steal && (
                    <p>
                      <strong className="text-mako">Steal:</strong> {enemy.steal}
                    </p>
                  )}
                  {enemy.morph && (
                    <p>
                      <strong className="text-mako">Morph:</strong> {enemy.morph}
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
                        <span key={sk} className="ff7-pill ff7-materia-magic">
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
                        spoilerText={enemy.spoilerSafeTactics ? enemy.tactics : undefined}
                        spoilerSafe={spoilerSafe}
                      />
                    </p>
                  )}
                </div>

                {enemy.missableNote && (
                  <p className="flex items-start gap-1.5 rounded bg-[#be123c] px-2.5 py-1.5 font-semibold text-white">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{enemy.missableNote}</span>
                  </p>
                )}
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Enemies pagination"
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
  );
}
