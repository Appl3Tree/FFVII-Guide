import type {
  AchievementEntry,
  EditionDelta,
  LegacySteamAchievement,
} from '../types/guide';

/**
 * All 32 verified Modern PS4/PS5 Trophies:
 *   1 Platinum (psOnly: true) + 5 Gold (70G) + 13 Silver (35G) + 13 Bronze (15G)
 *   = 31 Xbox / Windows 10 / GOG / Steam 2026 (App 3837340) Achievements totaling exactly 1,000 Gamerscore!
 */
export const ACHIEVEMENTS: readonly AchievementEntry[] = [
  {
    id: 'ach-gaias-guardian',
    name: "Gaia's Guardian",
    description: 'Obtain all trophies.',
    grade: 'platinum',
    psOnly: true,
    recovery: 'revisitable',
    roadmapTip:
      'PlayStation Platinum trophy—unlocks automatically once all 31 other Modern HD trophies are earned. Watch the 5 missable trophies on Disc 1–2!',
    linkedView: 'achievements',
    checkId: 'ach-gaias-guardian',
  },
  // --- 13 BRONZE (15G each = 195G) ---
  {
    id: 'ach-first-blood',
    name: 'First Blood',
    description: 'Emerge victorious from your first battle.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'automatic',
    roadmapTip: 'Unlocks automatically after defeating the two MP guards on the Sector 1 train platform.',
    linkedView: 'walkthrough',
    checkId: 'ach-first-blood',
  },
  {
    id: 'ach-breaking-new-ground',
    name: 'Breaking New Ground',
    description: 'Use a Limit Break.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'revisitable',
    roadmapTip: 'Execute any character’s Limit Break (instant via R3 Battle Enhancement booster if desired).',
    linkedView: 'party',
    checkId: 'ach-breaking-new-ground',
  },
  {
    id: 'ach-consummate-cross-dresser',
    name: 'Consummate Cross-dresser',
    description: 'Get Don Corneo to choose Cloud over the two females.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'permanent-missable',
    cutoffNote: 'Disc 1 Wall Market—permanently missed if Don Corneo picks Tifa or Aeris.',
    roadmapTip:
      'Ask the tailor for something "Soft" that "Shimmers" to get the Silk Dress, then beat Big Bro at squats for the Blonde Wig. At the diner, say "It was all right" for a Pharmacy Coupon. Trade it for Digestive and give it to the woman in the bar restroom for Sexy Cologne. Spend 200 Gil on the Materia shop owner’s vending machine errand for the Diamond Tiara. Bikini Briefs or Lingerie from the Honey Bee Inn are optional.',
    linkedView: 'walkthrough',
    checkId: 'ach-consummate-cross-dresser',
  },
  {
    id: 'ach-fledgling-summoner',
    name: 'Fledgling Summoner',
    description: 'Use a Summon Materia in battle.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'revisitable',
    roadmapTip: 'Grab Choco/Mog at the Chocobo Farm (say "Wark") or Shiva in Lower Junon and summon once in battle.',
    linkedView: 'materia',
    checkId: 'ach-fledgling-summoner',
  },
  {
    id: 'ach-materia-mastermind',
    name: 'Materia Mastermind',
    description: 'Raise a Materia to Lv. 5.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'revisitable',
    roadmapTip:
      'Must reach Level 5 (5 stars) on a 5-star Materia—All [35,000 AP] is the fastest recommendation (Restore [40,000 AP] and Cover [40,000 AP] also work; 2-, 3-, and 4-star Materia will not pop this, and avoid Seal on Legacy Steam 2013).',
    linkedView: 'materia',
    checkId: 'ach-materia-mastermind',
  },
  {
    id: 'ach-best-bromance',
    name: 'Best Bromance',
    description: 'Go on a date with Barret in the Gold Saucer.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'permanent-missable',
    cutoffNote: 'Disc 1 Gold Saucer 2nd Visit—Barret MUST hold the highest hidden affection score before entering.',
    roadmapTip:
      'Follow the choices in Party & Date. Barret ends with 53 points, Aeris with 37, Tifa with 35, and Yuffie with 22. Save the Wutai quest until after the date.',
    linkedView: 'party',
    checkId: 'ach-best-bromance',
  },
  {
    id: 'ach-chocochampion',
    name: 'Chocochampion',
    description: 'Win the Chocobo Racing mini-game.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'revisitable',
    roadmapTip:
      'Pops automatically upon winning the mandatory Corel Prison escape race (and any Chocobo Square race afterward). Hold R1 + R2 in Manual mode to regenerate stamina.',
    linkedView: 'sidequests',
    checkId: 'ach-chocochampion',
  },
  {
    id: 'ach-corels-angel',
    name: "Corel's Angel",
    description: 'Score 10,050 points or more in G-Bike at the Gold Saucer.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'revisitable',
    roadmapTip:
      'Play G-Bike in Gold Saucer Wonder Square (200 GP). Knock out every orange biker (+500 pts each) and protect the truck—turn off 3× Speed (L3) for crisp timing!',
    linkedView: 'sidequests',
    checkId: 'ach-corels-angel',
  },
  {
    id: 'ach-shuriken-join-us',
    name: 'Shuriken Join Us',
    description: 'Have Yuffie join your party.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'revisitable',
    roadmapTip:
      'Beat Mystery Ninja in any forest (Junon onward), skip the Save Point/menu, and answer: "Not interested" → "...petrified" → "Wait a second!" → "...That’s right." → "...Let’s hurry on."',
    linkedView: 'party',
    checkId: 'ach-shuriken-join-us',
  },
  {
    id: 'ach-wont-you-be-my-valentine',
    name: "Won't You be My Valentine?",
    description: 'Have Vincent join your party.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'revisitable',
    roadmapTip:
      'Open the Nibelheim Shinra Mansion safe (Right 36, Left 10, Right 59, Right 97), defeat Lost Number for Basement Key, speak to Vincent twice ("Talk about Sephiroth" → "Who are you?"), then head for the exit.',
    linkedView: 'party',
    checkId: 'ach-wont-you-be-my-valentine',
  },
  {
    id: 'ach-making-waves',
    name: 'Making Waves',
    description: 'Obtain the Leviathan Materia.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'revisitable',
    roadmapTip:
      'Defeat all 5 floors of the Wutai Pagoda (ending with Godo) using Yuffie. Wait until after obtaining Enemy Skill #4 if teaching Trine to all 4 orbs.',
    linkedView: 'materia',
    checkId: 'ach-making-waves',
  },
  {
    id: 'ach-waiting-in-the-wings',
    name: 'Waiting in the Wings',
    description: 'Obtain the Bahamut Materia.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'permanent-missable',
    cutoffNote: 'Disc 1 Temple of the Ancients—pick up Bahamut on the floor immediately after defeating Red Dragon!',
    roadmapTip:
      'After beating Red Dragon, pick up the red orb before you leave the mural room. You won’t get another chance.',
    linkedView: 'materia',
    checkId: 'ach-waiting-in-the-wings',
  },
  {
    id: 'ach-failure-is-an-option',
    name: 'Failure IS an Option',
    description: 'Have your whole party fall in battle.',
    grade: 'bronze',
    xboxGamerscore: 15,
    recovery: 'revisitable',
    roadmapTip: 'Save first, turn off R3 Battle Enhancement, and let any enemy (such as Midgar Zolom) KO your active party.',
    linkedView: 'achievements',
    checkId: 'ach-failure-is-an-option',
  },

  // --- 13 SILVER (35G each = 455G) ---
  {
    id: 'ach-coming-up-all-nines',
    name: 'Coming Up All Nines',
    description: 'Obtain 99,999,999 gil.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip:
      'Must hold 99,999,999 Gil at once. Equip Triple-AP weapons (Cloud’s Apocalypse, Cid’s Scimitar) and Double-AP gear loaded with All Materia in Northern Cave’s Magic Pot / Mover swamp—each Mastered All sells for 1,400,000 Gil (~72 mastered Alls).',
    linkedView: 'materia',
    checkId: 'ach-coming-up-all-nines',
  },
  {
    id: 'ach-liege-of-leveling',
    name: 'Liege of Leveling',
    description: 'Reach Lv. 99 with one character.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip:
      'Equip EXP Plus (Wonder Square, 2,000 GP) and farm Magic Pots (feed W-Item-duplicated Elixirs for 8,000 EXP / 1,000 AP each) in Northern Cave’s Left → Upper swamp.',
    linkedView: 'walkthrough',
    checkId: 'ach-liege-of-leveling',
  },
  {
    id: 'ach-bahamutype-0',
    name: 'Bahamutype-0',
    description: 'Obtain the Bahamut ZERO Materia.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'conditional-missable',
    cutoffNote:
      'For the reliable route, grab Bahamut on Disc 1 and Neo Bahamut on Disc 2, and succeed in all four Huge Materia quests.',
    roadmapTip:
      'Inspect the Blue Huge Materia in Bugenhagen’s Observatory with Bahamut and Neo Bahamut. If you missed it, dig for Good Treasure at Bone Village Spot 3 (lower level, just east of the tent door beside the sticking-out wood post) on Disc 3 after digging up Megalixir there (about 3.9% per eligible dig, 10/256).',
    linkedView: 'sidequests',
    checkId: 'ach-bahamutype-0',
  },
  {
    id: 'ach-roundtable-destruction',
    name: 'Roundtable Destruction',
    description: 'Obtain the Knights of the Round Materia.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip:
      'Breed a Gold Chocobo (or trade Ruby Weapon’s Desert Rose to the Kalm Traveler) and ride to uncharted Round Island in the extreme northeast corner of the map.',
    linkedView: 'sidequests',
    checkId: 'ach-roundtable-destruction',
  },
  {
    id: 'ach-the-slash-to-end-all-slashes',
    name: 'The Slash to End All Slashes',
    description: 'Learn Omnislash—Cloud’s last Limit Break.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip:
      'On PS4, Xbox, and Steam 2026, the last duel does not count for this trophy. Buy Omnislash at Battle Square (32,000 BP once you have the Highwind), learn all six earlier Limit Breaks, and teach the manual to Cloud. The 2013 Steam achievement does unlock in the last duel.',
    linkedView: 'party',
    checkId: 'ach-the-slash-to-end-all-slashes',
  },
  {
    id: 'ach-loose-cannon',
    name: 'Loose Cannon',
    description: 'Learn Catastrophe—Barret’s last Limit Break.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip:
      'Unlock Barret’s 6 prior Limits (160 kills + uses), then speak to the woman in North Corel’s west house after the Disc 2 Huge Materia train mission and teach Catastrophe.',
    linkedView: 'party',
    checkId: 'ach-loose-cannon',
  },
  {
    id: 'ach-packing-a-punch',
    name: 'Packing a Punch',
    description: 'Learn Final Heaven—Tifa’s last Limit Break.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip:
      'Unlock Tifa’s 6 prior Limits (192 kills + uses), then play her Nibelheim piano with Tifa in the party after Cloud recovers on Disc 2.',
    spoilerSafeTip:
      'Unlock Tifa’s 6 prior Limits (192 kills + uses), then play her Nibelheim piano with Tifa in the party during mid-Disc 2 (after the Mideel chapter).',
    linkedView: 'party',
    checkId: 'ach-packing-a-punch',
  },
  {
    id: 'ach-see-the-light',
    name: 'See the Light',
    description: 'Learn Great Gospel—Aeris’s last Limit Break.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'permanent-missable',
    cutoffNote: 'MUST teach Great Gospel to Aeris BEFORE completing Temple of the Ancients on Disc 1!',
    roadmapTip:
      'Farm Aeris to 160 kills + uses (Matra Magic / Beta + Hyper), visit the Sleeping Man east of Junon with matching ODD last two battle digits (11, 33, 55, 77, 99...) for Mythril, trade to Weapon Seller SE of Gold Saucer, open the small upstairs chest (left), and teach Great Gospel immediately.',
    linkedView: 'party',
    checkId: 'ach-see-the-light',
  },
  {
    id: 'ach-a-universe-of-pain',
    name: 'A Universe of Pain',
    description: 'Learn Cosmo Memory—Red XIII’s last Limit Break.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip:
      'Unlock Red XIII’s 6 prior Limits (144 kills + uses), defeat Lost Number inside the Nibelheim Shinra Mansion safe (36R, 10L, 59R, 97R), and teach Cosmo Memory.',
    linkedView: 'party',
    checkId: 'ach-a-universe-of-pain',
  },
  {
    id: 'ach-meet-your-maker',
    name: 'Meet Your Maker',
    description: 'Learn All Creation—Yuffie’s last Limit Break.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip:
      'Unlock Yuffie’s 6 prior Limits (128 kills + uses), defeat Godo atop Wutai Pagoda, and teach All Creation.',
    linkedView: 'party',
    checkId: 'ach-meet-your-maker',
  },
  {
    id: 'ach-wheel-of-fortune',
    name: 'Wheel of Fortune',
    description: 'Learn Slots—Cait Sith’s last Limit Break.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip: 'Simply land 40 killing blows with Cait Sith—no manual or higher Limit tier exists!',
    linkedView: 'party',
    checkId: 'ach-wheel-of-fortune',
  },
  {
    id: 'ach-inner-demons',
    name: 'Inner Demons',
    description: 'Learn Chaos—Vincent’s last Limit Break.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip:
      'Reach 96 kills with Vincent (Death Gigas at 40, Hellmasker at 96), visit Lucrecia’s Crystal Cave twice (~10 battles between visits) with Vincent in party, and teach Chaos.',
    linkedView: 'party',
    checkId: 'ach-inner-demons',
  },
  {
    id: 'ach-gale-warning',
    name: 'Gale Warning',
    description: 'Learn Highwind—Cid’s last Limit Break.',
    grade: 'silver',
    xboxGamerscore: 35,
    recovery: 'revisitable',
    roadmapTip:
      'Unlock Cid’s 6 prior Limits (136 kills + uses), open the Highwind chest in Sunken Gelnika’s cargo hold, and teach the manual.',
    linkedView: 'party',
    checkId: 'ach-gale-warning',
  },

  // --- 5 GOLD (70G each = 350G) ---
  {
    id: 'ach-a-feat-of-meteoric-proportions',
    name: 'A Feat of Meteoric Proportions',
    description: 'Complete FINAL FANTASY VII.',
    grade: 'gold',
    xboxGamerscore: 70,
    recovery: 'revisitable',
    spoilerSafeTip:
      'Descend past the party reunion chamber at the bottom of Northern Cave, clear the final boss rush, and watch the ending credits.',
    roadmapTip:
      'Descend past the party reunion chamber at the bottom of Northern Cave and defeat Jenova·SYNTHESIS, Bizarro·Sephiroth, and Safer·Sephiroth.',
    linkedView: 'walkthrough',
    checkId: 'ach-a-feat-of-meteoric-proportions',
  },
  {
    id: 'ach-transcendent-convoker',
    name: 'Transcendent Convoker',
    description: 'Obtain the Master Summon Materia.',
    grade: 'gold',
    xboxGamerscore: 70,
    recovery: 'revisitable',
    roadmapTip:
      'Spelled "Transcendant Convoker" on PSN. Easiest path: defeat Emerald Weapon and trade the Earth Harp to the Kalm Traveler (grants Master Magic, Command, and Summon instantly, even if a summon was missed!).',
    linkedView: 'materia',
    checkId: 'ach-transcendent-convoker',
  },
  {
    id: 'ach-diamond-disintegrator',
    name: 'Diamond Disintegrator',
    description: 'Defeat the Diamond Weapon.',
    grade: 'gold',
    xboxGamerscore: 70,
    recovery: 'automatic',
    roadmapTip:
      'Mandatory Disc 2 story boss marching toward Midgar. Do NOT kill it before stealing Yuffie’s permanently missable Rising Sun!',
    linkedView: 'walkthrough',
    checkId: 'ach-diamond-disintegrator',
  },
  {
    id: 'ach-ruby-render',
    name: 'Ruby Render',
    description: 'Defeat the Ruby Weapon.',
    grade: 'gold',
    xboxGamerscore: 70,
    recovery: 'revisitable',
    roadmapTip:
      'Spawns in Gold Saucer Desert after defeating Ultimate Weapon. Enter with 2 allies KO’d so Ruby plants its tentacles immediately (no Whirlsand), then lock it down with Dazers or W-Summon Hades + Knights of the Round + Mime.',
    linkedView: 'enemies',
    checkId: 'ach-ruby-render',
  },
  {
    id: 'ach-emerald-eviscerator',
    name: 'Emerald Eviscerator',
    description: 'Defeat the Emerald Weapon.',
    grade: 'gold',
    xboxGamerscore: 70,
    recovery: 'revisitable',
    roadmapTip:
      'Equip Underwater Materia (no 20:00 timer), limit equipped Materia to avoid 9,999 Aire Tam Storm (2 Materia at 9,999 HP triggers All Lucky 7s!), and punish its Lightning weakness or W-Summon Knights of the Round + Final Attack/Phoenix.',
    linkedView: 'enemies',
    checkId: 'ach-emerald-eviscerator',
  },
];

