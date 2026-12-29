# Final Fantasy VII (1997) · Midgar Mako 100% Guide — Architecture & Visual Specification

## 1. Visual Identity & Authentic 1997 FF VII Menu Aesthetic
- **Theme Concept:** **Midgar Mako Terminal (Dark, default)** + **Cosmo Canyon Parchment & Blueprint (Light)** — honoring the iconic 1997 PS1 royal-blue command windows with crisp silver-steel hairline borders, glowing Midgar reactor Mako emerald accents, Meteor crimson PONR warnings, and authentic 5-color Materia orbs.
- **Dark Theme (`Midgar Mako Terminal` — `.dark`, default):**
  - Canvas `#060b14` (Midgar reactor obsidian), authentic 1997 PS1 Royal-Blue Window Panels `linear-gradient(155deg, #0d2167 0%, #050d2e 100%)` framed by `#93c5fd` outer border and crisp `#e2e8f0` silver-steel inner hairline border, Header Gradient `#102a7e → #07133e`, Mako Emerald active accents (`#34d399` / `#10b981`), Meteor Crimson PONR badges (`#be123c` with `#ffffff` ink = `6.29:1` WCAG AA), Primary Ink `#f8fafc` / `#dbeafe` (`>11:1`).
- **Light Theme (`Cosmo Canyon Parchment & Blueprint` — `:root`):**
  - Canvas `#f6f2e8` (warm sandstone parchment), Window & Card Surface `#fffdf7` / `#efe9da`, Shinra Navy Headers & Borders `#0f2454` (`#153170 → #0f2454`), Deep Mako Pine active accents (`#047857`), Meteor Crimson PONR banners (`#9f1239`), Charcoal Slate Ink `#0f172a` / `#273549` / `#475569` (all text `>=4.5:1`, non-text input/focus borders `>=3:1`).
- **Authentic 5 Materia Color Pills (`>=6.3:1` WCAG AA in BOTH Dark & Light):**
  - `.ff7-materia-magic` (Green), `.ff7-materia-support` (Blue), `.ff7-materia-command` (Yellow/Gold), `.ff7-materia-independent` (Purple), `.ff7-materia-summon` (Red).
- **Typography:** Self-hosted `latin`-only `@fontsource/rajdhani` (`600`, `700`), `@fontsource/inter` (`400`, `500`, `600`, `700`), and `@fontsource/jetbrains-mono` (`400`, `500`, `700`) — `0` `latin-ext` or `devanagari` font payloads.
- **Zero Inline Styles:** Strict CSP `style-src 'self'` with **0** `style=` attributes or `.style.` mutations anywhere in `src/` or `index.html`. Progress meters use native `<progress className="ff7-progress">` or pure CSS `.ff7-progress-track` / `.ff7-progress-fill[data-pct]`.

## 2. Bespoke Verified Custom Inline SVGs (3)
1. **`MidgarMakoCrest.tsx`** — Meteor comet tail arc framing a luminous Mako Emerald Materia core inside a royal-blue Shinra bezel (sanitized `useId()` `<defs>`).
2. **`GaiaDiscRouteSchematic.tsx`** (`<svg role="group">`) — Verified 26-stop **Disc 1 (Midgar → Forgotten Capital) → Disc 2 (Great Glacier → Huge Materia → Midgar Raid PONR) → Disc 3 (Gold Chocobo, Superbosses & Northern Cave)** chronological route & PONR cutoff schematic with crisp `.svg-card` / `.svg-card-done` / `.svg-card-ponr` / `.svg-ponr-badge` / `.svg-mako-badge` styling.
3. **`MateriaChocoboMatrixSchematic.tsx`** (`<svg role="group">`) — Interactive **83 Materia (5 Colors + 3 Master Materia Synthesis) & Gold Chocobo 4-Secret-Cave Breeding Chain** schematic mapping Good + Great → Blue/Green → Black → Wonderful + Zeio Nut → Gold (`Quadra Magic`, `Mime`, `HP↔MP`, `Knights of the Round`) alongside Huge Materia order (`Green → Yellow → Red → Blue`).

