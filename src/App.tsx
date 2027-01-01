import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Cloud,
  CloudOff,
  Compass,
  Download,
  Eye,
  EyeOff,
  Home,
  Menu,
  Moon,
  Package,
  Search,
  ShieldAlert,
  Sparkles,
  Sun,
  Swords,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS } from './data/achievementsAndEditions';
import { ENEMIES_META } from './data/enemiesMeta';
import { ENEMY_SKILLS, MATERIA_CATALOG } from './data/materiaAndEnemySkills';
import { PARTY_CHARACTERS } from './data/partyAndDate';
import {
  evaluateGate,
  getPlaystyleSummary,
  getProgressLabel,
  PLAYSTYLE_META,
  TOTAL_TRACKABLES,
} from './data/progressIds';
import {
  CHOCOBO_BREED_STEPS,
  HUGE_MATERIA_MISSIONS,
  TURTLES_PARADISE_FLYERS,
} from './data/sidequestsAndShops';
import { WALKTHROUGH_STEPS } from './data/walkthrough';
import { useCompanion } from './hooks/useCompanion';
import { useGuideProgress } from './hooks/useGuideProgress';
import { useModalDialog } from './hooks/useModalDialog';
import { getScrollBehavior } from './lib/scroll';
import { searchDocuments } from './lib/search';
import { ensureSearchCatalogsLoaded } from './lib/searchCatalogLoader';
import { resolveSpoilerText } from './lib/spoiler';
import { THEME_MIRROR_KEY } from './lib/storage';
import type {
  NavigationTarget,
  PlaystyleMode,
  SearchDocument,
  ViewId,
} from './types/guide';
import { AuthModal } from './components/AuthModal';
import { BackupModal } from './components/BackupModal';
import { CommandPalette } from './components/CommandPalette';
import { SyncConflictModal } from './components/SyncConflictModal';
import { MeteorBusterCrest } from './components/ui/MeteorBusterCrest';
import { ViewBoundary } from './components/ui/ViewBoundary';
import { LifestreamHubView } from './components/views/LifestreamHubView';

const WalkthroughView = lazy(() =>
  import('./components/views/WalkthroughView').then((m) => ({
    default: m.WalkthroughView,
  })),
);
const MateriaAndEnemySkillsView = lazy(() =>
  import('./components/views/MateriaAndEnemySkillsView').then((m) => ({
    default: m.MateriaAndEnemySkillsView,
  })),
);
const PartyAndDateView = lazy(() =>
  import('./components/views/PartyAndDateView').then((m) => ({
    default: m.PartyAndDateView,
  })),
);
const SidequestsAndItemsView = lazy(() =>
  import('./components/views/SidequestsAndItemsView').then((m) => ({
    default: m.SidequestsAndItemsView,
  })),
);
const EnemiesAndSuperbossesView = lazy(() =>
  import('./components/views/EnemiesAndSuperbossesView').then((m) => ({
    default: m.EnemiesAndSuperbossesView,
  })),
);
const CombatMechanicsView = lazy(() =>
  import('./components/views/CombatMechanicsView').then((m) => ({
    default: m.CombatMechanicsView,
  })),
);
const AchievementsAndEditionsView = lazy(() =>
  import('./components/views/AchievementsAndEditionsView').then((m) => ({
    default: m.AchievementsAndEditionsView,
  })),
);

const PORTAL_HUB_URL = 'https://appl3tree.github.io/FF-Guides/';
const PLAYSTYLE_OPTIONS: readonly PlaystyleMode[] = ['story', 'platinum', '100%'];

interface NavItem {
  id: ViewId;
  label: string;
  badge: string;
}

interface ActiveDeepLink {
  targetId?: string;
  subTab?: string;
  searchQuery?: string;
  nonce: number;
}

function ViewFallback({ name }: { name: string }) {
  return (
    <div className="ff7-window p-6 text-center text-sm text-ink-secondary">
      Loading {name}...
    </div>
  );
}