/**
 * Explicitly separated Legacy Steam 2013 (App 39140) / 2012 PC Achievements — ALL 36 verified entries.
 */
export const LEGACY_STEAM_2013_ACHIEVEMENTS: readonly LegacySteamAchievement[] = [
  { id: 'legacy-ach-won-1st-battle', name: 'Won 1st Battle', description: 'Win your first battle.', category: 'story', modernEquivalent: 'First Blood', checkId: 'legacy-ach-won-1st-battle' },
  { id: 'legacy-ach-end-of-part-1', name: 'End of Part I', description: 'Complete the first part of the game (Disc 1).', category: 'story', checkId: 'legacy-ach-end-of-part-1' },
  { id: 'legacy-ach-end-of-part-2', name: 'End of Part II', description: 'Complete the second part of the game (Disc 2).', category: 'story', checkId: 'legacy-ach-end-of-part-2' },
  { id: 'legacy-ach-end-of-game', name: 'End of Game', description: 'Complete FINAL FANTASY VII.', category: 'story', modernEquivalent: 'A Feat of Meteoric Proportions', checkId: 'legacy-ach-end-of-game' },
  { id: 'legacy-ach-braver', name: 'Braver', description: "Use Cloud's 1st Limit Break.", category: 'limit-lv1', modernEquivalent: 'Breaking New Ground', checkId: 'legacy-ach-braver' },
  { id: 'legacy-ach-big-shot', name: 'Big Shot', description: "Use Barret's 1st Limit Break.", category: 'limit-lv1', checkId: 'legacy-ach-big-shot' },
  { id: 'legacy-ach-beat-rush', name: 'Beat Rush', description: "Use Tifa's 1st Limit Break.", category: 'limit-lv1', checkId: 'legacy-ach-beat-rush' },
  { id: 'legacy-ach-healing-wind', name: 'Healing Wind', description: "Use Aeris's 1st Limit Break.", category: 'limit-lv1', missableNote: 'PERMANENTLY MISSABLE on Legacy Steam 2013—must use before finishing Temple of the Ancients!', checkId: 'legacy-ach-healing-wind' },
  { id: 'legacy-ach-sled-fang', name: 'Sled Fang', description: "Use Red XIII's 1st Limit Break.", category: 'limit-lv1', checkId: 'legacy-ach-sled-fang' },
  { id: 'legacy-ach-greased-lightning', name: 'Greased Lightning', description: "Use Yuffie's 1st Limit Break.", category: 'limit-lv1', checkId: 'legacy-ach-greased-lightning' },
  { id: 'legacy-ach-dice', name: 'Dice', description: "Use Cait Sith's 1st Limit Break.", category: 'limit-lv1', checkId: 'legacy-ach-dice' },
  { id: 'legacy-ach-galian-beast', name: 'Galian Beast', description: "Use Vincent's 1st Limit Break.", category: 'limit-lv1', checkId: 'legacy-ach-galian-beast' },
  { id: 'legacy-ach-boost-jump', name: 'Boost Jump', description: "Use Cid's 1st Limit Break.", category: 'limit-lv1', checkId: 'legacy-ach-boost-jump' },
  { id: 'legacy-ach-omnislash', name: 'Omnislash', description: "Get Cloud's last Limit Break. On Steam 2013, this unlocks in the final duel even if you never bought the manual.", category: 'completion', modernEquivalent: 'The Slash to End All Slashes', checkId: 'legacy-ach-omnislash' },
  { id: 'legacy-ach-catastrophe', name: 'Catastrophe', description: "Get Barret's last Limit Break.", category: 'completion', modernEquivalent: 'Loose Cannon', checkId: 'legacy-ach-catastrophe' },
  { id: 'legacy-ach-final-heaven', name: 'Final Heaven', description: "Get Tifa's last Limit Break.", category: 'completion', modernEquivalent: 'Packing a Punch', checkId: 'legacy-ach-final-heaven' },
  { id: 'legacy-ach-great-gospel', name: 'Great Gospel', description: "Get Aeris's last Limit Break.", category: 'completion', missableNote: 'PERMANENTLY MISSABLE before Temple of the Ancients!', modernEquivalent: 'See the Light', checkId: 'legacy-ach-great-gospel' },
  { id: 'legacy-ach-cosmo-memory', name: 'Cosmo Memory', description: "Get Red XIII's last Limit Break.", category: 'completion', modernEquivalent: 'A Universe of Pain', checkId: 'legacy-ach-cosmo-memory' },
  { id: 'legacy-ach-all-creation', name: 'All Creation', description: "Get Yuffie's last Limit Break.", category: 'completion', modernEquivalent: 'Meet Your Maker', checkId: 'legacy-ach-all-creation' },
  { id: 'legacy-ach-slots', name: 'Slots', description: "Get Cait Sith's last Limit Break.", category: 'completion', modernEquivalent: 'Wheel of Fortune', checkId: 'legacy-ach-slots' },
  { id: 'legacy-ach-chaos', name: 'Chaos', description: "Get Vincent's last Limit Break.", category: 'completion', modernEquivalent: 'Inner Demons', checkId: 'legacy-ach-chaos' },
  { id: 'legacy-ach-highwind', name: 'Highwind', description: "Get Cid's last Limit Break.", category: 'completion', modernEquivalent: 'Gale Warning', checkId: 'legacy-ach-highwind' },
  { id: 'legacy-ach-yuffie', name: 'Yuffie', description: 'Get Yuffie on your team.', category: 'story', modernEquivalent: 'Shuriken Join Us', checkId: 'legacy-ach-yuffie' },
  { id: 'legacy-ach-vincent', name: 'Vincent', description: 'Get Vincent on your team.', category: 'story', modernEquivalent: "Won't You be My Valentine?", checkId: 'legacy-ach-vincent' },
  { id: 'legacy-ach-master-materia', name: 'Master Materia', description: 'Master a Materia. Pick one other than Seal, since mastering Seal alone can fail to unlock this achievement on Steam 2013.', category: 'completion', modernEquivalent: 'Materia Mastermind', checkId: 'legacy-ach-master-materia' },
  { id: 'legacy-ach-bahamut-zero', name: 'Bahamut ZERO', description: 'Obtain the Bahamut ZERO Materia.', category: 'completion', missableNote: 'Get it from the Blue Huge Materia with Bahamut and Neo Bahamut, or dig for Good Treasure at Bone Village Spot 3 (lower level, just east of the tent door beside the sticking-out wood post) on Disc 3 if you missed it.', modernEquivalent: 'Bahamutype-0', checkId: 'legacy-ach-bahamut-zero' },
  { id: 'legacy-ach-golden-feather', name: 'Gold Chocobo', description: 'Get a Gold Chocobo.', category: 'minigame', checkId: 'legacy-ach-golden-feather' },
  { id: 'legacy-ach-knights-of-the-round', name: 'Knights of the Round', description: 'Obtain the Knights of the Round Materia.', category: 'completion', modernEquivalent: 'Roundtable Destruction', checkId: 'legacy-ach-knights-of-the-round' },
  { id: 'legacy-ach-battle-square', name: 'Battle Square', description: 'Start a battle in Battle Square.', category: 'minigame', checkId: 'legacy-ach-battle-square' },
  { id: 'legacy-ach-ultimate-weapon', name: 'Ultimate Weapon', description: 'Defeat the Ultimate Weapon.', category: 'completion', checkId: 'legacy-ach-ultimate-weapon' },
  { id: 'legacy-ach-diamond-weapon', name: 'Diamond Weapon', description: 'Defeat the Diamond Weapon.', category: 'story', modernEquivalent: 'Diamond Disintegrator', checkId: 'legacy-ach-diamond-weapon' },
  { id: 'legacy-ach-ruby-weapon', name: 'Ruby Weapon', description: 'Defeat the Ruby Weapon.', category: 'completion', modernEquivalent: 'Ruby Render', checkId: 'legacy-ach-ruby-weapon' },
  { id: 'legacy-ach-emerald-weapon', name: 'Emerald Weapon', description: 'Defeat the Emerald Weapon.', category: 'completion', modernEquivalent: 'Emerald Eviscerator', checkId: 'legacy-ach-emerald-weapon' },
  { id: 'legacy-ach-master-of-gil', name: 'Master of Gil', description: 'Reach 99,999,999 Gil.', category: 'completion', modernEquivalent: 'Coming Up All Nines', checkId: 'legacy-ach-master-of-gil' },
  { id: 'legacy-ach-top-level', name: 'Top Level', description: 'Reach Level 99 with any character.', category: 'completion', modernEquivalent: 'Liege of Leveling', checkId: 'legacy-ach-top-level' },
  { id: 'legacy-ach-materia-overlord', name: 'Materia Overlord', description: 'Master every type of Materia except Underwater, which is already mastered. Learn all 24 Enemy Skills on a single orb. Materia you have mastered still count after you trade them to Bugenhagen’s Huge Materia.', category: 'completion', missableNote: 'Missing a unique Materia, Trine, or Pandora’s Box can lock you out permanently.', checkId: 'legacy-ach-materia-overlord' },
];