## 3. Navigation & 7 Companion Views (`ViewId` — Full Gate 0 GameFAQs Parity)
1. `hub` — **Midgar Command Hub** (True 100% progress, Next PONR Cutoff card, Playstyle selector [`story` / `platinum` / `100%`], Resume Focus Mode CTA, `GaiaDiscRouteSchematic`, Critical Missables Watch [`Consummate Cross-dresser`, `Best Bromance`, `Great Gospel`, `Trine` on all 4 E.Skill copies, `Pandora's Box` 1st Dragon Zombie, `Missing Score` Barret-in-party, `Bahamut ZERO` / Blue Huge Materia, Turtle's Paradise Flyers #2 & #6, 200-slot Materia overflow bugs], and Modern HD vs. Legacy Steam/PS1 edition focus toggle).
2. `walkthrough` — **Chronological Walkthrough** (26 chronological stops across Disc 1, Disc 2, and Disc 3; Focus Mode + Wake Lock; inline Boss Quick-Cards with missable steals; inline Shops flagging pre-Highwind missables; inline Pickups; live `evaluateGate`-guarded `PreCutoffGateCard` on both step completion and header actions; passive `"Preview Next"`).
3. `materia` — **83 Materia & 24 Enemy Skills** (`MateriaChocoboMatrixSchematic`, all **83** Materia across 5 colors + 3 Master Materia with exact AP levels, stat mods, overflow warnings, and Bone Village caveat; all **4** Enemy Skill Materia locations + all **24** Enemy Skills with Manipulate flags, `Trine` Godo delay strategy, Jersey `????` damage bug, and `Pandora's Box` 1-per-save-file alert).
4. `party` — **Party, 55 Limit Breaks, Ultimate Weapons & Barret Date** (All **9** Playable Characters including optional Yuffie & Vincent [`Right 36, Left 10, Right 59, Right 97`], all **55** Limit Breaks with exact use/kill thresholds and Aeris's ODD-digit Sleeping Man `Great Gospel` guide, all **9** Ultimate Weapons with exact hidden damage formulas & overflow glitches, and the complete step-by-step **`Best Bromance` Barret Date Affection Ledger** reaching `53` vs. `31/29/18`).
5. `sidequests` — **Chocobo Breeding, Minigames, Huge Materia & Shops** (Gold Chocobo capture escorts, breeding steps, Black-first bug & HD reload RNG quirk, S-Rank racing `R1+R2` stamina refill; **Fort Condor** 14 playable windows + mandatory `CMD. Grand Horn` `Imperial Guard`; **4 Huge Materia Missions** with fixed Green→Yellow→Red→Blue award order & Rocket code `Circle, Square, X, X`; **Turtle's Paradise Flyers #1–#6**; **Battle Square** 3-tier BP table & Special Battle `Final Attack`; **Sunken Gelnika** 6-Source Morph table; **Town Shops** highlighting pre-Highwind cutoffs).
6. `enemies` — **Enemies, Bosses & Items Encyclopedia** (Explicitly notes FF VII 1997 has **no in-game numbered Bestiary** — zero fabricated `#001–#350` IDs; lazy-loaded `enemiesEncyclopedia.ts` organized by Disc & chronological story region with Bosses & WEAPON Superbosses [`Ultimate`, `Emerald` All Lucky 7s / `Underwater`, `Ruby` 1-alive entry / Dazers]; lazy-loaded `itemsEncyclopedia.ts` covering true missable weapons, armors, accessories, steals, and morphs).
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
| Weapons, Armors, Accessories & Missable Items | Equipment & Item Catalog | `src/data/itemsEncyclopedia.ts` (`enemies`, lazy chunk) |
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
- **Cold-Load Hygiene (`0 B` Preload):** `vite.config.ts` splits `vendor`, `firebase`, `encyclopedia-enemies`, and `encyclopedia-items` AND strips `firebase`, `encyclopedia-enemies`, and `encyclopedia-items` via `build.modulePreload.resolveDependencies`. Signed-out first visits never fetch Firebase (`shouldAutoBootFirebase()` defers until sign-in or returning SSO artifact).
- **Hardened Sync & Backups:** `resolveInitialCloudLoad` separates `progressDirtyBeforeLoad` vs. `prefDirtyBeforeLoad`; `runSessionScopedWrite` + `drainSingleFlightWrites` + deferred-tx `already-synced` guard prevent race conditions; `src/lib/backup.ts` enforces a 1 MB UTF-8 byte cap and deep prototype-pollution defense.
