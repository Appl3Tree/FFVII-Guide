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

**Modern Trophies With Missable Steps (5 of 32):**
1. **`Consummate Cross-dresser`** (Bronze / 15G) — Disc 1 Wall Market: `Silk Dress + Blonde Wig + Diamond Tiara + Sexy Cologne` reaches 19 points and guarantees Don Corneo picks Cloud. Makeup and underwear are optional.
2. **`Best Bromance`** (Bronze / 15G) — Disc 1 Gold Saucer 2nd Visit: Barret must have the highest hidden affection score.
3. **`Waiting in the Wings`** (Bronze / 15G) — Disc 1 Temple of the Ancients: pick up `Bahamut` on the floor after defeating Red Dragon before leaving.
4. **`See the Light`** (Silver / 35G) — Disc 1 **before completing Temple of the Ancients**: teach Aeris `Great Gospel` (and on Steam 2013, also trigger `Healing Wind`).
5. **`Bahamutype-0`** (Silver / 35G) — The reliable route uses `Bahamut` (Disc 1), `Neo Bahamut` (Disc 2 Whirlwind Maze), and Blue Huge Materia (all four Huge Materia quests succeeded). A missed `Bahamut ZERO` can also be dug up on Disc 3.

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
  - **Early safe route vs. Disc 3 Bone Village recovery:** Prefer the early safe route for every Materia (`Bahamut` Disc 1, `Neo Bahamut` Disc 2, all 4 Huge Materia, `Phoenix` at Fort Condor, and `W-Item` in Midgar Raid). If missed, [Terence Fergusson’s field-script analysis](https://forums.qhimm.com/index.php?topic=3208.0) documents the three Disc 3 Good Treasure recovery spots: **Spot 2** (upper level between the two black marks on the right) yields **Phoenix** after digging up `Buntline`; **Spot 3** (**frame-verified** on the lower level, just east of the striped tent door beside the protruding wood post and crashed plane nose, digging for `Good Treasure`) yields **Bahamut ZERO** after digging up `Megalixir` at **~3.9% (10/256)** per eligible dig; **Spot 4** (bottom level, center of the dirt X east of the tent door) yields **W-Item** after digging up `Mop` (each only if never collected). Note: [Final Fantasy Wiki (`Bahamut_ZERO`)](https://finalfantasy.fandom.com/wiki/Bahamut_ZERO_(Final_Fantasy_VII)) warns that obtaining all 4 Huge Materia (Blue Huge Materia) while missing `Bahamut` or `Neo Bahamut` prevents `Bahamut ZERO` from appearing at Bone Village — the Huge Materia prerequisite text is not printed in the Bone Village dig UI (`STILL_HIDDEN_IN_GAME`), so treat the early route as mandatory for zero risk.
  - Good Treasure makes the diggers point to Spots 2 and 3 with **31.25% (80/256)** each and to Spot 4 with **37.5% (96/256)**. You can still dig at a different marked spot. If you aren’t close to any dig spot, you get Spot 8’s result: **50% (128/256)** Potion, otherwise nothing.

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
| **`Dragon Armlet`** | Guaranteed drop from **Red Dragon** in **Temple of the Ancients** and **Blue Dragon** at the Gaea’s Cliff summit; stealable from **Dark Dragon** in **Northern Cave**. | **NOT** in Whirlwind Maze. Farm copies at the summit before leaving the cliff. |
| **Turtle's Paradise Flyers #1–#6** | **#1** Sector 5 Slums (revisitable w/ Key to Sector 5), **#2** Shinra HQ 1F (**MISSABLE** — 2 windows: Disc 1 Raid OR Disc 2 Midgar Raid), **#3** Gold Saucer Ghost Square, **#4** Cosmo Canyon Weapon Shop, **#5** Cosmo Canyon Inn 2F, **#6** Wutai Yuffie's basement (**MISSABLE** if Wutai Materia Theft quest is not completed before Disc 2 Midgar Raid!). Reward: **all 6 Sources + 1× Megalixir**. | Both **#2 AND #6** are missable; #1 is revisitable via Bone Village `Key to Sector 5`. |
| **`Fairy Tale` (Aeris) & Early Weapons** | `Fairy Tale` (and `Nail Bat`, `Work Glove`, `Trumpet Shell`, `Silver Rifle`, `Wizer Staff`, `Powersoul`, etc.) are **sold in Junon after completing Whirlwind Maze / acquiring the Highwind**. Note also that **`Mythril Clip`** (`800 Gil`), **`Four Slots`** (`1,300 Gil`), **`Shotgun`** (`3,100 Gil`), and Speed Square's **`Umbrella`** disappear upon **completing Whirlwind Maze** (last playable town visit is before entering Gaea's Cliff). | True permanently missable weapons are the 16 verified entries (`Yoshiyuki`, `Pile Banger` [chest popup: `"Pile Bunker"`], `Max Ray`, `Missing Score`, `Master Fist`, `Umbrella`, `Princess Guard`, `Behemoth Horn` [6th stairwell screen UP from 1F], `Rising Sun` [Diamond Weapon steal], `Battle Trumpet`, `Starlight Phone`, `HP Shout`, `Shotgun` [pre-Whirlwind Rocket Town], `Javelin`, `Grow Lance`, `Scimitar`). `Kiku-ichimonji` and `Crystallis` are **not** FF VII weapons. |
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
  - **Manual Racing Stamina Trick:** Hold **`R1 + R2`** (or `R1 + R2 + L1 + L2`) in Manual mode to regenerate stamina continuously (three wins per rank from C to S).
  - **Ester’s bonus:** [The racing records](https://br2.hatenadiary.org/entry/20150521/1432182273) and [the Chocobo guide](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/58077) put the one-time reward at **10 consecutive S-Class wins** on one chocobo: Sprint Shoes, Precious Watch, Cat’s Bell, Chocobracelet, and Counter Attack Materia.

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

---

## 9. §1A Top-5 GameFAQs Walkthrough Parity Ledger (Playable-Step Audit & Upgrade)

**Inspection Basis (Live GameFAQs PS1 Index `https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs`):** Selected the **Top 5 Full Game Guides** directly from the live PS1 GameFAQs listing, corroborated against Terence Fergusson's `*Highest Rated*` Date Mechanics FAQ, Jegged's Modern HD Walkthrough, Final Fantasy Wiki, and GamerCorner's datamined PS1 ROM tables.

### 9.1 Sources Inspected

| # | Author | Edition / Version | Selection Basis (Live GameFAQs Index) | Guide / Section URL |
| --- | --- | --- | --- | --- |
| **1** | **AbsoluteSteve** | PS1 (1997) · v.Final (2007) | `#1 Full Game Guide` (`*Highest Rated*`) | `https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/45703` (`{0}`–`{41}`, `{OPT-2}`, `{OPT-3}`, `{WEA-1}`–`{WEA-3}`) |
| **2** | **Kao_Megura** (Chris MacDonald) | PS1 (1997) · v.2.2 (2004) | `#2 Full Game Guide` (`*Most Recommended*`) | `https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/2376` (`(A)`–`(Z)`, `(4A)`–`(4V)`, `(5A)`–`(5F)`) |
| **3** | **SineNomine** | PS1 (1997) · v.Final (2007) | `#3 Full Game Guide` (`*Most Recommended*`) | `https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/24773` (`^001^`–`^047^`, `[sub1]`–`[sub14]`) |
| **4** | **A_I_e_x** | PS1 (1997) · v.Final (2007) | `#4 Full Game Guide` (`*Most Recommended*`) | `https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/33519` (`(Fw001)`–`(Fw035)`) |
| **5** | **bover_87** | PS1 / PC / PS4 HD · v.2.0 (2023) | `#5 Full Game Guide` (`*Most Recommended*`, HTML) | `https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240` (all Disc 1–3 chapters, `missable-item-walkthrough`, `shops`, `items`, `enemy-list`, `ps4-pc-re-release-differences`) |
| **S1** | **Terence** (Terence Fergusson) | PS1 / PC · v.1.21 (2009) | Supplemental `*Highest Rated*` Date Mechanics FAQ | `https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/2385` |
| **S2** | **Jegged.com** | Modern HD (PS4/Xbox/Switch/PC) | Supplemental Modern HD Walkthrough & Minigame Inputs | `https://jegged.com/Games/Final-Fantasy-VII/Walkthrough/` (`Disc-1`, `Disc-2`, `Disc-3`) |
| **S3** | **GamerCorner** & **Final Fantasy Wiki** | PS1 Datamined ROM (`KERNEL.BIN`) | Supplemental Tie-Breaker Arbitration (Prices, Drop %, Dual Item Strings) | `https://guides.gamercorner.net/ffvii/` & `https://finalfantasy.fandom.com/wiki/` |

### 9.2 High-Priority Factual Corrections & Explicit Multi-Source Conflict Arbitrations

1. **Northern Cave split and duplicates (`step-25`, Materia and armor references):** AbsoluteSteve `{39}`, [bover_87’s Northern Crater route](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/northern-crater), Kao_Megura `(5C)` and SineNomine `^045^` support the five-duplicate route: **Tifa Right; everyone else Left; Cloud, Cait Sith and Vincent Down; Barret, Red XIII, Yuffie and Cid Up**. Collect all three routes before reuniting for duplicates of Mystile (called “Mythril” in dialogue), Imperial Guard, Shield, blue Counter and Vaccine. Mystile and Imperial Guard each have two natural copies and a third with the split. Vincent gives no gift while in Cloud’s party. To guarantee a bonus Mega All instead, send Cloud Left/Upper and Vincent Left/Lower. Cloud only needs to go Right and use the 50/50 left branch rolls if pursuing **Mega All, Shield and Counter together**.
2. **Battery Price (`walkthrough.ts` `step-04`, `sidequestsAndShops.ts`, `itemsEncyclopedia.ts`):** Fixed `300 Gil each` → **`100 Gil each` (`300 Gil total` for 3)** (`AbsoluteSteve {7}`, `Kao_Megura (F)`, `A_I_e_x (Fw008)`).
3. **Sector 7 `Iron Bangle` cutoff (`step-02`, shops, items, search):** Buy before boarding the Reactor No. 5 train, not before the pillar battle. [bover_87’s missable walkthrough](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/missable-item-walkthrough) identifies the cutoff; AbsoluteSteve `{2}` and Kao_Megura `(B)` corroborate the last chance to shop and the one-way train sequence.
4. **Midgar Raid Train Tunnels Order & 4 Stat Sources (`walkthrough.ts` `step-23`):** Fixed backwards Turks/W-Item order—vent exits near **Junction 7**, allowing players to head **SOUTH first** (Junctions `3 → 2 → 1`) for **Power, Guard, Mind, and Magic Sources + `W-Item` + Save Point** BEFORE heading **NORTH** to Junction 8 for the Turks (`bover_87`, `Kao_Megura (4V)`, `AbsoluteSteve {38}`). Removed the 4 Sources from Sector 8 Underground and added the **one-way `Aegis Armlet` left-ladder trap**, **Air Duct "42" `Max Ray`**, and **1F-up 6th stairwell screen `Behemoth Horn`** route.
5. **Barret’s 2F weapon (`step-23`, items, enemies):** The [field popup screenshot](https://static.wikia.nocookie.net/finalfantasy/images/1/16/FFVII_Treasure_Shinra_HQ_Pile_Bunker.png/revision/latest?cb=20261103171355) and the Midgar walkthroughs say **Pile Bunker**. The [GamerCorner weapon record](https://guides.gamercorner.net/ffvii/weapons/pile-banger), [FF Wiki weapon page](https://finalfantasy.fandom.com/wiki/Pile_Banger_(Final_Fantasy_VII)) and even the same authors’ weapon tables say **Pile Banger**. Both strings are valid: chest popup vs. Equip menu. Hojo’s separate attack also uses *Pile Banger*. The route and reference now identify both weapon names; neither ID changed.
6. **Rocket Town `Gold Armlet` (shops, items):** Retained **2,000 Gil on both visits** from [GamerCorner’s first stock list](https://guides.gamercorner.net/ffvii/shops/rocket-town-weapon-shop/1) and [second stock list](https://guides.gamercorner.net/ffvii/shops/rocket-town-weapon-shop/2), plus AbsoluteSteve’s prices and SineNomine’s first Rocket Town stock. [bover_87’s Shops](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/shops#rocket-town-weapon-shop) lists 3,000 for the first visit; there is no corroborated edition exception for that price.
7. **Mideel `Crystal Glove` Price (`sidequestsAndShops.ts`):** Split combined `Crystal Comb / Crystal Glove (17,000)` into **`Crystal Comb` (`17,000 Gil`)** and **`Crystal Glove` (`16,000 Gil`)** (`bover_87`, `AbsoluteSteve`, `GamerCorner`).
8. **`Snow` Boss Drop & `Fascination` (`walkthrough.ts` `step-16`, `enemiesEncyclopedia.ts`):** Fixed `Ice Crystal (100%)` → **`14.06%`** (and canceled if `Circlet` is stolen first!), added `Fascination` (100% Confuse counter) & `L4 Suicide` cue (`bover_87`, `GamerCorner`).
9. **`Schizo` Weaknesses & Death Counter (`walkthrough.ts` `step-17`, `enemiesEncyclopedia.ts`):** Removed false Ice/Fire weaknesses (Right only absorbs Fire; Left only absorbs Ice); corrected death counter from *Tremor* (every 5th/6th-hit Earth counter) to **`Final Attack Breath` (Lightning ~1,350–1,400 AoE, 0 MP)**; added `Select` help bar & `Magic Hammer` ×4 per head (`AbsoluteSteve {27}`, `bover_87`).
10. **`Jenova·DEATH` Immunities (`walkthrough.ts` `step-18`, `enemiesEncyclopedia.ts`):** Removed false Earth immunity & Fire absorption; nullifies **Gravity** only (immune to Poison status; `AbsoluteSteve {28}`, `bover_87`).
11. **`Gigas` Steal-Cancels-Drop Rule & Exact `14.06%` Drop (`walkthrough.ts` `step-18`, `enemiesEncyclopedia.ts`, `itemsEncyclopedia.ts`):** Fixed impossible *"steal Gigas Armlet before killing it for Earth Mallet"* instruction—stealing disables drops in FFVII (`AbsoluteSteve {6},{28}`, `bover_87`, `FF Wiki`), and updated drop rate from `12.7%` to datamined **`14.06%`** (`bover_87`, `GamerCorner`, `FF Wiki`).
12. **`Sample:H0512` Resistances (`walkthrough.ts` `step-05`, `enemiesEncyclopedia.ts`):** Fixed *"immune to Poison / Fire+Bolt"* → **absorbs Poison, halves Lightning**, sits in **Back Row** while OPT minions live (`AbsoluteSteve {8}`, `bover_87`).
13. **`Diamond Weapon` & Rocket Town `Rude` Escorts (`walkthrough.ts` `step-22`, `enemiesEncyclopedia.ts`):** Fixed `Diamond Weapon` weakness to **Lightning (200%) from Turn 1** (halves Fire) + `Diamond Flash` (`7/8` current HP + `100% Silence`); corrected Rocket Town launchpad escorts from `2× Senior Grunt` to **`2× Attack Squad`** (`Senior Grunt` is fought solo inside the rocket; `bover_87`, `AbsoluteSteve {36}`, `Jegged`).
14. **Fort Condor Date affection (`step-07`, Date):** Agree twice for blanket deltas of `+10 Barret, +6 Aeris, +6 Tifa, +4 Yuffie`; no party prerequisite. See [Terence’s Date Mechanics](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/2385) and [Jegged’s Fort Condor choices](https://jegged.com/Games/Final-Fantasy-VII/Side-Quests/Gold-Saucer-Date.html#Fort-Condor).
15. **Gi Nattak (`step-10`, enemies, items):** X-Potion guarantees a one-hit KO; Phoenix Down has a one-in-four chance. AbsoluteSteve `{17}` and [bover_87’s boss strategy](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/cosmo-area#boss-gi-nattak-soul-fire-x2) agree.
16. **Pre-Whirlwind Maze Shop & Speed Square Cutoff (`walkthrough.ts` `step-07/08/12/16`, `sidequestsAndShops.ts`, `itemsEncyclopedia.ts`, `search.ts`):** Corrected *"after Highwind"* to **upon completing Whirlwind Maze** (last playable town access is **before entering Gaea's Cliff**; `bover_87` Missables #19–#20).
17. **`Lost Number` Red vs. Purple Swap (`walkthrough.ts` `step-11`, `enemiesEncyclopedia.ts`):** Fixed swapped forms—last hit Magic = **Red Magical form**, last hit Physical = **Purple Physical form (`Lost Blow`)** (`AbsoluteSteve {18}`, `Kao_Megura (R)`, `bover_87`).
18. **`Proud Clod` `Jamar Armor` & `Northern Cave` `Parasite`/`Dark Dragon` Spawns (`walkthrough.ts` `step-23/25`, `enemiesEncyclopedia.ts`, `materiaAndEnemySkills.ts`):** Clarified `Materia-jammer` inflicts **Reflect** (not Materia seal) and destroying `Jamar Armor` awards **`+8,000 EXP / +1,500 AP / +10,000 Gil`** (`AbsoluteSteve {38}`, `bover_87`, `GamerCorner`); moved `Parasite` (`L5 Death`) and `Dark Dragon` (`Dragon Force`) cues out of the Swamp to **Initial Descent / Central Hub** (`bover_87`).
19. **`Bizarro·Sephiroth` Core & `Safer·Sephiroth` AI (`walkthrough.ts` `step-26`, `enemiesEncyclopedia.ts`):** Fixed backwards Core rule (**Core is invulnerable until Right Magic & Left Magic fall**; Main Body is always targetable!), added 1/2/3-party split triggers, `Jenova·SYNTHESIS` KotR HP bonuses (`+60k`/`+80k`) & Ultima EXP loss, and `Safer·Sephiroth` Turn 4–8 melee ascension, `Pale Horse`, and `Super Nova` statuses (`AbsoluteSteve {41}`, `bover_87`).
20. **Additional route details:** Rear strikes on Air Buster do 5× physical damage (AbsoluteSteve `{3}`, bover_87). Death-counter Final Attack Breath still fires after MP drain (AbsoluteSteve `{27}` and bover_87). Aeris keeps her weapon and armor; accessory and Materia are returned (AbsoluteSteve `{23}`, bover_87). Corel Coal Train footage shows the lever mapping and the dialogue before braking; the walkthrough gives a documented successful sequence rather than treating one last input as mandatory.
21. **Cargo Ship All:** The [Cargo Ship field guide](https://finalfantasy.fandom.com/wiki/Cargo_Ship_(Final_Fantasy_VII_field)) confirms that Yuffie blocks the route only at first. Collect the orb after the alarm, before the boss, regardless of whether you gave her a Tranquilizer (+4 date affinity) or refused (−2).
22. **Gaea’s Cliff temperature:** The [Japanese walkthrough](https://cour89.com/ff7/maps/gaeas_cliff.php) and the [Cliff field guide](https://finalfantasy.fandom.com/wiki/Gaea%27s_Cliff_(field)) place fainting at **26°C**. Keep Cloud at or above 30°C for a safe climb.
23. **Honey Bee Inn makeup:** [The disguise guide](https://finalfantasy.fandom.com/wiki/To_Corneo_Hall) and [community walkthrough](https://steamcommunity.com/sharedfiles/filedetails?id=164407775) list **+1** for a chime (**~37.9% (97/256)**), **+3** for a healing sound (**37.5% (96/256)**), or **+5** for wind (**~24.6% (63/256)**). Underwear gives no points. Corneo picks Tifa at 11 points or fewer, Aeris at 12–18, and Cloud at 19 or more.
24. **Magic Counter:** [Gamer Corner](https://guides.gamercorner.net/ffvii/materia/magic-counter) and [GameWith](https://gamewith.jp/ff7/article/show/138628) list **30%, 40%, 60%, 80%, 100%** at **0, 20,000, 40,000, 80,000, 300,000 AP**.

### 9.3 Complete 26-Stop & Reference Parity Matrix

**Verification status:** The table records the playable gaps found in each stop and the corrections supported by the cited passages. **Upgraded (QA pending)** means the compared text has been updated; it does not mean a browser playthrough or version-specific in-game test was performed. No browser evidence was collected in this pass. The common English PS1 route is the baseline; compare the [PC/PS4 differences](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/ps4-pc-re-release-differences) and the named Jegged pages for control and edition details. The original Japanese release is not the English/international battle route used here.

| Local Stop / Module | Source Sections Compared | Key Playable Parity Upgrades Landed | Status |
| --- | --- | --- | --- |
| `step-01` (Reactor #1 & Sector 8) | `Steve {1}`, `bover`, `Kao (A)`, `Sine ^001^`, `A_I_e_x (Fw001)` | `Select` markers, Biggs/Jessie doors, south `Phoenix Down`, ground `Potion`s, 10:00 menu timer rule, `Guard Scorpion` exact cycle, Jessie ×2 train choice. | Upgraded (QA Pending) |
| `step-02` (Sector 7 & Reactor #5) | `Steve {2}-{3}`, `bover`, `Kao (B)`, `Sine ^002^-^003^` | **Pre-train `Iron Bangle` cutoff**, 1,500G/10G Inn/750G Ethers, Car 1–3 passenger bonuses & pickpocket, tunnel hatch/duct/chests, `Air Buster` `5×` rear Pincer & 4× `Big Bomber` cap. | Upgraded (QA Pending) |
| `step-03` (Sector 5 & Wall Market) | `Steve {4}-{5}`, `bover`, `Kao (C)-(D)`, `Sine ^004^-^007^` | Church barrel order vs. Date route, `Vice` theft, Sleeping Boy 5 Gil drawer trap, garden `Ether` & bedroom items, Attraction 19 threshold & Underwear +0 bug, Squats rhythm, Corneo chests. | Upgraded (QA Pending) |
| `step-04` (Sewers, Graveyard & Pillar) | `Steve {6}-{7}`, `bover`, `Kao (E)-(F)`, `Sine ^008^-^009^` | **`Battery` 100G ea. (300G total)**, `Aps` Paralysis & front/back Tsunami math, 2-screen Train Graveyard train-moving puzzle + all 8 chests, `Deenglow` steal-vs-drop rule, Sleeping Boy `Turbo Ether`, 3-socket climb. | Upgraded (QA Pending) |
| `step-05` (Shinra HQ & Highway) | `Steve {8}`, `bover`, `Kao (G)`, `Sine ^010^` | Floor-by-floor 1F–70F (`59F` stairwell `Elixir`, `60F` statues, `61F` `"....."`, `62F` Domino Method 2 table, `63F` exact 3-door/vent path, `64F` lockers, `65F` Midgar model order, `66F` toilet vent, `68F` Potions & Keycard 68), **`Sample:H0512` fixes**, `Rufus`/`Dark Nation` `Guard Source`, `Motor Ball` back-attack row flip. | Upgraded (QA Pending) |
| `step-06` (Kalm, Farm & Mythril Mine) | `Steve {9}-{10}`, `bover`, `Kao (H)-(I)`, `Sine ^011^-^012^` | `Atomic Scissors` melee steal, `Prowler` theft, 6 Kalm treasures (`Megalixir`, `3× Ether`, `Peacemaker`, `Guard Source`), early `Chocobuckle` & `Beta` setup, save/reload Zolom bypass, `Madouge` `Grand Glove` + 5 Mine chests. | Upgraded (QA Pending) |
| `step-07` (Junon & Fort Condor #1–#3) | `Steve {10}-{11}`, `bover`, `Kao (J)-(K)`, `Sine ^013^`, `Terence` | **Fort Condor blanket Date fix**, instant-win red-line rush, CPR 41-breath (`9/10 ×5`) math, Mr. Dolphin no-move trick, Parade & Send-off cues, 7 Upper Junon treasures, `Bottomswell` bubble targeting, pre-Whirlwind `Mythril Clip`. | Upgraded (QA Pending) |
| `step-08` (Cargo Ship & Costa del Sol) | `Steve {12}`, `bover`, `Kao (L)`, `Sine ^014^`, `Jegged` | Hold `Ether` + catwalk `Wind Slash`, 250G sailor, `All` before the boss regardless of Yuffie’s date choice, `Marine` `L4 Suicide` + `Headband`/`Silver Glasses` farm, Costa 1st-visit scenes, `Platinum Bangle`, pre-Whirlwind `Four Slots`. | Upgraded (QA Pending) |
| `step-09` (Mt. Corel, Saucer & Prison) | `Steve {13}-{15}`, `bover`, `Kao (M)-(O)`, `Sine ^015^-^017^` | Fall-through `Wizard Staff`/`Star Pendant`, miner cave, `Bomb` `Right Arm`, hidden North Corel pot `Ether`, Mog's House 30 GP, `Bandit` theft, Junkyard `Laser`/`Matra Magic`, desert `Cactuar`/`Land Worm` cutoff, Buggy Junon Alarm AP spot. | Upgraded (QA Pending) |
| `step-10` (Gongaga, Cosmo & Gi) | `Steve {16}-{17}`, `bover`, `Kao (P)-(Q)`, `Sine ^018^-^019^` | Gongaga `X-Potion`/`White M-Phone`, simultaneous Turks drop rule, `Bagrisk` non-amber dirt + Lv.78 cap, Inn `Elixir`, 5-step Cave of the Gi puzzle (3rd rock, WALK oil, `Black M-Phone`/`Ether`, 5-tunnel hub + `Frog Song` vs `Stinger`, `Fairy Ring`/`Turbo Ether`), **`Gi Nattak` 25% Phoenix Down fix**, `Seraph Comb`. | Upgraded (QA Pending) |
| `step-11` (Nibelheim & Mt. Nibel) | `Steve {18}-{19}`, `bover`, `Kao (R)`, `Sine ^020^-^021^` | 6 town gifts, Shinra Mansion 4 chests, **`Lost Number` Red/Purple swap fixed**, Mt. Nibel `Rune Blade`, `Plus Barrette`, lower ladder before tubes, `Dragon` `Gold Armlet`, `Elixir`, `Sniper CR`, no Vincent Limit vs. Fire-absorbing `Materia Keeper`. | Upgraded (QA Pending) |
| `step-12` (Rocket Town & Bronco) | `Steve {20}-{21}`, `bover`, `Kao (S)-(T)`, `Sine ^022^,^024^` | `Power Source` & `Drill Arm`, pre-Whirlwind `Shotgun`/`Umbrella`, early Bone Village/Kujata, `Sea Worm` `Dragon Scales`, Arms Dealer downstairs `Gold Armlet` lockout warning, `Palmer` Stop/Poison. | Upgraded (QA Pending) |
| `step-13` (Gold Saucer 2nd Visit) | `Steve {22}`, `bover`, `Kao (W)`, `Sine ^023^`, `Terence` | Cloud solo Arena loadout (`Protect Vest`/`Choco Feather`), Barret skips Event Square play, exact Cait Sith chase order (`Battle→Speed→Wonder→Chocobo`) & Ghost Hotel cabinet `Elixir`. | Upgraded (QA Pending) |
| `step-14` (Temple of the Ancients) | `Steve {23}`, `bover`, `Kao (X)`, `Sine ^025^`, `Jegged` | Ordered Escher Labyrinth path, Rolling Boulder crouch timing, full 12-Door Clock table (incl. `I`/`III` & `VI` lockout), 9-Door Catch-the-Ancient map (`1→4..9→1`) + `Work Glove`, Aeris Weapon/Armor-only swap, `Demons Gate` HP thresholds & `Throw`/`White Wind`. | Upgraded (QA Pending) |
| `step-15` (Wutai, Bone & Capital) | `Steve {OPT-2},{24}`, `bover`, `Kao (V),(Y)-(Z)`, `Sine ^026^` | 48-orb theft priority, `Adamantaimai` `Adaman Bangle`, Godo's 2 secret walls (`Magic Shuriken`/`Hairpin`), Pub contest sign, Pagoda gong door, `Dragoon Lance`, `Rapps` Gravity/`Mindblow`, exact `Lunar Harp` & aircraft-nose `Elixir` dig spots, `Boundfat` `Dazers`, Capital room-by-room loot, `Jenova·LIFE` `Magic Hammer` ×3. | Upgraded (QA Pending) |
| `step-16` (Corel Cave, Icicle & Glacier) | `Steve {25}-{26}`, `bover`, `Kao (4A)-(4D)`, `Jegged` | **Pre-Whirlwind shop/Buggy alert**, Corel Cave crack order (`HypnoCrown`, `Megalixir`, `Power Source`), Icicle loot & Snowboard landing table, 544-step rule, verified 14-step Ice-Lake toggle solution (`Safety Bit`), `Added Cut` NE-2-screens route, **`Snow` 14.06% drop & `Fascination` fix**. | Upgraded (QA Pending) |
| `step-17` (Gaea's Cliff) | `Steve {27}`, `bover`, `Kao (4E)`, `Jegged` | Fainting at **26°C** (aim to stay at or above 30°C), Climb 2 (`Up→Right`) & Climb 3 (`Up→Up`), ice-boulder kick, icicle-room loot order (`Fire Armlet` → 4 icicles → `Megalixir` → `Speed Source`), `Blue Dragon` 100% `Dragon Armlet`, `Holy Torch` Morph, **`Schizo` fixes**. | Upgraded (QA Pending) |
| `step-18` (Whirlwind Maze) | `Steve {28}`, `bover`, `Kao (4F)`, `Sine ^030^` | **First-slope `Gigas` steal-cancels-drop & `14.06%` `Earth Mallet` fix**, clone items, 3 escalating wind barriers, `Mind Source` Morph, unequip Cloud rare armor, **`Jenova·DEATH` immunity fix**. | Upgraded (QA Pending) |
| `step-19` (Junon Escape, Highwind & Mideel) | `Steve {29}-{31}`, `bover`, `Kao (4G)-(4M)` | Exact Tifa gas-chamber inputs (zero time limit!), Rocket Town Disc 2 & Cosmo Canyon backroom chests, `Cactuer` `Tetra Elemental` Morph, early `Quadra Magic` cliff trick, Mideel 3-shop Chocobo Lady rule, **`Crystal Glove` `16,000 Gil`**, Cid bed `Elixir`. | Upgraded (QA Pending) |
| `step-20` (Corel Train, Condor & Mideel) | `Steve {32}-{33}`, `bover`, `Kao (4N)-(4Q)`, `Jegged` | Train `Up+Triangle` chase, 5 cars (no Summons!), clear dialogue + 3× dual-lever braking, Fort Condor failure lockout & 2nd `Phoenix` note, `Elemental`+non-elemental `Ultima Beam` trick, 4 Lifestream scenes, exact `Key to Sector 5` spot & `Sneak Glove`. | Upgraded (QA Pending) |
| `step-21` (Underwater, Da-Chao, Lucrecia & Gelnika) | `Steve {34}-{35}`, `bover`, `Kao (4R)-(4S)`, `Jegged` | Grey corridor south elevator, `Corvette` `Light Curtain`, `Carry Armor` `Magic Hammer` ×2, exact dock chest positions, bridge save-before-cockpit, sub controls (`Square`/`Triangle`/`X`/`R1`), south-central Red Sub wreck, Lucrecia tunnel, `Emerald` 1/8 Gelnika warning. | Upgraded (QA Pending) |
| `step-22` (Rocket Town & Diamond Weapon) | `Steve {36}-{37}`, `bover`, `Kao (4T)-(4U)`, `Jegged` | **`Rude` + `2× Attack Squad`** (`Senior Grunt` inside rocket), untimed 1st passcode attempt, walk ashore on foot, **`Diamond Weapon` Turn-1 Lightning (200%) + Double-AP + `Diamond Flash` fix**, Northern Crater → Midgar flyover order. | Upgraded (QA Pending) |
| `step-23` (Midgar Raid) | `Steve {38}`, `bover`, `Kao (4V)`, `Sine ^044^`, `GamerCorner`, `FF Wiki` | **Sector 8 Underground one-way `Aegis Armlet` + Air Duct "42" `Max Ray`**, **Junction 7 south-first 4 Sources + `W-Item` before Junction 8 Turks**, pillar-skip note, 3-element Turk absorptions, **1F-up 6th stairwell screen `Behemoth Horn`**, **`Pile Banger` ("Pile Bunker" chest)**, **`Proud Clod` Reflect & Jamar spoils**, `Hojo` Phase 2/3 AI. | Upgraded (QA Pending) |
| `step-24` (Gold Chocobo, Forest & Pagoda) | `Steve {OPT-3},{40}`, `bover`, `Kao (4I)-(4K)` | `Vlakorados` `Carob Nut`, `2× Great` parents, `10`/`25` Sylkis, `4`/`9`/`12` win thresholds, inline 5-screen Ancient Forest guide + `Square` reset, Ultimate Weapon Junon Crater Lake start & chase, Pagoda 1F–4F bosses + `Godo` Gravity/`Cure2` AI. | Upgraded (QA Pending) |
| `step-25` (Northern Cave & WEAPONs) | `Steve {39}`, `bover`, `Kao (5B)-(5F)`, `Sine ^045^-^047^` | **Fixed optimal split & 5 duplicates**, Save Crystal rockfall deletion bug & safe pre-Hub placement, Initial Descent `HP Absorb #2` + 12 chests, **moved `L5 Death`/`Dragon Force` out of Swamp**, exact `Magic Counter`/`Mega All`/`W-Magic`/`Luck Source` rules, `Ruby Weapon` spawn trigger. | Upgraded (QA Pending) |
| `step-26` (Final Descent & Finale) | `Steve {41}`, `bover`, `Kao (5D)`, `Sine ^047^` | 5+8 platform jump encounters (`29.69%`), `Jenova·SYNTHESIS` KotR HP penalties & Ultima EXP loss, **`Bizarro` invulnerable-Core fix & 1/2/3-party triggers**, **`Safer` Turn 4–8 melee ascension, `Wall→Slow`, `Pale Horse`, `Super Nova`**. | Upgraded (QA Pending) |
| Shops and items | [Shop stock](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/shops), [item tables](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/items), [GamerCorner prices](https://guides.gamercorner.net/ffvii/shops/) | Synced shop cutoffs, Battery and Crystal Glove prices, Pile Bunker/Pile Banger display names and pickup locations. See §9.2 for Gold Armlet. | Upgraded (QA Pending) |
| Enemy and Enemy Skill references | [Enemy data](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/enemy-list), [Enemy Skill list](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/enemy-skills), [GamerCorner monster tables](https://guides.gamercorner.net/ffvii/monsters/) | Synced the split-room spawns, steals vs. drops, and resistance and phase corrections in §9.2. | Upgraded (QA Pending) |
| Party, Date and search references | Terence §§Midgar, World Map and Gold Saucer, AbsoluteSteve `{23}`, [Woodlands Area](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/woodlands-area) | Corrected Date prompt timing and equipment retrieval; aligned search snippets with corrected shop windows. | Upgraded (QA Pending) |

**HTML section crosswalk:** The text guides use the search codes above rather than fragment links. For bover_87, use these playable chapters and references (not just the TOC):

| Stops | bover_87 playable chapters and minigame references |
| --- | --- |
| 01–02 | [Reactor No. 1](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/no-1-reactor-raid), [Sector 8](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/sector-8), [Sector 7](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/sector-7), [Second Raid](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/the-second-raid) |
| 03–05 | [Sector 5 church and slums](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/journey-to-sector-6), [Wall Market](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/sector-6), [Sewers to pillar](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/return-to-sector-7), [Shinra HQ and highway](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/the-rescue), [Domino’s password](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/storyline-minigames#mayor-dominos-password) |
| 06–08 | [Midgar and Kalm](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/midgar-area), [Farm and mine](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/grasslands-area), [Junon](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/junon-area), [Fort Condor](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/fort-condor), [Ship and Costa del Sol](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/costa-del-sol) |
| 09–11 | [Corel Area](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/corel-area), [Corel Prison](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/corel-prison), [Buggy Exploration](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/buggy-exploration), [Gongaga](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/gongaga), [Cosmo and Gi](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/cosmo-area), [Nibel Area](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/nibel-area), [Shinra Mansion](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/shinra-mansion) |
| 12–15 | [Rocket Town](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/rocket-launch-pad-area), [Tiny Bronco](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/tiny-bronco-sidequests), [Arms Dealer](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/arms-dealer), [Keystone and Date](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/finding-the-keystone), [Temple](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/woodlands-area), [Wutai](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/wutai), [Bone Village](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/bone-village), [Sleeping Forest](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/awakening-the-sleeping-forest), [Forgotten Capital](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/the-forgotten-capital) |
| 16–19 | [Corral Valley Cave](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/after-the-city-of-the-ancients), [Icicle Area](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/icicle-area), [Cliff](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/icicle-area#gaeas-cliff), [Whirlwind Maze](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/icicle-area#whirlwind-maze), [Junon Escape](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/junon-branch), [Highwind detours](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/aboard-the-highwind), [Mideel](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/the-missing-person) |
| 20–23 | [Corel train](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/corel-huge-materia), [Fort Condor](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/fort-condor-huge-materia), [Mideel recovery](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/chaos-in-the-lifestream), [Underwater Reactor and submarine](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/junon-huge-materia), [Gelnika](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/sunken-gelnika), [Rocket](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/the-final-huge-materia), [Diamond Weapon](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/searching-for-answers), [Midgar Raid](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/midgar-raid) |
| 24–26 | [Breeding](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/chocobo-breeding), [Ancient Forest](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/ancient-forest), [Ultimate Weapon](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/the-flying-weapon), [Pagoda](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/pagoda-sidequest), [Gold Saucer](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/gold-saucer), [Northern Crater](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/northern-crater), [Final Preparations](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/final-preparations), [Final Battle](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/the-final-battle) |

---

## Unknown / Unverified Data

Items below reflect cross-source disagreements, edition-dependent quirks, or unverified mechanics that are handled conservatively in the player-facing guide rather than stated as settled fact:

1. **Corel Coal Train brake inputs:** The [control overlay](https://www.youtube.com/watch?v=DlqXHCEytcM&t=484s) shows that `Up + Triangle` moves both levers up and `Down + X` moves both down. It does not display which buttons the player actually pressed. [RPG Site](https://www.rpgsite.net/guide/20383-final-fantasy-vii-walkthrough-100-missable-items-materia-all-achievements-enemy-skills-step-by-step-guide) and [Arqade](https://gaming.stackexchange.com/questions/2371/final-fantasy-vii-train-of-corel) give Up, Down, Down using the paired inputs; [bover_87](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/71240/corel-huge-materia) gives Up, Down, Up, and [Jegged](https://jegged.com/Games/Final-Fantasy-VII/Walkthrough/Disc-2/31-Mount-Corel.html) says either pair works for each of three inputs. The guide gives one working sequence; it does not claim the third input must be Down + X.
2. **Steal success rates for Snow’s Circlet, Schizo’s Protect Ring, and the Gelnika Turks’ Touph Ring and Ziedrich:** The internal Steal weight `8` is not a percentage. [Terence Fergusson’s Enemy Mechanics FAQ](https://gamefaqs.gamespot.com/ps/197341-final-fantasy-vii/faqs/31903) gives a level-based modifier that is neutral when the thief is ten levels above the target and at least doubled by Sneak Glove. At the neutral modifier with no Sneak Glove, rolls 0 through 8 of 0 through 63 succeed, or **14.0625% (9/64)**. The bestiary uses this example rather than implying a fixed rate.
3. **`Laser` Enemy Skill MP Cost (`16 MP` vs. `10 MP`) & `Frog Song` / `Magic Hammer` Target — Conflicting Sources:** `Caves of Narshe` lists `Laser` at `10 MP` and `Frog Song`/`Magic Hammer` as all-enemy; ROM/PS1/HD data (`StrategyWiki`, `Jegged`, `GamerCorner`) confirm `16 MP` and single-target. **Player-facing handling:** Used verified `16 MP` and `1 Enemy` directly without meta-commentary.
4. **`Vagyrisk Claw` Exact Impossible-Level Threshold (`~Lv. 75–77` vs. `Lv. 78`) — Level-Math Variance:** Per Terence Fergusson's Steal formula (`Bagrisk` Lv. 19; Slot 1/2 `Soft [32]`, Slot 3 `Vagyrisk Claw [8]`), Slot 1 `Soft` reaches `floor(32 * 506 / 256) = 63` (100% on `Rnd(0..63) <= 63`) at **Lv. 78** (making Slot 3 mathematically `0%`), though some walkthroughs warn starting around `Lv. 75–77`. **Player-facing handling:** Advises stealing `Vagyrisk Claw` on Disc 1 at low level and never wearing `Sneak Glove`.
5. **Speed Square Propeller Exploit — Edition Variance:** Older PS1 guides describe a 5,000+ point propeller-shooting exploit that is unreliable or differs across modern HD frame rates/ports. **Player-facing handling:** Removed the exploit mention in favor of the reliable saucer (`1,000` pts) + headlight (`200` pts) route.
6. **Battle Square Post-Highwind `Champion Belt` vs. `Megalixir` — Unverified Variant Claim:** An earlier guide note remarked *"some lists swap to Megalixir post-Highwind"* without a verified edition source. **Player-facing handling:** Removed the unverified caveat; `Champion Belt` (`16,000 BP` Tier 3) is retained per `Caves of Narshe` and `GamerCorner`.
7. **Enemy base stats:** Every current bestiary entry has a level, HP, MP, EXP, AP, and Gil value; no missing stat was filled with a guess. Final-boss HP varies with party levels and actions taken in the earlier phases, so those entries retain the conditions rather than a single total.
8. **Goblin Island access:** The former Enemy Skill entry listed the Tiny Bronco as an alternative, but the route does not establish a usable landing with it. Use the Highwind from Stop 19, and revisit for Zeio Nuts during the late breeding route.
9. **Snow’s Great Glacier stats (resolved):** The previous bestiary row showed Lv. 34, 900 EXP, 90 AP, and 1,000 Gil. [Gamer Corner’s Great Glacier encounter](https://guides.gamercorner.net/ffvii/encounters/snow/1) and [Jegged’s Snow entry](https://jegged.com/Games/Final-Fantasy-VII/Bestiary/Snow.html) agree on **Lv. 32, 500 EXP, 42 AP, and 700 Gil**. HP and MP are unchanged. Lv. 32 is divisible by four, so L4 Suicide can hit Snow. Jegged lists the Ice Crystal drop at 12.7%; the guide keeps 14.06%, the rate reported by bover_87 and shown rounded to 14.1% on [Gamer Corner’s enemy page](https://guides.gamercorner.net/ffvii/monsters/snow).

---

## Wave B YouTube Gameplay-Frame Verification Proofs

| Item | Evidence Grade | Verified On-Screen Value | YouTube URL & Timestamp | Edition Confirmed |
| --- | --- | --- | --- | --- |
| Corel Coal Train control overlay | Mapping observed; actual presses not displayed | Left lever: D-pad Up/Down. Right lever: Triangle/X. The overlay alone does not establish an exclusive last input. | [8:04](https://www.youtube.com/watch?v=DlqXHCEytcM&t=484s), [8:18](https://www.youtube.com/watch?v=DlqXHCEytcM&t=498s) | Original FFVII (PlayStation prompts) |
| Bone Village `Bahamut ZERO` dig (Spot 3 placement & Huge Materia condition) | `FRAME_VERIFIED` (dig spot & drop) / `STILL_HIDDEN_IN_GAME` (prerequisite text) | **Spot 3 (lower level, just east of the tent door beside the protruding wood post)** digging for **`Good Treasure`** -> `Received "Bahamut ZERO" Materia!` | `https://www.youtube.com/watch?v=WYpxHoNUc70&t=5s` (0:05), `&t=32s` (0:32), `&t=34s` (0:34) | FFVII (PS4/HD Remaster) |

---

## 10. T3-07 — Combat, Status & Chocobo Mechanics Reference + Final 26-Stop Re-Audit (GameFAQs Loop)

Cross-checked against **Terence Fergusson's** *Battle Mechanics FAQ* (`faqs/22395`), *Party Mechanics Guide* (`faqs/36775`), *Enemy Mechanics FAQ* (`faqs/31903`), and *Chocobo Ranch Explained!* (`forums.qhimm.com/index.php?topic=3241.0`), **gmo7897** (*Complete Chocobo Guide*, `faqs/58077`), **AbsoluteSteve** (`faqs/45703`, `faqs/45511`), **`bover_87`** (`faqs/71240`), **GamerCorner** datamined tables, **Final Fantasy Wiki**, and **Jegged**:

- **Lazy-Loaded Combat & Mechanics Reference (`src/data/combatMechanics.ts`, `src/data/combatMechanicsMeta.ts`, `src/components/views/CombatMechanicsView.tsx`):**
  - **Damage, Row & Edition Bugs:** Front vs. Back Row (`Attack`, `2x-Cut`, `Mug`, and `Added Cut` halve damage without Long Range; `Deathblow`, `Morph`, `Slash-All`, and `4x-Cut` deal 100% regardless of row; `Flash` / `Steal` only need Long Range for out-of-reach targets), all 9 heroes' weapon reach exceptions (Barret's 5 close-range arms + `Pile Banger`/`Pile Bunker` nuance, Aeris's 11 close-range staves, Red XIII's Long-Range `Hairpin`), `Barrier`/`MBarrier`/`Defend` (including `MBarrier` halving `Cure1–3` and Poison cancelling `Defend`), Back Attack multipliers, Criticals & `Deathblow` (`God's Hand`, `Sniper CR`, `Long Barrel R` 255% accuracy), 1997 PS1 vs. Modern HD Armor `MDef` fix, `Hero Drink` `+30%` stacking to `+100%` (`510` cap), `All Lucky 7s` (`7,777 HP`, 64 hits = `497,728`, `1 HP` post-battle), and 32-bit damage overflow (`Missing Score` & `Death Penalty` with the **Ruby Weapon 480 DEF exception**).
  - **Moods & Limits:** `Sadness` (`−30%` all damage, `0.5×` Limit) vs. `Fury` (`2×` Limit, `−30%` accuracy), outside-of-battle `Ribbon` field-menu mood trick, Limit gauge fill math (`< 1/300` Max HP adds `0` charge), and all 9 heroes' exact Limit Break unlock counts and Normal-mood HP% fill thresholds.
  - **Statuses, `Ribbon`, `Added Effect` & `Elemental`:** All **29** active statuses with exact **14** Ribbon-blocked ailments (including `Death-sentence` & `Berserk`) vs. unblocked threats (`Death`, `Slow`, `Stop`, `Imprisoned`), all **10** `Added Effect` combos (`0 AP` rule, `Time` also blocking `Haste`, `Hades` granting 6 statuses), and `Elemental` Lv.1/2/3 + non-elemental `Hidden` protection (no blue Support) + multi-element priority (`Immune` beats `Absorb`).
  - **W-Item & Sunken Gelnika Farming:** Step-by-step W-Item battle duplication, `Conformer` overwriting `Morph`'s `1/8` penalty, `255` stat cap, and exact GamerCorner Sunken Gelnika room spawns (`East Hallway` safe, `Research Room` = `Unknown 1–3`, `West Hallway` = `Poodler` & `Bad Rap` only, `Cargo Room` = `Serpent` + `Unknown 1–3`).
  - **Chocobo Breeding & Racing:** Exact capture formations (`Good` Gold Saucer `2× Spencer` / front-Chocobo `2× Flapbeat`, `Great` Mideel `1–2× Spiral`, `Wonderful` Icicle `1–2× Jumping`, Bandersnatch Rating 8 Terrible warning), all 8 Greens & `10`/`25` Sylkis caps, Nut sources & `4`/`9`/`12` win thresholds, `3–10` parent vs. `3–18` newborn cooldowns, Black-First selection bug, Modern HD reload seed advance, Manual `R1+R2` stamina regen, Green/Blue terrain-reversal bug, Teioh `+10%` Speed / `+25%` Stamina scaling (player-ridden only — never spectator betting), `"Counter"` = `Counter Attack` label bug, and Ester's 10 S-Class wins bundle (`Magic Counter` board-only).
- **Cross-File & 26-Stop Re-Audit Fixes Landed:**
  - Corrected 15 Limit Break multiplier/formula inaccuracies and Ruby Weapon overflow exceptions across `src/data/partyAndDate.ts` and `src/data/itemsEncyclopedia.ts`.
  - Aligned `item-limit-catastrophe` across `itemsEncyclopedia.ts`, `itemsMeta.ts` (`missableCount: 68`), `partyAndDate.ts`, and `combatMechanics.ts` (`revisitable`, awarded even if the Corel coal train crashes).
  - Fixed `sidequestsAndShops.ts` (removed false *"Always bet on Joe & Teioh"* tip, corrected `Poodler` to `Hallway (West)` and `Unknown 1–3` to `Research Room / Cargo Room`, split Mideel `Destruct` `9,000` / `Exit` `10,000`, aligned `Ribbon` `Slow`/`Stop`/`Death-sentence`, updated parent cooldown `3–10` & `Curiel`/`Reagan` capture greens) and `ChocoboBreedingTreeSchematic.tsx` (`+ Carob ×2 · ≥4 Wins (Step 3)` & `Win ≥9 Races` for Black).
  - Tightened `walkthrough.ts` across Stops 1, 3, 5, 6, 8, 10, 14, 16, 19, 20, 24, 25, and 26 (`Elemental` non-Support rule on `Ultima Beam`, Midgar Zolom direct-hit `Beta` & Back Row nuance, standardized `Bagrisk` Lv. 78 cutoff, church rafters `leftmost, top (back), and rightmost`, plain 13+ voice & earned-jargon glosses, and zero raw `/256` fractions).
