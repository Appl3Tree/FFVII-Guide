# Final Fantasy VII (1997) · Midgar Mako 100% Guide — QA & Build Verification Report

**Target Repository:** `FFVII-Guide` (`ff7`)  
**Verification Verdict:** **PASS — ALL 7 AUTOMATED GATES + POST-BUILD BUNDLE AUDIT GREEN**

---

## 1. Automated Verification Suite Results

All 8 sequential pre-release verification commands (`typecheck`, `lint`, `test`, `audit:data`, `audit:missables`, `audit:search`, `build`, and post-build `audit:data`) ran end-to-end after the 100% Bestiary (`277` entries) & Items (`342` entries) completion upgrade, with all 8 commands exiting `0`.

| Gate | Command | Result | Key Metrics Verified |
| --- | --- | --- | --- |
| **1. TypeScript** | `npm run typecheck` (`tsc -b`) | **PASS** | `0` type errors across strict TS config (`src/`, `tests/`). |
| **2. ESLint** | `npm run lint` (`eslint .`) | **PASS** | `0` errors, `0` warnings across all `.ts` / `.tsx` modules. |
| **3. Unit Tests** | `npm test` (`vitest run`) | **PASS** | **4 / 4** suites, **19 / 19** tests passing (`storage.test.ts`, `syncEngine.test.ts`, `progressAndGate.test.ts`, `search.test.ts` verifying lazy `ensureSearchCatalogsLoaded()` full catalog indexing & spoiler isolation). |
| **4. Data & Bundle Integrity** | `npm run audit:data` | **PASS** | `83` Materia, `24` E.Skills, `9` Heroes, `55` Limits, `9` Ultimates, `27` Date choices, `32` Modern Trophies (`1,000G`), `36` Legacy Steam, `6` Flyers, `4` Huge Materia, `23` Shops, `277` Enemies (**`277` / 100% linked across `26` Stops**), `342` Items (**`221` enemy links**), `26` Stops, **`309` Canonical IDs** (`136` Story / `245` Platinum / `309` True 100%), `0` glued strings, `0` inline styles, `0` static heavy-encyclopedia imports in `WalkthroughView.tsx`, `CommandPalette.tsx`, or `searchCatalogLoader.ts`. |
| **5. PONR & Missables Audit** | `npm run audit:missables` | **PASS** | All **12** Permanent PONR gates enforced across Story/Platinum/100%, `0` pre-trigger paradoxes, all **18** critical missables guarded. |
| **6. Search & Spoiler Audit** | `npm run audit:search` | **PASS** | `444` core search documents + on-demand `619`-entry enemy/item catalogs (`277` enemies + `342` items); **46 / 46** queries recalled across core and lazy results, including `#limit-*` and `#uwpn-*` destinations (plus fresh-session `Ctrl+K` tests for `Mighty Grunt`, `Aero Combatant`, `Fire Fang`, and `1/35 Soldier`); `0` safe-mode leaks across all **10** protected terms, including `Super Nova` and `Pale Horse`. |
| **7. Production Build + Post-Build Audit** | `npm run build && npm run audit:data` | **PASS** | `dist/404.html` SPA mirror verified; zero static imports or `<link rel="modulepreload">` of `firebase`, `encyclopedia-items`, or `encyclopedia-enemies` in `dist/index.html` and `dist/assets/index-*.js`. Vite notes that the external `theme-init.js` script is not bundled. |

---

## 2. Production Bundle & Cold-Load Isolation Metrics

| Asset / Chunk | Raw Size | Gzip Size | Loading Strategy |
| --- | ---: | ---: | --- |
| `dist/index.html` | `1.18 KB` | `0.62 KB` | Entry HTML (strict CSP, external `theme-init.js`, `0` heavy modulepreloads) |
| `dist/assets/index-*.css` | `41.60 KB` | `8.74 KB` | Self-hosted styles (`0` inline `style=`, `127` dead `data-pct` lines pruned) |
| `dist/assets/vendor-*.js` | `223.08 KB` | `69.17 KB` | Preloaded React 19 runtime |
| `dist/assets/index-*.js` | `420.97 KB` | `122.80 KB` | Cold-load shell, Hub, core route/search metadata (`0` static imports of heavy chunks; lazy `searchCatalogLoader` triggers only on non-empty `Ctrl+K` query) |
| `dist/assets/WalkthroughView-*.js` | `30.53 KB` | `7.47 KB` | Lazy view chunk (Focus Mode + `useWakeLock` + bottom stop nav + lazy inline Stop Area Enemies & Stop Trophies dossiers; `0` static `enemiesEncyclopedia` imports) |
| `dist/assets/MateriaAndEnemySkillsView-*.js` | `27.82 KB` | `7.63 KB` | Lazy view chunk |
| `dist/assets/PartyAndDateView-*.js` | `18.73 KB` | `5.13 KB` | Lazy view chunk (`#limit-*` auto-expand + `#uwpn-*` deep links) |
| `dist/assets/SidequestsAndItemsView-*.js` | `38.57 KB` | `9.74 KB` | Lazy view chunk |
| `dist/assets/EnemiesAndSuperbossesView-*.js` | `11.56 KB` | `3.61 KB` | Lazy view chunk |
| `dist/assets/AchievementsAndEditionsView-*.js` | `12.94 KB` | `4.04 KB` | Lazy view chunk |
| `dist/assets/encyclopedia-enemies-*.js` | `122.13 KB` | `30.23 KB` | **Pure leaf lazy chunk** (`0` runtime imports; fetched only on Enemies view open, Walkthrough Area Enemies `<details>` expand, or non-empty `Ctrl+K` query) |
| `dist/assets/encyclopedia-items-*.js` | `146.21 KB` | `31.38 KB` | **Pure leaf lazy chunk** (`0` runtime imports; fetched only on Items tab open or non-empty `Ctrl+K` query) |
| `dist/assets/firebase-*.js` | `437.21 KB` | `95.12 KB` | **Deferred chunk** (`0 B` on signed-out cold load) |
| Self-hosted Fonts (`18` files) | `latin` only | — | `@fontsource/rajdhani`, `@fontsource/inter`, `@fontsource/jetbrains-mono` (`0` `latin-ext` / `devanagari`) |

