export type ViewId =
  | 'hub'
  | 'walkthrough'
  | 'materia'
  | 'party'
  | 'sidequests'
  | 'enemies'
  | 'mechanics'
  | 'achievements';

export type ActiveView = ViewId;

export type PlaystyleMode = 'story' | 'platinum' | '100%';
export type EditionFocus = 'modern-hd' | 'legacy-steam-ps1';
export type GuideTheme = 'dark' | 'light';
export type DiscEra = 'disc-1' | 'disc-2' | 'disc-3';

export type RecoveryClass =
  | 'permanent-missable'
  | 'conditional-missable'
  | 'revisitable'
  | 'automatic';

export type MateriaColor =
  | 'magic'
  | 'support'
  | 'command'
  | 'independent'
  | 'summon';

export type AchievementGrade = 'platinum' | 'gold' | 'silver' | 'bronze';

export type ItemCategory =
  | 'weapon'
  | 'armor'
  | 'accessory'
  | 'consumable'
  | 'key-item';

export interface GuidePreferences {
  theme: GuideTheme;
  spoilerSafe: boolean;
  editionFocus: EditionFocus;
}

export interface GuideState {
  schemaVersion: 2;
  guideSlug: 'ff7';
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  updatedAt: number;
}

export type PersistedGuideState = GuideState;

export interface CompanionState {
  playstyle: PlaystyleMode;
  focusMode: boolean;
  currentLabel: string;
  nextCutoff: string;
  updatedAt: number;
}

export type SyncStatus =
  | 'local-only'
  | 'signed-out'
  | 'syncing'
  | 'synced'
  | 'conflict'
  | 'error';

