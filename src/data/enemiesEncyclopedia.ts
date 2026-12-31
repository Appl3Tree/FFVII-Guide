import type { EnemyEncyclopediaEntry, SearchDocument } from '../types/guide';

/**
 * Lazy-loaded Final Fantasy VII (1997) Enemies, Bosses & Superbosses Encyclopedia
 * (isolated in the `encyclopedia-enemies` Rollup chunk — ZERO cold-load bytes!).
 *
 * FFVII (1997) has NO in-game numbered Bestiary: entries use clean semantic kebab IDs
 * covering the 100% complete Disc 1–3 regular field roster (226 normal entries), all 48
 * Story Bosses, all 3 Weapon Superbosses, all 24 Enemy Skill learners, and all 6 Sunken
 * Gelnika Source Morphs (277 verified entries total).
 */
export const ENEMIES_ENCYCLOPEDIA: readonly EnemyEncyclopediaEntry[] = [
  {
    "id": "enemy-guard-scorpion",
    "name": "Guard Scorpion",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Mako Reactor No. 1 — Core"
    ],
    "level": 12,
    "hp": "800",
    "mp": "0",
    "exp": 100,
    "ap": 10,
    "gil": 100,
    "weaknesses": "Lightning (200%)",
    "drop": "Assault Gun (100%)",
    "recovery": "automatic",
    "tactics": "Put Barret in the back row. Use Cloud’s Bolt and your Limit Breaks while the tail is down. When the tail lifts, stop attacking and heal or wait. Attacking then triggers Tail Laser, despite what the English warning says."
  },
  {
    "id": "enemy-air-buster",
    "name": "Air Buster",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Mako Reactor No. 5 — Exit Bridge"
    ],
    "level": 15,
    "hp": "1,200",
    "mp": "0",
    "exp": 180,
    "ap": 16,
    "gil": 150,
    "weaknesses": "Lightning (200%)",
    "resistances": "Halves Fire",
    "drop": "Titan Bangle (100%)",
    "recovery": "automatic",
    "tactics": "You start on both sides of Air Buster. Physical attacks and physical Limit Breaks deal 5× damage from behind. Use Bolt from the front and heal through Big Bomber. It can fire that at most four times before switching to Energy Ball or Rear Gun."
  },
  {
    "id": "enemy-aps",
    "name": "Aps",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Midgar Sewers (below Don Corneo’s Mansion)"
    ],
    "level": 18,
    "hp": "1,800",
    "mp": "0",
    "exp": 240,
    "ap": 22,
    "gil": 0,
    "weaknesses": "Fire (200%)",
    "drop": "Phoenix Down (100%)",
    "recovery": "automatic",
    "tactics": "Melt it with Fire magic and Limit Breaks. Its Sewer Tsunami washes across both your party and Aps itself—heal up with Restore + All and grab Steal Materia immediately after."
  },
  {
    "id": "enemy-turks-reno-pillar",
    "name": "Turks:Reno (Sector 7 Pillar)",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Sector 7 Support Pillar — Top Platform"
    ],
    "level": 17,
    "hp": "1,000",
    "mp": "0",
    "exp": 290,
    "ap": 22,
    "gil": 500,
    "drop": "Ether (100%)",
    "recovery": "automatic",
    "tactics": "Whenever Reno encases an ally in a Pyramid, immediately hit that ally once with a basic physical attack to shatter the cage (if all 3 allies get trapped it is an instant Game Over)."
  },
  {
    "id": "enemy-sample-h0512",
    "name": "Sample:H0512",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Shinra HQ — 68F (Hojo’s Lab)"
    ],
    "level": 19,
    "hp": "1,000",
    "mp": "120",
    "exp": 300,
    "ap": 30,
    "gil": 250,
    "resistances": "Absorbs Poison · Halves Lightning · Immune Gravity",
    "drop": "Talisman (100%)",
    "recovery": "automatic",
    "missableNote": "Immediately inspect the specimen pod after this battle for the PERMANENTLY MISSABLE Enemy Skill Materia Copy #1!",
    "tactics": "Sample:H0512 absorbs Poison, halves Lightning, and sits in the Back Row while H0512-opt minions live—focus Fire, Ice, Barret’s ranged attacks, and Limits onto Sample:H0512 (or drain its 120 MP with Mindblow to stop Reanimagic). Cure Poison with Antidotes or Star Pendant."
  },
  {
    "id": "enemy-hundred-gunner",
    "name": "Hundred Gunner",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Shinra HQ — Glass Elevator"
    ],
    "level": 18,
    "hp": "1,600",
    "mp": "0",
    "exp": 330,
    "ap": 35,
    "gil": 300,
    "weaknesses": "Lightning (200%)",
    "resistances": "Immune Earth, Gravity, Poison",
    "drop": "Mythril Armlet (100%)",
    "recovery": "automatic",
    "tactics": "Out of melee reach—only Barret’s long-range gun-arm, magic (Bolt), and offensive items can hit it. Keep everyone in the Back Row and cure before Heli Gunner drops in back-to-back."
  },
  {
    "id": "enemy-heli-gunner",
    "name": "Heli Gunner",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Shinra HQ — Glass Elevator (immediately after Hundred Gunner)"
    ],
    "level": 19,
    "hp": "1,000",
    "mp": "0",
    "exp": 250,
    "ap": 25,
    "gil": 200,
    "weaknesses": "Lightning (200%), Wind (200%)",
    "resistances": "Immune Earth, Poison",
    "drop": "Mythril Armlet (100%)",
    "recovery": "automatic",
    "tactics": "This battle starts right after Hundred Gunner with no time to change gear. Use ranged attacks and spells like Bolt, and heal Poison or Sleep from C-Gun and AB Cannon."
  },
  {
    "id": "enemy-rufus",
    "name": "Rufus",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Shinra HQ — 70F Rooftop"
    ],
    "level": 21,
    "hp": "500",
    "mp": "0",
    "exp": 240,
    "ap": 35,
    "gil": 400,
    "drop": "Protect Vest (100%)",
    "recovery": "automatic",
    "tactics": "Solo Cloud duel against Rufus & Dark Nation. Cast Bio or eliminate Dark Nation first so it stops refreshing Barrier/MBarrier, then drop Braver/Cross-Slash and Bolt to force Rufus to flee at 0 HP."
  },
  {
    "id": "enemy-dark-nation",
    "name": "Dark Nation",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Shinra HQ — 70F Rooftop (alongside Rufus)"
    ],
    "level": 18,
    "hp": "140",
    "mp": "80",
    "exp": 70,
    "ap": 7,
    "gil": 250,
    "drop": "Guard Source (100%)",
    "recovery": "automatic",
    "tactics": "Rufus’s guard panther with just 140 HP. Defeat it on Turn 1 with Braver or Bolt before it casts Barrier and MBarrier on Rufus; always drops a permanent Guard Source!"
  },
  {
    "id": "enemy-motor-ball",
    "name": "Motor Ball",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Midgar Expressway — End of Highway"
    ],
    "level": 19,
    "hp": "2,600",
    "mp": "120",
    "exp": 440,
    "ap": 45,
    "gil": 350,
    "weaknesses": "Lightning (200%)",
    "resistances": "Halves Fire",
    "drop": "Star Pendant (100%)",
    "recovery": "automatic",
    "tactics": "Fought right after the highway motorcycle chase. Link Elemental + Fire in armor if available to blunt Twin Burner / Rolling Fire, poison it with Bio, and blitz with Bolt and Limit Breaks."
  },
  {
    "id": "enemy-bottomswell",
    "name": "Bottomswell",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "boss",
    "locations": [
      "Under Junon — Beach"
    ],
    "level": 23,
    "hp": "2,500",
    "mp": "100",
    "exp": 550,
    "ap": 52,
    "gil": 1000,
    "weaknesses": "Wind (200%)",
    "resistances": "Absorbs Water · Immune Earth",
    "drop": "Power Wrist (100%)",
    "recovery": "automatic",
    "tactics": "Floating boss—use Choco/Mog, Matra Magic, Bolt/Fire, and Long Range attacks. When Waterpolo traps an ally, immediately break the bubble with a Magic spell (physicals miss the bubble!). Heal before its Big Wave parting counter."
  },
  {
    "id": "enemy-jenova-birth",
    "name": "Jenova·BIRTH",
    "disc": "disc-1",
    "region": "Cargo Ship & Costa del Sol",
    "category": "boss",
    "locations": [
      "Shinra Cargo Ship — Engine Hold"
    ],
    "level": 25,
    "hp": "4,000",
    "mp": "110",
    "exp": 680,
    "ap": 64,
    "gil": 800,
    "drop": "White Cape (100%)",
    "recovery": "automatic",
    "missableNote": "PERMANENTLY MISSABLE Ifrit Summon Materia lies on the floor after victory—pick it up before exiting the hold!",
    "tactics": "Hits twice per turn with Laser, W-Laser, and Tail Laser. Put everyone in the Back Row under Sadness, cast Beta / Choco-Mog (can inflict Stop!), and maintain Restore + All healing."
  },
  {
    "id": "enemy-dyne",
    "name": "Dyne",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "boss",
    "locations": [
      "Corel Prison — Desert Junkyard"
    ],
    "level": 23,
    "hp": "1,200",
    "mp": "20",
    "exp": 600,
    "ap": 55,
    "gil": 750,
    "drop": "Silver Armlet (100%)",
    "recovery": "automatic",
    "tactics": "Mandatory 1-on-1 duel for Barret. Equip Barret with a Long Range gun-arm in the Back Row, Restore, Enemy Skill (Beta/Matra Magic), or Summons, and keep HP topped off above 400."
  },
  {
    "id": "enemy-turks-reno-gongaga",
    "name": "Turks:Reno (Gongaga)",
    "disc": "disc-1",
    "region": "Gongaga",
    "category": "boss",
    "locations": [
      "Gongaga Jungle (entering from World Map)"
    ],
    "level": 22,
    "hp": "2,000",
    "mp": "80",
    "exp": 680,
    "ap": 64,
    "gil": 1500,
    "drop": "Fairy Tale (100%)",
    "recovery": "revisitable",
    "tactics": "Fought alongside Rude in Gongaga’s forest. If one Turk falls first the survivor flees without dropping their item—defeat BOTH simultaneously with an AoE (Aqualung/Beta) to earn both Fairy Tale and X-Potion (or focus Reno first for Fairy Tale)."
  },
  {
    "id": "enemy-turks-rude-gongaga",
    "name": "Turks:Rude (Gongaga)",
    "disc": "disc-1",
    "region": "Gongaga",
    "category": "boss",
    "locations": [
      "Gongaga Jungle (entering from World Map)"
    ],
    "level": 22,
    "hp": "2,000",
    "mp": "135",
    "exp": 680,
    "ap": 64,
    "gil": 1500,
    "drop": "X-Potion (100%)",
    "recovery": "revisitable",
    "tactics": "Fought alongside Reno in Gongaga (and avoids attacking Tifa!). Defeat both Turks simultaneously with AoE attacks to claim both X-Potion and Reno’s Fairy Tale."
  },
  {
    "id": "enemy-gi-nattak",
    "name": "Gi Nattak",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "boss",
    "locations": [
      "Cave of the Gi — Final Chamber"
    ],
    "level": 29,
    "hp": "5,500",
    "mp": "200",
    "exp": 1400,
    "ap": 150,
    "gil": 3000,
    "weaknesses": "Restorative (Undead), Holy",
    "resistances": "Nullifies Earth, Water and Gravity",
    "drop": "Wizer Staff (100%)",
    "recovery": "automatic",
    "missableNote": "Cave of the Gi seals permanently after this battle—confirm you collected Added Effect Materia before crossing the boss door!",
    "tactics": "Use an X-Potion on Gi Nattak for a guaranteed one-hit win. A Phoenix Down only has a 25% (1/4) chance. Ignore the two Soul Fires; they vanish when Gi Nattak falls."
  },
  {
    "id": "enemy-lost-number",
    "name": "Lost Number",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "boss",
    "locations": [
      "Nibelheim — Shinra Mansion 2F Safe (R36, L10, R59, R97)"
    ],
    "level": 35,
    "hp": "7,000",
    "mp": "300",
    "exp": 2000,
    "ap": 80,
    "gil": 2000,
    "drop": "Cosmo Memory (100%) + Basement Key + Odin Materia",
    "recovery": "revisitable",
    "tactics": "At 50% HP it transforms based on the last hit: magic triggers its far safer RED Magical form (Bolt2/Quake2/Bio2), whereas physicals trigger its lethal PURPLE Physical form (Lost Blow ~2,500 dmg!). Trigger the Red form with magic, then finish with physicals/Limits under Big Guard + Slow/Bio/Cross-Slash."
  },
  {
    "id": "enemy-materia-keeper",
    "name": "Materia Keeper",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "boss",
    "locations": [
      "Mt. Nibel — Pipe Junction"
    ],
    "level": 38,
    "hp": "8,400",
    "mp": "300",
    "exp": 3000,
    "ap": 200,
    "gil": 2400,
    "resistances": "Absorbs Fire",
    "drop": "Jem Ring (100%)",
    "enemySkills": [
      "Trine"
    ],
    "recovery": "permanent-missable",
    "missableNote": "Earliest of ONLY 3 sources for missable Enemy Skill Trine! Equip all held Enemy Skill Materia before fighting.",
    "tactics": "Keep Big Guard up and stall with Bio/Slow until Materia Keeper casts Trine (20 MP AoE Lightning), then burst it down with Aqualung, Limits, and non-Fire Summons. Grab Counter Attack Materia right behind it."
  },
  {
    "id": "enemy-palmer",
    "name": "Palmer",
    "disc": "disc-1",
    "region": "Rocket Town",
    "category": "boss",
    "locations": [
      "Rocket Town — Backyard (Tiny Bronco)"
    ],
    "level": 38,
    "hp": "6,000",
    "mp": "240",
    "exp": 1800,
    "ap": 98,
    "gil": 5000,
    "drop": "Edincoat (100%)",
    "recovery": "automatic",
    "tactics": "Fires Mako Gun (Fire, Ice, or Lightning). Keep Big Guard active and overwhelm him with Beta, Aqualung, Trine, and Limit Breaks for an early 7-slot Edincoat armor."
  },
  {
    "id": "enemy-rapps",
    "name": "Rapps",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "boss",
    "locations": [
      "Wutai — Da-Chao Mountain Statue (Materia Theft Sidequest)"
    ],
    "level": 39,
    "hp": "6,000",
    "mp": "300",
    "exp": 3200,
    "ap": 33,
    "gil": 20000,
    "drop": "Peace Ring (100%)",
    "recovery": "permanent-missable",
    "missableNote": "Wutai Materia Theft sidequest MUST be completed before parachuting into Midgar on Disc 2 (gates MP Absorb Materia & Flyer #6!).",
    "tactics": "Fought with ZERO Materia equipped! Stock up on X-Potions, Hi-Potions, Phoenix Downs, and attack items (Swift Bolt / Fire Veil / Right Arm) in Wutai beforehand; Aero3 hits hard (~1,000+ HP), so heal after every cast and unleash Limits."
  },
  {
    "id": "enemy-gorkii",
    "name": "Gorkii",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "boss",
    "locations": [
      "Wutai — 5-Floor Pagoda (1F · Yuffie Solo)"
    ],
    "level": 30,
    "hp": "3,000",
    "mp": "150",
    "exp": 1500,
    "ap": 50,
    "gil": 0,
    "weaknesses": "Wind (200%)",
    "resistances": "Immune Earth · Absorbs Gravity",
    "drop": "X-Potion (100%)",
    "recovery": "revisitable",
    "tactics": "Pagoda 1F solo match for Yuffie. Casts Barrier/Reflect/Regen and Demi2—keep Yuffie in Back Row with Big Guard and burn him down with physicals or Aqualung/Beta."
  },
  {
    "id": "enemy-shake",
    "name": "Shake",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "boss",
    "locations": [
      "Wutai — 5-Floor Pagoda (2F · Yuffie Solo)"
    ],
    "level": 32,
    "hp": "4,000",
    "mp": "180",
    "exp": 2200,
    "ap": 50,
    "gil": 0,
    "drop": "Turbo Ether (100%)",
    "recovery": "revisitable",
    "tactics": "Pagoda 2F solo match. Uses Rage Bomber physical attacks—Back Row + Big Guard + Counter Attack / White Wind makes Shake trivial."
  },
  {
    "id": "enemy-chekhov",
    "name": "Chekhov",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "boss",
    "locations": [
      "Wutai — 5-Floor Pagoda (3F · Yuffie Solo)"
    ],
    "level": 34,
    "hp": "5,000",
    "mp": "210",
    "exp": 2900,
    "ap": 50,
    "gil": 0,
    "drop": "Ice Ring (100%)",
    "recovery": "revisitable",
    "tactics": "Pagoda 3F solo match. Uses Stare Down (Paralysis!)—EQUIP JEM RING OR RIBBON on Yuffie so Stare Down cannot stunlock you, then counter with Beta/Trine."
  },
  {
    "id": "enemy-staniv",
    "name": "Staniv",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "boss",
    "locations": [
      "Wutai — 5-Floor Pagoda (4F · Yuffie Solo)"
    ],
    "level": 36,
    "hp": "6,000",
    "mp": "240",
    "exp": 3600,
    "ap": 50,
    "gil": 0,
    "drop": "Elixir (100%)",
    "recovery": "revisitable",
    "tactics": "Pagoda 4F solo match. Heavy physical Iron Attack and War Cry (Mini)—wear White Cape or Ribbon, keep Big Guard active, and burst with Trine/Limits."
  },
  {
    "id": "enemy-godo",
    "name": "Godo",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "boss",
    "locations": [
      "Wutai — 5-Floor Pagoda (5F Top · Yuffie Solo)"
    ],
    "level": 41,
    "hp": "10,000",
    "mp": "1,000",
    "exp": 5000,
    "ap": 60,
    "gil": 40000,
    "drop": "All Creation (100%) + Leviathan Materia",
    "enemySkills": [
      "Trine"
    ],
    "recovery": "permanent-missable",
    "missableNote": "HOLD OFF until Disc 2 after collecting Enemy Skill #4 at Chocobo Sage’s House! Godo is the ONLY way to teach missable Trine to Enemy Skill Materia Copy #4.",
    "tactics": "Equip Ribbon (blocks Bio2/Confu/Sleep) and Enemy Skill #4 on Yuffie. Wait for Godo to cast Trine, drain his MP with Magic Hammer (or poison him with Bio2) to stop Cure2 spam, then finish with Limits/Summons for All Creation & Leviathan!"
  },
  {
    "id": "enemy-red-dragon",
    "name": "Red Dragon",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "boss",
    "locations": [
      "Temple of the Ancients — Mural Chamber"
    ],
    "level": 39,
    "hp": "6,800",
    "mp": "300",
    "exp": 3500,
    "ap": 200,
    "gil": 1000,
    "resistances": "Absorbs Fire · Immune Gravity",
    "drop": "Dragon Armlet (100%)",
    "recovery": "automatic",
    "missableNote": "PERMANENTLY MISSABLE Bahamut Materia appears right behind Red Dragon—pick it up before touching the mural!",
    "tactics": "Link Elemental + Fire or wear Fire Ring to trivialize Red Dragon Breath, keep Big Guard up, and hammer it with Aqualung, Trine, and Limits."
  },
  {
    "id": "enemy-demons-gate",
    "name": "Demons Gate",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "boss",
    "locations": [
      "Temple of the Ancients — Exit Corridor"
    ],
    "level": 45,
    "hp": "10,000",
    "mp": "400",
    "exp": 3800,
    "ap": 220,
    "gil": 4000,
    "resistances": "Halves Earth · Immune Poison, Gravity",
    "drop": "Gigas Armlet (100%)",
    "recovery": "automatic",
    "missableNote": "Swap Aeris to a replaceable weapon and armor (accessory and Materia return automatically). Verify Morph, Luck Plus, Bahamut, Ribbon and Princess Guard before exiting the Temple.",
    "tactics": "One of Disc 1’s hardest walls—hits the whole party with Demon Rush and Rock Drop. Place everyone in the Back Row under Sadness, open with Big Guard + Slow (vulnerable to Slow!), and unload Bahamut, Limits, and White Wind."
  },
  {
    "id": "enemy-jenova-life",
    "name": "Jenova·LIFE",
    "disc": "disc-1",
    "region": "Corel Valley & Forgotten Capital",
    "category": "boss",
    "locations": [
      "Forgotten Capital — Underground Altar (Disc 1 Climax)"
    ],
    "level": 50,
    "hp": "10,000",
    "mp": "300",
    "exp": 4000,
    "ap": 350,
    "gil": 1500,
    "weaknesses": "Earth (200%)",
    "resistances": "Absorbs Water",
    "drop": "Wizard Bracelet (100%)",
    "enemySkills": [
      "Aqualung"
    ],
    "recovery": "automatic",
    "tactics": "Every single one of its attacks (Blue Light, Blue Flame, Aqualung) is Water-elemental! Equip Water Ring (found in Corel Valley) or Elemental + Leviathan in armor to become completely invincible, then smash it with Quake2, Titan, and Bahamut."
  },
  {
    "id": "enemy-snow",
    "name": "Snow",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "boss",
    "locations": [
      "Great Glacier — Eastern Ice Cave (after touching Hot Spring)"
    ],
    "level": 32,
    "hp": "4,000",
    "mp": "160",
    "exp": 500,
    "ap": 42,
    "gil": 700,
    "weaknesses": "Fire (200%)",
    "resistances": "Absorbs Ice",
    "steal": "Circlet (~14.1% (9/64) at 10 levels above Snow)",
    "drop": "Ice Crystal (14.06% — disabled if you Steal Circlet!)",
    "recovery": "revisitable",
    "tactics": "Touch the Great Glacier Hot Spring first (and do not pass out!), then confront Snow in the eastern cave for Alexander. Wear Ribbon/Peace Ring against her Fascination (100% Confuse) counter! STEAL Circlet (+30 Mag/Spr) FIRST (which cancels her 14.06% Ice Crystal drop), then finish with L4 Suicide + Fire3 / Beta / Ifrit."
  },
  {
    "id": "enemy-schizo",
    "name": "Schizo (Right & Left Head)",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "boss",
    "locations": [
      "Gaea’s Cliff — Summit Cavern"
    ],
    "level": 43,
    "hp": "18,000 (Right Head) / 18,000 (Left Head)",
    "mp": "350 each",
    "exp": 4400,
    "ap": 240,
    "gil": 3000,
    "resistances": "Right Head absorbs Fire · Left Head absorbs Ice (neither head has an elemental weakness!)",
    "steal": "Protect Ring (Right Head; ~14.1% (9/64) at 10 levels above it)",
    "drop": "Dragon Fang (100%)",
    "recovery": "permanent-missable",
    "missableNote": "Gaea’s Cliff is one-time only—steal Protect Ring from the Right Head (Mover in Northern Cave can also Morph Protect Ring later).",
    "tactics": "Press Select for the help bar to tell Right vs. Left head! Equip Fire/Ice/Lightning protection, cast Big Guard, and STEAL Protect Ring from the Right Head (casting Magic Hammer 4× per head drains all 350 MP and halts Breath/Tremor, though 0-MP Final Attack Breath still fires on death!). Tremor (Earth) counters every 5th/6th hit, while each head’s DEATH counter is Final Attack Breath (~1,350–1,400 Lightning AoE)—heal before finishing each head!"
  },
  {
    "id": "enemy-jenova-death",
    "name": "Jenova·DEATH",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "boss",
    "locations": [
      "Whirlwind Maze — Crater Core"
    ],
    "level": 55,
    "hp": "25,000",
    "mp": "800",
    "exp": 6000,
    "ap": 400,
    "gil": 5000,
    "resistances": "Nullifies Gravity (immune to Poison status; does NOT absorb Fire or nullify Earth!)",
    "drop": "Reflect Ring (100%)",
    "recovery": "automatic",
    "missableNote": "Farm Earth Mallet and collect Neo Bahamut before the fight. Collect MP Turbo and the Poison Ring after the fight before crossing the last wind barrier.",
    "tactics": "Red Light and Tropic Wind are Fire-based (plus Silence)—equip Fire Ring, Fire Armlet, or Elemental + Fire in armor to render her nearly harmless, then sweep with Slow, Neo Bahamut, Magic Breath, Kujata, or Limit Breaks."
  },
  {
    "id": "enemy-eagle-gun",
    "name": "Eagle Gun",
    "disc": "disc-2",
    "region": "Corel & Mt. Corel",
    "category": "boss",
    "locations": [
      "Corel Runaway Coal Train — Car 4 (Huge Materia #1)"
    ],
    "level": 46,
    "hp": "17,000",
    "mp": "50",
    "exp": 2000,
    "ap": 90,
    "gil": 3800,
    "weaknesses": "Lightning (200%)",
    "steal": "Warrior Bangle (~41% at Lv.46; 100% w/ Sneak Glove — PERMANENTLY MISSABLE!)",
    "drop": "X-Potion (100%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE ARMOR STEAL: Steal Warrior Bangle (+96 DEF) on Car 4 during the 10-minute Corel Coal Train countdown (Eagle Gun never appears again!).",
    "tactics": "Equip Steal before the chase and retry until Warrior Bangle is secured. Then use Bolt3 or Magic Breath; the train timer keeps running while animations play, so skip slow summons. Stealing prevents the drop.",
  },
  {
    "id": "enemy-cmd-grand-horn",
    "name": "CMD. Grand Horn",
    "disc": "disc-2",
    "region": "Mythril Mine & Junon",
    "category": "boss",
    "locations": [
      "Fort Condor — Shack Defense (Mandatory Huge Materia #2, Lv.37)"
    ],
    "level": 37,
    "hp": "8,000 (Lv.37 Mandatory) / 4,000 (Lv.25) / 1,600 (Lv.19)",
    "mp": "100",
    "exp": 2400,
    "ap": 200,
    "gil": 6000,
    "drop": "Imperial Guard (100% on Mandatory Disc 2 battle!)",
    "recovery": "permanent-missable",
    "missableNote": "During the final Fort Condor battle, let the enemy reach the shack to fight Lv. 37 CMD. Grand Horn. It drops Imperial Guard, one of two regular copies (you can get a third by splitting up in Northern Cave). Collect Phoenix outside and talk to the old man for the Huge Materia after winning.",
    "tactics": "Intentionally skip placing tower-defense units on the mandatory Disc 2 battle to trigger this quick 8,000 HP fight. Blast it with Bahamut/Neo Bahamut/Limits, then step outside to collect Phoenix Materia!"
  },
  {
    "id": "enemy-carry-armor",
    "name": "Carry Armor",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "boss",
    "locations": [
      "Junon Underwater Reactor — Submarine Dock"
    ],
    "level": 45,
    "hp": "24,000 (Body) / 10,000 (Left Arm) / 10,000 (Right Arm)",
    "mp": "200",
    "exp": 2800,
    "ap": 240,
    "gil": 4000,
    "weaknesses": "Lightning (200%)",
    "drop": "God's Hand (100%)",
    "recovery": "automatic",
    "missableNote": "Grab Cloud’s Yoshiyuki in Rocket Town BEFORE this fight! After victory, loot Scimitar (Triple AP), Battle Trumpet, and Leviathan Scales on the dock before boarding the submarine!",
    "tactics": "Dangerous Disc 2 boss—opens with Lapis Laser (AoE ~1,500+ dmg) and grabs allies with Arm Grab. Open with Big Guard and focus Bolt3 + All, Trine, and Ramuh/Bahamut to destroy both Arms quickly before it traps two allies."
  },
  {
    "id": "enemy-turks-reno-gelnika",
    "name": "Turks:Reno (Sunken Gelnika)",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "boss",
    "locations": [
      "Sunken Gelnika — Connecting Corridor (BEFORE Disc 2 Midgar Raid!)"
    ],
    "level": 42,
    "hp": "15,000",
    "mp": "230",
    "exp": 2700,
    "ap": 250,
    "gil": 4000,
    "steal": "Touph Ring (~14.1% (9/64) at 10 levels above Reno; first of 2 copies)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE STEAL: Visit Sunken Gelnika BEFORE parachuting into Midgar on Disc 2, or Reno & Rude vanish from Gelnika and Touph Ring #1 is lost forever!",
    "tactics": "Wear Ribbon against Neo Turk Light (100% Confuse) and steal Touph Ring (+50 Vit, +50 Spr) from Reno and Ziedrich from Rude. Both are vulnerable to Stop/Slow, and unlike Gongaga/Midgar, defeating one here does NOT make the other flee."
  },
  {
    "id": "enemy-turks-rude-gelnika",
    "name": "Turks:Rude (Sunken Gelnika)",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "boss",
    "locations": [
      "Sunken Gelnika — Connecting Corridor (BEFORE Disc 2 Midgar Raid!)"
    ],
    "level": 49,
    "hp": "20,000",
    "mp": "280",
    "exp": 5500,
    "ap": 360,
    "gil": 5000,
    "steal": "Ziedrich (~14.1% (9/64) at 10 levels above Rude; first of 3 copies)",
    "drop": "Elixir (100% if not stolen)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE STEAL: Must dive to Sunken Gelnika BEFORE Disc 2 Midgar Raid to steal Ziedrich #1 (+100 DEF, +98 MDEF, halves all elements!).",
    "tactics": "Fought alongside Reno (and still avoids attacking Tifa!). Steal Ziedrich from Rude and Touph Ring from Reno; both stay in battle even if one falls first."
  },
  {
    "id": "enemy-turks-rude-rocket",
    "name": "Turks:Rude (Rocket Town)",
    "disc": "disc-2",
    "region": "Rocket Town",
    "category": "boss",
    "locations": [
      "Rocket Town — Shinra No. 26 Launchpad (Huge Materia #4)"
    ],
    "level": 42,
    "hp": "9,000",
    "mp": "240",
    "exp": 3400,
    "ap": 300,
    "gil": 5000,
    "steal": "Ziedrich (100% — Copy #2 of 3 max!)",
    "drop": "Elixir (100%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE STEAL: Steal Ziedrich #2 from Rude before finishing this mandatory Rocket Town Huge Materia fight!",
    "tactics": "Accompanied by 2× Attack Squad (Senior Grunt is fought alone inside the rocket afterward). Equip Steal (and Sneak Glove if owned), grab Ziedrich #2 on Turn 1, then enter passcode Circle, Square, X, X (PlayStation) / B, X, A, A (Xbox & Switch) / A, X, B, B (Mobile) — i.e., [OK], [Switch], [Cancel], [Cancel] on PC/remapped controls inside the rocket."
  },
  {
    "id": "enemy-diamond-weapon",
    "name": "Diamond Weapon",
    "disc": "disc-2",
    "region": "Midgar",
    "category": "boss",
    "locations": [
      "Midgar Coastal Shore (end of Disc 2)"
    ],
    "level": 62,
    "hp": "30,000",
    "mp": "30,000",
    "exp": 35000,
    "ap": 3500,
    "gil": 25000,
    "weaknesses": "Lightning (200% from Turn 1!)",
    "resistances": "Halves Fire · Nullifies Gravity · Immune to normal Physicals until Countdown",
    "steal": "Rising Sun (100% — PERMANENTLY MISSABLE Yuffie Double-AP Shuriken!)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE WEAPON STEAL: This mandatory battle is the SOLE source of Yuffie’s Rising Sun! Steal it before dealing killing blows.",
    "tactics": "Unlocks Diamond Disintegrator. Weak to Lightning (200%) from Turn 1 even while normal physical hits do nothing. Wear double-AP gear (35,000 EXP and 3,500 AP), steal Rising Sun right away, keep Big Guard up, and attack with Bolt3, Trine, Bahamut ZERO, and Limit Breaks. After 2 or 3 summons or Limits, it starts a 3-turn countdown ending in Diamond Flash, which cuts current HP by 87.5% (7/8) and inflicts Silence (never lethal on its own)."
  },
  {
    "id": "enemy-turks-reno-midgar",
    "name": "Turks:Reno (Midgar Raid)",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "boss",
    "locations": [
      "Midgar — Sector 8 Winding Tunnel (choose \"Fight\"!)"
    ],
    "level": 48,
    "hp": "25,000",
    "mp": "230",
    "exp": 6000,
    "ap": 450,
    "gil": 5000,
    "steal": "Touph Ring (100% — Copy #2 of 2 max!)",
    "drop": "Elixir (100%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE STEAL: Choose to FIGHT the Turks in the Midgar tunnel (if you completed Wutai, do NOT skip the fight!) and steal Touph Ring #2 before dropping any Turk.",
    "tactics": "Fought alongside Rude & Elena. Steal ALL THREE limited treasures (Touph Ring from Reno, Ziedrich from Rude, Minerva Band from Elena) BEFORE knocking any single Turk out (if one falls, all three flee!)."
  },
  {
    "id": "enemy-turks-rude-midgar",
    "name": "Turks:Rude (Midgar Raid)",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "boss",
    "locations": [
      "Midgar — Sector 8 Winding Tunnel (choose \"Fight\"!)"
    ],
    "level": 49,
    "hp": "28,000",
    "mp": "250",
    "exp": 6400,
    "ap": 500,
    "gil": 5000,
    "steal": "Ziedrich (100% — Copy #3 of 3 max!)",
    "drop": "Elixir (100%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE STEAL: Third and final Ziedrich armor in FFVII—steal from Rude before defeating any of the three Turks!",
    "tactics": "Wear Ribbon to ignore Elena’s Confusion grenades while stealing Ziedrich, Touph Ring, and Minerva Band, then finish with Bahamut ZERO or 4×-Cut."
  },
  {
    "id": "enemy-turks-elena-midgar",
    "name": "Turks:Elena (Midgar Raid)",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "boss",
    "locations": [
      "Midgar — Sector 8 Winding Tunnel (choose \"Fight\"!)"
    ],
    "level": 50,
    "hp": "30,000",
    "mp": "100",
    "exp": 6800,
    "ap": 550,
    "gil": 5000,
    "resistances": "Absorbs Ice",
    "steal": "Minerva Band (100% — Copy #2 of 2 max!)",
    "drop": "Elixir (100%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE STEAL: Sole stealable Minerva Band (only other copy is in Ancient Forest)—steal before any Turk flees!",
    "tactics": "Throws Confusion-inducing grenades and Ice attacks. Equip Ribbon, steal Minerva Band alongside Reno & Rude’s gear, then drop any Turk to end the battle."
  },
  {
    "id": "enemy-proud-clod",
    "name": "Proud Clod",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "boss",
    "locations": [
      "Midgar — Sector 8 Cannon Platform"
    ],
    "level": 53,
    "hp": "60,000 (Body) / 20,000 (Jamar Armor)",
    "mp": "320",
    "exp": 7000,
    "ap": 1000,
    "gil": 10000,
    "drop": "Ragnarok (100%)",
    "recovery": "automatic",
    "missableNote": "BEFORE ascending past Proud Clod to Hojo, put BARRET IN YOUR ACTIVE PARTY so the Missing Score Ultimate Weapon chest spawns on the Sister Ray stairs!",
    "tactics": "Destroying Jamar Armor (20,000 HP) disables Proud Clod’s Materia-jammer (sets Reflect, NOT Materia seal—DeSpell before magical healing!) and awards +8,000 EXP / +1,500 AP / +10,000 Gil extra! Keep Big Guard active, watch for Beam Cannon when it kneels, and unleash Bahamut ZERO, 4×-Cut, and Limits for Cloud’s Ragnarok sword!"
  },
  {
    "id": "enemy-hojo",
    "name": "Hojo",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "boss",
    "locations": [
      "Midgar — Sister Ray Control Platform (Phase 1)"
    ],
    "level": 50,
    "hp": "13,000",
    "mp": "250",
    "exp": 0,
    "ap": 0,
    "gil": 0,
    "recovery": "automatic",
    "missableNote": "FINAL MIDGAR RAID CUTOFF: Confirm Missing Score (w/ Barret!), HP Shout (64F), W-Item (Train Tunnels south), Mystile, Aegis Armlet, Behemoth Horn, Grow Lance, Pile Banger (“Pile Bunker” chest), Master Fist, Max Ray, and Starlight Phone before fighting Hojo!",
    "tactics": "Phase 1 of 3 back-to-back fights. Equip Ribbons across the party! Ignore his Bad Rap Sample and Poodler Sample capsules and burn straight through Hojo’s 13,000 HP."
  },
  {
    "id": "enemy-helletic-hojo",
    "name": "Helletic Hojo",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "boss",
    "locations": [
      "Midgar — Sister Ray Control Platform (Phase 2)"
    ],
    "level": 55,
    "hp": "26,000 (Body) / 24,000 (Left Arm) / 5,000 (Right Arm)",
    "mp": "100",
    "exp": 0,
    "ap": 0,
    "gil": 0,
    "recovery": "automatic",
    "tactics": "Phase 2. Left Arm (24,000 HP) inflicts Sleep/Confuse/Poison while the fragile Right Arm (5,000 HP) enables his heavy Pile Banger physical attack—break the 5,000 HP Right Arm first (or wear Ribbons) and focus 4×-Cut/Limits directly on the main body."
  },
  {
    "id": "enemy-lifeform-hojo",
    "name": "Lifeform-HOJO N",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "boss",
    "locations": [
      "Midgar — Sister Ray Control Platform (Phase 3 · End of Disc 2)"
    ],
    "level": 55,
    "hp": "30,000",
    "mp": "100",
    "exp": 25000,
    "ap": 2500,
    "gil": 6000,
    "drop": "Power Source (100%)",
    "recovery": "automatic",
    "tactics": "Phase 3 finale of Disc 2. Counters magic with Silence (vulnerable to Stop!), and each of the 4 hits in Combo (Poison/Darkness/Sleep) rolls Counter Attack Materia independently! With Ribbons + Big Guard + Counter Attack, shred his 30,000 HP with 4×-Cut, Bahamut ZERO, or Limits."
  },
  {
    "id": "enemy-final-phase-1",
    "name": "Jenova·SYNTHESIS",
    "spoilerSafeName": "Crater Core Guardian (Phase 1)",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "boss",
    "locations": [
      "Planet Core — Final Descent (Phase 1)"
    ],
    "level": 61,
    "hp": "60,000 (Body) + 10,000 / 8,000 (Tentacles)",
    "mp": "600",
    "exp": 0,
    "ap": 0,
    "gil": 0,
    "recovery": "automatic",
    "tactics": "Phase 1 of the Planet Core finale. Starts a 5-turn countdown to Ultima once damaged—burst it cleanly with 4×-Cut, Bahamut ZERO, or Knights of the Round before Ultima fires (note: casting Knights of the Round here boosts the next phases’ HP scaling).",
    "spoilerSafeTactics": "Phase 1 of the Planet Core finale. Maintain Big Guard and burst it down quickly with 4×-Cut, Bahamut ZERO, or Lv.4 Limits (note: casting Knights of the Round here boosts the next phases’ HP scaling)."
  },
  {
    "id": "enemy-final-phase-2",
    "name": "Bizarro·Sephiroth",
    "spoilerSafeName": "Crater Core Avatar (Phase 2)",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "boss",
    "locations": [
      "Planet Core — Final Descent (Phase 2)"
    ],
    "level": 61,
    "hp": "40,000 (body; +5,000 per Lv.99 hero excluding Aeris; +60,000 if Knights used in Phase 1)",
    "mp": "400",
    "exp": 0,
    "ap": 0,
    "gil": 0,
    "recovery": "automatic",
    "tactics": "Multi-part Phase 2 encounter (1–3 party squads depending on recruitment, Jenova turns ≤12, min Lv≥45, avg Lv≥68). The Core (~6,500 HP/turn heal) is INVULNERABLE until Right Magic & Left Magic are destroyed, whereas the Main Body is ALWAYS targetable! Wear Ribbons and burst the Main Body directly with 4×-Cut, Bahamut ZERO, or Knights of the Round.",
    "spoilerSafeTactics": "Multi-part Phase 2 encounter (1–3 party squads depending on your run). The healing Core is INVULNERABLE until both Magic sides fall, whereas the Main Body is ALWAYS targetable—equip Ribbons and burst the Main Body directly!"
  },
  {
    "id": "enemy-final-phase-3",
    "name": "Safer·Sephiroth",
    "spoilerSafeName": "Final Boss (Planet Core)",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "boss",
    "locations": [
      "Planet Core — Final Confrontation (Phase 3)"
    ],
    "level": 87,
    "hp": "80,000 base (+30,000 per Lv.99 hero excluding Aeris; +80,000 if Knights used in Phase 1)",
    "mp": "680",
    "exp": 0,
    "ap": 0,
    "gil": 0,
    "resistances": "Nullifies Earth and Gravity; immune to Poison status",
    "enemySkills": [
      "Shadow Flare"
    ],
    "recovery": "automatic",
    "tactics": "Win this battle for A Feat of Meteoric Proportions. Remove the opening Wall with DeBarrier, DeSpell, or Holy Torch, then cast Slow. On turns 4 through 8, use ranged attacks, Magic, Summons, or Limit Breaks while the boss is out of melee range. Ribbon blocks Pale Horse (Sadness, Frog, Small). Also brace for Shadow Flare, DeSpell, Break, Heartless Angel, and Super Nova, which cuts current HP by 93.75% (15/16) with Confuse, Silence, and Slow, but cannot KO you on its own. The boss gains 30,000 HP per Lv. 99 party member except Aeris, and another 80,000 if you used Knights of the Round in Phase 1.",
    "spoilerSafeTactics": "Final confrontation of FFVII (unlocks A Feat of Meteoric Proportions). Always opens with a defensive barrier (dispel and cast Slow!), ascends out of melee range mid-cycle (use Long Range/Magic/Summons/Limits), and cycles heavy ailments + percentage-HP attacks. Equip Ribbons on all 3 allies, keep Megalixirs/White Wind ready, and finish with Lv.4 Limits, 4×-Cut, or Knights of the Round."
  },
  {
    "id": "enemy-ultimate-weapon",
    "name": "Ultimate Weapon",
    "disc": "disc-2",
    "region": "The Weapons · World Map",
    "category": "superboss",
    "locations": [
      "Mideel (1st mandatory battle — STEAL Curse Ring!)",
      "Crater east of Junon (after Diamond Weapon)",
      "Aerial Highwind chases (Mideel, Mt. Nibel, North Corel, Gongaga, Fort Condor, Midgar, North Crater)",
      "Skies above Cosmo Canyon (Final Battle — drops Ultima Weapon & unlocks Ancient Forest path)"
    ],
    "level": 61,
    "hp": "100,000 (persists across all encounters)",
    "mp": "400",
    "exp": 35000,
    "ap": 3500,
    "gil": 25000,
    "resistances": "Immune Earth, Gravity, Poison",
    "steal": "Curse Ring (Mideel 1st battle ONLY — MISSABLE!) · Reflect Ring (ground stops) · Circlet (aerial chases)",
    "drop": "Ultima Weapon (100% — Cloud’s Ultimate Weapon!)",
    "enemySkills": [
      "Shadow Flare"
    ],
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE CURSE RING #2: Steal Curse Ring during the mandatory Disc 2 Mideel battle (ONLY chance!). On the final Cosmo Canyon kill, equip Enemy Skill Materia on the attacker to absorb its parting Shadow Flare counter.",
    "tactics": "HP carries over across every chase! (1) In Mideel, STEAL Curse Ring immediately before it flees. (2) After Diamond Weapon, ram it over Junon’s crater with the Highwind and pursue it across random world-map stops (stealing Reflect Ring on ground / Circlet in air) until HP drops under 20,000. (3) Follow it to Cosmo Canyon for the final showdown—it casts Shadow Flare on whoever lands the killing blow, drops Cloud’s Ultima Weapon, and blasts open the crater path to the Ancient Forest."
  },
  {
    "id": "enemy-ruby-weapon",
    "name": "Ruby Weapon",
    "disc": "disc-3",
    "region": "The Weapons · Gold Saucer Desert",
    "category": "superboss",
    "locations": [
      "Gold Saucer Desert (spawns after defeating Ultimate Weapon + 1 random battle)"
    ],
    "level": 59,
    "hp": "800,000 (Body) / 40,000 (Ruby’s Tentacles)",
    "mp": "2,560",
    "exp": 45000,
    "ap": 50000,
    "gil": 30000,
    "resistances": "Absorbs Fire, Ice, Lightning, Earth · Immune Gravity, Water · Massive 480 DEF / 500 MDEF",
    "drop": "Desert Rose (100% — trade to Kalm Traveler for a Gold Chocobo!)",
    "enemySkills": [
      "Shadow Flare"
    ],
    "recovery": "revisitable",
    "tactics": "Ruby Weapon starts invulnerable and can remove party members from the fight with Whirlsand. Start with two party members knocked out so Ruby plants both tentacles at once without using Whirlsand. Then revive your allies or fight with one character. Keep Ruby paralyzed with Dazers (steal them from Boundfat) or use W-Summon to cast Hades and Knights of the Round, then repeat with Mime. It cannot counter with Ultima while paralyzed. Wear Ribbon and link Final Attack with Phoenix for backup. Defeating Ruby earns Ruby Render and a Desert Rose you can trade for a Gold Chocobo in Kalm."
  },
  {
    "id": "enemy-emerald-weapon",
    "name": "Emerald Weapon",
    "disc": "disc-3",
    "region": "The Weapons · Ocean Floor",
    "category": "superboss",
    "locations": [
      "Ocean Floor (patrols underwater via Shinra Submarine)"
    ],
    "level": 99,
    "hp": "1,000,000 (Body) / 25,000 each (4× Eyes)",
    "mp": "100",
    "exp": 50000,
    "ap": 50000,
    "gil": 50000,
    "weaknesses": "Lightning (200%)",
    "resistances": "Absorbs Ice, Water · Immune Earth · Halves Gravity",
    "drop": "Earth Harp (100% — trade to Kalm Traveler for Master Magic, Master Command & Master Summon!)",
    "recovery": "revisitable",
    "tactics": "Unlocks Emerald Eviscerator (and Transcendent Convoker via Earth Harp → Master Summon!). (1) TIMER REMOVAL: Morph Ghost Ship in Junon Underwater Tunnel → Guide Book → Kalm Traveler for Underwater Materia to erase the 20:00 timer. (2) AIRE TAM STORM: Deals 1,111 × equipped Materia count (9+ Materia = 9,999 instant KO)—cap Materia at 7–8 per hero OR use Final Attack=Phoenix! (3) ALL LUCKY 7s TRICK: Enter at 9,999 HP with EXACTLY 2 Materia equipped → Aire Tam Storm deals 2,222 → leaves 7,777 HP → triggers 64 automatic 7,777 hits (497,728 damage)! (4) Standard Melt: W-Summon Knights of the Round (=MP Absorb / HP Absorb) + Mime, or W-Magic + Quadra Magic=Gravity (Demi3 × 8 = 79,992/turn) + Omnislash/Highwind."
  },
  {
    "id": "enemy-mp",
    "name": "MP",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Sector 1 (Outside Reactor)",
      "Reactor #1 - Connecting Walkway"
    ],
    "level": 2,
    "hp": "30",
    "mp": "0",
    "exp": 16,
    "ap": 2,
    "gil": 10,
    "steal": "Grenade (12.7%)",
    "morph": "Potion",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-guard-hound",
    "name": "Guard Hound",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Sector 1 (Outside Reactor)",
      "Midgar - Train Graveyard North (Before Aps)"
    ],
    "level": 3,
    "hp": "42",
    "mp": "0",
    "exp": 20,
    "ap": 2,
    "gil": 12,
    "steal": "Potion (50.8%)",
    "morph": "Potion",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-mono-drive",
    "name": "Mono Drive",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Train Graveyard North (Before Aps)",
      "Reactor #1 - Connecting Walkway",
      "Reactor #1 - Main Staircase",
      "Reactor #1 - Upper Piping"
    ],
    "level": 2,
    "hp": "28",
    "mp": "28",
    "exp": 18,
    "ap": 3,
    "gil": 8,
    "weaknesses": "Wind",
    "resistances": "Immune Earth",
    "morph": "Ether",
    "drop": "Potion (12.7%), Ether (3.2%)"
  },
  {
    "id": "enemy-grunt",
    "name": "Grunt",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Reactor #1 - Entrance",
      "Reactor #1 - Lower Piping",
      "Reactor #1 - Main Staircase",
      "Reactor #1 - Upper Piping"
    ],
    "level": 7,
    "hp": "40",
    "mp": "0",
    "exp": 22,
    "ap": 2,
    "gil": 15,
    "steal": "Grenade (12.7%)",
    "morph": "Potion",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-sweeper",
    "name": "Sweeper",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Train Graveyard North (Before Aps)",
      "Reactor #1 - Lower Piping"
    ],
    "level": 8,
    "hp": "140",
    "mp": "0",
    "exp": 27,
    "ap": 3,
    "gil": 30,
    "weaknesses": "Lightning",
    "morph": "Potion"
  },
  {
    "id": "enemy-1st-ray",
    "name": "1st Ray",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Reactor #1 - Entrance",
      "Reactor #1 - Main Staircase"
    ],
    "level": 4,
    "hp": "18",
    "mp": "0",
    "exp": 12,
    "ap": 1,
    "gil": 5,
    "weaknesses": "Lightning",
    "morph": "Potion"
  },
  {
    "id": "enemy-smogger",
    "name": "Smogger",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Reactor #5 - Reactor Valve",
      "Reactor #5 - Upper Piping"
    ],
    "level": 8,
    "hp": "90",
    "mp": "0",
    "exp": 32,
    "ap": 3,
    "gil": 60,
    "resistances": "Absorbs Poison",
    "steal": "Smoke Bomb (12.7%)",
    "morph": "Hi-Potion",
    "drop": "Deadly Waste (12.7%)"
  },
  {
    "id": "enemy-special-combatant",
    "name": "Special Combatant",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Reactor #5 - Entrance",
      "Reactor #5 - Upper Piping"
    ],
    "level": 9,
    "hp": "60",
    "mp": "0",
    "exp": 28,
    "ap": 3,
    "gil": 40,
    "steal": "Eye drop (50.8%)",
    "morph": "Hi-Potion",
    "drop": "Antidote (12.7%), Grenade (3.2%)"
  },
  {
    "id": "enemy-grashtrike",
    "name": "Grashtrike",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Lower Sector 4 Plate - Corridors",
      "Midgar - Sector 4 Train Tunnel"
    ],
    "level": 8,
    "hp": "42",
    "mp": "0",
    "exp": 20,
    "ap": 2,
    "gil": 20,
    "steal": "Spider Web (50.8%)",
    "morph": "Spider Web",
    "drop": "Spider Web (3.2%)"
  },
  {
    "id": "enemy-rocket-launcher",
    "name": "Rocket Launcher",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Lower Sector 4 Plate - Lattice Walkways",
      "Midgar - Sector 4 Train Tunnel"
    ],
    "level": 5,
    "hp": "50",
    "mp": "0",
    "exp": 13,
    "ap": 3,
    "gil": 7,
    "weaknesses": "Lightning",
    "morph": "Potion"
  },
  {
    "id": "enemy-hedgehog-pie",
    "name": "Hedgehog Pie",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Sector 5 Slums",
      "Reactor #5 - Entrance"
    ],
    "level": 6,
    "hp": "40",
    "mp": "52",
    "exp": 20,
    "ap": 3,
    "gil": 25,
    "weaknesses": "Ice",
    "steal": "Ether (12.7%)",
    "morph": "Ether",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-whole-eater",
    "name": "Whole Eater",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Sector 5 Slums",
      "Midgar - Sector 6 Ruins"
    ],
    "level": 9,
    "hp": "72",
    "mp": "0",
    "exp": 24,
    "ap": 2,
    "gil": 70,
    "steal": "Potion (50.8%)",
    "morph": "Potion"
  },
  {
    "id": "enemy-hell-house",
    "name": "Hell House",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Sector 6 Ruins"
    ],
    "level": 11,
    "hp": "450",
    "mp": "0",
    "exp": 44,
    "ap": 6,
    "gil": 250,
    "morph": "Potion",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-vice",
    "name": "Vice",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Sector 5 Slums"
    ],
    "level": 7,
    "hp": "68",
    "mp": "0",
    "exp": 24,
    "ap": 3,
    "gil": 80,
    "steal": "Speed Drink (50.8%)",
    "morph": "Potion",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-sahagin",
    "name": "Sahagin",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar Sewers (below Don Corneo’s Mansion)"
    ],
    "level": 10,
    "hp": "150",
    "mp": "0",
    "exp": 30,
    "ap": 3,
    "gil": 89,
    "resistances": "Absorbs Water",
    "steal": "Hyper (12.7%)",
    "morph": "Potion",
    "drop": "Potion (12.7%), Hyper (3.2%)"
  },
  {
    "id": "enemy-ghost",
    "name": "Ghost",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Train Graveyard North (After Aps)",
      "Midgar - Train Graveyard South (After Aps)"
    ],
    "level": 10,
    "hp": "130",
    "mp": "80",
    "exp": 30,
    "ap": 3,
    "gil": 22,
    "weaknesses": "Fire, Restore / Phoenix Down (Undead)",
    "resistances": "Immune Earth, Water · Halves Ice",
    "steal": "Ghost Hand (50.8%)",
    "morph": "Ether",
    "drop": "Ghost Hand (3.2%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE STEAL: Midgar Train Graveyard is a one-time Disc 1 dungeon—steal Ghost Hand (50.8%) here (only backup is Gi Spector in Cave of the Gi).",
    "tactics": "Undead spirit weak to Fire and Restorative magic (Cure/Phoenix Down). Steal Ghost Hand before leaving Train Graveyard."
  },
  {
    "id": "enemy-deenglow",
    "name": "Deenglow",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Train Graveyard North (After Aps)",
      "Midgar - Train Graveyard South (After Aps)"
    ],
    "level": 10,
    "hp": "120",
    "mp": "72",
    "exp": 35,
    "ap": 4,
    "gil": 70,
    "weaknesses": "Wind",
    "resistances": "Absorbs Ice · Immune Earth, Gravity, Water · Halves Lightning",
    "steal": "Ether (50.8%)",
    "morph": "Phoenix Down",
    "drop": "Graviball (12.7%)",
    "recovery": "permanent-missable",
    "missableNote": "MISSABLE DROP: Train Graveyard is one-time only—farm Graviball (12.7% drop) here or obtain it from Shadow Maker during the Disc 2 Midgar Raid.",
    "tactics": "Casts Drain; eliminate quickly with Bolt/Fire after checking for Graviball drops."
  },
  {
    "id": "enemy-eligor",
    "name": "Eligor",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Train Graveyard North (After Aps)"
    ],
    "level": 12,
    "hp": "300",
    "mp": "67",
    "exp": 36,
    "ap": 4,
    "gil": 120,
    "resistances": "Halves Gravity",
    "steal": "Striking Staff (12.7%)",
    "morph": "Mute Mask",
    "drop": "Echo Screen (3.2%)",
    "recovery": "revisitable",
    "missableNote": "Train Graveyard is one-time only—rare encounter in north screen; early Steal opportunity for Aeris’s Striking Staff (buyable later in Junon).",
    "tactics": "Uses Sleepel and Silence; keep attacking with Cloud/Tifa while stealing Striking Staff."
  },
  {
    "id": "enemy-moth-slasher",
    "name": "Moth Slasher",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floor 67 (Before Escape)",
      "Shinra HQ - Floor 68 (Before Escape)"
    ],
    "level": 13,
    "hp": "260",
    "mp": "0",
    "exp": 46,
    "ap": 5,
    "gil": 75,
    "weaknesses": "Lightning",
    "steal": "Carbon Bangle (12.7%)",
    "recovery": "revisitable",
    "missableNote": "Disc 1 Shinra HQ 67F–68F only—early Steal opportunity for Carbon Bangle hours before Costa del Sol’s shop.",
    "tactics": "Weak to Lightning; steal Carbon Bangle on 67F–68F for every party member before facing Rufus and Motor Ball."
  },
  {
    "id": "enemy-soldier-3rd",
    "name": "SOLDIER:3rd",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floor 67 (Before Escape)",
      "Shinra HQ - Floor 68 (Before Escape)"
    ],
    "level": 13,
    "hp": "250",
    "mp": "40",
    "exp": 54,
    "ap": 6,
    "gil": 116,
    "weaknesses": "Fire",
    "steal": "Hardedge (12.7%)",
    "morph": "Bolt Plume",
    "drop": "Loco weed (12.7%)",
    "recovery": "revisitable",
    "missableNote": "Disc 1 Shinra HQ 67F–68F only—early Steal opportunity for Cloud’s Hardedge hours before Junon’s shop.",
    "tactics": "Steal Hardedge from SOLDIER:3rd on Shinra HQ 67F–68F; watch out for Ice2/Bolt2."
  },
  {
    "id": "enemy-sword-dance",
    "name": "Sword Dance",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floor 63",
      "Shinra HQ - Floor 65"
    ],
    "level": 11,
    "hp": "160",
    "mp": "0",
    "exp": 39,
    "ap": 6,
    "gil": 90,
    "resistances": "Immune Earth",
    "steal": "Hyper (12.7%)",
    "morph": "Light Curtain",
    "drop": "Loco weed (12.7%)"
  },
  {
    "id": "enemy-brain-pod",
    "name": "Brain Pod",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floor 67 (After Escape)",
      "Shinra HQ - Floor 68 (After Escape)",
      "Shinra HQ - Floor 69"
    ],
    "level": 15,
    "hp": "240",
    "mp": "46",
    "exp": 52,
    "ap": 6,
    "gil": 95,
    "weaknesses": "Holy, Restore / Phoenix Down (Undead)",
    "resistances": "Absorbs Poison · Immune Earth",
    "steal": "Antidote (50.8%)",
    "morph": "Deadly Waste",
    "drop": "Deadly Waste (12.7%)"
  },
  {
    "id": "enemy-zenene",
    "name": "Zenene",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floor 68 (After Escape)",
      "Shinra HQ - Floor 69"
    ],
    "level": 14,
    "hp": "250",
    "mp": "93",
    "exp": 58,
    "ap": 6,
    "gil": 60,
    "weaknesses": "Holy, Restore / Phoenix Down (Undead)",
    "resistances": "Absorbs Poison · Halves Fire",
    "steal": "Deadly Waste (50.8%)",
    "morph": "Remedy",
    "drop": "Ether (12.7%)"
  },
  {
    "id": "enemy-hammer-blaster",
    "name": "Hammer Blaster",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floor 63",
      "Shinra HQ - Floor 65"
    ],
    "level": 12,
    "hp": "210",
    "mp": "0",
    "exp": 43,
    "ap": 5,
    "gil": 80,
    "weaknesses": "Lightning",
    "steal": "Echo Screen (50.8%)",
    "morph": "Smoke Bomb",
    "drop": "Loco weed (12.7%)"
  },
  {
    "id": "enemy-grenade-combatant",
    "name": "Grenade Combatant",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floor 1",
      "Shinra HQ - Floor 2",
      "Shinra HQ - Floor 3",
      "Shinra HQ - Outside Main Doors"
    ],
    "level": 10,
    "hp": "130",
    "mp": "0",
    "exp": 42,
    "ap": 4,
    "gil": 72,
    "steal": "Tranquilizer (50.8%)",
    "morph": "Grenade",
    "drop": "Grenade (12.7%)"
  },
  {
    "id": "enemy-custom-sweeper",
    "name": "Custom Sweeper",
    "disc": "disc-1",
    "region": "Grasslands & Midgar Area",
    "category": "normal",
    "locations": [
      "Midgar Area (World Map)"
    ],
    "level": 15,
    "hp": "300",
    "mp": "100",
    "exp": 63,
    "ap": 7,
    "gil": 120,
    "weaknesses": "Lightning",
    "steal": "Atomic Scissors (12.7%)",
    "morph": "X-Potion",
    "drop": "Potion (12.7%)",
    "enemySkills": [
      "Matra Magic"
    ],
    "tactics": "Earliest Matra Magic learner (8 MP AoE non-elemental) right outside Midgar/Kalm. Also steal Atomic Scissors (Barret) early."
  },
  {
    "id": "enemy-mu",
    "name": "Mu",
    "disc": "disc-1",
    "region": "Grasslands & Midgar Area",
    "category": "normal",
    "locations": [
      "Kalm Area (World Map)"
    ],
    "level": 12,
    "hp": "210",
    "mp": "52",
    "exp": 54,
    "ap": 6,
    "gil": 130,
    "drop": "Hi-Potion (12.7%)",
    "enemySkills": [
      "L4 Suicide"
    ],
    "tactics": "Wait for Mu to cast L4 Suicide. Give Enemy Skill Materia to a character whose level is a multiple of 4 so it hits them. Use it to learn Chocobuckle."
  },
  {
    "id": "enemy-kalm-fang",
    "name": "Kalm Fang",
    "disc": "disc-1",
    "region": "Grasslands & Midgar Area",
    "category": "normal",
    "locations": [
      "Midgar Area (World Map)"
    ],
    "level": 10,
    "hp": "160",
    "mp": "0",
    "exp": 53,
    "ap": 5,
    "gil": 92,
    "weaknesses": "Fire",
    "steal": "Ether (12.7%)",
    "morph": "Hi-Potion",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-levrikon",
    "name": "Levrikon",
    "disc": "disc-1",
    "region": "Grasslands & Midgar Area",
    "category": "normal",
    "locations": [
      "Kalm Area (World Map)"
    ],
    "level": 14,
    "hp": "200",
    "mp": "0",
    "exp": 65,
    "ap": 7,
    "gil": 128,
    "steal": "Ether (12.7%)",
    "morph": "Hi-Potion",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-elfadunk",
    "name": "Elfadunk",
    "disc": "disc-1",
    "region": "Grasslands & Midgar Area",
    "category": "normal",
    "locations": [
      "Kalm Area (World Map)"
    ],
    "level": 14,
    "hp": "220",
    "mp": "34",
    "exp": 64,
    "ap": 7,
    "gil": 140,
    "steal": "Hi-Potion (12.7%)",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-mandragora",
    "name": "Mandragora",
    "disc": "disc-1",
    "region": "Grasslands & Midgar Area",
    "category": "normal",
    "locations": [
      "Kalm Area (World Map)"
    ],
    "level": 10,
    "hp": "120",
    "mp": "0",
    "exp": 55,
    "ap": 6,
    "gil": 135,
    "steal": "Lasan Nut (12.7%)",
    "morph": "Ether",
    "drop": "Lasan Nut (12.7%)"
  },
  {
    "id": "enemy-chocobo",
    "name": "Chocobo",
    "disc": "disc-1",
    "region": "World Map · Chocobo Tracks",
    "category": "normal",
    "locations": [
      "Chocobo Farm tracks (Lv.16 w/ 2× Elfadunk/Levrikon)",
      "Gold Saucer tracks (Good)",
      "Mideel tracks (Lv.36 Great w/ 1–2× Spiral)",
      "Icicle tracks (Wonderful w/ 1–2× Jumping)"
    ],
    "level": 13,
    "hp": "130",
    "mp": "13",
    "exp": 10,
    "ap": 1,
    "gil": 1,
    "enemySkills": [
      "Chocobuckle"
    ],
    "recovery": "conditional-missable",
    "missableNote": "Requires Chocobo Lure Materia—never sell/discard both copies (Choco Billy shop + Disc 2 fence pickup).",
    "tactics": "To learn Chocobuckle: feed a Lv.16 (Chocobo Farm) or Lv.36 (Mideel) Chocobo a Mimett Green, then cast L4 Suicide on it so it counters with Chocobuckle."
  },
  {
    "id": "enemy-midgar-zolom",
    "name": "Midgar Zolom",
    "disc": "disc-1",
    "region": "Grasslands & Marshes",
    "category": "normal",
    "locations": [
      "Marshes outside Chocobo Farm (World Map)"
    ],
    "level": 26,
    "hp": "4,000",
    "mp": "348",
    "exp": 250,
    "ap": 25,
    "gil": 400,
    "morph": "X-Potion",
    "enemySkills": [
      "Beta"
    ],
    "tactics": "Link Elemental + Fire in armor, place your Enemy Skill carrier in the Back Row under Sadness (Tranquilizer), inflict Poison with Bio, and wait until it rears up and counters with Beta (35 MP)."
  },
  {
    "id": "enemy-ark-dragon",
    "name": "Ark Dragon",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Mythril Mines - Eastern Peninsula",
      "Mythril Mines - Northern Peninsula"
    ],
    "level": 18,
    "hp": "280",
    "mp": "124",
    "exp": 84,
    "ap": 10,
    "gil": 180,
    "weaknesses": "Wind",
    "resistances": "Absorbs Fire · Immune Earth",
    "steal": "Ether (50.8%)",
    "morph": "Phoenix Down",
    "drop": "Phoenix Down (12.7%), Ether (3.2%)",
    "enemySkills": [
      "Flame Thrower"
    ],
    "tactics": "In the northwest room of Mythril Mine, wait for Ark Dragon to cast Flame Thrower (Fire, 10 MP) on the character wearing Enemy Skill."
  },
  {
    "id": "enemy-madouge",
    "name": "Madouge",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Mythril Mines - Fort Condor Side"
    ],
    "level": 16,
    "hp": "220",
    "mp": "0",
    "exp": 70,
    "ap": 8,
    "gil": 150,
    "steal": "Grand Glove (12.7%)",
    "morph": "Hi-Potion",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-crawler",
    "name": "Crawler",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Mythril Mines - Eastern Peninsula",
      "Mythril Mines - Fort Condor Side",
      "Mythril Mines - Northern Peninsula"
    ],
    "level": 15,
    "hp": "140",
    "mp": "48",
    "exp": 56,
    "ap": 6,
    "gil": 65,
    "weaknesses": "Earth",
    "resistances": "Halves Ice",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-castanets",
    "name": "Castanets",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Mythril Mines - Eastern Peninsula",
      "Mythril Mines - Fort Condor Side",
      "Mythril Mines - Northern Peninsula"
    ],
    "level": 15,
    "hp": "190",
    "mp": "0",
    "exp": 65,
    "ap": 7,
    "gil": 113,
    "weaknesses": "Fire",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-formula",
    "name": "Formula",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Junon Area (World Map)"
    ],
    "level": 16,
    "hp": "240",
    "mp": "100",
    "exp": 65,
    "ap": 7,
    "gil": 120,
    "weaknesses": "Wind",
    "resistances": "Immune Earth",
    "steal": "Boomerang (12.7%)",
    "morph": "Speed Drink",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-zemzelett",
    "name": "Zemzelett",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Junon Area (World Map)"
    ],
    "level": 17,
    "hp": "285",
    "mp": "36",
    "exp": 70,
    "ap": 7,
    "gil": 165,
    "weaknesses": "Wind",
    "resistances": "Immune Earth, Gravity, Water",
    "morph": "Hi-Potion",
    "drop": "Hi-Potion (12.7%)",
    "enemySkills": [
      "White Wind"
    ],
    "tactics": "Come back to the Junon plains after Cait Sith joins. Use his Manipulate Materia on Zemzelett, then have the enemy cast White Wind on your party. It heals the party by the caster’s current HP and clears status ailments."
  },
  {
    "id": "enemy-capparwire",
    "name": "Capparwire",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Junon Area (World Map)"
    ],
    "level": 15,
    "hp": "210",
    "mp": "20",
    "exp": 60,
    "ap": 6,
    "gil": 103,
    "steal": "Ether (12.7%)",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-hell-rider-vr2",
    "name": "Hell Rider VR2",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Junon Area (World Map)"
    ],
    "level": 18,
    "hp": "350",
    "mp": "50",
    "exp": 72,
    "ap": 8,
    "gil": 130,
    "resistances": "Halves Gravity",
    "steal": "Hi-Potion (50.8%)",
    "morph": "Hi-Potion",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-marine",
    "name": "Marine",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Cargo Ship"
    ],
    "level": 16,
    "hp": "300",
    "mp": "20",
    "exp": 75,
    "ap": 8,
    "gil": 150,
    "steal": "Shinra Beta (12.7%)",
    "morph": "X-Potion",
    "drop": "Eye drop (100.0%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE ARMOR STEAL: Steal Shinra Beta from Marines on the Disc 1 Cargo Ship (only other source is Submarine Crew drop in Disc 2 Underwater Reactor).",
    "tactics": "Equip Steal and grab multiple Shinra Beta armors on the Cargo Ship deck before descending to Jenova·BIRTH."
  },
  {
    "id": "enemy-mystery-ninja",
    "name": "Mystery Ninja",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Forests worldwide (earliest: Junon Area & Gongaga Area forests)"
    ],
    "level": 17,
    "hp": "600",
    "mp": "117",
    "exp": 160,
    "ap": 20,
    "gil": 400,
    "tactics": "Defeating Mystery Ninja triggers Yuffie Kisaragi’s optional recruitment scene! Do NOT open the menu or touch the Save Point; reply: \"Not interested\" → \"...petrified\" → \"Wait a second!\" → \"...That’s right.\" → \"...Let’s hurry on.\""
  },
  {
    "id": "enemy-beachplug",
    "name": "Beachplug",
    "disc": "disc-1",
    "region": "Corel & Mt. Corel",
    "category": "normal",
    "locations": [
      "Corel Area (World Map)",
      "Gold Saucer Area (World Map)",
      "Gongaga Area (World Map)"
    ],
    "level": 16,
    "hp": "200",
    "mp": "100",
    "exp": 95,
    "ap": 10,
    "gil": 155,
    "resistances": "Halves Ice",
    "morph": "Turbo Ether",
    "drop": "Hi-Potion (12.7%)",
    "enemySkills": [
      "Big Guard"
    ],
    "tactics": "Manipulate on Costa del Sol / Corel beaches to learn Big Guard (56 MP: Barrier + MBarrier + Haste to all allies)—the strongest defensive spell in FFVII."
  },
  {
    "id": "enemy-bomb",
    "name": "Bomb",
    "disc": "disc-1",
    "region": "Corel & Mt. Corel",
    "category": "normal",
    "locations": [
      "Mt Corel - Bridge Start",
      "Mt Corel - Final Bridge"
    ],
    "level": 18,
    "hp": "600",
    "mp": "30",
    "exp": 150,
    "ap": 20,
    "gil": 192,
    "resistances": "Immune Fire, Earth",
    "steal": "Right arm (12.7%)",
    "morph": "Shrapnel",
    "drop": "Shrapnel (12.7%)"
  },
  {
    "id": "enemy-bagnadrana",
    "name": "Bagnadrana",
    "disc": "disc-1",
    "region": "Corel & Mt. Corel",
    "category": "normal",
    "locations": [
      "Mt Corel - 1st and 2nd Screen",
      "Mt Corel - Corel Reactor",
      "Mt Corel - Waterside Tracks"
    ],
    "level": 16,
    "hp": "450",
    "mp": "60",
    "exp": 110,
    "ap": 11,
    "gil": 120,
    "weaknesses": "Ice",
    "resistances": "Immune Fire, Gravity",
    "steal": "Diamond Pin (12.7%)",
    "morph": "Guard Source",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-cokatolis",
    "name": "Cokatolis",
    "disc": "disc-1",
    "region": "Corel & Mt. Corel",
    "category": "normal",
    "locations": [
      "Corel Area (World Map)",
      "Mt Corel - Bridge Start",
      "Mt Corel - Final Bridge",
      "Mt Corel - Rollercoaster Tracks"
    ],
    "level": 17,
    "hp": "420",
    "mp": "0",
    "exp": 97,
    "ap": 10,
    "gil": 168,
    "steal": "Soft (50.8%)",
    "morph": "Soft",
    "drop": "Soft (12.7%)"
  },
  {
    "id": "enemy-bloatfloat",
    "name": "Bloatfloat",
    "disc": "disc-1",
    "region": "Corel & Mt. Corel",
    "category": "normal",
    "locations": [
      "Mt Corel - Bridge Start",
      "Mt Corel - Corel Reactor"
    ],
    "level": 18,
    "hp": "240",
    "mp": "0",
    "exp": 90,
    "ap": 9,
    "gil": 125,
    "weaknesses": "Wind",
    "resistances": "Immune Earth",
    "steal": "Soft (12.7%)",
    "morph": "Hi-Potion",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-search-crown",
    "name": "Search Crown",
    "disc": "disc-1",
    "region": "Corel & Mt. Corel",
    "category": "normal",
    "locations": [
      "Mt Corel - 1st and 2nd Screen",
      "Mt Corel - Waterside Tracks"
    ],
    "level": 16,
    "hp": "150",
    "mp": "30",
    "exp": 80,
    "ap": 8,
    "gil": 111,
    "resistances": "Halves Fire",
    "steal": "Turbo Ether (12.7%)",
    "morph": "Hi-Potion",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-harpy",
    "name": "Harpy",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "normal",
    "locations": [
      "Gold Saucer Area (World Map)"
    ],
    "level": 18,
    "hp": "800",
    "mp": "200",
    "exp": 148,
    "ap": 14,
    "gil": 210,
    "resistances": "Halves Gravity",
    "steal": "Striking Staff (12.7%)",
    "morph": "Elixir",
    "drop": "Hi-Potion (12.7%)",
    "enemySkills": [
      "Aqualung"
    ],
    "tactics": "Encountered in the Gold Saucer desert via Buggy; casts Aqualung (34 MP AoE Water) freely or via Manipulate. Also carries Striking Staff for Aeris."
  },
  {
    "id": "enemy-death-claw",
    "name": "Death Claw",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "normal",
    "locations": [
      "Corel Prison - Desert Outskirts",
      "Corel Prison - Junkyard"
    ],
    "level": 19,
    "hp": "400",
    "mp": "120",
    "exp": 96,
    "ap": 10,
    "gil": 168,
    "steal": "Platinum Bangle (50.8%)",
    "morph": "Hi-Potion",
    "drop": "Hi-Potion (12.7%)",
    "enemySkills": [
      "Laser"
    ],
    "tactics": "Encountered in Corel Prison desert. Manipulate it to guarantee Laser (16 MP, halves target current HP) and steal Platinum Bangle (Double AP)."
  },
  {
    "id": "enemy-bullmotor",
    "name": "Bullmotor",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "normal",
    "locations": [
      "Corel Prison - Desert Outskirts",
      "Corel Prison - Junkyard"
    ],
    "level": 19,
    "hp": "420",
    "mp": "96",
    "exp": 92,
    "ap": 9,
    "gil": 140,
    "steal": "X-Potion (50.8%)",
    "morph": "Turbo Ether",
    "drop": "Ether (12.7%)",
    "enemySkills": [
      "Matra Magic"
    ],
    "tactics": "Corel Prison backup learner for Matra Magic if missed from Custom Sweeper outside Kalm."
  },
  {
    "id": "enemy-bandit",
    "name": "Bandit",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "normal",
    "locations": [
      "Corel Prison - 2nd Screen",
      "Corel Prison - Desert Outskirts",
      "Corel Prison - Junkyard"
    ],
    "level": 17,
    "hp": "360",
    "mp": "0",
    "exp": 99,
    "ap": 10,
    "gil": 220,
    "steal": "X-Potion (12.7%)",
    "morph": "Hi-Potion",
    "drop": "Tent (12.7%)"
  },
  {
    "id": "enemy-2-faced",
    "name": "2-Faced",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "normal",
    "locations": [
      "Corel Prison - 2nd Screen",
      "Corel Prison - Desert Outskirts",
      "Corel Prison - Junkyard",
      "Corel Prison - Well"
    ],
    "level": 18,
    "hp": "330",
    "mp": "80",
    "exp": 100,
    "ap": 10,
    "gil": 156,
    "resistances": "Immune Earth",
    "steal": "Phoenix Down (50.8%)",
    "morph": "Hi-Potion",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-spencer",
    "name": "Spencer",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "normal",
    "locations": [
      "Gold Saucer Area (World Map)"
    ],
    "level": 17,
    "hp": "250",
    "mp": "0",
    "exp": 110,
    "ap": 11,
    "gil": 175,
    "steal": "Saraha Nut (12.7%)",
    "drop": "Saraha Nut (12.7%)",
    "tactics": "On the tracks near Gold Saucer, two Spencers accompany a Good chocobo."
  },
  {
    "id": "enemy-land-worm",
    "name": "Land Worm",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "normal",
    "locations": [
      "Corel Prison - Junkyard"
    ],
    "level": 22,
    "hp": "1,500",
    "mp": "80",
    "exp": 400,
    "ap": 40,
    "gil": 256,
    "weaknesses": "Ice",
    "resistances": "Absorbs Earth · Halves Fire, Gravity",
    "steal": "Turbo Ether (12.7%)",
    "morph": "Fire Fang",
    "drop": "Ether (12.7%)"
  },
  {
    "id": "enemy-cactuar",
    "name": "Cactuar",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "normal",
    "locations": [
      "Corel Desert (around Gold Saucer)"
    ],
    "level": 20,
    "hp": "200",
    "mp": "20",
    "exp": 1,
    "ap": 1,
    "gil": 10000,
    "resistances": "Immune Fire, Ice, Lightning, Earth, Gravity, Water, Holy, Hidden",
    "morph": "Hi-Potion",
    "tactics": "Ultra-evasive 200 HP desert cactus worth 10,000 Gil! Hit with guaranteed-accuracy magic or 255% Hit weapons (Sniper CR / God’s Hand) before it flees."
  },
  {
    "id": "enemy-touch-me",
    "name": "Touch Me",
    "disc": "disc-1",
    "region": "Gongaga",
    "category": "normal",
    "locations": [
      "Gongaga - Jungle (1st Screen)",
      "Gongaga - Jungle (2nd Screen)",
      "Gongaga Area (World Map)"
    ],
    "level": 18,
    "hp": "300",
    "mp": "74",
    "exp": 170,
    "ap": 23,
    "gil": 180,
    "steal": "Impaler (50.8%)",
    "morph": "Remedy",
    "drop": "Maiden's Kiss (12.7%)",
    "enemySkills": [
      "Frog Song"
    ],
    "tactics": "Gongaga forest learner for Frog Song (5 MP Sleep + Frog); casts naturally—keep carriers alive to learn even if blocked by White Cape/Ribbon."
  },
  {
    "id": "enemy-heavy-tank",
    "name": "Heavy Tank",
    "disc": "disc-1",
    "region": "Gongaga",
    "category": "normal",
    "locations": [
      "Gongaga - Wasteland and Mako Reactor"
    ],
    "level": 21,
    "hp": "1,600",
    "mp": "25",
    "exp": 340,
    "ap": 45,
    "gil": 1300,
    "resistances": "Immune Gravity",
    "steal": "Phoenix Down (50.8%)",
    "morph": "Power Source",
    "drop": "Hi-Potion (12.7%)",
    "tactics": "Look for Heavy Tank in Gongaga’s ruined reactor."
  },
  {
    "id": "enemy-flower-prong",
    "name": "Flower Prong",
    "disc": "disc-1",
    "region": "Gongaga",
    "category": "normal",
    "locations": [
      "Gongaga - Jungle (2nd Screen)"
    ],
    "level": 19,
    "hp": "550",
    "mp": "68",
    "exp": 240,
    "ap": 24,
    "gil": 400,
    "weaknesses": "Fire, Earth",
    "resistances": "Absorbs Poison",
    "drop": "Earth Drum (12.7%)"
  },
  {
    "id": "enemy-gagighandi",
    "name": "Gagighandi",
    "disc": "disc-1",
    "region": "Gongaga",
    "category": "normal",
    "locations": [
      "Gongaga Area (World Map)",
      "Cosmo Area (World Map)"
    ],
    "level": 19,
    "hp": "480",
    "mp": "55",
    "exp": 173,
    "ap": 18,
    "gil": 220,
    "steal": "Soft (50.8%)",
    "morph": "Remedy",
    "drop": "Soft (12.7%)"
  },
  {
    "id": "enemy-grand-horn",
    "name": "Grand Horn",
    "disc": "disc-1",
    "region": "Gongaga",
    "category": "normal",
    "locations": [
      "Gongaga Area (World Map)",
      "Cosmo Area (World Map)"
    ],
    "level": 19,
    "hp": "460",
    "mp": "43",
    "exp": 180,
    "ap": 15,
    "gil": 240,
    "morph": "Hi-Potion",
    "drop": "War Gong (12.7%), Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-bagrisk",
    "name": "Bagrisk",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "normal",
    "locations": [
      "Cosmo Area (World Map)"
    ],
    "level": 19,
    "hp": "400",
    "mp": "50",
    "exp": 240,
    "ap": 30,
    "gil": 275,
    "steal": "Soft (50.8%), Vagyrisk Claw (12.7%)",
    "morph": "Remedy",
    "drop": "Soft (12.7%)",
    "recovery": "permanent-missable",
    "missableNote": "INFAMOUS STEAL-LEVEL BUG (Vagyrisk Claw): Steal Vagyrisk Claw (Slot 3, 12.7%) from Bagrisk in Cosmo Area BEFORE your stealer exceeds Lv.75 (0% above Lv.77; NEVER wear Sneak Glove, which forces Slot 1/2 Soft to succeed 100%!).",
    "tactics": "Known in early guides as \"Vagyrisk\". Encountered on the Cosmo Canyon World Map. Steal Vagyrisk Claw on Disc 1 while low-level without Sneak Glove; bring Soft/Jem Ring against Stone Strike."
  },
  {
    "id": "enemy-gi-spector",
    "name": "Gi Spector",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "normal",
    "locations": [
      "Caverns of the Gi - 3rd Screen"
    ],
    "level": 23,
    "hp": "450",
    "mp": "88",
    "exp": 260,
    "ap": 20,
    "gil": 150,
    "weaknesses": "Fire, Holy, Restore / Phoenix Down (Undead)",
    "morph": "Ghost Hand",
    "drop": "Smoke Bomb (12.7%)",
    "enemySkills": [
      "Death Sentence"
    ],
    "recovery": "permanent-missable",
    "missableNote": "Cave of the Gi seals permanently after Gi Nattak (Boundfat in Corel Valley remains revisitable for Death Sentence).",
    "tactics": "Undead cave spirit weak to Fire, Holy, and Restore (Cure/Phoenix Down). Teaches Death Sentence inside Cave of the Gi."
  },
  {
    "id": "enemy-sneaky-step",
    "name": "Sneaky Step",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "normal",
    "locations": [
      "Caverns of the Gi - 1st Screen",
      "Caverns of the Gi - 2nd Screen",
      "Caverns of the Gi - 3rd Screen"
    ],
    "level": 21,
    "hp": "600",
    "mp": "65",
    "exp": 270,
    "ap": 24,
    "gil": 330,
    "morph": "Ghost Hand",
    "drop": "M-Tentacles (12.7%)",
    "enemySkills": [
      "Death Sentence"
    ],
    "recovery": "permanent-missable",
    "missableNote": "Only encountered inside one-time Cave of the Gi (Boundfat in Corel Valley remains available for Death Sentence).",
    "tactics": "Casts Death Sentence naturally inside Cave of the Gi; drops M-Tentacles (12.7%)—sweep quickly with Aqualung or Beta."
  },
  {
    "id": "enemy-desert-sahagin",
    "name": "Desert Sahagin",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "normal",
    "locations": [
      "Cosmo Area (World Map)"
    ],
    "level": 20,
    "hp": "580",
    "mp": "0",
    "exp": 230,
    "ap": 21,
    "gil": 300,
    "weaknesses": "Ice",
    "resistances": "Absorbs Water · Halves Fire",
    "steal": "Potion (50.8%)",
    "morph": "Fire Veil",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-golem",
    "name": "Golem",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "normal",
    "locations": [
      "Cosmo Area (World Map)"
    ],
    "level": 24,
    "hp": "1,000",
    "mp": "0",
    "exp": 300,
    "ap": 22,
    "gil": 500,
    "steal": "Turbo Ether (12.7%)",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-stinger",
    "name": "Stinger",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "normal",
    "locations": [
      "Cave of the Gi, fixed battles"
    ],
    "level": 25,
    "hp": "2,200",
    "mp": "60",
    "exp": 290,
    "ap": 25,
    "gil": 358,
    "steal": "Ether (12.7%)",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-griffin",
    "name": "Griffin",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "normal",
    "locations": [
      "Cosmo Area (World Map)"
    ],
    "level": 21,
    "hp": "760",
    "mp": "40",
    "exp": 260,
    "ap": 25,
    "gil": 350,
    "steal": "Phoenix Down (50.8%)",
    "morph": "Phoenix Down",
    "drop": "Phoenix Down (100.0%)"
  },
  {
    "id": "enemy-crown-lance",
    "name": "Crown Lance",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "normal",
    "locations": [
      "Cosmo Area (World Map)",
      "Nibel Area (World Map)",
      "Rocket Launch Pad Area (World Map)"
    ],
    "level": 20,
    "hp": "440",
    "mp": "70",
    "exp": 225,
    "ap": 23,
    "gil": 400,
    "weaknesses": "Fire",
    "resistances": "Absorbs Lightning · Immune Earth",
    "morph": "Dream Powder",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-epiolnis",
    "name": "Epiolnis",
    "disc": "disc-2",
    "region": "Ancient Forest",
    "category": "normal",
    "locations": [
      "Ancient Forest - 1st Screen and Treetops",
      "Ancient Forest - 2nd and 3rd Screen",
      "Ancient Forest - Cave"
    ],
    "level": 36,
    "hp": "1,800",
    "mp": "90",
    "exp": 950,
    "ap": 70,
    "gil": 1500,
    "resistances": "Absorbs Poison",
    "steal": "Wizard Bracelet (12.7%)"
  },
  {
    "id": "enemy-jersey",
    "name": "Jersey",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibelheim Mansion - 2nd Floor",
      "Nibelheim Mansion - Spiral Staircase"
    ],
    "level": 25,
    "hp": "500",
    "mp": "100",
    "exp": 320,
    "ap": 30,
    "gil": 384,
    "steal": "Turbo Ether (50.8%)",
    "drop": "Turbo Ether (12.7%)",
    "enemySkills": [
      "????"
    ],
    "tactics": "JERSEY BUG: Do NOT damage Jersey while waiting to learn ????—hitting it makes it switch stances and stop casting ???? completely. Simply defend/heal until it casts ????."
  },
  {
    "id": "enemy-dragon",
    "name": "Dragon",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibel Caves - Pipe Room"
    ],
    "level": 32,
    "hp": "3,500",
    "mp": "250",
    "exp": 900,
    "ap": 110,
    "gil": 1400,
    "resistances": "Absorbs Fire · Immune Gravity",
    "steal": "Gold Armlet (50.8%)",
    "drop": "Fire Fang (100.0%)",
    "enemySkills": [
      "Flame Thrower"
    ],
    "tactics": "Mt. Nibel backup learner for Flame Thrower and an early source to steal Gold Armlet (4 linked slots) before reaching Rocket Town."
  },
  {
    "id": "enemy-screamer",
    "name": "Screamer",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Mt Nibel - In Front of Reactor (Normal)",
      "Mt Nibel - Reactor Approach (Normal)",
      "Mt Nibel - Reactor Area (Normal)"
    ],
    "level": 26,
    "hp": "800",
    "mp": "40",
    "exp": 400,
    "ap": 33,
    "gil": 400,
    "resistances": "Immune Gravity",
    "morph": "Power Source",
    "drop": "Earth Drum (12.7%)",
    "tactics": "Mt. Nibel reactor slopes enemy that Morphs into Power Source (Strength +1)."
  },
  {
    "id": "enemy-ghirofelgo",
    "name": "Ghirofelgo",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibelheim Mansion - 1st Floor",
      "Nibelheim Mansion - 2nd Floor",
      "Nibelheim Mansion - Spiral Staircase"
    ],
    "level": 26,
    "hp": "1,600",
    "mp": "0",
    "exp": 380,
    "ap": 44,
    "gil": 300,
    "weaknesses": "Gravity",
    "resistances": "Immune Earth",
    "drop": "Phoenix Down (12.7%)"
  },
  {
    "id": "enemy-dorky-face",
    "name": "Dorky Face",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibelheim Mansion - 1st Floor",
      "Nibelheim Mansion - 2nd Floor",
      "Nibelheim Mansion - Spiral Staircase"
    ],
    "level": 23,
    "hp": "520",
    "mp": "80",
    "exp": 300,
    "ap": 35,
    "gil": 202,
    "steal": "Echo Screen (50.8%)",
    "morph": "Mute Mask",
    "drop": "Phoenix Down (12.7%)"
  },
  {
    "id": "enemy-ying",
    "name": "Ying",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibelheim Mansion - Caves"
    ],
    "level": 24,
    "hp": "1,200",
    "mp": "0",
    "exp": 400,
    "ap": 30,
    "gil": 400,
    "resistances": "Halves Gravity"
  },
  {
    "id": "enemy-yang",
    "name": "Yang",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibelheim Mansion - Caves"
    ],
    "level": 24,
    "hp": "1,200",
    "mp": "220",
    "exp": 300,
    "ap": 40,
    "gil": 400,
    "resistances": "Halves Gravity"
  },
  {
    "id": "enemy-black-bat",
    "name": "Black Bat",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibelheim Mansion - Caves",
      "Nibelheim Mansion - Spiral Staircase"
    ],
    "level": 25,
    "hp": "550",
    "mp": "0",
    "exp": 270,
    "ap": 24,
    "gil": 80,
    "weaknesses": "Wind, Holy, Restore / Phoenix Down (Undead)",
    "resistances": "Immune Earth",
    "morph": "Vampire Fang",
    "drop": "Vampire Fang (12.7%)"
  },
  {
    "id": "enemy-zuu",
    "name": "Zuu",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Mt Nibel - In Front of Reactor (Normal)",
      "Mt Nibel - Reactor Approach (Normal)",
      "Mt Nibel - Reactor Area (Normal)",
      "Mt Nibel - Wooden Bridge (Normal)"
    ],
    "level": 27,
    "hp": "1,200",
    "mp": "40",
    "exp": 450,
    "ap": 38,
    "gil": 430,
    "weaknesses": "Wind",
    "resistances": "Immune Earth, Gravity",
    "steal": "Bird Wing (50.8%)",
    "morph": "Bird Wing",
    "drop": "Bird Wing (12.7%)"
  },
  {
    "id": "enemy-kyuvilduns",
    "name": "Kyuvilduns",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Mt Nibel - Western Base (Normal)",
      "Nibel Caves - Past Mako Fountain (Flashback)",
      "Nibel Caves - Pipe Room",
      "Rocket Launch Pad Area (World Map)"
    ],
    "level": 24,
    "hp": "800",
    "mp": "0",
    "exp": 340,
    "ap": 34,
    "gil": 368,
    "weaknesses": "Fire",
    "morph": "Hi-Potion",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-adamantaimai",
    "name": "Adamantaimai",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "normal",
    "locations": [
      "Wutai Area (World Map)"
    ],
    "level": 30,
    "hp": "1,600",
    "mp": "240",
    "exp": 720,
    "ap": 100,
    "gil": 2000,
    "resistances": "Immune Gravity",
    "steal": "Adaman Bangle (50.8%)",
    "drop": "Dragon Scales (12.7%), Phoenix Down (12.7%)",
    "enemySkills": [
      "Death Force"
    ],
    "tactics": "Look for Adamantaimai on Wutai beaches. Use Manipulate to make it cast Death Force (3 MP) to block instant death. Steal Adaman Bangle for 93 Defense."
  },
  {
    "id": "enemy-razor-weed",
    "name": "Razor Weed",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "normal",
    "locations": [
      "Da Chao - Base",
      "Da Chao - Topmost Hand",
      "Wutai Area (World Map)"
    ],
    "level": 27,
    "hp": "1,000",
    "mp": "145",
    "exp": 375,
    "ap": 30,
    "gil": 350,
    "drop": "Tranquilizer (12.7%), Hi-Potion (12.7%), Loco weed (12.7%)",
    "enemySkills": [
      "Magic Hammer"
    ],
    "tactics": "Found in Wutai grasslands. Manipulate to learn Magic Hammer (3 MP, drains 100 MP from target)—trivializes MP-reliant bosses."
  },
  {
    "id": "enemy-garuda",
    "name": "Garuda",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "normal",
    "locations": [
      "Da Chao - Far Right Hand",
      "Da Chao - Topmost Hand",
      "Da Chao - Upper Junction"
    ],
    "level": 29,
    "hp": "1,400",
    "mp": "200",
    "exp": 520,
    "ap": 30,
    "gil": 520,
    "weaknesses": "Wind",
    "resistances": "Absorbs Ice, Lightning · Immune Earth",
    "drop": "Ice Crystal (12.7%), Bolt Plume (12.7%), Light Curtain (12.7%), Mute Mask (12.7%)"
  },
  {
    "id": "enemy-thunderbird",
    "name": "Thunderbird",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "normal",
    "locations": [
      "Wutai Area (World Map)"
    ],
    "level": 28,
    "hp": "800",
    "mp": "80",
    "exp": 385,
    "ap": 36,
    "gil": 420,
    "resistances": "Absorbs Lightning",
    "steal": "Bolt Plume (50.8%)",
    "morph": "Swift Bolt",
    "drop": "Bolt Plume (12.7%), Hi-Potion (12.7%), Echo Screen (12.7%)"
  },
  {
    "id": "enemy-foulander",
    "name": "Foulander",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "normal",
    "locations": [
      "Da Chao - Far Left Hand",
      "Da Chao - Lower Junction",
      "Da Chao - Topmost Hand"
    ],
    "level": 27,
    "hp": "800",
    "mp": "100",
    "exp": 440,
    "ap": 34,
    "gil": 460,
    "resistances": "Absorbs Fire",
    "drop": "Lunar Curtain (12.7%), Fire Veil (12.7%)"
  },
  {
    "id": "enemy-edgehead",
    "name": "Edgehead",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "normal",
    "locations": [
      "Wutai Area (World Map)"
    ],
    "level": 27,
    "hp": "900",
    "mp": "80",
    "exp": 370,
    "ap": 36,
    "gil": 385,
    "resistances": "Absorbs Lightning",
    "drop": "X-Potion (12.7%), Smoke Bomb (12.7%), Hourglass (12.7%)"
  },
  {
    "id": "enemy-toxic-frog",
    "name": "Toxic Frog",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "normal",
    "locations": [
      "Temple of the Ancients - Main Area"
    ],
    "level": 26,
    "hp": "500",
    "mp": "100",
    "exp": 420,
    "ap": 30,
    "gil": 260,
    "weaknesses": "Ice",
    "resistances": "Absorbs Poison",
    "steal": "Impaler (50.8%)",
    "morph": "Remedy",
    "drop": "Impaler (12.7%)",
    "enemySkills": [
      "Frog Song"
    ],
    "recovery": "permanent-missable",
    "missableNote": "Temple of the Ancients is a one-time Disc 1 dungeon (Touch Me in Gongaga remains revisitable for Frog Song).",
    "tactics": "Temple of the Ancients backup learner for Frog Song; wear White Cape or Ribbon to avoid Sleep/Toad lock."
  },
  {
    "id": "enemy-ancient-dragon",
    "name": "Ancient Dragon",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "normal",
    "locations": [
      "Temple of the Ancients - Mural Room"
    ],
    "level": 34,
    "hp": "2,400",
    "mp": "450",
    "exp": 800,
    "ap": 80,
    "gil": 800,
    "weaknesses": "Gravity, Wind",
    "resistances": "Immune Earth, Water",
    "drop": "Turbo Ether (12.7%)"
  },
  {
    "id": "enemy-8-eye",
    "name": "8 eye",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "normal",
    "locations": [
      "Temple of the Ancients, fixed encounters"
    ],
    "level": 30,
    "hp": "500",
    "mp": "220",
    "exp": 1000,
    "ap": 100,
    "gil": 720,
    "resistances": "Immune Gravity",
    "morph": "Magic Source"
  },
  {
    "id": "enemy-doorbull",
    "name": "Doorbull",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "normal",
    "locations": [
      "Temple of the Ancients - Main Area",
      "Temple of the Ancients - Mural Room"
    ],
    "level": 35,
    "hp": "2,800",
    "mp": "160",
    "exp": 760,
    "ap": 50,
    "gil": 680,
    "resistances": "Absorbs Fire · Immune Gravity",
    "steal": "Hi-Potion (50.8%)",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-jemnezmy",
    "name": "Jemnezmy",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "normal",
    "locations": [
      "Temple of the Ancients, fixed encounters"
    ],
    "level": 24,
    "hp": "800",
    "mp": "80",
    "exp": 510,
    "ap": 50,
    "gil": 400,
    "resistances": "Immune Ice"
  },
  {
    "id": "enemy-dual-horn",
    "name": "Dual Horn",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "normal",
    "locations": [
      "Woodlands Area (World Map)",
      "Cactus Island (World Map)",
      "Goblin Island (World Map — Grassland)"
    ],
    "level": 30,
    "hp": "2,500",
    "mp": "0",
    "exp": 550,
    "ap": 45,
    "gil": 500,
    "steal": "Pepio Nut (12.7%)",
    "drop": "Pepio Nut (12.7%)"
  },
  {
    "id": "enemy-acrophies",
    "name": "Acrophies",
    "disc": "disc-1",
    "region": "Corel Valley & Forgotten Capital",
    "category": "normal",
    "locations": [
      "Corel Valley — Giant Conch Shell path"
    ],
    "level": 35,
    "hp": "2,400",
    "mp": "220",
    "exp": 800,
    "ap": 90,
    "gil": 1200,
    "resistances": "Absorbs Water · Immune Gravity",
    "steal": "Water Ring (12.7%)",
    "tactics": "Absorbs Water and immune to Gravity. Steal Water Ring (12.7%) here if you want extra Water-absorbing accessories before Forgotten Capital."
  },
  {
    "id": "enemy-boundfat",
    "name": "Boundfat",
    "disc": "disc-1",
    "region": "Corel Valley & Forgotten Capital",
    "category": "normal",
    "locations": [
      "Corel Valley (path to Forgotten Capital)"
    ],
    "level": 27,
    "hp": "500",
    "mp": "80",
    "exp": 420,
    "ap": 40,
    "gil": 350,
    "resistances": "Absorbs Ice",
    "steal": "Dazers (50.8%)",
    "morph": "Dazers",
    "drop": "Dazers (12.7%)",
    "enemySkills": [
      "Death Sentence"
    ],
    "tactics": "Learn Death Sentence here if you missed it in the Cave of the Gi. Boundfat is also an easy enemy to steal Dazers from more than once."
  },
  {
    "id": "enemy-vlakorados",
    "name": "Vlakorados",
    "disc": "disc-1",
    "region": "Icicle & Bone Village Grasslands",
    "category": "normal",
    "locations": [
      "Grasslands south of Bone Village / Icicle Continent (World Map)"
    ],
    "level": 33,
    "hp": "33,333",
    "mp": "333",
    "exp": 510,
    "ap": 40,
    "gil": 460,
    "resistances": "Halves Gravity",
    "steal": "Carob Nut (50.8%)",
    "morph": "Elixir",
    "drop": "Carob Nut (50.8%)",
    "tactics": "With 33,333 HP, this enemy takes a while to beat. You can steal a Carob Nut and run, or defeat it normally for a chance at a nut. Cast Aqualung or Beta to weaken it, then finish with Morph if you want an Elixir instead."
  },
  {
    "id": "enemy-trickplay",
    "name": "Trickplay",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Corel Valley - Giant Conch Shell",
      "Icicle Area (World Map)"
    ],
    "level": 24,
    "hp": "1,500",
    "mp": "100",
    "exp": 480,
    "ap": 35,
    "gil": 800,
    "resistances": "Absorbs Earth",
    "drop": "Hi-Potion (12.7%)",
    "enemySkills": [
      "L4 Suicide"
    ],
    "tactics": "Corel Valley & Icicle Area backup learner for L4 Suicide."
  },
  {
    "id": "enemy-bandersnatch",
    "name": "Bandersnatch",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Glacier Pass - L/R Narrow, Diagonal, Forest",
      "Glacier Pass - L/R Snow and L/R Ice",
      "Great Glacier - Center Areas and Caves",
      "Great Glacier - Northwest Areas and Caves",
      "Great Glacier - Southern Ice Cave",
      "Icicle Area (World Map)"
    ],
    "level": 30,
    "hp": "860",
    "mp": "100",
    "exp": 510,
    "ap": 40,
    "gil": 600,
    "weaknesses": "Fire",
    "resistances": "Halves Ice",
    "morph": "Ice Crystal",
    "drop": "Hi-Potion (12.7%)",
    "tactics": "Icicle Area beast—ignore Chocobo encounters accompanied by Bandersnatches when hunting Wonderful Chocobos (you need Jumping escorts only)."
  },
  {
    "id": "enemy-jumping",
    "name": "Jumping",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Icicle Area (World Map)",
      "Icicle Area - Snowstorm"
    ],
    "level": 24,
    "hp": "999",
    "mp": "0",
    "exp": 400,
    "ap": 30,
    "gil": 50,
    "morph": "Antarctic Wind",
    "drop": "Hi-Potion (12.7%)",
    "tactics": "On the tracks around Icicle Inn, a chocobo with one or two Jumping enemies and no Bandersnatches is a Wonderful chocobo."
  },
  {
    "id": "enemy-blue-dragon",
    "name": "Blue Dragon",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Gaea’s Cliff - Schizo’s Lair"
    ],
    "level": 41,
    "hp": "8,800",
    "mp": "500",
    "exp": 1200,
    "ap": 200,
    "gil": 1000,
    "resistances": "Absorbs Ice · Immune Gravity",
    "drop": "Dragon Armlet (100.0%)",
    "recovery": "permanent-missable",
    "missableNote": "Gaea’s Cliff is a one-time Disc 2 dungeon (Dark Dragon in Northern Cave also yields Dragon Armlet).",
    "tactics": "Absorbs Ice; immune to Manipulate (cannot teach Dragon Force). Drops Dragon Armlet (100%!)."
  },
  {
    "id": "enemy-stilva",
    "name": "Stilva",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Gaea’s Cliff - Indoors"
    ],
    "level": 40,
    "hp": "2,000",
    "mp": "300",
    "exp": 1000,
    "ap": 110,
    "gil": 1100,
    "resistances": "Immune Gravity",
    "morph": "Holy Torch",
    "drop": "Tent (12.7%)",
    "enemySkills": [
      "Trine",
      "Magic Breath"
    ],
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE TRINE WINDOW: Gaea’s Cliff cannot be revisited! Manipulate Stilva to learn Trine (and Magic Breath naturally) on Disc 2.",
    "tactics": "One of only three Trine learners in FFVII (with Materia Keeper and Godo). Manipulate Stilva to force Trine reliably; it casts Magic Breath (75 MP Fire+Ice+Lightning) on its own."
  },
  {
    "id": "enemy-malboro",
    "name": "Malboro",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Gaea’s Cliff - Outdoors",
      "Northern Crater - Graveyard (Hatchery+Spine)"
    ],
    "level": 44,
    "hp": "4,400",
    "mp": "900",
    "exp": 1000,
    "ap": 100,
    "gil": 100,
    "weaknesses": "Water",
    "resistances": "Absorbs Poison · Immune Gravity",
    "steal": "M-Tentacles (50.8%), Echo Screen (50.8%)",
    "drop": "M-Tentacles (100.0%)",
    "enemySkills": [
      "Bad Breath"
    ],
    "tactics": "Casts Bad Breath (58 MP: Poison, Confuse, Sleep, Silence, Mini, Frog). Equip Ribbon or White Cape + Headband before absorbing it."
  },
  {
    "id": "enemy-icicle",
    "name": "Icicle",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Gaea’s Cliff, fixed battles"
    ],
    "level": 30,
    "hp": "3,000",
    "mp": "300",
    "exp": 500,
    "ap": 0,
    "gil": 0,
    "weaknesses": "Fire, Earth, Gravity",
    "resistances": "Absorbs Ice"
  },
  {
    "id": "enemy-evilhead",
    "name": "Evilhead",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Gaea’s Cliff - Indoors",
      "Gaea’s Cliff - Schizo’s Lair"
    ],
    "level": 28,
    "hp": "740",
    "mp": "45",
    "exp": 650,
    "ap": 50,
    "gil": 400,
    "morph": "Holy Torch",
    "drop": "Vampire Fang (12.7%)"
  },
  {
    "id": "enemy-headbomber",
    "name": "Headbomber",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Gaea’s Cliff - Indoors",
      "Gaea’s Cliff - Outdoors",
      "Gaea’s Cliff - Schizo’s Lair"
    ],
    "level": 35,
    "hp": "1,600",
    "mp": "200",
    "exp": 640,
    "ap": 64,
    "gil": 460,
    "steal": "Tranquilizer (100.0%)",
    "morph": "Tranquilizer",
    "drop": "Hyper (3.2%)"
  },
  {
    "id": "enemy-lessaloploth",
    "name": "Lessaloploth",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Great Glacier - Northwest Areas and Caves",
      "Great Glacier - Southern Ice Cave",
      "Icicle Area - Snowstorm"
    ],
    "level": 34,
    "hp": "2,000",
    "mp": "400",
    "exp": 920,
    "ap": 65,
    "gil": 1000,
    "weaknesses": "Wind",
    "resistances": "Immune Ice, Earth, Gravity, Water",
    "steal": "Phoenix Down (50.8%)",
    "drop": "Phoenix Down (12.7%)"
  },
  {
    "id": "enemy-gigas",
    "name": "Gigas",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Whirlwind Maze - Crater"
    ],
    "level": 40,
    "hp": "3,500",
    "mp": "100",
    "exp": 840,
    "ap": 84,
    "gil": 560,
    "resistances": "Immune Gravity",
    "steal": "Gigas Armlet (50.8%)",
    "drop": "Earth Mallet (14.06%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE STEAL & DROP: Whirlwind Maze is one-time only—steal Gigas Armlet (50.8%) and farm Earth Mallet (14.06% drop)!",
    "tactics": "Slow physical bruiser on the first slope of Whirlwind Maze (Lv.40—L4 Suicide drops it to critical HP!). CRITICAL: Do NOT steal Gigas Armlet from a Gigas you want to drop the missable Earth Mallet (14.06%)—successfully stealing cancels an enemy’s item drop in FFVII! Fight separate Gigas for each item."
  },
  {
    "id": "enemy-wind-wing",
    "name": "Wind Wing",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Whirlwind Maze - Winding Path"
    ],
    "level": 36,
    "hp": "1,900",
    "mp": "350",
    "exp": 800,
    "ap": 60,
    "gil": 500,
    "steal": "Hi-Potion (50.8%)",
    "morph": "Phoenix Down",
    "drop": "Phoenix Down (12.7%)",
    "enemySkills": [
      "White Wind"
    ],
    "recovery": "permanent-missable",
    "missableNote": "Whirlwind Maze is one-time only (Zemzelett in Junon plains remains revisitable for White Wind).",
    "tactics": "Immune to Manipulate—must be Confused to cast White Wind on your party (far easier to learn from Zemzelett)."
  },
  {
    "id": "enemy-dragon-rider",
    "name": "Dragon Rider",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Whirlwind Maze - Winding Path"
    ],
    "level": 35,
    "hp": "3,500",
    "mp": "180",
    "exp": 1000,
    "ap": 80,
    "gil": 690,
    "weaknesses": "Wind",
    "resistances": "Immune Earth, Gravity, Water",
    "steal": "Hi-Potion (50.8%)",
    "morph": "Mind Source",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-killbin",
    "name": "Killbin",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Whirlwind Maze - Winding Path"
    ],
    "level": 30,
    "hp": "3,200",
    "mp": "380",
    "exp": 700,
    "ap": 150,
    "gil": 1000,
    "steal": "Turbo Ether (50.8%)",
    "morph": "Mind Source",
    "drop": "Ether (12.7%)"
  },
  {
    "id": "enemy-sculpture",
    "name": "Sculpture",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Whirlwind Maze - Long Straight L/R Road"
    ],
    "level": 32,
    "hp": "1,700",
    "mp": "100",
    "exp": 860,
    "ap": 60,
    "gil": 640,
    "drop": "Tranquilizer (3.2%)"
  },
  {
    "id": "enemy-spiral",
    "name": "Spiral",
    "disc": "disc-2",
    "region": "Mideel & World Islands",
    "category": "normal",
    "locations": [
      "Mideel Area (World Map — 1–2× Spiral escorts Great Chocobos!)"
    ],
    "level": 39,
    "hp": "2,800",
    "mp": "100",
    "exp": 700,
    "ap": 80,
    "gil": 1300,
    "steal": "X-Potion (50.8%)",
    "morph": "Guard Source",
    "drop": "Hi-Potion (12.7%)",
    "tactics": "Morphs into Guard Source (Vitality +1) and serves as the exact escort identifying Great Chocobos on Mideel’s Chocobo tracks (and Lv.36 Chocobuckle Chocobos!)."
  },
  {
    "id": "enemy-sea-worm",
    "name": "Sea Worm",
    "disc": "disc-2",
    "region": "Mideel & World Islands",
    "category": "normal",
    "locations": [
      "Mideel Area beaches (World Map)",
      "North Corel Area beaches (World Map)"
    ],
    "level": 22,
    "hp": "9,000",
    "mp": "200",
    "exp": 1300,
    "ap": 200,
    "gil": 5000,
    "weaknesses": "Ice",
    "resistances": "Absorbs Earth · Immune Gravity · Halves Fire",
    "steal": "Dragon Scales (50.8%)",
    "morph": "Dragon Scales",
    "drop": "Turbo Ether (12.7%)",
    "tactics": "Best Disc 2 pre-Northern Cave EXP/AP/Gil grind (1,300 EXP / 200 AP / 5,000 Gil each)! Weak to Ice, absorbs Earth—sweep with Ice3/Shiva or Conformer + Morph for Dragon Scales."
  },
  {
    "id": "enemy-goblin",
    "name": "Goblin",
    "disc": "disc-2",
    "region": "Mideel & World Islands",
    "category": "normal",
    "locations": [
      "Goblin Island (World Map)"
    ],
    "level": 40,
    "hp": "2,000",
    "mp": "80",
    "exp": 20,
    "ap": 20,
    "gil": 20,
    "steal": "Zeio Nut (12.7%)",
    "drop": "Zeio Nut (12.7%)",
    "enemySkills": [
      "Goblin Punch"
    ],
    "tactics": "Look for Goblins on the forested island in the northeast. Let one cast Goblin Punch on your Enemy Skill wearer. The move costs 0 MP and deals 8× damage when the caster and target are the same level. You can steal a Zeio Nut or wait for one to drop."
  },
  {
    "id": "enemy-cactuer",
    "name": "Cactuer",
    "disc": "disc-1",
    "region": "Corel & Mt. Corel",
    "category": "normal",
    "locations": [
      "Cactus Island (desert island south of Cosmo Canyon)",
      "Corel Area desert coast"
    ],
    "level": 40,
    "hp": "6,000",
    "mp": "120",
    "exp": 1000,
    "ap": 100,
    "gil": 1000,
    "morph": "Tetra Elemental",
    "tactics": "Morphs into UNLIMITED Tetra Elementals (absorbs Fire, Ice, Lightning, and Earth!). Use Yuffie’s Conformer + Morph or Gravity/Demi to weaken before Morphing."
  },
  {
    "id": "enemy-head-hunter",
    "name": "Head Hunter",
    "disc": "disc-2",
    "region": "Mideel & World Islands",
    "category": "normal",
    "locations": [
      "Mideel Area (World Map)"
    ],
    "level": 30,
    "hp": "2,000",
    "mp": "100",
    "exp": 650,
    "ap": 80,
    "gil": 1000,
    "steal": "Tranquilizer (50.8%)",
    "drop": "Ether (12.7%)"
  },
  {
    "id": "enemy-hippogriff",
    "name": "Hippogriff",
    "disc": "disc-2",
    "region": "Mideel & World Islands",
    "category": "normal",
    "locations": [
      "Mideel Area (World Map)"
    ],
    "level": 37,
    "hp": "3,000",
    "mp": "280",
    "exp": 800,
    "ap": 80,
    "gil": 1500,
    "drop": "Echo Screen (3.2%)"
  },
  {
    "id": "enemy-crysales",
    "name": "Crysales",
    "disc": "disc-2",
    "region": "Mideel & World Islands",
    "category": "normal",
    "locations": [
      "Mideel Area (World Map)"
    ],
    "level": 37,
    "hp": "1,500",
    "mp": "100",
    "exp": 800,
    "ap": 80,
    "gil": 600,
    "morph": "Dream Powder",
    "drop": "Ether (12.7%)"
  },
  {
    "id": "enemy-ghost-ship",
    "name": "Ghost Ship",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Underwater Reactor — Glass Tunnel (2nd & 3rd Corridors)"
    ],
    "level": 44,
    "hp": "6,600",
    "mp": "100",
    "exp": 1600,
    "ap": 60,
    "gil": 2000,
    "weaknesses": "Holy, Restore / Phoenix Down (Undead)",
    "resistances": "Immune Earth, Gravity · Halves Water",
    "steal": "Phoenix Down (50.8%)",
    "morph": "Guide Book",
    "drop": "Phoenix Down (12.7%)",
    "tactics": "ESSENTIAL MORPH: Morph Ghost Ship (6,600 HP) into the Guide Book Key Item, then trade Guide Book to the Kalm Traveler for Underwater Materia (removes Emerald Weapon’s 20-minute timer!). Still accessible on Disc 2–3 via Junon elevator."
  },
  {
    "id": "enemy-death-machine",
    "name": "Death Machine",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Path - 1st Corridor",
      "Junon Path - 2nd and 3rd Corridor"
    ],
    "level": 35,
    "hp": "2,500",
    "mp": "150",
    "exp": 900,
    "ap": 80,
    "gil": 1200,
    "steal": "W Machine Gun (12.7%)",
    "enemySkills": [
      "Matra Magic"
    ],
    "tactics": "Junon corridor / Underwater Reactor backup learner for Matra Magic; steals W Machine Gun (Double AP for Barret)."
  },
  {
    "id": "enemy-submarine-crew",
    "name": "Submarine Crew",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Path and the captured submarine, fixed battles (Disc 2)"
    ],
    "level": 32,
    "hp": "1,500",
    "mp": "85",
    "exp": 850,
    "ap": 80,
    "gil": 500,
    "steal": "8inch Cannon (12.7%)",
    "drop": "S-mine (12.7%), Shinra Beta (12.7%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE ARMOR DROP: Last chance for Shinra Beta (12.7% drop) inside the one-time Disc 2 Underwater Reactor dock sequence.",
    "tactics": "Weak to standard AoE attacks; farm Shinra Beta here if you missed stealing from Marines on the Disc 1 Cargo Ship."
  },
  {
    "id": "enemy-underwater-mp",
    "name": "Underwater MP",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Underwater Reactor, fixed battles (Disc 2)"
    ],
    "level": 34,
    "hp": "1,000",
    "mp": "100",
    "exp": 820,
    "ap": 80,
    "gil": 600,
    "steal": "Shinra Alpha (12.7%)",
    "drop": "Grenade (100.0%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE ARMOR STEAL: Steal Shinra Alpha (+77 DEF, 6 linked slots) before leaving the Underwater Reactor!",
    "tactics": "Steal Shinra Alpha immediately—huge mid-Disc 2 armor upgrade alongside Captain and SOLDIER:1st."
  },
  {
    "id": "enemy-captain",
    "name": "Captain",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "The captured submarine’s bridge (Disc 2)"
    ],
    "level": 34,
    "hp": "2,000",
    "mp": "90",
    "exp": 850,
    "ap": 84,
    "gil": 1050,
    "steal": "Shinra Alpha (12.7%)",
    "drop": "S-mine (12.7%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE ARMOR STEAL: Steal Shinra Alpha during the Disc 2 Underwater Reactor raid.",
    "tactics": "Steal Shinra Alpha (12.7% chance) before finishing the dock encounters."
  },
  {
    "id": "enemy-soldier-2nd",
    "name": "SOLDIER:2nd",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Aljunon - Outside Execution Room (During Esc.)",
      "Junon Path - 2nd and 3rd Corridor",
      "Junon Path - Submarine Dock",
      "Junon - Airship Dock (After Escape)",
      "Junon - Airship Dock (During Escape)"
    ],
    "level": 35,
    "hp": "4,000",
    "mp": "340",
    "exp": 1000,
    "ap": 85,
    "gil": 750,
    "steal": "Remedy (12.7%)",
    "drop": "X-Potion (12.7%)"
  },
  {
    "id": "enemy-senior-grunt",
    "name": "Senior Grunt",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Underwater Reactor - Reactor Chamber",
      "Underwater Reactor - Save Point Corridor"
    ],
    "level": 35,
    "hp": "2,600",
    "mp": "245",
    "exp": 930,
    "ap": 90,
    "gil": 800,
    "resistances": "Halves Water"
  },
  {
    "id": "enemy-unknown",
    "name": "Unknown",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Sunken Gelnika — Research Room (Northern Room) & Flooded Cargo Bay"
    ],
    "level": 50,
    "hp": "11,000",
    "mp": "110",
    "exp": 1500,
    "ap": 150,
    "gil": 5000,
    "resistances": "Absorbs Fire",
    "steal": "Fire Armlet (12.7%)",
    "morph": "Power Source",
    "drop": "Light Curtain (3.2%)",
    "tactics": "Sunken Gelnika Power Source Morph target (Strength +1)! Equip Yuffie with Conformer + Morph + Mega All and wear Ribbon against its status counters. Also steals Fire Armlet."
  },
  {
    "id": "enemy-unknown-2",
    "name": "Unknown 2",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Sunken Gelnika — Research Room (Northern Room) & Flooded Cargo Bay"
    ],
    "level": 51,
    "hp": "13,000",
    "mp": "130",
    "exp": 3000,
    "ap": 300,
    "gil": 10000,
    "resistances": "Absorbs Poison",
    "steal": "Aurora Armlet (12.7%)",
    "morph": "Guard Source",
    "drop": "Lunar Curtain (3.2%)",
    "tactics": "Sunken Gelnika Guard Source Morph target (Vitality +1) AND highest AP yield in Gelnika (3,000 EXP / 300 AP / 10,000 Gil)! Also steals Aurora Armlet."
  },
  {
    "id": "enemy-unknown-3",
    "name": "Unknown 3",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Sunken Gelnika — Research Room (Northern Room) & Flooded Cargo Bay"
    ],
    "level": 52,
    "hp": "15,000",
    "mp": "150",
    "exp": 2000,
    "ap": 200,
    "gil": 7500,
    "resistances": "Absorbs Lightning",
    "steal": "Bolt Armlet (12.7%)",
    "morph": "Magic Source",
    "drop": "Holy Torch (3.2%)",
    "tactics": "Sunken Gelnika Magic Source Morph target (Magic +1)! Steals Bolt Armlet; keep Ribbon equipped and finish with Yuffie’s Conformer + Morph."
  },
  {
    "id": "enemy-serpent",
    "name": "Serpent",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Sunken Gelnika — Cargo Room (Flooded Cargo Bay)"
    ],
    "level": 40,
    "hp": "14,000",
    "mp": "290",
    "exp": 1400,
    "ap": 70,
    "gil": 2500,
    "weaknesses": "Wind",
    "resistances": "Absorbs Water · Immune Earth, Gravity",
    "steal": "Water Ring (50.8%)",
    "morph": "Mind Source",
    "drop": "Dragon Scales (12.7%), Stardust (3.2%)",
    "enemySkills": [
      "Aqualung"
    ],
    "tactics": "Sunken Gelnika Mind Source Morph target (Spirit +1) via Yuffie’s Conformer + Morph. Steals Water Ring and teaches Aqualung if missed earlier."
  },
  {
    "id": "enemy-poodler",
    "name": "Poodler",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Sunken Gelnika — Hallway (Connecting Corridor)"
    ],
    "level": 42,
    "hp": "6,000",
    "mp": "220",
    "exp": 900,
    "ap": 70,
    "gil": 2500,
    "steal": "Turbo Ether (50.8%)",
    "morph": "Speed Source",
    "drop": "X-Potion (12.7%)",
    "tactics": "Sunken Gelnika Speed Source Morph target (Dexterity +1)! Low 6,000 HP makes it a 1-hit Morph with Yuffie’s Conformer + Mega All."
  },
  {
    "id": "enemy-bad-rap",
    "name": "Bad Rap",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Sunken Gelnika — Hallway (Connecting Corridor)"
    ],
    "level": 38,
    "hp": "9,000",
    "mp": "120",
    "exp": 1100,
    "ap": 70,
    "gil": 2500,
    "resistances": "Absorbs Poison",
    "steal": "Ink (12.7%)",
    "morph": "Luck Source",
    "drop": "Dazers (12.7%)",
    "tactics": "Sunken Gelnika Luck Source Morph target (Luck +1)! Raising Luck massively boosts Critical Hit and Evasion rates against Ruby & Emerald Weapon. Drops Dazers."
  },
  {
    "id": "enemy-behemoth",
    "name": "Behemoth",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Midgar - Sector 8 Underground (Lower)",
      "Midgar - Sector 8 Underground (Upper)"
    ],
    "level": 45,
    "hp": "7,000",
    "mp": "400",
    "exp": 1500,
    "ap": 100,
    "gil": 2200,
    "steal": "Phoenix Down (50.8%), War Gong (50.8%)",
    "drop": "Stardust (12.7%)",
    "enemySkills": [
      "????"
    ],
    "recovery": "permanent-missable",
    "missableNote": "Only encountered during the one-time Disc 2 Midgar Raid (Jersey in Shinra Mansion remains revisitable for ????).",
    "tactics": "Disc 2 Midgar Raid backup learner for ????; hits hard physically—use Big Guard and Back Row."
  },
  {
    "id": "enemy-soldier-1st",
    "name": "SOLDIER:1st",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Sister Ray - Upper Gantries"
    ],
    "level": 44,
    "hp": "5,000",
    "mp": "400",
    "exp": 960,
    "ap": 90,
    "gil": 2400,
    "steal": "Shinra Alpha (12.7%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE ARMOR STEAL: Last chance to steal Shinra Alpha during the one-time Disc 2 Midgar Raid.",
    "tactics": "Encountered in Midgar Sector 8 / Shinra HQ during the Disc 2 raid. Steal Shinra Alpha and watch out for Silence/Sword of Doom."
  },
  {
    "id": "enemy-shadow-maker",
    "name": "Shadow Maker",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Midgar Raid - Train Tunnel Junctions"
    ],
    "level": 42,
    "hp": "2,000",
    "mp": "120",
    "exp": 500,
    "ap": 25,
    "gil": 500,
    "weaknesses": "Lightning",
    "steal": "Graviball (100.0%)",
    "drop": "Turbo Ether (100.0%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE ITEM STEAL: Last chance to obtain Graviball (100.0% steal) if missed from Deenglow in Disc 1 Train Graveyard.",
    "tactics": "Encountered in Midgar Sector 8 Underground during Disc 2 Raid; steal Graviball before advancing."
  },
  {
    "id": "enemy-maximum-kimaira",
    "name": "Maximum Kimaira",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Sister Ray - Upper Gantries"
    ],
    "level": 49,
    "hp": "4,000",
    "mp": "350",
    "exp": 1200,
    "ap": 90,
    "gil": 3800,
    "morph": "Guard Source"
  },
  {
    "id": "enemy-grosspanzer-big",
    "name": "Grosspanzer-Big",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Sister Ray Base"
    ],
    "level": 46,
    "hp": "4,600",
    "mp": "200",
    "exp": 800,
    "ap": 80,
    "gil": 2100,
    "weaknesses": "Lightning",
    "drop": "8inch Cannon (100.0%)"
  },
  {
    "id": "enemy-crazy-saw",
    "name": "Crazy Saw",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Midgar - Sector 8 Underground (Lower)",
      "Midgar - Sector 8 Underground (Upper)",
      "Midgar Raid - Train Tunnel Junctions"
    ],
    "level": 44,
    "hp": "3,900",
    "mp": "340",
    "exp": 800,
    "ap": 80,
    "gil": 1300,
    "weaknesses": "Lightning",
    "steal": "Mute Mask (50.8%)",
    "morph": "Turbo Ether",
    "drop": "Phoenix Down (12.7%), Ether (12.7%)"
  },
  {
    "id": "enemy-xcannon",
    "name": "XCannon",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Sister Ray - Upper Gantries"
    ],
    "level": 46,
    "hp": "20,000",
    "mp": "100",
    "exp": 2000,
    "ap": 90,
    "gil": 3000,
    "weaknesses": "Lightning",
    "drop": "Turbo Ether (12.7%)"
  },
  {
    "id": "enemy-dragon-zombie",
    "name": "Dragon Zombie",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Graveyard (Hatchery+Spine)"
    ],
    "level": 54,
    "hp": "13,000",
    "mp": "400",
    "exp": 4000,
    "ap": 300,
    "gil": 2800,
    "weaknesses": "Holy, Restore / Phoenix Down (Undead)",
    "steal": "Cauldron (50.8%)",
    "morph": "Vaccine",
    "drop": "Cauldron (12.7%), X-Potion (3.2%)",
    "enemySkills": [
      "Pandora's Box",
      "Shadow Flare"
    ],
    "recovery": "permanent-missable",
    "missableNote": "EXTREME 1-SHOT MISSABLE: Due to a save-file flag bug, ONLY THE VERY FIRST Dragon Zombie killed in your entire playthrough casts Pandora's Box on death!",
    "tactics": "Equip ALL 4 Enemy Skill Materia across living party members BEFORE entering Northern Cave’s right path. Kill the first Dragon Zombie fast (do not drain its 400 MP or Reflect/KO carriers). Break (Petrify) defers the flag. Also teaches Shadow Flare repeatably."
  },
  {
    "id": "enemy-magic-pot",
    "name": "Magic Pot",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Cave — Swamp / Water Area (Left → Upper path, 2nd screen)"
    ],
    "level": 41,
    "hp": "4,096",
    "mp": "128",
    "exp": 8000,
    "ap": 1000,
    "gil": 8500,
    "drop": "Turbo Ether (100.0%)",
    "tactics": "#1 Lv.99 & AP FARM CHAMPION (8,000 EXP / 1,000 AP each)! Completely invulnerable until fed an Elixir (use W-Item duplication for infinite Elixirs). Equip Triple-AP weapons (Apocalypse, Scimitar) + Double-AP Rune Armlets to master All Materia for 1.4M Gil each!"
  },
  {
    "id": "enemy-mover",
    "name": "Mover",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Cave — Swamp / Water Area (Left → Upper path, 2nd screen)"
    ],
    "level": 59,
    "hp": "3,000",
    "mp": "120",
    "exp": 0,
    "ap": 800,
    "gil": 30000,
    "resistances": "Halves Fire, Ice, Lightning, Earth",
    "steal": "Turbo Ether (50.8%)",
    "morph": "Protect Ring",
    "drop": "Turbo Ether (100.0%)",
    "tactics": "#1 AP & GIL FARM CHAMPION: Always spawns in trios for 2,400 AP and 90,000 Gil per battle (0 EXP)! Halves Fire/Ice/Lightning/Earth—sweep with Slash-All, 4×-Cut, or Ultima, OR Morph for unlimited Protect Rings!"
  },
  {
    "id": "enemy-master-tonberry",
    "name": "Master Tonberry",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Cave — Dividing Point, Grassy Area & Swamp (Water Area)"
    ],
    "level": 77,
    "hp": "44,444",
    "mp": "100",
    "exp": 6000,
    "ap": 200,
    "gil": 6800,
    "resistances": "Absorbs Gravity",
    "steal": "Elixir (50.8%)",
    "morph": "Ribbon",
    "drop": "Megalixir (12.7%)",
    "tactics": "UNLIMITED RIBBON MORPH TARGET! 44,444 HP; counters with Everyone’s Grudge (damage = target’s kills × 10). Weaken with Demi3 / Knights / 4×-Cut, then Morph with Yuffie’s Conformer for unlimited Ribbons! Also steals Elixir and drops Megalixir."
  },
  {
    "id": "enemy-pollensalta",
    "name": "Pollensalta",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Graveyard (Hatchery+Spine)"
    ],
    "level": 41,
    "hp": "4,000",
    "mp": "220",
    "exp": 1000,
    "ap": 100,
    "gil": 1000,
    "resistances": "Absorbs Fire",
    "steal": "Hyper (50.8%)",
    "drop": "X-Potion (12.7%)",
    "enemySkills": [
      "Angel Whisper"
    ],
    "tactics": "Northern Cave right-path mage (absorbs Fire). Manipulate to learn Angel Whisper (50 MP full heal + status cure + revive) and keep Ribbon equipped against its status attacks."
  },
  {
    "id": "enemy-dark-dragon",
    "name": "Dark Dragon",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Descent (1st Screen)",
      "Northern Crater - Descent (2nd Screen)",
      "Northern Crater - Descent (3rd Screen - Outer)",
      "Northern Crater - Dividing Point"
    ],
    "level": 57,
    "hp": "14,000",
    "mp": "600",
    "exp": 5000,
    "ap": 350,
    "gil": 2500,
    "resistances": "Immune Lightning",
    "steal": "Dragon Armlet (12.7%)",
    "morph": "Vaccine",
    "drop": "Elixir (12.7%)",
    "enemySkills": [
      "Dragon Force",
      "Laser"
    ],
    "tactics": "Manipulate in Northern Cave to learn Dragon Force (19 MP: +50% DEF/MDEF, stacks to 200%) and Laser (16 MP). Also steals Dragon Armlet and drops Elixir!"
  },
  {
    "id": "enemy-parasite",
    "name": "Parasite",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Descent (1st Screen)",
      "Northern Crater - Descent (2nd Screen)",
      "Northern Crater - Descent (3rd Screen - Outer)",
      "Northern Crater - Dividing Point",
      "Northern Crater - Graveyard (Hatchery+Spine)"
    ],
    "level": 51,
    "hp": "6,000",
    "mp": "300",
    "exp": 1100,
    "ap": 100,
    "gil": 1000,
    "weaknesses": "Wind, Holy",
    "resistances": "Immune Earth",
    "steal": "Remedy (50.8%)",
    "morph": "Remedy",
    "drop": "Remedy (12.7%)",
    "enemySkills": [
      "L5 Death",
      "Magic Breath"
    ],
    "tactics": "Manipulate in Northern Cave to learn L5 Death (protect a Lv.-multiple-of-5 carrier with Death Force or Safety Bit!) and Magic Breath (if missed from Stilva)."
  },
  {
    "id": "enemy-death-dealer",
    "name": "Death Dealer",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Graveyard (Hatchery+Spine)"
    ],
    "level": 48,
    "hp": "7,000",
    "mp": "400",
    "exp": 1800,
    "ap": 200,
    "gil": 1200,
    "resistances": "Immune Restorative",
    "steal": "Turbo Ether (50.8%)",
    "drop": "Kiss of Death (12.7%), X-Potion (12.7%)",
    "enemySkills": [
      "Roulette"
    ],
    "tactics": "Northern Cave right-path clown. Protect your Enemy Skill carrier with Death Force or Safety Bit, then Manipulate Death Dealer to cast Roulette until it targets them."
  },
  {
    "id": "enemy-christopher",
    "name": "Christopher",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Water Area (2nd Screen)"
    ],
    "level": 34,
    "hp": "6,000",
    "mp": "200",
    "exp": 1300,
    "ap": 80,
    "gil": 800,
    "steal": "Earth Drum (12.7%)",
    "drop": "Phoenix Down (12.7%)",
    "enemySkills": [
      "Frog Song"
    ],
    "tactics": "Northern Cave backup learner for Frog Song (paired with Gighee); steals/drops Earth Drum."
  },
  {
    "id": "enemy-gighee",
    "name": "Gighee",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Water Area (2nd Screen)"
    ],
    "level": 34,
    "hp": "5,500",
    "mp": "100",
    "exp": 700,
    "ap": 60,
    "gil": 600,
    "steal": "Elixir (12.7%)",
    "drop": "Ether (12.7%)"
  },
  {
    "id": "enemy-king-behemoth",
    "name": "King Behemoth",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Grassy Area"
    ],
    "level": 60,
    "hp": "18,000",
    "mp": "560",
    "exp": 2000,
    "ap": 250,
    "gil": 950,
    "resistances": "Halves Gravity",
    "steal": "Phoenix Down (50.8%)",
    "drop": "X-Potion (50.8%)"
  },
  {
    "id": "enemy-iron-man",
    "name": "Iron Man",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Cave — Final Descent (below point of no return)"
    ],
    "level": 46,
    "hp": "20,000",
    "mp": "100",
    "exp": 10000,
    "ap": 150,
    "gil": 600,
    "weaknesses": "Water",
    "resistances": "Halves Fire, Ice, Earth",
    "steal": "Elixir (12.7%)",
    "morph": "Escort Guard",
    "drop": "Phoenix Down (12.7%)",
    "tactics": "Massive armored giant on the final descent. Morphs into Escort Guard (male-only elemental null armor) and steals Elixir."
  },
  {
    "id": "enemy-armored-golem",
    "name": "Armored Golem",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Grassy Area"
    ],
    "level": 41,
    "hp": "10,000",
    "mp": "200",
    "exp": 2500,
    "ap": 100,
    "gil": 2680,
    "steal": "Turbo Ether (50.8%)",
    "morph": "Guard Source",
    "drop": "Echo Screen (12.7%)"
  },
  {
    "id": "enemy-allemagne",
    "name": "Allemagne",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Grassy Area",
      "Northern Crater - Water Area (2nd Screen)"
    ],
    "level": 48,
    "hp": "8,000",
    "mp": "200",
    "exp": 1300,
    "ap": 100,
    "gil": 1360,
    "weaknesses": "Wind",
    "resistances": "Immune Earth",
    "steal": "Eye drop (50.8%)",
    "drop": "Eye drop (100.0%)"
  },
  {
    "id": "enemy-gargoyle",
    "name": "Gargoyle",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Descent (1st Screen)",
      "Northern Crater - Descent (2nd Screen)"
    ],
    "level": 43,
    "hp": "2,000",
    "mp": "200",
    "exp": 800,
    "ap": 80,
    "gil": 2500,
    "drop": "Remedy (12.7%)"
  },
  {
    "id": "enemy-scissors",
    "name": "Scissors",
    "disc": "disc-3",
    "region": "Northern Cave",
    "category": "normal",
    "locations": [
      "Northern Crater - Descent (2nd Screen)",
      "Northern Crater - Descent (3rd Screen - Outer)",
      "Northern Crater - Dividing Point"
    ],
    "level": 33,
    "hp": "2,900",
    "mp": "88",
    "exp": 1000,
    "ap": 90,
    "gil": 1400,
    "steal": "Ether (50.8%)",
    "drop": "X-Potion (12.7%)"
  },
  {
    "id": "enemy-wolfmeister",
    "name": "Wolfmeister",
    "disc": "disc-2",
    "region": "Gold Saucer · Battle Square",
    "category": "normal",
    "locations": [
      "Battle Square",
      "Huge Materia train, fixed battles (Disc 2)"
    ],
    "level": 43,
    "hp": "10,000",
    "mp": "200",
    "exp": 10000,
    "ap": 100,
    "gil": 600,
    "weaknesses": "Water",
    "enemySkills": [
      "Big Guard"
    ],
    "tactics": "Battle Square / Mt. Corel backup learner for Big Guard (requires Manipulate; Beachplug on Costa del Sol coast is much easier)."
  },
  {
    "id": "enemy-ho-chu",
    "name": "Ho-chu",
    "disc": "disc-2",
    "region": "Gold Saucer · Battle Square",
    "category": "normal",
    "locations": [
      "Gold Saucer — Battle Square"
    ],
    "level": 39,
    "hp": "4,300",
    "mp": "290",
    "exp": 750,
    "ap": 70,
    "gil": 2500,
    "weaknesses": "Water",
    "resistances": "Absorbs Poison · Immune Gravity",
    "steal": "Circlet (12.7%)",
    "morph": "Ribbon",
    "tactics": "Battle Square Special Battle (Round 2) plant monster that Morphs into a PERMANENT Ribbon and steals a permanent Circlet—stolen and morphed items gained inside Battle Square ARE kept in your inventory on exit (fastest mid/endgame Ribbon farm alongside Master Tonberry in Northern Cave)!"
  },
  {
    "id": "enemy-tonberry",
    "name": "Tonberry",
    "disc": "disc-2",
    "region": "Gold Saucer · Battle Square",
    "category": "normal",
    "locations": [
      "Battle Square"
    ],
    "level": 25,
    "hp": "15,000",
    "mp": "250",
    "exp": 999,
    "ap": 99,
    "gil": 999,
    "resistances": "Immune Gravity",
    "steal": "Turbo Ether (12.7%)",
    "morph": "Elixir",
    "drop": "Phoenix Down (12.7%)"
  },
  {
    "id": "enemy-mighty-grunt",
    "name": "Mighty Grunt",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floors 2F–3F",
      "Shinra HQ - Floor 59 (Mandatory Keycard 60 Squad)"
    ],
    "level": 12,
    "hp": "230",
    "mp": "0",
    "exp": 50,
    "ap": 5,
    "gil": 98,
    "steal": "Tranquilizer (50.8%), Grenade (12.7%)",
    "drop": "Tranquilizer (12.7%)",
    "tactics": "Drops mandatory Keycard 60 in the scripted 59F squad battle! High Defense/MDef while armored; breaks into Unarmored form below 50% HP and targets the highest-HP ally with Double Shot."
  },
  {
    "id": "enemy-aero-combatant",
    "name": "Aero Combatant",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Sector 7 Support Pillar (Stairwells & Platforms)",
      "Gold Saucer - Battle Square"
    ],
    "level": 11,
    "hp": "190",
    "mp": "0",
    "exp": 40,
    "ap": 4,
    "gil": 110,
    "weaknesses": "Gravity, Wind",
    "resistances": "Immune Earth",
    "steal": "Potion (50.8%)",
    "morph": "Potion",
    "drop": "Potion (12.7%)",
    "tactics": "Makes up 100% of random encounters on the one-time Sector 7 Support Pillar climb; starts airborne (Earth-immune) with a 50% chance to land each time it is struck."
  },
  {
    "id": "enemy-scrutin-eye",
    "name": "Scrutin Eye",
    "disc": "disc-1",
    "region": "Cargo Ship & Costa del Sol",
    "category": "normal",
    "locations": [
      "Shinra Cargo Ship (Hold & Engine Room)",
      "Gold Saucer - Battle Square"
    ],
    "level": 15,
    "hp": "240",
    "mp": "60",
    "exp": 80,
    "ap": 8,
    "gil": 120,
    "weaknesses": "Wind",
    "resistances": "Immune Earth, Water",
    "steal": "Ether (50.8%)",
    "morph": "Turbo Ether",
    "drop": "Ether (3.2%)",
    "tactics": "Half of all encounters on the one-time Shinra Cargo Ship. Inflicts Confusion with Stare—Steal easy Ethers (50.8%) before defeating."
  },
  {
    "id": "enemy-ceasar",
    "name": "Ceasar",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar Sewers (One-Time)",
      "Gold Saucer - Battle Square"
    ],
    "level": 8,
    "hp": "120",
    "mp": "0",
    "exp": 23,
    "ap": 2,
    "gil": 55,
    "weaknesses": "Ice",
    "steal": "Tranquilizer (12.7%)",
    "morph": "Potion",
    "drop": "Potion (12.7%), Tranquilizer (3.2%)",
    "tactics": "One of only two random Sewer enemies (with Sahagin). High physical Defense and escalates to double attacks near 30 HP—burst cleanly with Ice magic."
  },
  {
    "id": "enemy-grangalan",
    "name": "Grangalan",
    "disc": "disc-1",
    "region": "Corel & Mt. Corel",
    "category": "normal",
    "locations": [
      "Corel Area (World Map Grass)",
      "Gold Saucer Area (World Map Grass)",
      "Gongaga Area (World Map Grass)"
    ],
    "level": 16,
    "hp": "550",
    "mp": "60",
    "exp": 88,
    "ap": 10,
    "gil": 220,
    "resistances": "Immune Earth, Gravity, Water",
    "drop": "Hi-Potion (12.7%)",
    "tactics": "Makes up 100% of Corel Area grass encounters. Summons nested Grangalan Jr. and Grangalan Jr. Jr. dolls when damaged—clear quickly with AoE magic (Beta, Fire2, or Bolt2)."
  },
  {
    "id": "enemy-battery-cap",
    "name": "Battery Cap",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibel Area Forest (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 24,
    "hp": "640",
    "mp": "58",
    "exp": 270,
    "ap": 32,
    "gil": 386,
    "steal": "Dazers (50.8%)",
    "drop": "Eye Drop (12.7%)",
    "tactics": "This is the earliest enemy you can return to for Dazers on Disc 1 (50.8% Steal). Stock up; Dazers can paralyze some tough enemies. Its Stun Needle can also paralyze you."
  },
  {
    "id": "enemy-nibel-wolf",
    "name": "Nibel Wolf",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibel Area (World Map Grass)",
      "Rocket Launch Pad Area (World Map Grass)"
    ],
    "level": 23,
    "hp": "700",
    "mp": "0",
    "exp": 265,
    "ap": 24,
    "gil": 260,
    "steal": "Luchile Nut (12.7%)",
    "morph": "Hi-Potion",
    "drop": "Luchile Nut (12.7%)",
    "tactics": "Only monster source of Luchile Nut (also sold at Chocobo Farm post-Highwind). Howls to buff allies—sweep packs with AoE attacks."
  },
  {
    "id": "enemy-attack-squad",
    "name": "Attack Squad",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "normal",
    "locations": [
      "Wutai (Mandatory Materia Theft Battles)",
      "Junon Escape & Rocket Town (Disc 2 Fixed Battles)",
      "Corel Coal Train (Disc 2)"
    ],
    "level": 34,
    "hp": "1,300",
    "mp": "100",
    "exp": 300,
    "ap": 10,
    "gil": 420,
    "steal": "8inch Cannon (12.7%)",
    "drop": "S-Mine (12.7%)",
    "recovery": "permanent-missable",
    "missableNote": "PERMANENTLY MISSABLE ITEM STEAL WINDOW: Fought in one-time fixed story battles (Wutai with no Materia, then Disc 2 Junon/Rocket Town/Corel Train); steal 8inch Cannon (12.7%) on Disc 2 (Grosspanzer-Big also drops 100% in Midgar Raid).",
    "tactics": "In Wutai’s Materia-less ambush, rely on high-ATK weapons, Limit Breaks, and battle items; in Disc 2 fixed fights, Steal 8inch Cannon if collecting early."
  },
  {
    "id": "enemy-grenade",
    "name": "Grenade",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Whirlwind Maze (One-Time Crater)"
    ],
    "level": 32,
    "hp": "2,000",
    "mp": "0",
    "exp": 900,
    "ap": 100,
    "gil": 400,
    "resistances": "Immune Earth · Halves Fire",
    "steal": "Right Arm (12.7%)",
    "morph": "Right Arm",
    "drop": "Right Arm (12.7%)",
    "tactics": "LETHAL COUNTER TRAP: Below 25% HP it counters every hit with Bomb Blast (~2,000+ self-destruct damage)! Kill from above 25% HP in one burst or Morph cleanly for Right Arm."
  },
  {
    "id": "enemy-gas-ducter",
    "name": "Gas Ducter",
    "disc": "disc-2",
    "region": "Corel & Mt. Corel",
    "category": "normal",
    "locations": [
      "Corel Runaway Coal Train — Cars 1–2 (Huge Materia #1)",
      "Gold Saucer - Battle Square"
    ],
    "level": 42,
    "hp": "3,000",
    "mp": "200",
    "exp": 900,
    "ap": 75,
    "gil": 1100,
    "resistances": "Absorbs Poison",
    "tactics": "Mandatory timed Huge Materia #1 battle! Smog Alert inflicts Sleep, Poison, Confusion, and Darkness at once—equip Ribbon/Star Pendant and burn fast with Magic Breath, Trine, or Summons to save clock time."
  },
  {
    "id": "enemy-diablo",
    "name": "Diablo",
    "disc": "disc-2",
    "region": "Ancient Forest",
    "category": "normal",
    "locations": [
      "Ancient Forest (All Screens)"
    ],
    "level": 41,
    "hp": "4,000",
    "mp": "200",
    "exp": 1100,
    "ap": 70,
    "gil": 1100,
    "resistances": "Immune Fire, Ice",
    "tactics": "One of only three Ancient Forest enemies. Nullifies Fire & Ice and counters Fire/Ice spells aggressively—stick to non-elemental physicals, Lightning, or Ultima."
  },
  {
    "id": "enemy-rilfsak",
    "name": "Rilfsak",
    "disc": "disc-2",
    "region": "Ancient Forest",
    "category": "normal",
    "locations": [
      "Ancient Forest (All Screens)"
    ],
    "level": 40,
    "hp": "2,000",
    "mp": "500",
    "exp": 1000,
    "ap": 70,
    "gil": 900,
    "resistances": "Immune Earth",
    "drop": "X-Potion (12.7%)",
    "tactics": "Ancient Forest’s fragile caster—drains HP/MP and casts Quake2/Sleepel. Drops X-Potions (12.7%); focus down first before Diablo."
  },
  {
    "id": "enemy-cromwell",
    "name": "Cromwell",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Midgar - Sector 8 Underground (Lower & Upper, Disc 2 One-Time)"
    ],
    "level": 42,
    "hp": "3,500",
    "mp": "120",
    "exp": 800,
    "ap": 80,
    "gil": 1500,
    "weaknesses": "Lightning",
    "drop": "8inch Cannon (3.2%)",
    "recovery": "permanent-missable",
    "missableNote": "One-time Disc 2 Midgar Raid enemy and secondary drop source (3.2%) for missable 8inch Cannon (Grosspanzer-Big guarantees 100% drop shortly after).",
    "tactics": "Primary Sector 8 Underground tank; vulnerable to Bolt3/Trine (200% Lightning)."
  },
  {
    "id": "enemy-grosspanzer-small",
    "name": "Grosspanzer-Small",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Midgar Raid — Sister Ray Base (Disc 2 One-Time)"
    ],
    "level": 42,
    "hp": "2,900",
    "mp": "160",
    "exp": 600,
    "ap": 80,
    "gil": 700,
    "weaknesses": "Lightning",
    "tactics": "Small turret component paired with Grosspanzer-Big and Grosspanzer-Mobile at the Sister Ray base—sweep the entire 3-part assembly with Bolt3+All, Trine, or Ramuh."
  },
  {
    "id": "enemy-grosspanzer-mobile",
    "name": "Grosspanzer-Mobile",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Midgar Raid — Sister Ray Base (Disc 2 One-Time)"
    ],
    "level": 50,
    "hp": "10,000",
    "mp": "300",
    "exp": 400,
    "ap": 80,
    "gil": 1400,
    "weaknesses": "Lightning",
    "tactics": "Heavy 10,000 HP chassis of the 3-part Grosspanzer formation at Sister Ray Base. Destroy Grosspanzer-Big and Small first or melt all three simultaneously with Lightning magic."
  },
  {
    "id": "enemy-chuse-tank",
    "name": "Chuse Tank",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Sector 4 Plate & Train Tunnel",
      "Gold Saucer - Battle Square"
    ],
    "level": 6,
    "hp": "36",
    "mp": "0",
    "exp": 23,
    "ap": 2,
    "gil": 30,
    "steal": "Potion (50.8%)",
    "morph": "Potion",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-blugu",
    "name": "Blugu",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Sector 4 Plate & Train Tunnel",
      "Gold Saucer - Battle Square"
    ],
    "level": 4,
    "hp": "120",
    "mp": "0",
    "exp": 18,
    "ap": 2,
    "gil": 35,
    "weaknesses": "Lightning, Wind",
    "resistances": "Immune Earth",
    "steal": "Eye Drop (50.8%)",
    "morph": "Potion",
    "drop": "Potion (12.7%)",
    "tactics": "High early HP/Defense and can inflict Sleep with Hell Bubbles—zap with Bolt."
  },
  {
    "id": "enemy-blood-taste",
    "name": "Blood Taste",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Mako Reactor No. 5 (Entrance & Piping)"
    ],
    "level": 8,
    "hp": "72",
    "mp": "0",
    "exp": 24,
    "ap": 2,
    "gil": 32,
    "steal": "Eye Drop (50.8%)",
    "morph": "Potion",
    "drop": "Antidote (12.7%)",
    "tactics": "Drains HP with Tentacle Drain when low; drops early Antidotes."
  },
  {
    "id": "enemy-proto-machinegun",
    "name": "Proto Machinegun",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Mako Reactor No. 5 (Piping & Valve Room)"
    ],
    "level": 4,
    "hp": "100",
    "mp": "0",
    "exp": 16,
    "ap": 2,
    "gil": 15,
    "weaknesses": "Lightning",
    "morph": "Potion",
    "tactics": "Targets the lowest-HP party member every other turn; clear groups with Bolt+All."
  },
  {
    "id": "enemy-corneos-lackey",
    "name": "Corneo’s Lackey",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Wall Market — Don Corneo’s Mansion (Fixed Story Battle)"
    ],
    "level": 8,
    "hp": "42",
    "mp": "0",
    "exp": 8,
    "ap": 0,
    "gil": 10,
    "morph": "Potion"
  },
  {
    "id": "enemy-scotch",
    "name": "Scotch",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Wall Market — Don Corneo’s Mansion (Fixed Story Battle)"
    ],
    "level": 11,
    "hp": "150",
    "mp": "0",
    "exp": 22,
    "ap": 0,
    "gil": 60,
    "morph": "Potion",
    "tactics": "Switches to double-shot gunfire once provoked or when his lackeys fall—burst him down first."
  },
  {
    "id": "enemy-cripshay",
    "name": "Cripshay",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Midgar - Train Graveyard (South & North)",
      "Gold Saucer - Battle Square"
    ],
    "level": 8,
    "hp": "100",
    "mp": "0",
    "exp": 26,
    "ap": 3,
    "gil": 53,
    "steal": "Potion (50.8%)",
    "morph": "Potion",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-warning-board",
    "name": "Warning Board",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floors 67F–68F (Pre- & Post-Escape)"
    ],
    "level": 12,
    "hp": "270",
    "mp": "0",
    "exp": 38,
    "ap": 4,
    "gil": 75,
    "resistances": "Immune Lightning",
    "tactics": "Lightning-immune security panel that deploys Machine Gun and Laser Cannon turrets—use physicals or Fire/Ice to disable it fast."
  },
  {
    "id": "enemy-machine-gun",
    "name": "Machine Gun",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floors 67F–68F (Summoned by Warning Board)"
    ],
    "level": 8,
    "hp": "155",
    "mp": "0",
    "exp": 5,
    "ap": 0,
    "gil": 0,
    "weaknesses": "Lightning",
    "morph": "Hi-Potion",
    "tactics": "Turret deployed by Warning Board; weak to Lightning and vanishes if the Warning Board is destroyed."
  },
  {
    "id": "enemy-laser-cannon",
    "name": "Laser Cannon",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floors 67F–68F (Summoned by Warning Board)"
    ],
    "level": 8,
    "hp": "155",
    "mp": "0",
    "exp": 5,
    "ap": 0,
    "gil": 0,
    "weaknesses": "Lightning",
    "morph": "Hi-Potion",
    "tactics": "Turret deployed by Warning Board whose Paralaser can inflict Paralysis—destroy with Bolt or defeat the Warning Board directly."
  },
  {
    "id": "enemy-vargid-police",
    "name": "Vargid Police",
    "disc": "disc-1",
    "region": "Midgar",
    "category": "normal",
    "locations": [
      "Shinra HQ - Floors 67F–68F",
      "Gold Saucer - Battle Square"
    ],
    "level": 9,
    "hp": "140",
    "mp": "28",
    "exp": 44,
    "ap": 7,
    "gil": 40,
    "steal": "Tranquilizer (50.8%)",
    "morph": "Tranquilizer",
    "drop": "Phoenix Down (100.0%)",
    "tactics": "Guaranteed 100% Phoenix Down drop IF defeated before dropping below 25% HP (otherwise it self-destructs with Suicide, forfeiting its drop!)."
  },
  {
    "id": "enemy-devil-ride",
    "name": "Devil Ride",
    "disc": "disc-1",
    "region": "Grasslands & Midgar Area",
    "category": "normal",
    "locations": [
      "Midgar Area (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 13,
    "hp": "240",
    "mp": "0",
    "exp": 60,
    "ap": 6,
    "gil": 100,
    "steal": "Hi-Potion (50.8%)",
    "morph": "Hi-Potion",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-prowler",
    "name": "Prowler",
    "disc": "disc-1",
    "region": "Grasslands & Midgar Area",
    "category": "normal",
    "locations": [
      "Midgar Area (World Map)"
    ],
    "level": 12,
    "hp": "150",
    "mp": "0",
    "exp": 55,
    "ap": 5,
    "gil": 160,
    "steal": "Ether (50.8%)",
    "morph": "Hi-Potion",
    "drop": "Potion (12.7%)",
    "tactics": "Early World Map Ether steal (50.8%) outside Midgar/Kalm—great for early Gil (750G sell value per Ether)!"
  },
  {
    "id": "enemy-nerosuferoth",
    "name": "Nerosuferoth",
    "disc": "disc-1",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Junon Area (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 16,
    "hp": "150",
    "mp": "20",
    "exp": 53,
    "ap": 5,
    "gil": 146,
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-needle-kiss",
    "name": "Needle Kiss",
    "disc": "disc-1",
    "region": "Corel & Mt. Corel",
    "category": "normal",
    "locations": [
      "Corel Area (World Map)",
      "Mt. Corel",
      "Gold Saucer - Battle Square"
    ],
    "level": 17,
    "hp": "180",
    "mp": "40",
    "exp": 75,
    "ap": 8,
    "gil": 130,
    "weaknesses": "Wind",
    "resistances": "Immune Earth, Lightning",
    "steal": "Soft (50.8%)",
    "morph": "Remedy",
    "drop": "Bolt Plume (12.7%)"
  },
  {
    "id": "enemy-flapbeat",
    "name": "Flapbeat",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "normal",
    "locations": [
      "Gold Saucer Area (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 18,
    "hp": "330",
    "mp": "60",
    "exp": 140,
    "ap": 15,
    "gil": 186,
    "weaknesses": "Wind",
    "resistances": "Immune Earth",
    "steal": "T/S Bomb (50.8%)",
    "morph": "T/S Bomb",
    "drop": "T/S Bomb (12.7%)",
    "tactics": "Flapbeat carries T/S Bomb, an item that casts Demi2."
  },
  {
    "id": "enemy-joker",
    "name": "Joker",
    "disc": "disc-1",
    "region": "Gold Saucer & Corel Prison",
    "category": "normal",
    "locations": [
      "Gold Saucer Area (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 18,
    "hp": "370",
    "mp": "0",
    "exp": 150,
    "ap": 30,
    "gil": 260,
    "weaknesses": "Wind",
    "resistances": "Immune Earth",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-kimara-bug",
    "name": "Kimara Bug",
    "disc": "disc-1",
    "region": "Gongaga",
    "category": "normal",
    "locations": [
      "Gongaga Area (World Map & Jungle)",
      "Gold Saucer - Battle Square"
    ],
    "level": 19,
    "hp": "700",
    "mp": "25",
    "exp": 190,
    "ap": 19,
    "gil": 278,
    "resistances": "Immune Gravity",
    "steal": "Spider Web (50.8%)",
    "morph": "Hourglass",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-skeeskee",
    "name": "Skeeskee",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "normal",
    "locations": [
      "Cosmo Area (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 20,
    "hp": "540",
    "mp": "0",
    "exp": 222,
    "ap": 22,
    "gil": 222,
    "steal": "Tranquilizer (50.8%)",
    "morph": "Hyper",
    "drop": "Hyper (12.7%)"
  },
  {
    "id": "enemy-heg",
    "name": "Heg",
    "disc": "disc-1",
    "region": "Cosmo Canyon & Cave of the Gi",
    "category": "normal",
    "locations": [
      "Cave of the Gi (One-Time)",
      "Gold Saucer - Battle Square"
    ],
    "level": 22,
    "hp": "400",
    "mp": "0",
    "exp": 250,
    "ap": 20,
    "gil": 240,
    "weaknesses": "Ice",
    "resistances": "Absorbs Poison",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-valron",
    "name": "Valron",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibel Area (World Map)",
      "Rocket Launch Pad Area (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 24,
    "hp": "950",
    "mp": "80",
    "exp": 300,
    "ap": 30,
    "gil": 300,
    "morph": "Hi-Potion",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-bahba-velamyu",
    "name": "Bahba Velamyu",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Nibel Area (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 23,
    "hp": "640",
    "mp": "40",
    "exp": 285,
    "ap": 20,
    "gil": 280,
    "morph": "Mute Mask",
    "drop": "Mute Mask (12.7%)"
  },
  {
    "id": "enemy-velcher-task",
    "name": "Velcher Task",
    "disc": "disc-1",
    "region": "Rocket Town",
    "category": "normal",
    "locations": [
      "Rocket Launch Pad Area (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 26,
    "hp": "900",
    "mp": "28",
    "exp": 320,
    "ap": 31,
    "gil": 350,
    "resistances": "Absorbs Poison",
    "steal": "Remedy (50.8%)",
    "morph": "Remedy",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-mirage",
    "name": "Mirage",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Shinra Mansion (1F–2F & Basement)"
    ],
    "level": 24,
    "hp": "570",
    "mp": "0",
    "exp": 290,
    "ap": 22,
    "gil": 280,
    "drop": "Mirror (12.7%)",
    "tactics": "Sole enemy source of the Mirror (AoE Reflect) battle item."
  },
  {
    "id": "enemy-sonic-speed",
    "name": "Sonic Speed",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Mt. Nibel (Trails & Caves)",
      "Gold Saucer - Battle Square"
    ],
    "level": 26,
    "hp": "750",
    "mp": "50",
    "exp": 370,
    "ap": 28,
    "gil": 330,
    "weaknesses": "Wind",
    "resistances": "Immune Earth",
    "steal": "Ether (12.7%)",
    "morph": "Speed Drink",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-twin-brain",
    "name": "Twin Brain",
    "disc": "disc-1",
    "region": "Nibelheim & Mt. Nibel",
    "category": "normal",
    "locations": [
      "Mt. Nibel (Caves)",
      "Gold Saucer - Battle Square"
    ],
    "level": 25,
    "hp": "400",
    "mp": "20",
    "exp": 340,
    "ap": 32,
    "gil": 320,
    "steal": "Ether (50.8%)",
    "morph": "Turbo Ether",
    "drop": "Ether (12.7%)"
  },
  {
    "id": "enemy-bizarre-bug",
    "name": "Bizarre Bug",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "normal",
    "locations": [
      "Wutai Area (World Map)",
      "Mt. Da-Chao",
      "Gold Saucer - Battle Square"
    ],
    "level": 28,
    "hp": "975",
    "mp": "0",
    "exp": 420,
    "ap": 40,
    "gil": 340,
    "drop": "X-Potion (100.0%)",
    "tactics": "Guaranteed 100% X-Potion drop—great Wutai Area healing supply farm."
  },
  {
    "id": "enemy-jayjujayme",
    "name": "Jayjujayme",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "normal",
    "locations": [
      "Mt. Da-Chao (Wutai)",
      "Gold Saucer - Battle Square"
    ],
    "level": 28,
    "hp": "640",
    "mp": "20",
    "exp": 410,
    "ap": 35,
    "gil": 350,
    "drop": "Remedy (12.7%), Deadly Waste (12.7%), X-Potion (12.7%)"
  },
  {
    "id": "enemy-tail-vault",
    "name": "Tail Vault",
    "disc": "disc-1",
    "region": "Wutai & Da-Chao",
    "category": "normal",
    "locations": [
      "Wutai Area (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 28,
    "hp": "960",
    "mp": "0",
    "exp": 440,
    "ap": 36,
    "gil": 380,
    "drop": "Phoenix Down (100.0%)"
  },
  {
    "id": "enemy-kelzmelzer",
    "name": "Kelzmelzer",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "normal",
    "locations": [
      "Woodlands Area (World Map)",
      "Temple of the Ancients",
      "Gold Saucer - Battle Square"
    ],
    "level": 30,
    "hp": "800",
    "mp": "0",
    "exp": 410,
    "ap": 35,
    "gil": 400,
    "steal": "Antidote (50.8%)",
    "morph": "Antidote",
    "drop": "Potion (12.7%)"
  },
  {
    "id": "enemy-slaps",
    "name": "Slaps",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "normal",
    "locations": [
      "Woodlands Area (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 29,
    "hp": "900",
    "mp": "50",
    "exp": 370,
    "ap": 30,
    "gil": 450,
    "weaknesses": "Wind",
    "resistances": "Immune Earth",
    "morph": "Hyper",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-tonadu",
    "name": "Tonadu",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "normal",
    "locations": [
      "Woodlands Area (World Map)",
      "Corel & Icicle Areas (World Map)",
      "Gold Saucer - Battle Square"
    ],
    "level": 30,
    "hp": "1,600",
    "mp": "0",
    "exp": 600,
    "ap": 45,
    "gil": 600,
    "weaknesses": "Wind",
    "resistances": "Immune Earth, Water",
    "steal": "Bird Wing (100.0%)",
    "drop": "Bird Wing (100.0%)",
    "tactics": "Easy 100% Steal/Drop source of Bird Wing (AoE Wind damage item)."
  },
  {
    "id": "enemy-under-lizard",
    "name": "Under Lizard",
    "disc": "disc-1",
    "region": "Woodland & Temple of the Ancients",
    "category": "normal",
    "locations": [
      "Woodlands Area (World Map)",
      "Goblin Island & Cactus Island (World Map)",
      "Temple of the Ancients"
    ],
    "level": 29,
    "hp": "1,400",
    "mp": "140",
    "exp": 440,
    "ap": 45,
    "gil": 420,
    "steal": "Remedy (50.8%)",
    "morph": "Remedy",
    "drop": "Remedy (12.7%)"
  },
  {
    "id": "enemy-malldancer",
    "name": "Malldancer",
    "disc": "disc-1",
    "region": "Corel Valley & Forgotten Capital",
    "category": "normal",
    "locations": [
      "Corel Valley",
      "Gold Saucer - Battle Square"
    ],
    "level": 32,
    "hp": "600",
    "mp": "100",
    "exp": 500,
    "ap": 56,
    "gil": 700,
    "resistances": "Immune Earth, Water",
    "steal": "Phoenix Down (12.7%)",
    "morph": "X-Potion",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-hungry",
    "name": "Hungry",
    "disc": "disc-1",
    "region": "Corel Valley & Forgotten Capital",
    "category": "normal",
    "locations": [
      "Corel Valley",
      "Corel Valley Cave",
      "Great Glacier"
    ],
    "level": 33,
    "hp": "2,000",
    "mp": "100",
    "exp": 700,
    "ap": 60,
    "gil": 600,
    "drop": "Ether (12.7%)",
    "tactics": "Shrinks allies with Mini before eating them—carry Cornucopia or White Cape/Ribbon."
  },
  {
    "id": "enemy-grimguard",
    "name": "Grimguard",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Corel Valley Cave (Disc 2)"
    ],
    "level": 31,
    "hp": "880",
    "mp": "120",
    "exp": 600,
    "ap": 45,
    "gil": 560,
    "steal": "Shrivel (50.8%)",
    "drop": "Shrivel (12.7%)"
  },
  {
    "id": "enemy-shred",
    "name": "Shred",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Great Glacier",
      "Gold Saucer - Battle Square"
    ],
    "level": 32,
    "hp": "900",
    "mp": "100",
    "exp": 500,
    "ap": 40,
    "gil": 950,
    "weaknesses": "Fire, Wind",
    "resistances": "Immune Ice, Earth, Water",
    "drop": "Ether (3.2%)"
  },
  {
    "id": "enemy-frozen-nail",
    "name": "Frozen Nail",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Great Glacier",
      "Gold Saucer - Battle Square"
    ],
    "level": 28,
    "hp": "1,300",
    "mp": "100",
    "exp": 520,
    "ap": 50,
    "gil": 800
  },
  {
    "id": "enemy-ice-golem",
    "name": "Ice Golem",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Great Glacier",
      "Gold Saucer - Battle Square"
    ],
    "level": 40,
    "hp": "4,000",
    "mp": "300",
    "exp": 1000,
    "ap": 70,
    "gil": 1500,
    "resistances": "Absorbs Ice",
    "steal": "Hi-Potion (50.8%)",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-magnade",
    "name": "Magnade",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Great Glacier",
      "Gold Saucer - Battle Square"
    ],
    "level": 35,
    "hp": "1,000",
    "mp": "100",
    "exp": 980,
    "ap": 50,
    "gil": 1200,
    "weaknesses": "Fire, Gravity",
    "steal": "Phoenix Down (50.8%)",
    "drop": "X-Potion (12.7%)"
  },
  {
    "id": "enemy-zolokalter",
    "name": "Zolokalter",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Gaea’s Cliff (One-Time)",
      "Gold Saucer - Battle Square"
    ],
    "level": 30,
    "hp": "950",
    "mp": "90",
    "exp": 700,
    "ap": 60,
    "gil": 700,
    "resistances": "Absorbs Poison",
    "morph": "Antidote",
    "drop": "X-Potion (12.7%)"
  },
  {
    "id": "enemy-cuahl",
    "name": "Cuahl",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Gaea’s Cliff (One-Time)",
      "Gold Saucer - Battle Square"
    ],
    "level": 33,
    "hp": "1,300",
    "mp": "60",
    "exp": 720,
    "ap": 70,
    "gil": 800,
    "steal": "Tranquilizer (50.8%)",
    "morph": "Tranquilizer",
    "drop": "Hi-Potion (12.7%)"
  },
  {
    "id": "enemy-gremlin",
    "name": "Gremlin",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Whirlwind Maze (One-Time)",
      "Gold Saucer - Battle Square"
    ],
    "level": 36,
    "hp": "1,500",
    "mp": "100",
    "exp": 750,
    "ap": 60,
    "gil": 750,
    "steal": "Tent (50.8%)",
    "morph": "X-Potion",
    "drop": "Shrivel (12.7%)"
  },
  {
    "id": "enemy-ironite",
    "name": "Ironite",
    "disc": "disc-2",
    "region": "Icicle, Glacier & Whirlwind Maze",
    "category": "normal",
    "locations": [
      "Whirlwind Maze (One-Time)",
      "Gold Saucer - Battle Square"
    ],
    "level": 30,
    "hp": "2,400",
    "mp": "100",
    "exp": 900,
    "ap": 48,
    "gil": 680,
    "steal": "Phoenix Down (12.7%)",
    "drop": "Hi-Potion (3.2%)"
  },
  {
    "id": "enemy-roulette-cannon",
    "name": "Roulette Cannon",
    "disc": "disc-2",
    "region": "Mythril Mine & Junon",
    "category": "normal",
    "locations": [
      "Upper Junon — Airport Escape (Disc 2 One-Time)"
    ],
    "level": 38,
    "hp": "3,000",
    "mp": "200",
    "exp": 1200,
    "ap": 100,
    "gil": 1600,
    "weaknesses": "Lightning",
    "resistances": "Immune Poison",
    "drop": "X-Potion (100.0%)"
  },
  {
    "id": "enemy-slalom",
    "name": "Slalom",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Path (Disc 2)"
    ],
    "level": 37,
    "hp": "1,600",
    "mp": "30",
    "exp": 700,
    "ap": 70,
    "gil": 1500,
    "resistances": "Absorbs Poison",
    "steal": "Smoke Bomb (12.7%)",
    "morph": "Hi-Potion",
    "drop": "Deadly Waste (12.7%)"
  },
  {
    "id": "enemy-guard-system",
    "name": "Guard System",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Path (Disc 2)"
    ],
    "level": 35,
    "hp": "2,200",
    "mp": "200",
    "exp": 1100,
    "ap": 80,
    "gil": 1200,
    "resistances": "Immune Lightning",
    "drop": "Molotov (3.2%)",
    "tactics": "Lightning-immune security console that summons Quick Machine Gun turrets—burst with non-Lightning magic or physicals."
  },
  {
    "id": "enemy-quick-machine-gun",
    "name": "Quick Machine Gun",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Path (Disc 2, Summoned by Guard System)"
    ],
    "level": 20,
    "hp": "1,000",
    "mp": "0",
    "exp": 600,
    "ap": 60,
    "gil": 300,
    "weaknesses": "Lightning",
    "morph": "Hi-Potion",
    "tactics": "Summoned by Guard System; weak to Lightning and disappears if Guard System is destroyed."
  },
  {
    "id": "enemy-diver-nest",
    "name": "Diver Nest",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Underwater Reactor (Disc 2)"
    ],
    "level": 38,
    "hp": "2,800",
    "mp": "100",
    "exp": 1340,
    "ap": 60,
    "gil": 1250,
    "resistances": "Immune Earth · Halves Water",
    "drop": "X-Potion (3.2%)"
  },
  {
    "id": "enemy-corvette",
    "name": "Corvette",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Underwater Reactor (Disc 2)"
    ],
    "level": 36,
    "hp": "3,200",
    "mp": "260",
    "exp": 1050,
    "ap": 60,
    "gil": 2200,
    "resistances": "Immune Earth · Halves Water",
    "steal": "Hyper (12.7%)",
    "morph": "Light Curtain",
    "drop": "Loco Weed (12.7%)"
  },
  {
    "id": "enemy-gun-carrier",
    "name": "Gun Carrier",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Underwater Reactor (Disc 2)"
    ],
    "level": 39,
    "hp": "3,400",
    "mp": "240",
    "exp": 860,
    "ap": 75,
    "gil": 1600,
    "weaknesses": "Lightning",
    "drop": "S-Mine (12.7%)"
  },
  {
    "id": "enemy-hard-attacker",
    "name": "Hard Attacker",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Underwater Reactor (Disc 2)"
    ],
    "level": 32,
    "hp": "2,500",
    "mp": "150",
    "exp": 750,
    "ap": 58,
    "gil": 600,
    "resistances": "Halves Fire, Water",
    "drop": "Molotov (12.7%)"
  },
  {
    "id": "enemy-guardian",
    "name": "Guardian",
    "disc": "disc-2",
    "region": "Underwater Reactor & Sunken Gelnika",
    "category": "normal",
    "locations": [
      "Junon Underwater Reactor (Disc 2)"
    ],
    "level": 40,
    "hp": "4,000",
    "mp": "340",
    "exp": 940,
    "ap": 60,
    "gil": 500
  },
  {
    "id": "enemy-manhole",
    "name": "Manhole",
    "disc": "disc-2",
    "region": "Midgar Raid (Disc 2)",
    "category": "normal",
    "locations": [
      "Midgar - Sector 8 Underground (Disc 2 One-Time)"
    ],
    "level": 35,
    "hp": "2,500",
    "mp": "110",
    "exp": 900,
    "ap": 80,
    "gil": 3000,
    "drop": "X-Potion (12.7%)",
    "tactics": "High physical/magic Defense with 3,000 Gil payout; retreats into its lid for temporary defense spikes—strike when open."
  }
];

