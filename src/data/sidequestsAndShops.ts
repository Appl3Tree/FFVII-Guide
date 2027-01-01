import type {
  BattleSquareReward,
  ChocoboBreedStep,
  FortCondorBattle,
  GelnikaSourceMorph,
  HugeMateriaMission,
  TownShop,
  TurtlesParadiseFlyer,
} from '../types/guide';

export interface AncientForestStep {
  id: string;
  screen: number;
  title: string;
  loot: readonly string[];
  directions: string;
}

/**
 * 6-Step Gold Chocobo Breeding Lineage (Modern HD Krakka Green RNG-safe).
 */
export const CHOCOBO_BREED_STEPS: readonly ChocoboBreedStep[] = [
  {
    id: 'chocobo-step-1',
    step: 1,
    title: 'Rent 6 Stalls & Farm Nuts + Sylkis Greens',
    parents: 'Preparation (60,000 Gil for 6 stalls at Chocobo Farm)',
    nut: '3× Carob Nut (50.8% steal or drop from Vlakorados south of Bone Village, or 500 GP Wonder Square) + 1× Zeio Nut (steal/drop Goblin on Goblin Island)',
    raceRequirement: 'Buy Sylkis Greens from Chocobo Sage (5,000 Gil each; W-Item duplicate if desired).',
    outcome: 'Full breeding supplies + open stables ready.',
    unlocks: 'Zero wasted trips during breeding.',
    rngTip: 'Keep 1–2 Chocobo Lure Materia equipped (never sell both copies!).',
    checkId: 'chocobo-step-1',
  },
  {
    id: 'chocobo-step-2',
    step: 2,
    title: 'Catch Opposite-Sex Good or Great Parents',
    parents: '2× Great Chocobos (Mideel tracks: 1–2× Spiral ONLY — best racing stats!) OR Good (Gold Saucer: 2× Spencer, or Chocobo in front + 2× Flapbeat in back) + Great (Mideel)',
    nut: 'Use Curiel Greens (4–5 turns) or Reagan Greens (8 turns + low flee) to distract while defeating escorts.',
    raceRequirement: 'Move birds into stalls until you have opposite-gender Great+Great (or Good+Great); feed 10 Sylkis Greens each.',
    outcome: 'One male and one female Great (or Good and Great) chocobo, confirmed by Choco Billy’s comment when you check them.',
    unlocks: 'River (Blue) & Mountain (Green) breeding tier.',
    rngTip: 'Save OUTSIDE the barn before moving a Chocobo into a stall—gender rolls on move. On Modern HD, feed a Krakka Green or exit/re-enter to shift RNG before retrying.',
    checkId: 'chocobo-step-2',
  },
  {
    id: 'chocobo-step-3',
    step: 3,
    title: 'Breed River (Blue) & Mountain (Green) Chocobos',
    parents: 'Great + Great (preferred) or Good + Great, of opposite sexes',
    nut: 'Carob Nut (×2 across two breedings)',
    raceRequirement: 'Win ≥4 combined Chocobo Square races across parents (total wins matter, not class). Fight 3–10 non-escaped battles for parent cooldown.',
    outcome: 'Opposite-gender Blue (River) AND Green (Mountain) Chocobos.',
    unlocks: 'Quadra Magic Cave (Blue, NE of Mideel) & Mime Cave (Green, East of Wutai) + Ancient Forest.',
    rngTip: 'Manual racing trick: hold R1 + R2 (or R1+R2+L1+L2) to continuously regenerate stamina! If the wrong color/gender hatches, reload, feed 1 Krakka Green, and re-breed.',
    checkId: 'chocobo-step-3',
  },
  {
    id: 'chocobo-step-4',
    step: 4,
    title: 'Breed Black (River + Mountain) Chocobo',
    parents: 'Blue (M/F) + Green (opposite gender)',
    nut: 'Carob Nut',
    raceRequirement: 'Feed 10 Sylkis Greens each to Blue & Green and win ≥9 combined races (Green ignores both Short Course Space and Long Course Water slowdowns!).',
    outcome: 'Black Chocobo (crosses both shallow rivers and steep mountains).',
    unlocks: 'HP↔MP Cave (north of North Corel) + elite S-Rank racer.',
    rngTip: 'Wait 3–18 non-escaped battles after hatching before Blue/Green can mate. Joe & Teioh only appear when you ride your own bird (never in spectator betting); hold R1+R2 in Manual mode and sprint the final stretch!',
    checkId: 'chocobo-step-4',
  },
  {
    id: 'chocobo-step-5',
    step: 5,
    title: 'Catch Wonderful Chocobo (Icicle Area)',
    parents: 'Wonderful Chocobo (opposite gender from your Black Chocobo)',
    nut: 'Icicle Area tracks: 1–2× Jumping escorts ONLY (ignore Bandersnatch groups!).',
    raceRequirement: 'Feed Sylkis Greens and raise both Black & Wonderful to Class A/S.',
    outcome: 'Choco Billy confirms: "This... is a wonderful Chocobo!"',
    unlocks: 'Final Gold Chocobo lineage.',
    rngTip: 'Save outside barn before moving Wonderful into a stall so you can roll the opposite gender of your Black Chocobo.',
    checkId: 'chocobo-step-5',
  },
  {
    id: 'chocobo-step-6',
    step: 6,
    title: 'Breed Gold Chocobo & Claim Knights of the Round',
    parents: 'Black Chocobo (SELECT FIRST!) + Wonderful Chocobo',
    nut: 'Zeio Nut',
    raceRequirement: 'Feed 10 Sylkis Greens to Black & Wonderful and win ≥12 combined races (feed 25 Sylkis Greens to the newborn Gold Chocobo to beat Teioh!).',
    outcome: 'Gold Chocobo (crosses oceans, rivers, and mountains!) → ride to uncharted Round Island (extreme NE corner) for Knights of the Round.',
    unlocks: 'Roundtable Destruction trophy and all four secret Materia Caves. Win 10 S-Class races on one chocobo (aim for consecutive to be safe) for Ester’s one-time prize: Sprint Shoes, Precious Watch, Cat’s Bell, Chocobracelet, and Counter Attack Materia (Magic Counter is a separate S-Class race board prize).',
    rngTip: 'BLACK-FIRST BUG: Always choose the Black Chocobo as Parent #1 before Wonderful, or inheritance odds break! Alternative: trade Ruby Weapon’s Desert Rose to the Kalm Traveler.',
    checkId: 'chocobo-step-6',
  },
];