/**
 * Verified edition comparison matrix: Modern HD Remaster vs. Legacy Steam 2013 vs. PS1 Original.
 */
export const EDITION_DELTAS: readonly EditionDelta[] = [
  {
    id: 'delta-achievements',
    topic: 'Trophy / Achievement Roster',
    modernHd:
      'PS4/PS5: 32 trophies (1 Platinum, 5 Gold, 13 Silver, 13 Bronze). Xbox One/Series, Windows 10, GOG, and Steam 2026: 31 achievements (1,000 Gamerscore on Xbox). Switch: none.',
    legacySteam2013:
      'Steam 2013 has 36 achievements, including Materia Overlord, all nine first Limit Breaks, Gold Chocobo, Battle Square, and Ultimate Weapon. It does not have Best Bromance or Consummate Cross-dresser.',
    ps1Original: 'No platform trophies/achievements.',
    impactNote: 'Check which Steam release you’re playing. Use the 2013 list for the old PC release and the Modern HD list for Steam 2026.',
  },
  {
    id: 'delta-boosters',
    topic: 'Built-In Remaster Boosters',
    modernHd:
      'L3 = 3× Speed, R3 = Battle Enhancement (full HP/MP + instant Limit), L3+R3 = No Random Encounters. 100% trophy/achievement-safe!',
    legacySteam2013:
      'Launcher-based "Character Booster" (maxes HP/MP/Gil outside the game); lacks in-game L3/R3 toggles.',
    ps1Original: 'No built-in boosters.',
    impactNote: 'Disable 3× Speed during G-Bike, Snowboarding, and Speed Square minigames for accurate controls.',
  },
  {
    id: 'delta-omnislash',
    topic: 'Omnislash Trophy / Achievement Rule',
    modernHd:
      'MUST buy Omnislash in Battle Square (51,200 / 32,000 BP) and teach it to Cloud—the final scripted duel does NOT pop The Slash to End All Slashes.',
    legacySteam2013:
      'Reaching the final scripted duel automatically pops the Omnislash achievement even without purchasing the manual.',
    ps1Original: 'Manual required for regular combat use; final duel grants temporary scripted Omnislash.',
    impactNote: 'Always clear Battle Square for Omnislash on PS4/Xbox/Steam 2026.',
  },
  {
    id: 'delta-mdef-bug',
    topic: 'Armor Magic Defense (MDef) Stat',
    modernHd: 'FIXED! Armor MDef properly reduces incoming magic damage alongside Spirit.',
    legacySteam2013: 'FIXED (starting from the 2012 PC re-release).',
    ps1Original: 'BUGGED! Armor MDef value is completely ignored in damage calculations (only Spirit and MDef% apply).',
    impactNote: 'High-MDef armors like Ziedrich, Mystile, and Escort Guard are significantly stronger on Modern HD than on 1997 PS1.',
  },
  {
    id: 'delta-chocobo-rng',
    topic: 'Chocobo Breeding Reload RNG',
    modernHd:
      'Reloading a save does NOT advance the in-memory RNG table—exit/re-enter the barn or feed a Krakka Green before moving/breeding to roll fresh gender/color results.',
    legacySteam2013: 'Same reload-RNG behavior as Modern HD; use Krakka Green / barn exit.',
    ps1Original: 'Soft-reset (L1+R1+L2+R2+Select+Start) resets the RNG clock cleanly; swapping Confirm/Cancel breaks barn stall controls on PS1.',
    impactNote: 'Never reload-loop without advancing RNG on PS4/Xbox/Switch/PC—always feed a Krakka Green or step out/in.',
  },
  {
    id: 'delta-unpatched-glitches',
    topic: 'Unpatched Classic Glitches (W-Item, Pandora’s Box, Save Crystal)',
    modernHd:
      'The W-Item trick for copying items still works. You still only get one chance to learn Pandora’s Box. Placing the Save Crystal in a split room in Northern Cave can leave you stuck inside.',
    legacySteam2013: 'All three work the same way in the 2013 release.',
    ps1Original: 'All three work the same way on the original PlayStation.',
    impactNote: 'Place the Save Crystal before the Northern Cave paths split, or skip it. Equip all four Enemy Skill Materia before beating your first Dragon Zombie.',
  },
];
