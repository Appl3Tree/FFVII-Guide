# Final Fantasy VII (1997) · Midgar Mako 100% Guide — Gate 0 Content Verification & Ground-Truth Audit

**Primary Target Edition:** *Final Fantasy VII (1997 Original · Modern HD Remaster)* covering **PS4/PS5**, **Xbox One/Series X|S**, **Windows 10/GOG**, **Steam 2026 Upgraded Edition (`App 3837340`)**, and **Nintendo Switch**, with explicit side-by-side deltas for **Steam 2013 Legacy Edition (`App 39140`)** and the **1997 PS1 Original**.

**Non-Conflation Policy:** Every count, missable window, item location, Materia rule, Enemy Skill source, and Trophy requirement below is cross-verified across $\ge 2$ authoritative sources. *Final Fantasy VII Remake / Rebirth* mechanics and fabricated Bestiary numbering are strictly excluded.

---

## 1. Achievement & Trophy Edition Audit (Resolved Split)

| Platform / Edition | Verified Count | Exact Breakdown & Critical Rules |
| --- | --- | --- |
| **PS4 / PS5** | **32 Trophies** | **1 Platinum (`Gaia's Guardian`), 5 Gold, 13 Silver, 13 Bronze** (`1,335 PSN pts`) — *corrected from misquoted 4 Gold / 14 Bronze*. Note PSN spelling `Transcendant Convoker` (Xbox/Wiki: `Transcendent Convoker`). |
| **Xbox One / Series X\|S & Windows 10** | **31 Achievements** | **1,000 Gamerscore** (`13×15G + 13×35G + 5×70G`). Identical to PS4 list minus Platinum. |
| **Steam 2026 Upgraded Edition (`App 3837340`) & GOG** | **31 Achievements** | Matches PS4/Xbox 31-achievement list; includes console 3× Speed, No Encounters, Battle Enhancement, and Autosave. |
| **Steam 2013 Legacy Edition (`App 39140`) / 2012 PC** | **36 Achievements** | Distinct legacy list: **adds** `Materia Overlord` (cumulative save-file mastery flags across every Materia type except pre-mastered `Underwater`, including 1 complete 24-skill `Enemy Skill` orb; trading mastered orbs into Bugenhagen's Huge Materia does not invalidate prior mastery flags), `Ultimate Weapon`, `Battle Square`, `Gold Chocobo` (official English Steam title for *"Get a Gold Chocobo"*), `End of Part I`, `End of Part II`, and **all 9 characters' Lv.1 Limit Breaks** (`Braver`, `Big Shot`, `Beat Rush`, `Healing Wind` [MISSABLE!], `Sled Fang`, `Greased Lightning`, `Dice`, `Galian Beast`, `Boost Jump`). **Lacks** `Breaking New Ground`, `Consummate Cross-dresser`, `Fledgling Summoner`, `Best Bromance`, `Chocochampion`, `Corel's Angel`, `Making Waves`, `Waiting in the Wings`, `Transcendent Convoker`, and `Failure IS an Option`. |
| **`Omnislash` Difference** | Critical Delta | On **2013 Steam (`App 39140`)**, reaching the scripted final Sephiroth duel auto-pops `Omnislash`. On **PS4 / Xbox / Steam 2026**, you **MUST** purchase the manual in Battle Square (`51,200 BP` Tiny Bronco / `32,000 BP` Highwind) and teach it to Cloud for `The Slash to End All Slashes`! |
| **HD Remaster Boosters** | **100% Trophy-Safe** | `L3` (3× Speed), `R3` (Battle Enhancement: instant full HP/MP + full Limit Gauge), and `L3 + R3` (No Random Encounters) **do NOT disable trophies/achievements** on PS4/PS5, Xbox, Windows 10, or Steam 2026. |

**Truly Missable Modern Trophies (5 of 32):**
1. **`Consummate Cross-dresser`** (Bronze / 15G) — Disc 1 Wall Market: optimal `Silk Dress + Blonde Wig + Diamond Tiara + Sexy Cologne + Bikini Briefs/Lingerie` guarantees Don Corneo picks Cloud.
2. **`Best Bromance`** (Bronze / 15G) — Disc 1 Gold Saucer 2nd Visit: Barret must have the highest hidden affection score.
3. **`Waiting in the Wings`** (Bronze / 15G) — Disc 1 Temple of the Ancients: pick up `Bahamut` on the floor after defeating Red Dragon before leaving.
4. **`See the Light`** (Silver / 35G) — Disc 1 **before completing Temple of the Ancients**: teach Aeris `Great Gospel` (and on Steam 2013, also trigger `Healing Wind`).
5. **`Bahamutype-0`** (Silver / 35G) — Requires `Bahamut` (Disc 1 missable) + `Neo Bahamut` (Disc 2 Whirlwind Maze missable) + Blue Huge Materia (all 4 Huge Materia quests succeeded).

---

## 2. Exact Materia Count (**83 Total**) & Inventory Overflow Bugs

Cross-verified across `Jegged`, `Caves of Narshe` (17 pages, 5/page → 83), and `StrategyWiki`. The commonly misquoted 20-Magic count omits **`Exit`** (buyable in Rocket Town & Mideel; grants `Escape` and `Remove`).

| Materia Color | Category | Standard | Master | Verified Total |
| --- | --- | ---: | ---: | ---: |
| **Green** | Magic | **21** *(incl. `Exit`)* | +1 (`Master Magic`) | **22** |
| **Blue** | Support | **13** | 0 | **13** |
| **Yellow** | Command | **13** | +1 (`Master Command`) | **14** |
| **Purple** | Independent | **17** | 0 | **17** |
| **Red** | Summon | **16** | +1 (`Master Summon`) | **17** |
| **Grand Total** | | **80** | **3** | **83** |

- **`Master Command` AP Shortcut:** Cosmo Canyon's Yellow Huge Materia requires mastering only **7** Command Materia (`Deathblow`, `Manipulate`, `Sense`, `Steal`, `Throw`, `Mime`, `Morph` = `430,000 AP`), **excluding** `Enemy Skill`, `Double Cut`, `Slash-All`, `W-Item`, `W-Magic`, and `W-Summon` (or obtain all 3 Master Materia from Kalm Traveler via Emerald Weapon's `Earth Harp`).
- **200-Slot Materia Inventory Overflow Traps (Verified):**
  - Catching **`Kujata`** (Sleeping Forest) or winning **`Final Attack`** (Battle Square Special Battle 1st victory) with a full **200/200** Materia inventory **silently and permanently deletes it**.
  - Mastering *any* Materia with a full 200-slot inventory silently deletes **`Underwater` Materia** first (lowest internal priority) unless it is equipped on a party member.