/**
 * Verified Fort Condor Battle Windows (Disc 1–2):
 *   14 playable optional windows (#1–#13, #19), unplayable story-locked notes (#14–#18, #20),
 *   and the mandatory Disc 2 Huge Materia battle.
 */
export const FORT_CONDOR_BATTLES: readonly FortCondorBattle[] = [
  { id: 'condor-1', battleNo: 1, window: 'After exiting Mythril Mine → before resting in Lower Junon', playable: true, reward: 'Magic Comb (Red XIII)', missableNote: 'Closes once party sleeps in Lower Junon (Magic Comb is buyable later in Junon Disc 2).', cmdGrandHornNote: 'Lv.19 CMD. Grand Horn drops Vagyrisk Claw if enemy reaches shack.', checkId: 'condor-1' },
  { id: 'condor-2', battleNo: 2, window: 'After resting in Lower Junon → before receiving Dolphin Whistle from Priscilla', playable: true, reward: 'Peace Ring', missableNote: 'Very brief Junon window; Peace Ring is buyable later in Rocket Town Disc 2.', checkId: 'condor-2' },
  { id: 'condor-3', battleNo: 3, window: 'After Dolphin Whistle → before Mr. Dolphin launches Cloud to Upper Junon', playable: true, reward: '3× Ether (mislabeled "Tinctures")', checkId: 'condor-3' },
  { id: 'condor-4', battleNo: 4, window: 'After escaping Corel Prison with Buggy → before climbing Cosmo Canyon stairs', playable: true, reward: 'Megalixir', missableNote: 'Take Buggy back across Costa del Sol ferry (100 Gil) to reach Fort Condor.', checkId: 'condor-4' },
  { id: 'condor-5', battleNo: 5, window: 'After selecting Cave of the Gi party → before completing Cave of the Gi', playable: true, reward: '5× Hi-Potion (mislabeled "Potions")', missableNote: 'Park the Buggy far outside Cosmo Canyon so it does NOT break down, or you cannot drive back!', checkId: 'condor-5' },
  { id: 'condor-6', battleNo: 6, window: 'After completing Cave of the Gi → before speaking to Shera in Rocket Town', playable: true, reward: '5× Hi-Potion', checkId: 'condor-6' },
  { id: 'condor-7', battleNo: 7, window: 'After first talk with Shera → before speaking to Shera again after Rufus arrives', playable: true, reward: 'Superball (Yuffie)', missableNote: 'Early weapon upgrade (buyable later in Junon Disc 2).', checkId: 'condor-7' },
  { id: 'condor-8', battleNo: 8, window: 'After obtaining Tiny Bronco → before obtaining Keystone from Dio', playable: true, reward: '3× Turbo Ether', checkId: 'condor-8' },
  { id: 'condor-9', battleNo: 9, window: 'After Gold Saucer Date → before entering Temple of the Ancients', playable: true, reward: '3× Turbo Ether', checkId: 'condor-9' },
  { id: 'condor-10', battleNo: 10, window: 'After Temple of the Ancients → before digging Lunar Harp at Bone Village', playable: true, reward: '5× X-Potion (blank reward text)', checkId: 'condor-10' },
  { id: 'condor-11', battleNo: 11, window: 'After crossing Sleeping Forest → before entering Forgotten Capital', playable: true, reward: '5× X-Potion', checkId: 'condor-11' },
  { id: 'condor-12', battleNo: 12, window: 'After resting at Forgotten Capital → before descending to Disc 1 climax', spoilerWindow: 'After resting at Forgotten Capital → before the altar confrontation', playable: true, reward: '5× X-Potion', checkId: 'condor-12' },
  { id: 'condor-13', battleNo: 13, window: 'Start of Disc 2 (Icicle Inn / Glacier) → before passing the 3rd wind wall in Whirlwind Maze', playable: true, reward: '3× Elixir', checkId: 'condor-13' },
  { id: 'condor-14-18', battleNo: 14, window: 'Battles #14–#18 (Whirlwind Maze through Junon Escape)', playable: false, reward: 'Cannot be played (world map is locked)', missableNote: 'Fort Condor cannot be reached during this story stretch.' },
  { id: 'condor-19', battleNo: 19, window: 'After obtaining Highwind → before visiting Mideel', playable: true, reward: '3× Elixir', missableNote: 'Last optional battle before Huge Materia quest!', checkId: 'condor-19' },
  { id: 'condor-20', battleNo: 20, window: 'Battle #20 (Mideel story sequence)', playable: false, reward: 'Unplayable (story-locked in Mideel)' },
  {
    id: 'condor-mandatory',
    battleNo: 'mandatory',
    window: 'Disc 2 Mandatory Huge Materia Defense (Cid leading)',
    playable: true,
    reward: 'Huge Materia #2 + Phoenix Materia (outside) + Imperial Guard (from CMD. Grand Horn!)',
    missableNote: 'Place no units and let an enemy reach the shack to fight Lv. 37 CMD. Grand Horn. Winning awards Imperial Guard (one of two regular copies, or three with the Northern Cave split), Phoenix outside, and the Huge Materia.',
    cmdGrandHornNote: 'CMD. Grand Horn (Lv.37, 8,000 HP) drops Imperial Guard 100% and counts as a full victory for Huge Materia #2.',
    checkId: 'condor-mandatory',
  },
];