export const ENEMY_ID_MAP: Map<string, EnemyEncyclopediaEntry> = new Map(
  ENEMIES_ENCYCLOPEDIA.map((entry) => [entry.id, entry]),
);

let searchRegistered = false;

export type ExtraSearchRegistrar = (
  docs: readonly SearchDocument[],
  spoilerKeywordsMap?: Readonly<Record<string, string>>,
) => void;

export function registerEnemySearchDocuments(
  registerFn: ExtraSearchRegistrar,
): void {
  if (searchRegistered) return;
  searchRegistered = true;

  const docs: SearchDocument[] = [];
  const spoilerKeywords: Record<string, string> = {};

  for (const enemy of ENEMIES_ENCYCLOPEDIA) {
    const docId = `search-enemy-${enemy.id}`;
    const safeTitle = enemy.spoilerSafeName ?? enemy.name;
    const safeTactics = enemy.spoilerSafeTactics ?? enemy.tactics ?? '';
    const extraSpoilerParts = [
      enemy.spoilerSafeName ? enemy.name : '',
      enemy.spoilerSafeTactics && enemy.tactics ? enemy.tactics : '',
    ].filter(Boolean);
    if (extraSpoilerParts.length > 0) {
      spoilerKeywords[docId] = extraSpoilerParts.join(' ');
    }

    const metaParts: string[] = [
      enemy.category === 'superboss'
        ? 'Superboss'
        : enemy.category === 'boss'
          ? 'Boss'
          : enemy.region,
      `HP ${enemy.hp}`,
    ];
    if (enemy.enemySkills?.length) {
      metaParts.push(`E.Skill: ${enemy.enemySkills.join(', ')}`);
    }
    if (enemy.steal) {
      metaParts.push(`Steal: ${enemy.steal}`);
    }
    if (enemy.morph) {
      metaParts.push(`Morph: ${enemy.morph}`);
    }

    docs.push({
      id: docId,
      kind: 'enemy',
      view: 'enemies',
      title: safeTitle,
      ...(enemy.spoilerSafeName ? { spoilerTitle: enemy.name } : {}),
      subtitle: metaParts.join(' · '),
      badge:
        enemy.category === 'superboss'
          ? 'Superboss'
          : enemy.recovery === 'permanent-missable'
            ? 'Missable'
            : enemy.category === 'boss'
              ? 'Boss'
              : enemy.disc.replace('-', ' ').toUpperCase(),
      targetId: enemy.id,
      subTab: 'enemies',
      keywords: [
        safeTitle,
        enemy.region,
        enemy.category,
        enemy.disc,
        ...enemy.locations,
        enemy.weaknesses ?? '',
        enemy.resistances ?? '',
        enemy.steal ?? '',
        enemy.morph ?? '',
        enemy.drop ?? '',
        ...(enemy.enemySkills ?? []),
        enemy.missableNote ?? '',
        safeTactics,
      ]
        .filter(Boolean)
        .join(' '),
    });
  }

  registerFn(docs, spoilerKeywords);
}
