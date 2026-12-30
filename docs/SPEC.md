# Final Fantasy VII (1997) · Midgar Mako 100% Guide — Architecture & Visual Specification

## 1. Visual Identity & Authentic 1997 FF VII Menu Aesthetic
- **Theme Concept:** **Midgar Mako Terminal (Dark, default)** + **Cosmo Canyon Parchment & Blueprint (Light)** — honoring the iconic 1997 PS1 royal-blue command windows with crisp silver-steel hairline borders, glowing Midgar reactor Mako emerald accents, Meteor crimson PONR warnings, and authentic 5-color Materia orbs.
- **Dark Theme (`Midgar Mako Terminal` — `.dark`, default):**
  - Canvas `#060b14` (Midgar reactor obsidian), authentic 1997 PS1 Royal-Blue Window Panels `linear-gradient(155deg, #0d2167 0%, #050d2e 100%)` framed by `#93c5fd` outer border and crisp `#e2e8f0` silver-steel inner hairline border, Header Gradient `#102a7e → #07133e`, Mako Emerald active accents (`#34d399` / `#10b981`), Meteor Crimson PONR badges (`#be123c` with `#ffffff` ink = `6.29:1` WCAG AA), Primary Ink `#f8fafc` / `#dbeafe` (`>11:1`).
- **Light Theme (`Cosmo Canyon Parchment & Blueprint` — `:root`):**
  - Canvas `#f6f2e8` (warm sandstone parchment), Window & Card Surface `#fffdf7` / `#efe9da`, Shinra Navy Headers & Borders `#0f2454` (`#153170 → #0f2454`), Deep Mako Pine active accents (`#065f46`), Meteor Crimson PONR banners (`#9f1239`), Charcoal Slate Ink `#0f172a` / `#273549` / `#475569` (all text `>=4.5:1`, non-text input/button/focus borders `>=3:1`).
- **Authentic 5 Materia Color Pills (`>=6.3:1` WCAG AA in BOTH Dark & Light, including inside `.ff7-window-header`):**
  - `.ff7-materia-magic` (Green), `.ff7-materia-support` (Blue), `.ff7-materia-command` (Yellow/Gold), `.ff7-materia-independent` (Purple), `.ff7-materia-summon` (Red).
- **Typography:** Self-hosted `latin`-only `@fontsource/rajdhani` (`600`, `700`), `@fontsource/inter` (`400`, `500`, `600`, `700`), and `@fontsource/jetbrains-mono` (`400`, `500`, `700`) — `0` `latin-ext` or `devanagari` font payloads.
- **Zero Inline Styles:** Strict CSP `style-src 'self'` with **0** `style=` attributes or `.style.` mutations anywhere in `src/` or `index.html`. Progress meters use native `<progress className="ff7-progress">` styled via pure CSS.

## 2. Bespoke Verified Custom Inline SVGs (4)
1. **`MeteorBusterCrest.tsx`** — Meteor comet tail arc and Buster Sword framing a luminous Mako Emerald Materia core inside a royal-blue Shinra bezel (sanitized `useId()` `<defs>`).
2. **`DiscRoutePonrSchematic.tsx`** (`<svg role="group">`) — Verified 26-stop **Disc 1 (Midgar → Forgotten Capital) → Disc 2 (Great Glacier → Huge Materia → Midgar Raid PONR) → Disc 3 (Gold Chocobo, Superbosses & Northern Cave)** chronological route & 12 Permanent PONR cutoff schematic with `.svg-card` / `.svg-card-done` / `.svg-card-ponr` / `.svg-ponr-badge` / `.svg-mako-badge` styling.
3. **`MateriaSynergySchematic.tsx`** (`<svg role="group">`) — Interactive **83 Materia 5-Color Matrix, 3 Master Materia Synthesis Paths, Emerald Weapon Earth Harp Shortcut & Linked-Slot Synergies** schematic with `aria-pressed` filter controls and live progress bars.
4. **`ChocoboBreedingTreeSchematic.tsx`** (`<svg role="group">`) — Interactive **6-Step Gold Chocobo Lineage Tree & Modern HD Krakka Green RNG Companion** mapping Step 1 Barn/Nuts → Good + Great → Blue/Green → Black (Select Black First!) → Wonderful + Zeio Nut → Gold (`Quadra Magic`, `Mime`, `HP↔MP`, `Knights of the Round`).