/**
 * All 4 Disc 2 Huge Materia Missions (missing ANY 1 forfeits Blue Huge Materia / Bahamut ZERO!).
 */
export const HUGE_MATERIA_MISSIONS: readonly HugeMateriaMission[] = [
  {
    id: 'huge-corel',
    order: 1,
    name: 'Corel Runaway Coal Train',
    location: 'Mt. Corel Reactor → North Corel',
    timerOrCode: '10:00 timer includes fights. Alternate Up and Triangle to catch up. Clear the five cars, then advance dialogue and press Up+Triangle together (speeds up, Barret shouts), then press Down+X together (repeat Down+X if prompted a third time) to pull both levers down and stop the train (PS button labels).',
    missableStealsOrLoot: 'STEAL Warrior Bangle from Lv.46 Eagle Gun (17,000 HP, Car 4—permanently missable!).',
    passReward: 'Huge Materia (Green) + FREE Ultima Materia from North Corel boy + Barret’s Catastrophe manual.',
    failConsequence: 'Crashing into town forfeits Corel’s Green Huge Materia (forcing Rocket #4 to substitute Green instead of Blue!) and charges 50,000 Gil for Ultima (never boarding loses Ultima forever!).',
    blueHugeRule: 'Corel awards Green, Fort Condor awards Yellow, and Underwater awards Red; Shinra No. 26 Rocket awards Blue ONLY if all 3 prior missions succeeded (otherwise Rocket substitutes the missed Corel → Condor → Underwater color, permanently forfeiting Blue/Bahamut ZERO!).',
    checkId: 'huge-corel',
  },
  {
    id: 'huge-condor',
    order: 2,
    name: 'Fort Condor Final Defense',
    location: 'Fort Condor',
    timerOrCode: 'Tower Defense OR deliberately let enemies reach shack to fight Lv.37 CMD. Grand Horn',
    missableStealsOrLoot: 'CMD. Grand Horn drops Imperial Guard (one of two regular copies, or three with the Northern Cave split). Step outside afterward to pick up Phoenix Materia.',
    passReward: 'Huge Materia (Yellow) + Phoenix Summon Materia + Imperial Guard.',
    failConsequence: 'Losing to CMD. Grand Horn permanently locks Fort Condor (and its Disc 2 All Materia shop!), forfeiting Huge Materia #2 and Imperial Guard.',
    blueHugeRule: 'Required for Blue Huge Materia (Bahamut ZERO). Step outside after the cutscene to grab Phoenix!',
    checkId: 'huge-condor',
  },
  {
    id: 'huge-underwater',
    order: 3,
    name: 'Junon Underwater Reactor & Submarine Hunt',
    location: 'Junon Underwater Reactor → Ocean Floor',
    timerOrCode: '10:00 submarine battle (Square torpedo, Triangle speed up, X slow, R1 radar). Sink the Red Sub, then salvage it on the south-central ocean floor by the southern islands.',
    missableStealsOrLoot: 'Grab Yoshiyuki in Rocket Town BEFORE Carry Armor! Grab Scimitar (Triple AP), Battle Trumpet, and Leviathan Scales (unlocks Steal as Well!) on the dock; steal Shinra Alpha from Underwater MP/Captain.',
    passReward: 'Huge Materia (Red) + Shinra Submarine + Key to the Ancients (northern ocean trench).',
    failConsequence: 'Failing to sink the Red Sub forfeits Huge Materia #3 (you still steal a second sub later).',
    blueHugeRule: 'Dock is unrevisitable—loot Scimitar, Battle Trumpet, and Leviathan Scales before boarding the submarine!',
    checkId: 'huge-underwater',
  },
  {
    id: 'huge-rocket',
    order: 4,
    name: 'Shinra No. 26 Rocket Launch',
    location: 'Rocket Town',
    timerOrCode: 'Passcode: Circle, Square, X, X (PlayStation) / B, X, A, A (Xbox & Switch) / A, X, B, B (Mobile) — i.e., [OK], [Switch], [Cancel], [Cancel] on PC/remapped controls within 3:00',
    missableStealsOrLoot: 'STEAL Ziedrich from Rude before boarding the rocket (1 of 3 max copies!).',
    passReward: 'Huge Materia (Blue) → touch in Cosmo Canyon with Bahamut + Neo Bahamut for Bahamut ZERO (Bahamutype-0 trophy!).',
    failConsequence: 'Wrong passcode or timer expiry blasts the Huge Materia into Meteor and permanently forfeits Blue Huge Materia.',
    blueHugeRule: 'Collect Bahamut (Disc 1) and Neo Bahamut (Disc 2) before touching Blue Huge Materia for the reliable route; if Bahamut ZERO is missed, dig for Good Treasure at Spot 3 in Bone Village (lower level, just east of the tent door beside the sticking-out wood post) on Disc 3 (~3.9%, 10/256 per eligible dig after Megalixir).',
    checkId: 'huge-rocket',
  },
];