export interface SyncConflict {
  localState: GuideState;
  cloudState: GuideState;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export type StepPickupCategory =
  | 'materia'
  | 'enemy-skill'
  | 'weapon'
  | 'armor'
  | 'accessory'
  | 'key-item'
  | 'flyer'
  | 'fort-condor'
  | 'huge-materia'
  | 'character'
  | 'limit-manual'
  | 'steal'
  | 'event';

export interface StepPickup {
  id: string;
  label: string;
  spoilerLabel?: string;
  location: string;
  category: StepPickupCategory;
  recovery: RecoveryClass;
  note?: string;
  spoilerNote?: string;
}

export interface StepShopBuy {
  name: string;
  cost: string;
  note: string;
  priority: 'essential' | 'recommended' | 'optional';
}

export interface StepShopInline {
  town: string;
  targetShopId?: string;
  shopKinds: string;
  cutoffWarning?: string;
  recommendedBuys: readonly StepShopBuy[];
  tip?: string;
}

export interface StepBossInline {
  id: string;
  name: string;
  spoilerName?: string;
  hp: string;
  weaknesses: string;
  spoilerWeaknesses?: string;
  resistances?: string;
  steal?: string;
  drop?: string;
  morph?: string;
  enemySkills?: readonly string[];
  recommendedParty?: string;
  tactics: string;
  spoilerTactics?: string;
  recovery: RecoveryClass;
  missableWarning?: string;
}

export interface StepPonrGate {
  id: string;
  title: string;
  spoilerTitle?: string;
  warning: string;
  spoilerWarning?: string;
  recovery: RecoveryClass;
  isPermanentPonr: boolean;
  requiredCheckIds: readonly string[];
}

export interface GateEvaluation {
  gateId: string;
  remainingIds: readonly string[];
  completedIds: readonly string[];
  totalScoped: number;
  isSafe: boolean;
}

export interface WalkthroughStep {
  id: string;
  order: number;
  disc: DiscEra;
  discTitle: string;
  chapter: string;
  title: string;
  spoilerTitle?: string;
  location: string;
  recommendedLevel: string;
  isOneTimeDungeon?: boolean;
  summary: string;
  spoilerSummary?: string;
  directions: readonly string[];
  inlineShops?: readonly StepShopInline[];
  bosses?: readonly StepBossInline[];
  pickups: readonly StepPickup[];
  gate?: StepPonrGate;
  linkedMateriaIds?: readonly string[];
  linkedEnemySkillIds?: readonly string[];
  linkedEnemyIds?: readonly string[];
  linkedCharacterIds?: readonly string[];
  linkedAchievementIds?: readonly string[];
  editionNote?: string;
  checkId: string;
}

export interface MateriaEntry {
  id: string;
  name: string;
  color: MateriaColor;
  isMaster?: boolean;
  apLevels: readonly number[];
  maxAp: number;
  statMods: string;
  abilities: readonly string[];
  acquisition: string;
  spoilerSafeAcquisition?: string;
  recovery: RecoveryClass;
  cutoffNote?: string;
  disc: DiscEra;
  notes?: string;
  checkId: string;
}

export interface EnemySkillEntry {
  id: string;
  no: number;
  name: string;
  mpCost: number;
  effect: string;
  target?: string;
  earliestLearner: string;
  otherLearners?: readonly string[];
  location: string;
  needsManipulate: boolean;
  recovery: RecoveryClass;
  cutoffNote?: string;
  spoilerSafeNote?: string;
  notes?: string;
  checkId: string;
}

export interface LimitBreakEntry {
  id: string;
  characterId: string;
  level: 1 | 2 | 3 | 4;
  slot: 1 | 2;
  name: string;
  unlockRequirement: string;
  effect: string;
  manualAcquisition?: string;
  recovery: RecoveryClass;
  cutoffNote?: string;
  checkId: string;
}

export interface UltimateWeaponInfo {
  name: string;
  attack: number;
  accuracy: number;
  magicBonus: number;
  statBonus?: string;
  slots: string;
  growth: string;
  location: string;
  formula: string;
  specialNotes?: string;
  recovery: RecoveryClass;
  cutoffNote?: string;
  checkId: string;
}

export interface PartyCharacter {
  id: string;
  name: string;
  spoilerName?: string;
  role: string;
  joinDisc: DiscEra;
  recruitment: string;
  spoilerRecruitment?: string;
  optional: boolean;
  weaponType: string;
  statProfile: string;
  limitBreaks: readonly LimitBreakEntry[];
  ultimateWeapon: UltimateWeaponInfo;
  notes?: string;
  checkId: string;
}

export interface AffectionVector {
  aeris: number;
  tifa: number;
  yuffie: number;
  barret: number;
}

export interface DateAffectionChoice {
  id: string;
  order: number;
  location: string;
  prompt: string;
  optimalAction: string;
  deltas: AffectionVector;
  runningTotals: AffectionVector;
  note?: string;
  spoilerNote?: string;
  checkId?: string;
}

export interface ChocoboBreedStep {
  id: string;
  step: number;
  title: string;
  parents: string;
  nut: string;
  raceRequirement: string;
  outcome: string;
  unlocks: string;
  rngTip: string;
  checkId: string;
}

export interface FortCondorBattle {
  id: string;
  battleNo: number | 'mandatory';
  window: string;
  spoilerWindow?: string;
  playable: boolean;
  reward: string;
  missableNote?: string;
  cmdGrandHornNote?: string;
  checkId?: string;
}

export interface HugeMateriaMission {
  id: string;
  order: number;
  name: string;
  location: string;
  timerOrCode: string;
  missableStealsOrLoot: string;
  passReward: string;
  failConsequence: string;
  blueHugeRule: string;
  checkId: string;
}

export interface TurtlesParadiseFlyer {
  id: string;
  flyerNo: number;
  location: string;
  exactSpot: string;
  recovery: RecoveryClass;
  cutoffNote?: string;
  checkId: string;
}

export interface BattleSquareReward {
  id: string;
  name: string;
  category: 'materia' | 'limit-manual' | 'accessory' | 'item';
  tier1Bp?: string;
  tier2Bp?: string;
  tier3Bp?: string;
  unlockCondition?: string;
  notes: string;
  checkId?: string;
}

export interface GelnikaSourceMorph {
  id: string;
  enemyName: string;
  room: string;
  level: number;
  hp: number;
  steal: string;
  morphSource: string;
  statBoost: string;
  notes?: string;
}

export interface TownShopItem {
  name: string;
  price: number;
  missableBeforeHighwind?: boolean;
  note?: string;
}

export interface TownShop {
  id: string;
  town: string;
  disc: DiscEra;
  shopKind: 'weapon' | 'armor' | 'item' | 'materia' | 'accessory' | 'mixed';
  cutoffNote?: string;
  items: readonly TownShopItem[];
}

export interface ItemEncyclopediaEntry {
  id: string;
  name: string;
  spoilerName?: string;
  category: ItemCategory;
  subCategory: string;
  stats: string;
  cost: string;
  effect: string;
  sources: string;
  enemyIds?: readonly string[];
  recovery: RecoveryClass;
  cutoffNote?: string;
  checkId?: string;
}

export interface EnemyEncyclopediaEntry {
  id: string;
  name: string;
  spoilerSafeName?: string;
  disc: DiscEra;
  region: string;
  category: 'normal' | 'boss' | 'superboss';
  locations: readonly string[];
  level?: number;
  hp: string;
  mp?: string;
  exp?: number;
  ap?: number;
  gil?: number;
  weaknesses?: string;
  resistances?: string;
  steal?: string;
  morph?: string;
  drop?: string;
  enemySkills?: readonly string[];
  recovery?: RecoveryClass;
  missableNote?: string;
  tactics?: string;
  spoilerSafeTactics?: string;
}

export interface AchievementEntry {
  id: string;
  name: string;
  description: string;
  grade: AchievementGrade;
  xboxGamerscore?: number;
  psOnly?: boolean;
  recovery: RecoveryClass;
  cutoffNote?: string;
  roadmapTip: string;
  spoilerSafeTip?: string;
  linkedView?: ViewId;
  checkId: string;
}

export interface LegacySteamAchievement {
  id: string;
  name: string;
  description: string;
  category: 'story' | 'limit-lv1' | 'completion' | 'minigame';
  missableNote?: string;
  modernEquivalent?: string;
  checkId: string;
}

export interface EditionDelta {
  id: string;
  topic: string;
  modernHd: string;
  legacySteam2013: string;
  ps1Original: string;
  impactNote: string;
}

export type SearchDocumentKind =
  | 'walkthrough'
  | 'materia'
  | 'enemy-skill'
  | 'character'
  | 'limit'
  | 'sidequest'
  | 'shop'
  | 'item'
  | 'enemy'
  | 'mechanics'
  | 'achievement';

export interface SearchDocument {
  id: string;
  kind: SearchDocumentKind;
  view: ViewId;
  title: string;
  spoilerTitle?: string;
  subtitle: string;
  badge?: string;
  targetId?: string;
  subTab?: string;
  keywords: string;
}

export interface NavigationTarget {
  view: ViewId;
  targetId?: string;
  subTab?: string;
  searchQuery?: string;
}