## 3. Navigation & 7 Companion Views (`ViewId` — Full Gate 0 GameFAQs Parity, `309` Canonical Trackables)
1. `hub` — **Lifestream Hub** (`LifestreamHubView.tsx`: True 100% progress across `309` tracked checks [`136` Story / `245` Platinum / `309` True 100%], Next Point of No Return (PONR) Cutoff card, Playstyle `radiogroup` selector [`story` / `platinum` / `100%`], Resume Stop CTA, `DiscRoutePonrSchematic`, 4 Critical Permanent-Missable Watch Cards bound directly to canonical IDs, Modern HD vs. Legacy Steam/PS1 edition focus toggle, and run scratchpad).
2. `walkthrough` — **Chronological Walkthrough** (`WalkthroughView.tsx`: 26 chronological stops across Disc 1, Disc 2, and Disc 3; Focus Mode with `useWakeLock`, automatic advance on stop completion, and bottom `"Previous / Return to Active / Preview Next Stop"` navigation; inline Boss Quick-Cards with missable steals; inline Shops flagging pre-Highwind missables; inline Stop Materia / Enemy Skill / Party Dossiers; live `evaluateGate`-guarded `PreCutoffGateCard` on all 12 Permanent PONR gates).
3. `materia` — **83 Materia & 24 Enemy Skills** (`MateriaAndEnemySkillsView.tsx`: `MateriaSynergySchematic`, all **83** Materia across 5 colors + 3 Master Materia with exact AP levels, stat mods, overflow warnings, and Bone Village caveat; all **4** Enemy Skill Materia locations + all **24** Enemy Skills with Manipulate flags, `Trine` Godo delay strategy, Jersey `????` damage bug, and `Pandora's Box` 1-per-save-file alert; 10 linked-slot synergies and Northern Cave Triple-AP farms).
4. `party` — **Party, 55 Limit Breaks, Ultimate Weapons & Barret Date** (`PartyAndDateView.tsx`: All **9** Playable Characters including optional Yuffie & Vincent [`Right 36, Left 10, Right 59, Right 97`], all **55** Limit Breaks with `#limit-*` deep-link expansion and Aeris's ODD-digit Sleeping Man `Great Gospel` guide, all **9** Ultimate Weapons with `#uwpn-*` deep links, exact hidden damage formulas, `Princess Guard` sole `1× Normal AP Growth` indicator, and the verified 27-choice **`Best Bromance` Barret Date Affection Ledger** reaching `Barret 53` vs. `Aeris 37 / Tifa 35 / Yuffie 22` [`+16` margin]).
5. `sidequests` — **Chocobo Breeding, Minigames, Huge Materia, Shops & 342 Items** (`SidequestsAndItemsView.tsx`: `ChocoboBreedingTreeSchematic`, Gold Chocobo capture escorts, breeding steps, Black-first bug & Modern HD Krakka Green RNG quirk, Manual `R1+R2` stamina refill; **Fort Condor** 15 playable windows + mandatory `CMD. Grand Horn` `Imperial Guard`; **4 Huge Materia Missions** [`Corel = Green / Fort Condor = Yellow / Underwater = Red`, Rocket #4 awards `Blue` only if all 3 prior missions succeeded; Rocket passcode `Circle, Square, X, X` PS / `B, X, A, A` Xbox / `A, Y, B, B` Switch]; **Turtle's Paradise Flyers #1–#6**; **Battle Square** 3-tier BP table & Special Battle `Final Attack`; **Sunken Gelnika** 6-Source Morph table; **Ancient Forest** 5-screen puzzle; **23 Town Shops**; and pure leaf lazy-loaded `itemsEncyclopedia.ts` [342 verified entries: all 127 Weapons, 32 Armors, 32 Accessories, all 105 Inventory Items (100 consumables/battle items/Greens/Nuts/Souvenirs/Limit Manuals + 5 event items), and all 44 unique PS1 Key Items, 60/page bounded pagination, retry-on-error]).
6. `enemies` — **Enemies, Bosses & Weapon Superbosses** (`EnemiesAndSuperbossesView.tsx`: Explicitly notes FF VII 1997 has **no in-game numbered Bestiary** — zero fabricated `#001–#350` IDs; pure leaf lazy-loaded `enemiesEncyclopedia.ts` [277 verified entries: 100% regular field roster (226 normal entries) + all 48 Story Bosses + all 3 WEAPON Superbosses, 100% linked across all 26 walkthrough stops, 60/page bounded pagination, retry-on-error] organized chronologically by Disc & story region with Story Bosses & all 3 WEAPON Superbosses [`Ultimate`, `Emerald` All Lucky 7s / `Underwater`, `Ruby` 2-KO'd entry / Dazers]).
7. `achievements` — **Trophies, Steam Editions & Platform Deltas** (All **32** PS4/PS5 Trophies [`1P/5G/13S/13B`] / **31** Xbox [`1,000G`] & Steam 2026 App `3837340` Achievements; complete **36** Legacy Steam 2013 App `39140` delta table [`Materia Overlord`, 9× Lv.1 Limits, `End of Part I/II`, `Omnislash` auto-pop difference]; HD Remaster trophy-safe boosters [`L3` 3× Speed, `R3` Battle Enhancement, `L3+R3` No Encounters] & PS1 Magic Defense armor bug fix).

## 4. Gate 0 — GameFAQs 100% TOC Parity Matrix

| Major System / Domain | Absolute Steve (`faqs/45703`) & Jegged 100% | `FFVII-Guide` Module & View |
| --- | --- | --- |
| Controls, Boosters & Version Deltas | Intro / Mechanics | `src/data/achievementsAndEditions.ts` (`achievements`) |
| 26-Stop Chronological Walkthrough (Discs 1–3) | `{M1}`–`{M3}` / Disc 1–3 | `src/data/walkthrough.ts` (`walkthrough`) |
| Complete Permanent Missables & PONR Audit | `{LIS-6.6}` / Missables | `src/data/walkthrough.ts`, `src/data/progressIds.ts`, `scripts/audit-missables.mjs` |
| 9 Party Members, 55 Limit Breaks & 9 Ultimate Weapons | `{PER-6}` / `{ULT-1}` | `src/data/partyAndDate.ts` (`party`) |
| Gold Saucer Date Affection (`Best Bromance`) | `{OPT-7.11}` / Date Mechanics | `src/data/partyAndDate.ts` (`party`) |
| Complete 83 Materia Catalog & 4 Secret Caves | Materia Full List | `src/data/materiaAndEnemySkills.ts` (`materia`) |
| All 24 Enemy Skills & 4 Enemy Skill Copies | Enemy Skill Guide | `src/data/materiaAndEnemySkills.ts` (`materia`) |
| Gold Chocobo Breeding & S-Rank Racing | `{OPT-7.13}` / Chocobo Guide | `src/data/sidequestsAndShops.ts` (`sidequests`) |
| Fort Condor (20 Windows + Mandatory Battle) | Fort Condor Mini-Game | `src/data/sidequestsAndShops.ts` (`sidequests`) |
| 4 Huge Materia Missions & Rocket Code | Disc 2 Huge Materia | `src/data/sidequestsAndShops.ts` (`sidequests`) |
| Turtle's Paradise Flyers (#1–#6) | Turtle's Paradise | `src/data/sidequestsAndShops.ts` (`sidequests`) |
| Battle Square 3-Tier Prizes & Special Battle | Battle Square | `src/data/sidequestsAndShops.ts` (`sidequests`) |
| Sunken Gelnika Source Morphing & Town Shops | Gelnika / Shop Catalog | `src/data/sidequestsAndShops.ts` (`sidequests`) |
| Regional Enemy Field Guide, Bosses & WEAPONs | Bestiary & Superbosses | `src/data/enemiesEncyclopedia.ts` (`enemies`, lazy chunk) |
| Weapons, Armors, Accessories & Missable Items | Equipment & Item Catalog | `src/data/itemsEncyclopedia.ts` (`sidequests`, pure leaf lazy chunk) |
| 32 PS4 / 31 Xbox & Steam 2026 / 36 Steam 2013 Achievements | Trophy & Achievement Roadmap | `src/data/achievementsAndEditions.ts` (`achievements`) |

## 5. Platform Matrix

| Platform / Edition | Achievements / Trophies | Built-In Boosters | Trophy Impact | Armor MDef Bug |
| --- | --- | --- | --- | --- |
| **PS4 / PS5** | **32 Trophies** (`1P / 5G / 13S / 13B`, 1,335 pts) | `L3` 3× Speed, `R3` Battle Enhancement, `L3+R3` No Encounters | **None** (100% safe) | Fixed |
| **Xbox One / Series X\|S & Windows 10** | **31 Achievements** (`1,000G`) | `L3` 3× Speed, `R3` Battle Enhancement, `L3+R3` No Encounters | **None** (100% safe) | Fixed |
| **Steam (2026 Upgraded, App `3837340`) / GOG** | **31 Achievements** (matches PS4/Xbox) | 3× Speed, Battle Enhancement, No Encounters, Autosave | **None** (100% safe) | Fixed |
| **Nintendo Switch** | **0** (no platform system) | `L3` 3× Speed, `R3` Battle Enhancement, `L3+R3` No Encounters | N/A | Fixed |
| **Steam (2013 Legacy, App `39140`) / 2012 PC** | **36 Achievements** (legacy PC list incl. `Materia Overlord`) | Launcher Character Booster (max HP/MP/Gil) | None | Fixed |
| **PS1 Original (1997)** | **0** | None (`W-Item` glitch present in all versions) | N/A | **Bugged** (armor MDef ignored) |

## 6. Hardened Core & Cold-Load Hygiene
- **Slug & Keys:** `VITE_GUIDE_SLUG=ff7`, `STORAGE_KEY = 'ff7Guide.state.v2'`, `THEME_MIRROR_KEY = 'ff7Guide.theme.v1'`, `COMPANION_STORAGE_KEY = 'ff-guides:companion:ff7'`, Shared Suite SSO hint `'ff-guides:sso'` + `'ff7Guide.cloudSessionHint.v1'`.
- **Cold-Load Hygiene (`0 B` Preload & `0` Static Entry Imports):** `vite.config.ts` splits `vendor`, `firebase`, `encyclopedia-enemies`, and `encyclopedia-items` AND strips all three from `<link rel="modulepreload">` via `build.modulePreload.resolveDependencies`. Both `itemsEncyclopedia.ts` and `enemiesEncyclopedia.ts` are pure leaf data modules with zero runtime imports (receiving `registerExtraSearchDocuments` via callback inside lazy `.then()` handlers), enforced post-build by `scripts/audit-data.mjs` inspecting `dist/assets/index-*.js`. Signed-out first visits never fetch Firebase (`shouldAutoBootFirebase()` defers until explicit sign-in or an active SSO session hint).
- **Hardened Sync & Backups:** `resolveInitialCloudLoad` separates `progressDirtyBeforeLoad` vs. `prefDirtyBeforeLoad`; `runSessionScopedWrite` + `drainSingleFlightWrites` + deferred-tx `already-synced` guard prevent race conditions; `src/lib/backup.ts` enforces a 1 MB UTF-8 byte cap and deep prototype-pollution defense.