/**
 * All 6 Turtle's Paradise Flyers (Reward: all 6 Stat Sources + 1× Megalixir).
 */
export const TURTLES_PARADISE_FLYERS: readonly TurtlesParadiseFlyer[] = [
  {
    id: 'flyer-1',
    flyerNo: 1,
    location: 'Midgar · Sector 5 Slums',
    exactSpot: '2nd floor wall of the southeastern shack (sleeping boy’s house).',
    recovery: 'revisitable',
    cutoffNote: 'Accessible on Disc 1 OR later via Key to Sector 5 dug up at Bone Village.',
    checkId: 'flyer-1',
  },
  {
    id: 'flyer-2',
    flyerNo: 2,
    location: 'Midgar · Shinra HQ 1F Lobby',
    exactSpot: 'Bulletin board at the rear of the lobby behind the main stairs.',
    recovery: 'permanent-missable',
    cutoffNote: 'PERMANENTLY MISSABLE! Only two windows exist: Disc 1 Shinra Raid OR Disc 2 Midgar Raid (Area 0 ladder).',
    checkId: 'flyer-2',
  },
  {
    id: 'flyer-3',
    flyerNo: 3,
    location: 'Gold Saucer · Ghost Square',
    exactSpot: 'Wall immediately outside the Ghost Hotel entrance.',
    recovery: 'revisitable',
    checkId: 'flyer-3',
  },
  {
    id: 'flyer-4',
    flyerNo: 4,
    location: 'Cosmo Canyon · Weapon Shop',
    exactSpot: 'Poster on the wall beside Tiger Lily Arms.',
    recovery: 'revisitable',
    checkId: 'flyer-4',
  },
  {
    id: 'flyer-5',
    flyerNo: 5,
    location: 'Cosmo Canyon · Inn (Pub Starlet) 2F',
    exactSpot: 'Wall inside the upstairs guest rooms hallway.',
    recovery: 'revisitable',
    checkId: 'flyer-5',
  },
  {
    id: 'flyer-6',
    flyerNo: 6,
    location: 'Wutai · Yuffie’s House Basement',
    exactSpot: 'Wall inside the basement chamber accessed during the Wutai Materia Theft sidequest.',
    recovery: 'permanent-missable',
    cutoffNote: 'PERMANENTLY MISSABLE if Wutai Materia Theft is not completed before parachuting into Midgar on Disc 2!',
    checkId: 'flyer-6',
  },
];

/**
 * Gold Saucer Battle Square Prize Tiers & Special Battle Rewards.
 * Canonical checkIds reuse existing Materia / Limit IDs (ZERO duplicates!).
 */
export const BATTLE_SQUARE_REWARDS: readonly BattleSquareReward[] = [
  { id: 'bsq-enemy-lure', name: 'Enemy Lure Materia', category: 'materia', tier1Bp: '5,120 BP', tier2Bp: '800 BP', tier3Bp: '250 BP', notes: 'Raises random encounter rate up to 2×; useful for Limit & Source grinding.', checkId: 'mat-enemy-lure' },
  { id: 'bsq-pre-emptive', name: 'Pre-Emptive Materia', category: 'materia', tier1Bp: '10,240 BP', tier2Bp: '6,400 BP', tier3Bp: '1,000 BP', notes: 'Dex +2 and up to 48% pre-emptive opening strike chance.', checkId: 'mat-pre-emptive' },
  { id: 'bsq-speed-plus', name: 'Speed Plus Materia', category: 'materia', tier1Bp: '20,480 BP', tier2Bp: '12,800 BP', tier3Bp: '4,000 BP', notes: 'Boosts Dexterity up to +50% per orb (+100% stacked).', checkId: 'mat-speed-plus' },
  { id: 'bsq-champion-belt', name: 'Champion Belt', category: 'accessory', tier1Bp: '40,960 BP', tier2Bp: '25,600 BP', tier3Bp: '16,000 BP', notes: 'Strength +30 and Vitality +30—the strongest pure physical accessory in the game.' },
  { id: 'bsq-omnislash', name: 'Omnislash (Cloud Lv.4 Manual)', category: 'limit-manual', tier1Bp: '51,200 BP', tier2Bp: '51,200 BP', tier3Bp: '32,000 BP', notes: 'Spend BP before leaving Battle Square—exiting resets unspent BP to 0. Required for the Modern HD trophy.', checkId: 'limit-omnislash' },
  { id: 'bsq-w-summon', name: 'W-Summon Materia', category: 'materia', tier3Bp: '64,000 BP', unlockCondition: 'After Highwind / Cloud recovery (Disc 2+)', notes: 'Casts two Summons per turn; required to unlock Special Battle and melt Ruby/Emerald Weapon.', checkId: 'mat-w-summon' },
  { id: 'bsq-final-attack', name: 'Final Attack Materia', category: 'materia', unlockCondition: '1st Special Battle clear (requires Omnislash + W-Summon + Ultima Weapon)', notes: 'OVERFLOW WARNING: Keep Materia inventory < 200 on your 1st clear or Final Attack is permanently deleted!', checkId: 'mat-final-attack' },
  { id: 'bsq-sprint-shoes', name: 'Sprint Shoes (Bonus)', category: 'accessory', unlockCondition: 'Complete one 8-round gauntlet and speak to the woman outside Battle Square', notes: 'Grants Auto-Haste; additional copies come from Chocobo Racing.' },
  { id: 'bsq-ribbon-special', name: 'Ribbon (Special Battle Rare)', category: 'accessory', unlockCondition: 'Subsequent Special Battle victories (after Autograph, Combat Diary, Gambler)', notes: 'Blocks 14 major status ailments including Death-sentence (does not block Instant Death, Slow, or Stop); faster to Morph Master Tonberry in Northern Cave.' },
];