- **Huge Materia Color Order & Bone Village Caveat:**
  - Missions #1–#3 award location-specific colors (**Corel = Green**, **Fort Condor = Yellow**, **Underwater = Red**); only **Mission #4 (Shinra No. 26 Rocket)** uses a fallback priority queue (`Corel → Fort Condor → Underwater → Blue`) to substitute a missed prior color—so missing *any* 1 of the 4 quests permanently forfeits the **Blue Huge Materia** (`Bahamut ZERO`).
  - **Verified Shinra No. 26 Rocket Passcode (`ff7.info` + GameFAQs PS4/Xbox/Switch/PC):** `Circle, Square, X, X (PlayStation) / B, X, A, A (Xbox & Switch) / A, X, B, B (Mobile) — i.e., [OK], [Switch], [Cancel], [Cancel] on PC/remapped controls`.
  - **Cross-Source Bone Village Discrepancy:** `Jegged` & `StrategyWiki` report `W-Item`, `Phoenix`, and `Bahamut ZERO` become diggable at Bone Village only after specific missed/failed flags + fighting Hojo (and note `Bahamut ZERO` is **permanently lost** if you earn the Blue Huge Materia while missing `Bahamut` or `Neo Bahamut`!). `Caves of Narshe` confirms `W-Item` only at Bone Village and treats `Bahamut ZERO` as requiring all 4 Huge Materia. This guide flags `Bahamut`, `Neo Bahamut`, `Phoenix`, `W-Item`, and all 4 Huge Materia as strict cutoffs for zero risk.