---

## 3. Accessibility, Security & Ground-Truth Sign-Off

- **WCAG 2.1 AA Contrast:** Verified `>= 4.5:1` text contrast and `>= 3.0:1` non-text UI contrast across both `Midgar Mako Terminal` (Dark, default) and `Cosmo Canyon Parchment` (Light), including `.ff7-window-header .ff7-materia-*` (`10.1:1`–`14.7:1`), Light `--accent-mako` (`#065f46`, `>= 5.65:1` inside checked `CheckBoxRow`), `.ff7-btn` (`var(--border-input)`), `.ff7-progress`, and `MateriaSynergySchematic` bars.
- **Keyboard & Screen Reader Semantics:** `<svg role="group">` + `aria-pressed` across interactive schematics; `useId()` gradient namespacing on `MeteorBusterCrest`; roving `ArrowLeft`/`ArrowRight`/`Home`/`End` + `role="tabpanel"` / `aria-labelledby` across all tablists and Hub playstyle `radiogroup`; `SyncConflictModal` `role="alert"` error banner, offline sign-out escape hatch, and focus restoration; `useModalDialog` modal-to-modal return-focus preservation; `lg:scroll-mt-24` sticky-header clearance across tablet/mobile viewports.
- **Security & Privacy:** Strict CSP (`style-src 'self'` in production, `0` inline `style=` / `.style.`, path-scoped Google/Firebase directives), `AuthModal` credential clearing, synchronous `expectedUid` guard on backup restore/reset, computed `['__proto__']: true` in `FORBIDDEN_KEYS`, and per-UID cache cleanup on sign-out. The storage regression test checks that a signed-in tab does not adopt an empty save on either a deletion notification or an earlier update delivered after the cache has been deleted; real updates and guest clears still apply. CI runs `npm audit` before `npm ci` and verifies cold-load isolation after the build.
- **Spoiler-Safe Default (`spoilerSafe = true`):** `0` leaks across Aeris's fate, Cloud/Zack Nibelheim twist, Cait Sith/Reeve identity, and `Jenova·SYNTHESIS` / `Bizarro·Sephiroth` / `Safer·Sephiroth` (`Super Nova` / `Pale Horse`).

---

## 4. T3-07 Combat & Mechanics Reference & Final Verification (2027-01-01)

- **Automated Gates (all green after final edit):**
  - `npm run typecheck` (`tsc -b`) — PASS
  - `npm run lint` (`eslint .`) — PASS
  - `npm test` (`vitest run`) — **6 test files, 26/26 tests PASSED** (including `tests/combatMechanics.test.ts` and SSR `tests/combatMechanicsView.test.tsx`)
  - `npm run build` — PASS (`CombatMechanicsView` `36.58 kB` / `7.00 kB` gzip and pure-leaf `combat-mechanics` `46.19 kB` / `16.30 kB` gzip lazy-split out of cold load + `dist/404.html`)
  - `npm run audit:data` — PASS (`309` canonical IDs untouched, `342` Items / `68` missable, `277` Enemies, `30` Combat & Mechanics anchors, built-entry cold-load guard for `combat-mechanics` & `CombatMechanicsView`, `0` glued strings, `0` inline styles)
  - `npm run audit:missables` — PASS (all 12 PONR gates, 0 paradoxes, all 18 critical missables guarded)
  - `npm run audit:search` — PASS (`474` core + lazy search docs across all 11 kinds, 0 spoiler leaks across 10 protected terms, 57 player queries recalled)
  - `node ff-guides-orchestration/scripts/audit-player-voice.mjs FFVII-Guide --check` — **`0 copy candidates`**
- **Real Managed-Chromium 4-Viewport QA (`vite preview`):**
  - Verified `1440×900`, `1024×768`, `768×1024`, and `390×844` across Lifestream Hub, Walkthrough, Sidequests (`ChocoboBreedingTreeSchematic` SVG + Gelnika jump), and all 5 Combat & Mechanics sub-tabs in Dark & Light themes: **`0` console errors, `0` page errors, `0` failed local requests, `0px` horizontal overflow (28/28 viewport × view checks)**.
  - Verified cold-load exclusion (`CombatMechanicsView` & `combat-mechanics` absent on Hub load, fetched lazily on navigation), Status Effects filters (`14` Ribbon-blocked / `5` unblocked / `10` buffs + `aria-pressed` + search), `"Open Gelnika Sidequest Table"` cross-view jump landing directly on `#gelnika-sources`, and `Ctrl+K` Command Palette (`Safer·Sephiroth` 0 hits in Spoiler-Safe mode, `Teioh` jumping straight to `#chocobo-racing-teioh`).