/**
 * Exact 6 Sunken Gelnika enemies → all 6 permanent Stat Sources via Yuffie's Conformer + Morph.
 */
export const GELNIKA_SOURCE_MORPHS: readonly GelnikaSourceMorph[] = [
  { id: 'gelnika-unknown', enemyName: 'Unknown', room: 'Research Room / Cargo Room', level: 50, hp: 11000, steal: 'Fire Armlet', morphSource: 'Power Source', statBoost: 'Strength +1', notes: '1,500 EXP / 150 AP / 5,000 Gil. Equip Ribbon against status counters.' },
  { id: 'gelnika-unknown-2', enemyName: 'Unknown 2', room: 'Research Room / Cargo Room', level: 51, hp: 13000, steal: 'Aurora Armlet', morphSource: 'Guard Source', statBoost: 'Vitality +1', notes: '3,000 EXP / 300 AP / 10,000 Gil. Highest AP yield in Gelnika.' },
  { id: 'gelnika-unknown-3', enemyName: 'Unknown 3', room: 'Research Room / Cargo Room', level: 52, hp: 15000, steal: 'Bolt Armlet', morphSource: 'Magic Source', statBoost: 'Magic +1', notes: '2,000 EXP / 200 AP / 7,500 Gil. Uses physical slap & Needle.' },
  { id: 'gelnika-serpent', enemyName: 'Serpent', room: 'Cargo Room', level: 40, hp: 14000, steal: 'Water Ring', morphSource: 'Mind Source', statBoost: 'Spirit +1', notes: 'Also teaches Aqualung Enemy Skill if missed earlier.' },
  { id: 'gelnika-poodler', enemyName: 'Poodler', room: 'Hallway (West)', level: 42, hp: 6000, steal: 'Turbo Ether', morphSource: 'Speed Source', statBoost: 'Dexterity +1', notes: 'Low 6,000 HP — easy 1-shot Morph with Conformer + Mega All (spawns only in West Hallway).' },
  { id: 'gelnika-bad-rap', enemyName: 'Bad Rap', room: 'Hallway (West)', level: 38, hp: 9000, steal: 'Ink (Drops Dazers)', morphSource: 'Luck Source', statBoost: 'Luck +1', notes: 'Luck raises Critical Hit & Evasion rates dramatically against superbosses.' },
];

/**
 * 5-Screen Ancient Forest Puzzle Walkthrough (press Square/X/Y anytime to reset to entrance).
 */
export const ANCIENT_FOREST_STEPS: readonly AncientForestStep[] = [
  {
    id: 'aforest-1',
    screen: 1,
    title: 'Screen 1 · Entrance Canopy & Pitcher Plants',
    loot: ['Supershot ST (Vincent)', 'Spring Gun Clip (Red XIII)'],
    directions:
      'Cross the upper branch and tap Confirm at the edge of the giant red Venus flytrap (without stepping inside) for Supershot ST. Quickly drop all 3 bouncing bugs into the 3 blue pitcher plants to form a bridge, grab Spring Gun Clip on the far right, and exit east.',
  },
  {
    id: 'aforest-2',
    screen: 2,
    title: 'Screen 2 · First Beehive & Frog Launch',
    loot: ['Slash-All Materia'],
    directions:
      'Carry the entrance bug up the hanging vine and drop it in the blue pitcher plant to cross. Pick up the frog, put it in the LEFT blue pitcher, jump onto it, and let the frog eject you to the red ledge with the beehive. Toss the beehive into the red flytrap to claim Slash-All Materia, then move the frog into the RIGHT pitcher to launch across east.',
  },
  {
    id: 'aforest-3',
    screen: 3,
    title: 'Screen 3 · Upper Treetops & Two-Way Backtrack',
    loot: ['Minerva Band (1 of 2 max)', 'Typhon Summon Materia'],
    directions:
      'Drop both bugs (farthest first) into the pitcher plants and jump into the upper canopy. First walk LEFT along the treetop trunk back into Screen 2 to collect Minerva Band, then return up to the Screen 3 canopy. Follow the upper branch north to the broken bough, leap right for Typhon Materia, jump back, and drop through the southern exit.',
  },
  {
    id: 'aforest-4',
    screen: 4,
    title: 'Screen 4 · Second Beehive & Hidden Tree Frog',
    loot: ['Unlocks Screen 5 Cave'],
    directions:
      'Toss a right-side bug into the rightmost pitcher, jump on it, and press Left to reach the red beehive ledge. Throw the beehive into the red flytrap. Place a bug in the left pitcher, put another bug in front of the hollow tree opening to flush out a frog, bridge the right pitcher with a bug, carry the frog across, and launch east off the far-right pitcher.',
  },
  {
    id: 'aforest-5',
    screen: 5,
    title: 'Screen 5 · Forest Cave Exit',
    loot: ['Apocalypse (Cloud — Triple AP!)', 'Elixir'],
    directions:
      'Open the bottom-right chest for Apocalypse (Cloud’s sole Triple-AP sword, vital for Coming Up All Nines & Materia mastering) and the north chest for an Elixir, then exit north straight to the World Map.',
  },
];