---

## 3. All 24 Enemy Skills & 4 Enemy Skill Materia Copies

- **4 Copies:** (1) **Shinra HQ 68F** sample tank after Sample:H0512 (**PERMANENTLY MISSABLE**), (2) **Upper Junon** Beginner's Hall basement, (3) **Forgotten Capital** behind top bed in rest house, (4) **Chocobo Sage's House** (talk to the Green Chocobo).
- **Verified Missable Breakdown (out of 24):**
  - **2 True Permanent Missables:**
    1. **`Trine`** (`20 MP`) — Only **3** sources in the entire game: **Materia Keeper** (Mt. Nibel), **Stilva** (Gaea's Cliff — one-time dungeon, requires `Manipulate`), and **Godo** (Wutai Pagoda top). **Pro Strategy:** Delay fighting Godo until Disc 2 after picking up Enemy Skill #4 at Chocobo Sage's House so all **4** copies can learn `Trine`!
    2. **`Pandora's Box`** (`110 MP`) — Cast as a final attack **STRICTLY ONCE per save file** by the very first **Dragon Zombie** killed in Northern Cave (unless petrified/broken, which defers it; also fails if its 400 MP is drained). Equip all desired Enemy Skill Materia on living party members before defeating the first Dragon Zombie! *(Resolves stray `Jegged` typo mentioning `Jenova∙SYNTHESIS` before self-correcting to Dragon Zombie.)*
  - **1 Conditional Self-Inflicted Missable:** **`Chocobuckle`** (`3 MP`) — only lost if you sell/discard both `Chocobo Lure` Materia (buyable pre-Highwind + free ground copy at Chocobo Farm on Disc 2+).
  - **NOT Permanently Missable (Common Guide Myths Resolved):**
    - **`Shadow Flare`** (`100 MP`) — repeatable from **Dragon Zombie** in Northern Cave (plus Ultimate Weapon, Ruby Weapon, Safer∙Sephiroth).
    - **`Death Sentence`** (`10 MP`) — repeatable from **Boundfat** in revisitable **Corel Valley** (even after Cave of the Gi seals).
- **Key Mechanics & Source Discrepancies Flagged:**
  - **Jersey `????` Bug:** Never attack **Jersey** (Shinra Mansion) while waiting for `????` — damaging it causes it to switch forms and stop casting `????`.
  - **`Caves of Narshe` Bestiary Bug:** CoN enemy pages mistakenly list `Adamantaimai`, `Parasite`, and `Death Dealer` as Manipulate-immune; both `Jegged` and `StrategyWiki` confirm `Manipulate` is the standard way to learn `Death Force`, `L5 Death`, and `Roulette` from them.
  - **Minor Cross-Source Variances:** `Laser` MP cost (`StrategyWiki`: `16 MP`, `CoN`: `10 MP` — modern HD & PS1 data is `16 MP`); `Frog Song` & `Magic Hammer` target (`Jegged`/`StrategyWiki`: single target; `CoN`: all enemies).

---

## 4. All 55 Limit Breaks, Aeris's `Great Gospel` Correction & 9 Ultimate Weapons

- **Verified Limit Break Count = 55 Total:** `7` each for Cloud, Barret, Tifa, Aeris, Red XIII, Yuffie, Cid (`49`) + `2` for **Cait Sith** (`Dice`, `Slots` at 40 kills — no Lv.3/4) + `4` for **Vincent** (`Galian Beast`, `Death Gigas`, `Hellmasker`, `Chaos` — 1 per tier) = **55**.
- **Critical Correction — Aeris's `Great Gospel` Sleeping Man Battle Count:**
  - The Sleeping Man in the cave east of Junon awards **`Mythril`** when your total battles fought ends in **matching ODD last two digits (`11`, `33`, `55`, `77`, `99`, `111`, etc.; `Jegged` also notes `00` e.g. `200`)** — **NOT even digits!** Matching **EVEN** digits (`22`, `44`, `66`, `88`) award a one-time **`Bolt Ring`**.
  - Trade `Mythril` to the Weapon Seller on the peninsula SE of Gold Saucer and open the **small upstairs chest (left)** for `Great Gospel`. Must teach Aeris **before finishing Temple of the Ancients (Disc 1)**!
- **Tifa's Piano & Kalm Flashback Rules:**
  - Choose **"Jam on it"** at Tifa's piano during the Kalm flashback to guarantee both the **Disc 2 Tifa-leader-only `Elemental` Materia** (permanently missable once Cloud recovers!) and **`Final Heaven`** (PlayStation: `X, □, △, L1+△, L1+□, X, □, △, L1+X, ○, X, □, X`).
  - Do **not** talk to the Kalm flashback Innkeeper twice and ask *"Let me know the situation of the town"* — doing so bugs out the optional **Aeris's Ghost** scene in Sector 5 Church later.
- **Ultimate Weapons & Verified Overflow / Cutoff Rules:**
  - **Barret — `Missing Score` (PERMANENTLY MISSABLE):** Sister Ray stairs chest during Disc 2 Midgar Raid **ONLY spawns if Barret is in the active 3-person party**. Scales on total AP slotted (can trigger 32-bit damage overflow with 8× mastered `Knights of the Round`).
  - **Cait Sith — `HP Shout` (PERMANENTLY MISSABLE):** Shinra HQ **64F locker** during Disc 2 Midgar Raid.
  - **Aeris — `Princess Guard` (PERMANENTLY MISSABLE):** Temple of the Ancients Clock Room Door IV (`IIII`). Only Ultimate Weapon with Normal growth (7 slots); unequip Aeris's unique gear before Demons Gate.
  - **Yuffie — `Conformer`:** Sunken Gelnika hidden chest; **ignores the 1/8th Morph damage penalty** (best Source & Ribbon farming weapon).
  - **Vincent — `Death Penalty`:** Lucrecia's Crystal Cave; scales on lifetime kills (can trigger 32-bit kill-overflow 1-hit KO on any superboss).

---

## 5. Location & Missable Equipment Corrections (Resolved Myths)

| Item / Quest | Verified Ground Truth | Myth / Misconception Corrected |
| --- | --- | --- |
| **`Added Cut` & `Alexander` Materia** | Located in **Great Glacier** (revisitable via Icicle Inn / Chocobo Sage area — **NOT missable**). | Commonly misattributed to one-time Gaea's Cliff. |
| **`Javelin` (Cid)** | **Gaea's Cliff** chest — **TRUE unique permanent missable** of Gaea's Cliff (alongside `Fire Armlet` chest & `Stilva` `Trine`). | Often overlooked while blaming `Added Cut`. |
| **`Dragon Armlet`** | Dropped by **Red Dragon** in **Temple of the Ancients** AND stealable from **Dark Dragon** in **Northern Cave**. | **NOT** in Whirlwind Maze. |
| **Turtle's Paradise Flyers #1–#6** | **#1** Sector 5 Slums (revisitable w/ Key to Sector 5), **#2** Shinra HQ 1F (**MISSABLE** — 2 windows: Disc 1 Raid OR Disc 2 Midgar Raid), **#3** Gold Saucer Ghost Square, **#4** Cosmo Canyon Weapon Shop, **#5** Cosmo Canyon Inn 2F, **#6** Wutai Yuffie's basement (**MISSABLE** if Wutai Materia Theft quest is not completed before Disc 2 Midgar Raid!). Reward: **all 6 Sources + 1× Megalixir**. | Both **#2 AND #6** are missable; #1 is revisitable via Bone Village `Key to Sector 5`. |
| **`Fairy Tale` (Aeris) & Early Weapons** | `Fairy Tale` (and `Nail Bat`, `Work Glove`, `Trumpet Shell`, `Silver Rifle`, `Wizer Staff`, `Powersoul`, etc.) are **sold in Junon after obtaining the Highwind**. Note also that **`Mythril Clip`** (`800 Gil`) leaves Upper Junon's Weapon Shop post-Highwind—never sell Red XIII's starting copy. | True permanently missable weapons are the 16 verified entries (`Yoshiyuki`, `Pile Banger`, `Max Ray`, `Missing Score`, `Master Fist`, `Umbrella`, `Princess Guard`, `Behemoth Horn` [~halfway down Shinra HQ stairwell from 59F], `Rising Sun` [Diamond Weapon steal], `Battle Trumpet`, `Starlight Phone`, `HP Shout`, `Shotgun` [pre-Highwind Rocket Town], `Javelin`, `Grow Lance`, `Scimitar`). `Kiku-ichimonji` and `Crystallis` are **not** FF VII weapons. |
| **`Ziedrich` (3 max) & `Touph Ring` (2 max)** | `Ziedrich`: steal from **Rude** in **(1) Sunken Gelnika** (*before Midgar Raid!*), **(2) Rocket Town**, and **(3) Midgar Raid** (*choose to fight Turks!*). `Touph Ring`: steal from **Reno** in Gelnika & Midgar Raid. `Minerva Band` (2 max): Ancient Forest + steal from **Elena** (Midgar Raid). | Skipping Gelnika Turks before parachuting into Midgar permanently forfeits copy #1 of both! |
| **`Curse Ring` (2 max)** | (1) Mideel "Beat-Up Useless Old Key" sidequest **before Mideel destruction** + (2) steal from **Ultimate Weapon** during its **1st Mideel story battle ONLY**. | Both windows close permanently in mid-Disc 2. |
| **`Vagyrisk Claw` Steal Bug** | Slot 3 steal (`12.7%`) from `Bagrisk` (Cosmo Area, Lv.19). Becomes **0% mathematically impossible** once the stealer's level is high (~Lv.75–77+) because Slot 1/2 `Soft` rolls 100%; never wear `Sneak Glove` when attempting it. | Steal on Disc 1 in Cosmo Area while low-level. |
| **Kalm Traveler Trade Typo** | **`Desert Rose`** (Ruby Weapon) → **Gold Chocobo**; **`Earth Harp`** (Emerald Weapon) → **Master Magic, Master Command, Master Summon**; **`Guide Book`** (Morph `Ghost Ship`) → **`Underwater` Materia**. | Resolves a stray typo on Jegged's Items page that swapped Desert Rose's reward (confirmed by Jegged's own Ruby/Kalm pages + FF Wiki). |

---

## 6. `Best Bromance` Barret Date Math & Gold Chocobo Reload RNG

- **Starting Affection:** `Aeris 50` | `Tifa 30` | `Yuffie 10` | `Barret 0` (Tie-breaker: `Aeris > Tifa > Yuffie > Barret`).
- **Verified Optimal Barret Route Final Totals:** **Barret `53`** vs. **Aeris `37` / Tifa `35` / Yuffie `22`** (**+16 point margin**, or `+14` if speaking to Tifa first in the Sewers — accounting for Fort Condor's blanket affection deltas per TFergusson `FAQ #2385`, with zero reliance on the Cosmo Canyon +3 loop glitch and explicitly holding Wutai until after the Date to avoid Yuffie `+10`).
- **Gold Chocobo Breeding & Modern HD Reload RNG:**
  - **Capture Escorts:** `Good` = Gold Saucer Area (`2× Spencer`), `Great` = Mideel Area (`1–2× Spiral`), `Wonderful` = Icicle Area (`1–2× Jumping`, no Bandersnatches).
  - **Black-First Bug:** When breeding **Black + Wonderful + Zeio Nut**, select the **Black Chocobo first** to avoid broken inheritance odds.
  - **Modern HD Reload RNG Quirk:** Unlike PS1 soft-reset, **reloading a save on PC/PS4/PS5/Xbox/Switch does NOT advance the in-memory Chocobo RNG**. Exit/re-enter the barn or feed a **Krakka Green** before moving/breeding to roll fresh gender/color outcomes.
  - **Manual Racing Stamina Trick:** Hold **`R1 + R2`** (or `R1 + R2 + L1 + L2`) in Manual mode to regenerate stamina continuously (`3` consecutive wins per rank C → B → A → S; `10` S-Class wins on one bird unlocks Ester's bonus package per `CoN`/`Jegged`, though `StrategyWiki` notes `5`).

---

## 7. Technical Bugs, Glitches & Bestiary Architecture

- **PS1 Magic Defense Bug:** In the 1997 PS1 release, armor `MDef` is completely ignored (only `Spirit` and `MDef%` apply). **Fixed** in 2012 PC and all modern HD Remasters (PS4/PS5/Xbox/Switch/Steam 2026).
- **Glitches Still Unpatched in Modern HD Ports:** `W-Item` battle duplication glitch (select 1st item → confirm → select 2nd item → cancel) and the `Pandora's Box` 1-shot bug remain active. Avoid placing the **Save Crystal** inside Northern Cave's split rooms (known softlock risk on exit).
- **No In-Game Numbered Bestiary Policy & Complete Catalog Coverage:** *Final Fantasy VII (1997)* has **no in-game numbered Bestiary**. This guide intentionally omits fabricated `#001–#350` numbers and organizes all **277 verified enemies** (**226** complete regular field enemies — 100% of Jegged's regular list plus Shinra HQ's `Machine Gun` & `Laser Cannon` turrets — + **48** Story Bosses + **3** WEAPON Superbosses, with **277 / 277** linked chronologically across the 26 walkthrough stops) by **Disc & Chronological Story Region** paired with Boss, Enemy Skill (`40`), Missable Steal (`19`), and Source Morph (`15`) quick indexes. The companion Items Encyclopedia covers **342 verified entries** (**127** Weapons, **32** Armors, **32** Accessories, all **105** Inventory Items [100 consumables/battle items/Chocobo Greens & Nuts/Battle & Speed Square souvenirs/Level 4 Limit Break Manuals + 5 event items], and all **44** unique PS1 Key Items plus `Old Key` & `World Map Fleet`, with **221** verified enemy cross-links), cross-verified across `Gamer Corner` PS1 datamine, `bover_87`, `Jegged`, `Caves of Narshe`, `TFergusson`, and `ff7.info`.

---

## 8. Authoritative Source URLs Verified

- **Absolute Steve (GameFAQs Ultimate Strategy Guide):** `https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/45703`
- **`bover_87` (GameFAQs Complete Walkthrough, Items & Enemy List):**
  - `https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/enemy-list`
  - `https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/items`
- **Gamer Corner (Datamined PS1 FFVII Monsters, Items & Key Items):**
  - `https://guides.gamercorner.net/ffvii/monsters/`
  - `https://guides.gamercorner.net/ffvii/items/`
  - `https://guides.gamercorner.net/ffvii/key-items/`
- **FF7.info (Complete Original Key Items Reference):** `https://ff7.info/key-items.htm`
- **PSNProfiles (PS4 32-Trophy List & 100% Guides):**
  - `https://psnprofiles.com/trophies/4126-final-fantasy-vii`
  - `https://psnprofiles.com/guide/19745-final-fantasy-vii-100-platinum-walkthrough`
  - `https://psnprofiles.com/guide/3661-final-fantasy-vii-trophy-guide`
  - `https://psnprofiles.com/trophy/4126-final-fantasy-vii/7-best-bromance`
- **TrueAchievements (Xbox 31 Achievements / 1,000G):** `https://www.trueachievements.com/game/Final-Fantasy-VII/achievements`
- **Steam Community Live Achievement Lists (2013 Legacy vs. 2026 Upgraded):**
  - Legacy 2013 (`App 39140`, 36 Achievements): `https://steamcommunity.com/achievements/39140`
  - Upgraded 2026 (`App 3837340`, 31 Achievements): `https://steamcommunity.com/achievements/3837340` & `https://store.steampowered.com/app/3837340`
- **Final Fantasy Wiki:**
  - `https://finalfantasy.fandom.com/wiki/Final_Fantasy_VII_achievements_and_trophies`
  - `https://finalfantasy.fandom.com/wiki/Permanently_missable_content`
  - `https://finalfantasy.fandom.com/wiki/Enemy_Skill_(Final_Fantasy_VII)`
  - `https://finalfantasy.fandom.com/wiki/HP_Absorb_(Final_Fantasy_VII)`
  - `https://finalfantasy.fandom.com/wiki/Final_Fantasy_VII_weapons`
  - `https://finalfantasy.fandom.com/wiki/Final_Fantasy_VII_armor`
  - `https://finalfantasy.fandom.com/wiki/Final_Fantasy_VII_enemies`
  - `https://finalfantasy.fandom.com/wiki/All_Lucky_7s`
  - `https://finalfantasy.fandom.com/wiki/Ultimate_Weapon_(Final_Fantasy_VII)`
  - `https://finalfantasy.fandom.com/wiki/Ruby_Weapon_(Final_Fantasy_VII)`
  - `https://finalfantasy.fandom.com/wiki/Emerald_Weapon_(Final_Fantasy_VII)`
- **Jegged.com 100% Walkthrough & Side-Quest Guides:**
  - `https://jegged.com/Games/Final-Fantasy-VII/Tips-and-Tricks/Missable-Items-and-Events.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Walkthrough/Disc-1/`, `/Disc-2/`, `/Disc-3/`
  - `https://jegged.com/Games/Final-Fantasy-VII/Materia/Full-List.html` & `/Enemy-Skill-Materia.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Side-Quests/Level-4-Limit-Breaks.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Side-Quests/Ultimate-Weapons.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Side-Quests/Gold-Saucer-Date.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Side-Quests/Chocobo-Racing-and-Breeding.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Side-Quests/Fort-Condor.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Side-Quests/Turtles-Paradise.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Side-Quests/Battle-Square.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Side-Quests/Sunken-Gelnika.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Side-Quests/Kalm-Traveler.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Bestiary/Full-Enemy-List.html`
  - `https://jegged.com/Games/Final-Fantasy-VII/Cheats/`
- **Caves of Narshe:**
  - `https://www.cavesofnarshe.com/ff7/materia.php`
  - `https://www.cavesofnarshe.com/ff7/missableitems.php`
  - `https://www.cavesofnarshe.com/ff7/faq.php`
  - `https://www.cavesofnarshe.com/ff7/limits.php`
  - `https://www.cavesofnarshe.com/ff7/dating.php`
  - `https://www.cavesofnarshe.com/ff7/chocobo.php`
  - `https://www.cavesofnarshe.com/ff7/battlesquare.php`
  - `http://www.cavesofnarshe.com/ff7/gelnika.php?ff7spoilers=on`
- **StrategyWiki:**
  - `https://strategywiki.org/wiki/Final_Fantasy_VII/Materia`
  - `https://strategywiki.org/wiki/Final_Fantasy_VII/Enemy_Skills`
  - `https://strategywiki.org/wiki/Final_Fantasy_VII/Limit_Breaks`
  - `https://strategywiki.org/wiki/Final_Fantasy_VII/Chocobos`
  - `https://strategywiki.org/wiki/Final_Fantasy_VII/Gold_Saucer`
  - `https://strategywiki.org/wiki/Final_Fantasy_VII/Glitches_and_errors`
  - `https://strategywiki.org/wiki/Final_Fantasy_VII/Achievements`
- **Vorxu FF7 Guides:**
  - `https://vorxu.com/final-fantasy-7/trophy-guide`
  - `https://vorxu.com/final-fantasy-7/ultimate-weapons`
  - `https://vorxu.com/final-fantasy-7/items`
  - `https://vorxu.com/final-fantasy-7/bestiary`