export default function App() {
  const {
    state,
    user,
    firebaseEnabled,
    syncStatus,
    syncError,
    conflict,
    toggleChecked,
    updatePreferences,
    updateNotes,
    replaceState,
    resetProgress,
    resolveConflict,
    signInWithGoogle,
    signInWithEmail,
    createAccount,
    sendResetEmail,
    signOutUser,
  } = useGuideProgress();

  const { companion, setPlaystyle, toggleFocusMode, publishTelemetry } =
    useCompanion();

  const [activeView, setActiveView] = useState<ViewId>('hub');
  const [deepLink, setDeepLink] = useState<ActiveDeepLink>({ nonce: 0 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);

  const { theme, spoilerSafe, editionFocus } = state.preferences;

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  useModalDialog({
    open: mobileMenuOpen,
    containerRef: mobileDrawerRef,
    onClose: closeMobileMenu,
  });

  // Auto-close mobile drawer when viewport widens into desktop layout (>= 1024px)
  useEffect(() => {
    if (
      !mobileMenuOpen ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }
    const mql = window.matchMedia('(min-width: 1024px)');
    if (mql.matches) {
      setMobileMenuOpen(false);
      return;
    }
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handleChange);
      return () => mql.removeEventListener('change', handleChange);
    }
    return undefined;
  }, [mobileMenuOpen]);

  // Modal Stacking Hygiene: immediately close every sibling overlay when a SyncConflict arrives!
  useEffect(() => {
    if (!conflict) return;
    setSearchOpen(false);
    setAuthModalOpen(false);
    setBackupModalOpen(false);
    setMobileMenuOpen(false);
  }, [conflict]);

  // Single owner of DOM theme class + pre-paint theme mirror
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.dataset.theme = 'light';
    } else {
      root.classList.add('dark');
      root.dataset.theme = 'dark';
    }
    try {
      localStorage.setItem(THEME_MIRROR_KEY, theme);
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  }, [theme]);

  // Global Ctrl/Cmd+K shortcut for Command Palette (strictly guarded against conflict & sibling modals)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (conflict) return;
        setSearchOpen((prev) => {
          const next = !prev;
          if (next) {
            setAuthModalOpen(false);
            setBackupModalOpen(false);
            setMobileMenuOpen(false);
          }
          return next;
        });
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [conflict]);

  const openSearchModal = useCallback(() => {
    if (conflict) return;
    setAuthModalOpen(false);
    setBackupModalOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(true);
  }, [conflict]);

  const openBackupModal = useCallback(() => {
    if (conflict) return;
    setSearchOpen(false);
    setAuthModalOpen(false);
    setMobileMenuOpen(false);
    setBackupModalOpen(true);
  }, [conflict]);

  const openAuthModal = useCallback(() => {
    if (conflict) return;
    setSearchOpen(false);
    setBackupModalOpen(false);
    setMobileMenuOpen(false);
    setAuthModalOpen(true);
  }, [conflict]);

  const toggleMobileDrawer = useCallback(() => {
    if (conflict) return;
    setSearchOpen(false);
    setAuthModalOpen(false);
    setBackupModalOpen(false);
    setMobileMenuOpen((prev) => !prev);
  }, [conflict]);

  const orderedSteps = useMemo(
    () => [...WALKTHROUGH_STEPS].sort((a, b) => a.order - b.order),
    [],
  );

  const playstyleSummary = useMemo(
    () => getPlaystyleSummary(state.checked, companion.playstyle),
    [state.checked, companion.playstyle],
  );

  const true100Summary = useMemo(
    () => getPlaystyleSummary(state.checked, '100%'),
    [state.checked],
  );

  const currentStep = useMemo(
    () => orderedSteps.find((s) => !state.checked[s.checkId]) ?? null,
    [orderedSteps, state.checked],
  );

  const nextGate = useMemo(() => {
    for (const step of orderedSteps) {
      if (!step.gate) continue;
      const res = evaluateGate(step.gate, state.checked, companion.playstyle);
      if (!res.isSafe) {
        return {
          stepId: step.id,
          stepOrder: step.order,
          title: resolveSpoilerText(
            step.gate.title,
            step.gate.spoilerTitle,
            spoilerSafe,
            false,
          ),
          remaining: res.remainingIds.length,
          isPermanentPonr: step.gate.isPermanentPonr,
        };
      }
    }
    return null;
  }, [orderedSteps, state.checked, companion.playstyle, spoilerSafe]);

  // Publish local-only telemetry for the FF-Guides Portal Hub
  useEffect(() => {
    const currentLabel = currentStep
      ? `Stop #${String(currentStep.order).padStart(2, '0')} · ${currentStep.title}`
      : 'All 26 Walkthrough Stops Cleared';
    const nextCutoff = nextGate
      ? `${nextGate.title} (${nextGate.remaining} remaining)`
      : 'All 12 Cutoff Checklists Complete';
    publishTelemetry(currentLabel, nextCutoff);
  }, [currentStep, nextGate, publishTelemetry]);

  const navItems: readonly NavItem[] = useMemo(() => {
    const stepsDone = orderedSteps.filter((s) => state.checked[s.checkId] === true).length;
    const matDone = MATERIA_CATALOG.filter((m) => state.checked[m.checkId] === true).length;
    const esDone = ENEMY_SKILLS.filter((e) => state.checked[e.checkId] === true).length;
    const heroesDone = PARTY_CHARACTERS.filter(
      (c) => state.checked[c.checkId] === true,
    ).length;
    const sidequestsDone =
      CHOCOBO_BREED_STEPS.filter((s) => state.checked[s.checkId] === true).length +
      HUGE_MATERIA_MISSIONS.filter((h) => state.checked[h.checkId] === true).length +
      TURTLES_PARADISE_FLYERS.filter((f) => state.checked[f.checkId] === true).length;
    const sidequestsTotal =
      CHOCOBO_BREED_STEPS.length +
      HUGE_MATERIA_MISSIONS.length +
      TURTLES_PARADISE_FLYERS.length;
    const achDone = ACHIEVEMENTS.filter((a) => state.checked[a.checkId] === true).length;

    return [
      { id: 'hub', label: 'Lifestream Hub', badge: `${playstyleSummary.percent}%` },
      { id: 'walkthrough', label: 'Walkthrough', badge: `${stepsDone}/${orderedSteps.length}` },
      { id: 'materia', label: 'Materia & Enemy Skills', badge: `${matDone + esDone}/107` },
      { id: 'party', label: 'Party & Date', badge: `${heroesDone}/${PARTY_CHARACTERS.length}` },
      {
        id: 'sidequests',
        label: 'Sidequests & Items',
        badge: `${sidequestsDone}/${sidequestsTotal}`,
      },
      { id: 'enemies', label: 'Enemies & Weapons', badge: `${ENEMIES_META.totalEntries}` },
      { id: 'mechanics', label: 'Combat & Mechanics', badge: 'Ref' },
      { id: 'achievements', label: 'Trophies & Editions', badge: `${achDone}/${ACHIEVEMENTS.length}` },
    ];
  }, [orderedSteps, state.checked, playstyleSummary.percent]);

  const handleNavigate = useCallback((rawTarget: NavigationTarget) => {
    // Normalize item search hits (`view: 'enemies', subTab: 'items'`) to Sidequests & Items -> Items tab
    const target: NavigationTarget =
      rawTarget.view === 'enemies' && rawTarget.subTab === 'items'
        ? {
            view: 'sidequests',
            subTab: 'items',
            targetId: rawTarget.targetId,
            searchQuery: rawTarget.searchQuery,
          }
        : rawTarget;

    setActiveView(target.view);
    setMobileMenuOpen(false);

    if (target.targetId || target.subTab || target.searchQuery) {
      setDeepLink((prev) => ({
        targetId: target.targetId,
        subTab: target.subTab,
        searchQuery: target.searchQuery,
        nonce: prev.nonce + 1,
      }));
    } else {
      setDeepLink((prev) => ({ nonce: prev.nonce + 1 }));
      window.scrollTo({ top: 0, behavior: getScrollBehavior() });
    }
  }, []);

  const handleSearchSelect = useCallback(
    (doc: SearchDocument) => {
      handleNavigate({
        view: doc.view,
        subTab: doc.subTab,
        targetId: doc.targetId,
      });
    },
    [handleNavigate],
  );

  const syncBadgeLabel = useMemo(() => {
    if (!firebaseEnabled) return 'Saved on This Device';
    if (syncStatus === 'conflict') return 'Choose a Save';
    if (syncStatus === 'syncing') return 'Syncing';
    if (syncStatus === 'synced' && user) return 'Synced';
    if (syncStatus === 'error') return 'Could Not Sync';
    return 'Cloud Account';
  }, [firebaseEnabled, syncStatus, user]);

  function renderNavIcon(id: ViewId) {
    switch (id) {
      case 'hub':
        return <Home className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'walkthrough':
        return <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'materia':
        return <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'party':
        return <Users className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'sidequests':
        return <Package className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'enemies':
        return <Swords className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'mechanics':
        return <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'achievements':
        return <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />;
    }
  }

  const renderSidebar = (idPrefix: string) => (
    <div className="ff7-window">
      {/* Playstyle Selector & Live Completion Meter */}
      <div className="space-y-3 p-3.5">
        <div className="space-y-1.5">
          <label
            htmlFor={`${idPrefix}-playstyle`}
            className="block font-display text-[11px] font-bold uppercase tracking-widest text-mako"
          >
            Playstyle
          </label>
          <select
            id={`${idPrefix}-playstyle`}
            value={companion.playstyle}
            onChange={(e) => setPlaystyle(e.target.value as PlaystyleMode)}
            className="ff7-select w-full text-xs"
          >
            {PLAYSTYLE_OPTIONS.map((mode) => {
              const summary = getPlaystyleSummary(state.checked, mode);
              return (
                <option key={mode} value={mode}>
                  {PLAYSTYLE_META[mode].shortLabel} — {summary.done}/{summary.total}
                </option>
              );
            })}
          </select>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-ink-muted">
              {PLAYSTYLE_META[companion.playstyle].shortLabel}
            </span>
            <span className="font-bold text-ink">
              {playstyleSummary.done}/{playstyleSummary.total} ({playstyleSummary.percent}%)
            </span>
          </div>
          <progress
            className="ff7-progress ff7-progress-mako"
            value={playstyleSummary.done}
            max={Math.max(playstyleSummary.total, 1)}
            aria-label="Active playstyle completion"
          />
          <p className="text-right font-mono text-[11px] text-ink-muted">
            True 100% Total: {true100Summary.done}/{TOTAL_TRACKABLES}
          </p>
        </div>
      </div>

      <nav aria-label="Guide sections" className="border-t ff7-divider p-2.5">
        <p className="px-2 pb-2 font-display text-[11px] font-bold uppercase tracking-widest text-mako">
          Guide Sections
        </p>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavigate({ view: item.id })}
                  aria-current={isActive ? 'page' : undefined}
                  className={`ff7-nav-item ${isActive ? 'ff7-nav-item-active' : ''}`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`w-3 font-mono text-xs font-bold ${
                        isActive ? 'text-mako' : 'opacity-0'
                      }`}
                    >
                      ▸
                    </span>
                    {renderNavIcon(item.id)}
                    <span>{item.label}</span>
                  </span>
                  <span className="rounded bg-blue-950/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink-secondary dark:bg-emerald-300/15 dark:text-emerald-200">
                    {item.badge}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Next Cutoff Gate Jump Summary */}
      <div className="border-t ff7-divider p-3.5 text-xs">
        {nextGate ? (
          <div className="space-y-2">
            <p className="flex items-center gap-1.5 font-bold text-ink">
              {nextGate.isPermanentPonr ? (
                <AlertTriangle
                  className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300"
                  aria-hidden="true"
                />
              ) : (
                <ShieldAlert
                  className="h-4 w-4 shrink-0 text-amber-800 dark:text-amber-300"
                  aria-hidden="true"
                />
              )}
              <span>Next Cutoff</span>
            </p>
            <p className="leading-snug text-ink-secondary">
              Stop #{String(nextGate.stepOrder).padStart(2, '0')}: {nextGate.title}
            </p>
            <button
              type="button"
              onClick={() =>
                handleNavigate({ view: 'walkthrough', targetId: nextGate.stepId })
              }
              className="ff7-btn-danger w-full py-1.5 text-xs"
            >
              View Checklist ({nextGate.remaining} left)
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-ink">
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300"
              aria-hidden="true"
            />
            <span className="font-semibold">All 12 Cutoff Checklists Complete</span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-emerald-300 focus:px-3 focus:py-2 focus:text-sm focus:font-bold focus:text-slate-950"
      >
        Skip to main content
      </a>

      {/* Sticky Midgar Mako Terminal Command Bar */}
      <header className="ff7-header sticky top-0 z-30">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-5">
          {/* Left: Mobile drawer button + Portal Hub back-link + Meteor Crest & Brand */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              disabled={Boolean(conflict)}
              onClick={toggleMobileDrawer}
              aria-label={mobileMenuOpen ? 'Close navigation drawer' : 'Open navigation drawer'}
              aria-expanded={mobileMenuOpen}
              className="ff7-rail-btn lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="sr-only sm:not-sr-only">Menu</span>
            </button>

            <a
              href={PORTAL_HUB_URL}
              className="ff7-rail-btn"
              title="Return to FF-Guides"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">All Guides</span>
            </a>

            <button
              type="button"
              onClick={() => handleNavigate({ view: 'hub' })}
              className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-90"
            >
              <MeteorBusterCrest className="h-9 w-9 shrink-0" />
              <div className="leading-tight">
                <span className="block font-display text-base font-bold text-white sm:text-lg">
                  FF VII · Midgar Mako
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-wider text-emerald-300 sm:block">
                  1997 Zero-Missable 100% Companion
                </span>
              </div>
            </button>
          </div>

          {/* Right: Command Controls */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              disabled={Boolean(conflict)}
              onClick={openSearchModal}
              className="ff7-rail-btn"
              title="Search the guide (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded border border-blue-300/40 bg-slate-950/60 px-1 py-0.5 font-mono text-[11px] text-emerald-200 md:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              aria-pressed={spoilerSafe}
              onClick={() => updatePreferences({ spoilerSafe: !spoilerSafe })}
              className={`ff7-rail-btn ${spoilerSafe ? 'ff7-rail-btn-active' : ''}`}
              title={
                spoilerSafe
                  ? 'Story spoilers are hidden'
                  : 'Story spoilers are shown'
              }
            >
              {spoilerSafe ? (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden md:inline">
                {spoilerSafe ? 'Spoiler-Safe' : 'Spoilers On'}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                updatePreferences({ theme: theme === 'dark' ? 'light' : 'dark' })
              }
              className="ff7-rail-btn"
              aria-label={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              title={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span className="hidden xl:inline">
                {theme === 'dark' ? 'Light' : 'Dark'}
              </span>
            </button>

            <button
              type="button"
              disabled={Boolean(conflict)}
              onClick={openBackupModal}
              className="ff7-rail-btn"
              title="Save or load a backup, edit notes, or reset the checklist"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Backup</span>
            </button>

            <button
              type="button"
              disabled={Boolean(conflict)}
              onClick={openAuthModal}
              className={`ff7-rail-btn ${
                syncStatus === 'synced' && user ? 'ff7-rail-btn-active' : ''
              }`}
              title="Cloud account and saved progress"
            >
              {firebaseEnabled && user ? (
                <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <CloudOff className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{syncBadgeLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Responsive Shell: Sticky Desktop Sidebar + Content Column */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-3 py-5 sm:px-5">
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-20">{renderSidebar('desktop')}</div>
        </aside>

        <main id="main-content" className="min-w-0 flex-1">
          <ViewBoundary viewName={activeView}>
            {activeView === 'hub' && (
              <LifestreamHubView
                checked={state.checked}
                onToggleChecked={toggleChecked}
                playstyle={companion.playstyle}
                onChangePlaystyle={setPlaystyle}
                editionFocus={editionFocus}
                onChangeEditionFocus={(next) =>
                  updatePreferences({ editionFocus: next })
                }
                spoilerSafe={spoilerSafe}
                notes={state.notes}
                onUpdateNotes={updateNotes}
                onNavigate={handleNavigate}
              />
            )}

            {activeView === 'walkthrough' && (
              <Suspense fallback={<ViewFallback name="Walkthrough" />}>
                <WalkthroughView
                  checked={state.checked}
                  onToggleChecked={toggleChecked}
                  playstyle={companion.playstyle}
                  focusMode={companion.focusMode}
                  onToggleFocusMode={toggleFocusMode}
                  spoilerSafe={spoilerSafe}
                  onNavigate={handleNavigate}
                  targetId={deepLink.targetId}
                  navNonce={deepLink.nonce}
                />
              </Suspense>
            )}

            {activeView === 'materia' && (
              <Suspense fallback={<ViewFallback name="Materia & Enemy Skills" />}>
                <MateriaAndEnemySkillsView
                  checked={state.checked}
                  onToggleChecked={toggleChecked}
                  spoilerSafe={spoilerSafe}
                  onNavigate={handleNavigate}
                  targetId={deepLink.targetId}
                  subTab={deepLink.subTab}
                  navNonce={deepLink.nonce}
                />
              </Suspense>
            )}

            {activeView === 'party' && (
              <Suspense fallback={<ViewFallback name="Party & Barret Date Planner" />}>
                <PartyAndDateView
                  checked={state.checked}
                  onToggleChecked={toggleChecked}
                  spoilerSafe={spoilerSafe}
                  onNavigate={handleNavigate}
                  targetId={deepLink.targetId}
                  subTab={deepLink.subTab}
                  navNonce={deepLink.nonce}
                />
              </Suspense>
            )}

            {activeView === 'sidequests' && (
              <Suspense fallback={<ViewFallback name="Sidequests & Items Encyclopedia" />}>
                <SidequestsAndItemsView
                  checked={state.checked}
                  onToggleChecked={toggleChecked}
                  spoilerSafe={spoilerSafe}
                  onNavigate={handleNavigate}
                  targetId={deepLink.targetId}
                  subTab={deepLink.subTab}
                  searchQuery={deepLink.searchQuery}
                  navNonce={deepLink.nonce}
                />
              </Suspense>
            )}

            {activeView === 'enemies' && (
              <Suspense fallback={<ViewFallback name="Enemies & Superbosses" />}>
                <EnemiesAndSuperbossesView
                  spoilerSafe={spoilerSafe}
                  onNavigate={handleNavigate}
                  targetId={deepLink.targetId}
                  navNonce={deepLink.nonce}
                />
              </Suspense>
            )}

            {activeView === 'mechanics' && (
              <Suspense fallback={<ViewFallback name="Combat & Mechanics Reference" />}>
                <CombatMechanicsView
                  onNavigate={handleNavigate}
                  targetId={deepLink.targetId}
                  subTab={deepLink.subTab}
                  navNonce={deepLink.nonce}
                />
              </Suspense>
            )}

            {activeView === 'achievements' && (
              <Suspense fallback={<ViewFallback name="Trophies & Editions" />}>
                <AchievementsAndEditionsView
                  checked={state.checked}
                  onToggleChecked={toggleChecked}
                  editionFocus={editionFocus}
                  spoilerSafe={spoilerSafe}
                  onNavigate={handleNavigate}
                  targetId={deepLink.targetId}
                  subTab={deepLink.subTab}
                  navNonce={deepLink.nonce}
                />
              </Suspense>
            )}
          </ViewBoundary>
        </main>
      </div>

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileMenuOpen && !conflict && (
        <div
          className="ff7-modal-backdrop justify-start p-0 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Guide navigation drawer"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMobileMenu();
          }}
        >
          <div
            ref={mobileDrawerRef}
            tabIndex={-1}
            className="flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto bg-[var(--bg-canvas)] p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MeteorBusterCrest className="h-7 w-7" />
                <span className="font-display text-base font-bold text-ink">
                  Guide Menu
                </span>
              </div>
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation drawer"
                className="ff7-btn p-1.5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {renderSidebar('mobile')}
          </div>
        </div>
      )}

      {/* Command Palette (Ctrl/Cmd+K) */}
      <CommandPalette
        open={searchOpen && !conflict}
        spoilerSafe={spoilerSafe}
        onClose={() => setSearchOpen(false)}
        onSelect={handleSearchSelect}
        searchFn={searchDocuments}
        onEnsureFullCatalog={ensureSearchCatalogsLoaded}
      />

      {/* Cloud / Local Sync Auth Modal */}
      <AuthModal
        open={authModalOpen && !conflict}
        onClose={() => setAuthModalOpen(false)}
        user={user}
        firebaseEnabled={firebaseEnabled}
        syncStatus={syncStatus}
        syncError={syncError}
        onSignInGoogle={signInWithGoogle}
        onSignInEmail={signInWithEmail}
        onCreateAccount={createAccount}
        onSendReset={sendResetEmail}
        onSignOut={signOutUser}
      />

      {/* Backup, Export/Import JSON & Reset Modal */}
      <BackupModal
        open={backupModalOpen && !conflict}
        sessionUid={user?.uid ?? null}
        state={state}
        onClose={() => setBackupModalOpen(false)}
        onReplaceState={replaceState}
        onUpdateNotes={updateNotes}
        onResetProgress={resetProgress}
      />

      {/* SyncConflictModal MUST render LAST at z-[60] (.ff7-modal-backdrop-conflict) */}
      <SyncConflictModal
        conflict={conflict}
        syncError={syncError}
        spoilerSafe={spoilerSafe}
        resolveLabel={getProgressLabel}
        onResolve={resolveConflict}
        onSignOut={signOutUser}
      />
    </div>
  );
}