/**
 * 22 Verified Disc 1–3 Town Shops highlighting pre-Highwind & Sector 7 missable stock changes.
 */
export const TOWN_SHOPS: readonly TownShop[] = [
  {
    id: 'shop-sector7-weapon',
    town: 'Midgar · Sector 7 Slums',
    disc: 'disc-1',
    shopKind: 'weapon',
    cutoffNote: 'PERMANENTLY CLOSES THE MOMENT YOU BOARD THE REACTOR NO. 5 TRAIN in Step 2! Buy Iron Bangle BEFORE boarding!',
    items: [
      { name: 'Iron Bangle', price: 160, missableBeforeHighwind: true, note: 'PERMANENTLY MISSABLE — sole shop in FFVII; closes when boarding Reactor No. 5 train!' },
      { name: 'Assault Gun', price: 350 },
      { name: 'Grenade', price: 80 },
    ],
  },
  {
    id: 'shop-sector7-materia',
    town: 'Midgar · Sector 7 Slums',
    disc: 'disc-1',
    shopKind: 'materia',
    cutoffNote: 'Closes permanently when boarding the Reactor No. 5 train; same Materia sold in Sector 5 & Wall Market.',
    items: [
      { name: 'Fire', price: 600 },
      { name: 'Ice', price: 600 },
      { name: 'Lightning', price: 600 },
      { name: 'Restore', price: 750 },
      { name: 'Potion', price: 50 },
      { name: 'Phoenix Down', price: 300 },
      { name: 'Antidote', price: 80 },
    ],
  },
  {
    id: 'shop-sector5-weapon',
    town: 'Midgar · Sector 5 Slums',
    disc: 'disc-1',
    shopKind: 'mixed',
    items: [
      { name: 'Titan Bangle', price: 280 },
      { name: 'Grenade', price: 80 },
      { name: 'Fire / Ice / Lightning', price: 600 },
      { name: 'Restore', price: 750 },
      { name: 'Tent', price: 500 },
    ],
  },
  {
    id: 'shop-wall-market-weapon',
    town: 'Midgar · Wall Market',
    disc: 'disc-1',
    shopKind: 'weapon',
    cutoffNote: 'Revisitable on Disc 2–3 via Key to Sector 5 (Bone Village).',
    items: [
      { name: 'Mythril Rod', price: 370 },
      { name: 'Metal Knuckle', price: 320 },
      { name: 'Assault Gun', price: 350 },
      { name: 'Titan Bangle', price: 280 },
      { name: 'Mythril Armlet', price: 350 },
      { name: 'Battery', price: 100, note: '100 Gil each (300 Gil total for 3); keep 1 extra unused Battery for 100% item inventory.' },
      { name: 'Sneak Glove', price: 129000, note: 'Unlocked on Disc 2–3 revisit; boosts Steal rate (never wear for Vagyrisk Claw!).' },
    ],
  },
  {
    id: 'shop-wall-market-materia',
    town: 'Midgar · Wall Market',
    disc: 'disc-1',
    shopKind: 'materia',
    items: [
      { name: 'Fire', price: 600 },
      { name: 'Ice', price: 600 },
      { name: 'Lightning', price: 600 },
      { name: 'Restore', price: 750 },
      { name: 'Cover', price: 1000, note: 'Added after defeating Reno at Sector 7 Pillar.' },
    ],
  },
  {
    id: 'shop-kalm-materia',
    town: 'Kalm',
    disc: 'disc-1',
    shopKind: 'materia',
    items: [
      { name: 'Earth', price: 1500 },
      { name: 'Poison', price: 1500 },
      { name: 'Heal', price: 1500 },
      { name: 'Steal', price: 1200 },
      { name: 'Sense', price: 1000 },
    ],
  },
  {
    id: 'shop-kalm-weapon',
    town: 'Kalm',
    disc: 'disc-1',
    shopKind: 'weapon',
    items: [
      { name: 'Mythril Saber', price: 1000 },
      { name: 'Cannon Ball', price: 950 },
      { name: 'Mythril Claw', price: 750 },
      { name: 'Full Metal Staff', price: 800 },
      { name: 'Mythril Armlet', price: 350 },
    ],
  },
  {
    id: 'shop-chocobo-farm',
    town: 'Chocobo Farm',
    disc: 'disc-1',
    shopKind: 'mixed',
    cutoffNote: 'Choco Billy stops selling Chocobo Lure after Highwind (a free copy spawns by the fence on Disc 2–3).',
    items: [
      { name: 'Chocobo Lure', price: 2000, missableBeforeHighwind: true, note: 'Buy before Highwind so you hold 2 copies!' },
      { name: 'Mimett Greens', price: 1500, note: 'Used for Mideel Contain Materia & Chocobuckle.' },
      { name: 'Krakka Greens', price: 250, note: 'Vital for advancing Modern HD Chocobo breeding RNG!' },
      { name: 'Gysahl Greens', price: 100 },
    ],
  },
  {
    id: 'shop-fort-condor-disc1',
    town: 'Fort Condor (Disc 1)',
    disc: 'disc-1',
    shopKind: 'materia',
    cutoffNote: 'Upgrades to late-game Command/All stock on Disc 2–3.',
    items: [
      { name: 'Fire / Ice / Lightning', price: 600 },
      { name: 'Restore', price: 750 },
      { name: 'Hyper / Tranquilizer', price: 100 },
    ],
  },
  {
    id: 'shop-junon-disc1-weapons',
    town: 'Upper Junon (Disc 1 · Pre-Whirlwind Maze)',
    disc: 'disc-1',
    shopKind: 'weapon',
    cutoffNote: 'PRE-WHIRLWIND MAZE CUTOFF: Mythril Clip disappears from Upper Junon once Whirlwind Maze completes (last playable town visit is before Gaea’s Cliff!)—keep Red XIII’s starter copy or buy one before Gaea’s Cliff.',
    items: [
      { name: 'Hardedge', price: 1500 },
      { name: 'Grand Glove', price: 1200 },
      { name: 'Atomic Scissors', price: 1400 },
      { name: 'Striking Staff', price: 1300 },
      { name: 'Diamond Pin', price: 1300 },
      { name: 'Boomerang', price: 1400 },
      { name: 'Mythril Clip', price: 800, missableBeforeHighwind: true, note: 'Disappears after Whirlwind Maze—keep Red XIII’s starting clip or buy before Gaea’s Cliff!' },
      { name: 'Silver Glasses / Headband', price: 3000 },
    ],
  },
  {
    id: 'shop-junon-disc1-materia',
    town: 'Upper Junon (Materia Shops 1 & 3)',
    disc: 'disc-1',
    shopKind: 'materia',
    items: [
      { name: 'Sense', price: 1000 },
      { name: 'Seal', price: 3000 },
      { name: 'Heal', price: 1500 },
      { name: 'Revive', price: 3000 },
      { name: 'Earth / Poison', price: 1500 },
    ],
  },
  {
    id: 'shop-costa-del-sol-disc1',
    town: 'Costa del Sol (Disc 1 · Pre-Whirlwind Maze)',
    disc: 'disc-1',
    shopKind: 'mixed',
    cutoffNote: 'Buy Four Slots before entering Gaea’s Cliff / Whirlwind Maze if collecting every armor—stock flips once Whirlwind Maze completes.',
    items: [
      { name: 'Platinum Bangle', price: 1800 },
      { name: 'Carbon Bangle', price: 800 },
      { name: 'Four Slots', price: 1300, missableBeforeHighwind: true, note: '4 unlinked slots; disappears after Whirlwind Maze.' },
      { name: 'Revive / Seal', price: 3000 },
      { name: 'Molotov', price: 400 },
    ],
  },
  {
    id: 'shop-north-corel',
    town: 'North Corel',
    disc: 'disc-1',
    shopKind: 'mixed',
    items: [
      { name: 'Force Stealer (Double AP!)', price: 2200, note: 'Cloud’s first Double-AP sword—essential early buy!' },
      { name: 'Carbon Bangle', price: 800 },
      { name: 'Transform', price: 5000 },
      { name: 'Soft / Cornucopia / Maiden’s Kiss', price: 150 },
    ],
  },
  {
    id: 'shop-gongaga',
    town: 'Gongaga Village',
    disc: 'disc-1',
    shopKind: 'accessory',
    items: [
      { name: 'Time', price: 6000, note: 'First shop selling Time (Haste/Slow/Stop)!' },
      { name: 'Mystify', price: 6000 },
      { name: 'White Cape', price: 5000, note: 'Blocks Frog & Mini.' },
      { name: 'Fury Ring', price: 5000 },
      { name: 'Star Pendant / Talisman', price: 4000 },
      { name: 'Headband / Silver Glasses', price: 3000 },
    ],
  },
  {
    id: 'shop-cosmo-canyon',
    town: 'Cosmo Canyon',
    disc: 'disc-1',
    shopKind: 'mixed',
    items: [
      { name: 'HP Plus', price: 8000, note: 'Buy 1–2 per active hero!' },
      { name: 'MP Plus', price: 8000 },
      { name: 'Butterfly Edge', price: 2800 },
      { name: 'Tiger Fang / Silver Barrette', price: 2500 },
      { name: 'Heavy Vulcan', price: 2700 },
      { name: 'Prism Staff / Pinwheel', price: 2600 },
      { name: 'Silver Armlet', price: 1300 },
    ],
  },
  {
    id: 'shop-rocket-town-disc1',
    town: 'Rocket Town (Disc 1 · Pre-Whirlwind Maze)',
    disc: 'disc-1',
    shopKind: 'mixed',
    cutoffNote: 'PERMANENTLY MISSABLE STOCK: Vincent’s Shotgun disappears once Whirlwind Maze completes (last playable visit is before Gaea’s Cliff!).',
    items: [
      { name: 'Shotgun', price: 3100, missableBeforeHighwind: true, note: 'PERMANENTLY MISSABLE — buy before Gaea’s Cliff / Whirlwind Maze!' },
      { name: 'Gold Armlet', price: 2000 },
      { name: 'Barrier', price: 10000 },
      { name: 'Exit', price: 10000, note: 'The 21st standard Magic Materia—required for Master Magic!' },
      { name: 'Power Wrist / Earrings', price: 7500 },
      { name: 'Protect Vest', price: 3500 },
    ],
  },
  {
    id: 'shop-wutai',
    town: 'Wutai',
    disc: 'disc-1',
    shopKind: 'weapon',
    items: [
      { name: 'Murasame / Slash Lance', price: 6500 },
      { name: 'Shortbarrel', price: 6400 },
      { name: 'Chainsaw', price: 6300 },
      { name: 'Gold Barrette / Razor Ring', price: 6000 },
      { name: 'Diamond Knuckle / Aurora Rod', price: 5800 },
      { name: 'Choco Feather', price: 10000, note: 'Dex +10 accessory.' },
      { name: 'Fire Veil / Swift Bolt', price: 800 },
    ],
  },
  {
    id: 'shop-bone-village',
    town: 'Bone Village',
    disc: 'disc-1',
    shopKind: 'armor',
    items: [
      { name: 'Rune Armlet (Double AP!)', price: 3700, note: 'Buy 3+ for rapid Materia AP leveling!' },
      { name: 'Diamond Bangle', price: 3200 },
      { name: 'Hi-Potion / Phoenix Down', price: 300 },
      { name: 'Ether', price: 1500 },
    ],
  },
  {
    id: 'shop-icicle-inn',
    town: 'Icicle Inn',
    disc: 'disc-2',
    shopKind: 'weapon',
    items: [
      { name: 'Mast Ax', price: 13000 },
      { name: 'Organics / Microlaser / Hawk Eye / Red M-Phone / Lariat', price: 12000 },
      { name: 'Adaman Clip', price: 11000 },
      { name: 'Dragon Claw', price: 10000 },
    ],
  },
  {
    id: 'shop-junon-disc2-catchup',
    town: 'Upper Junon (Disc 2–3 · Post-Highwind Catch-Up)',
    disc: 'disc-2',
    shopKind: 'weapon',
    cutoffNote: 'Post-Highwind Junon sells nearly every earlier dungeon weapon (Fairy Tale, Nail Bat, Powersoul, Rune Blade, Enhance Sword, Sniper CR, etc.)!',
    items: [
      { name: 'Kaiser Knuckle', price: 15000 },
      { name: 'Enhance Sword', price: 12000 },
      { name: 'Trident', price: 7500 },
      { name: 'Viper Halberd (Cid)', price: 7000 },
      { name: 'Buntline (Vincent)', price: 6800 },
      { name: 'Dragoon Lance (Cid)', price: 6200 },
      { name: 'Powersoul', price: 4200 },
      { name: 'Rune Blade (Double AP)', price: 3800 },
      { name: 'Sniper CR (255% Hit!)', price: 3000, note: 'Guaranteed Deathblow criticals for Vincent.' },
      { name: 'Fairy Tale / Nail Bat / Work Glove / Silver Rifle / Mop', price: 2800 },
      { name: 'Yellow M-Phone / Spear / Quicksilver', price: 1000 },
    ],
  },
  {
    id: 'shop-fort-condor-disc2',
    town: 'Fort Condor & Rocket Town (Disc 2–3 Upgrades)',
    disc: 'disc-2',
    shopKind: 'materia',
    items: [
      { name: 'All', price: 20000, note: 'Buy extras for 1.4M Gil Mastered-All farming (Fort Condor).' },
      { name: 'Throw / Manipulate / Deathblow', price: 10000 },
      { name: 'Destruct', price: 9000 },
      { name: 'Edincoat (7 unlinked slots, Rocket Town)', price: 8000 },
      { name: 'Safety Bit / Peace Ring (Rocket Town)', price: 7500 },
    ],
  },
  {
    id: 'shop-mideel-full',
    town: 'Mideel (Weapon, Accessory & Materia Shops)',
    disc: 'disc-2',
    shopKind: 'mixed',
    cutoffNote: 'Open the inventory AND talk to the Chocobo Lady in all 3 shops (Item, Weapon, Materia) BEFORE Mideel changes so her consolidated shop carries every item later!',
    items: [
      { name: 'Partisan (Cid)', price: 19000 },
      { name: 'Crystal Sword / AM Cannon / Crystal Cross / Crystal M-Phone / Winchester', price: 18000 },
      { name: 'Crystal Comb', price: 17000 },
      { name: 'Crystal Glove', price: 16000 },
      { name: 'Wizard Bracelet (8 linked slots!)', price: 12000, note: 'Best buyable Materia armor in FFVII.' },
      { name: 'Crystal Bangle', price: 4800 },
      { name: 'Amulet (Luck +10)', price: 10000 },
      { name: 'Fire / Ice / Bolt Ring', price: 8000 },
      { name: 'Fairy Ring', price: 7000 },
      { name: 'Jem Ring', price: 7500 },
      { name: 'Gravity / HP Plus / MP Plus', price: 8000 },
      { name: 'Destruct', price: 9000 },
      { name: 'Exit', price: 10000 },
    ],
  },
  {
    id: 'shop-chocobo-sage',
    town: 'Chocobo Sage’s House (Northern Continent)',
    disc: 'disc-2',
    shopKind: 'item',
    items: [
      { name: 'Sylkis Greens', price: 5000, note: 'Best Chocobo stat food—raises Speed, Stamina & Intelligence.' },
      { name: 'Reagan Greens', price: 3000 },
      { name: 'Porov Nut', price: 2000 },
      { name: 'Pram Nut', price: 1500 },
    ],
  },
];
