import type { ItemEncyclopediaEntry, SearchDocument } from '../types/guide';

/**
 * Lazy-loaded Final Fantasy VII (1997) Items, Equipment & Key Items Encyclopedia
 * (isolated in the `encyclopedia-items` Rollup chunk — ZERO cold-load bytes!).
 *
 * Covers ALL 127 authentic FFVII weapons across all 9 party members (incl. all 9 Ultimate Weapons),
 * ALL 32 armors, ALL 32 accessories, ALL 105 inventory items (100 consumables/battle items/Greens/
 * Nuts/Souvenirs/Limit Manuals + 5 event items), and ALL 44 unique PS1 Key Items (342 entries total).
 */
export const ITEMS_ENCYCLOPEDIA: readonly ItemEncyclopediaEntry[] = [
  {
    "id": "item-buster-sword",
    "name": "Buster Sword",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +18 · Hit 96% · MAG +2 · 2 linked (1 pair) · Normal AP growth",
    "cost": "Not sold (Cloud Initial)",
    "effect": "Cloud’s iconic starting broadsword with 1 linked Materia pair.",
    "sources": "Comes Initially Equipped on: Cloud",
    "recovery": "automatic"
  },
  {
    "id": "item-mythril-saber",
    "name": "Mythril Saber",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +23 · Hit 98% · MAG +4 · 3 slots (1 linked pair + 1 single) · Normal AP growth",
    "cost": "1,000 Gil",
    "effect": "Standard sword (3 slots (1 linked pair + 1 single)).",
    "sources": "Purchased From: Junon, Kalm",
    "recovery": "revisitable"
  },
  {
    "id": "item-hardedge",
    "name": "Hardedge",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +32 · Hit 98% · MAG +6 · 4 slots (1 linked pair + 2 single) · Normal AP growth",
    "cost": "1,500 Gil",
    "effect": "Early Steal from SOLDIER:3rd in Shinra HQ 67F–68F (hours before Junon shop).",
    "sources": "Purchased From: Gongaga, Junon · Stolen From: SOLDIER:3rd in Shinra Building",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-soldier-3rd"
    ]
  },
  {
    "id": "item-butterfly-edge",
    "name": "Butterfly Edge",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +39 · Hit 100% · MAG +8 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "2,800 Gil",
    "effect": "Standard sword (4 linked (2 pairs)).",
    "sources": "Purchased From: Cosmo Canyon",
    "recovery": "revisitable"
  },
  {
    "id": "item-enhance-sword",
    "name": "Enhance Sword",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +43 · Hit 107% · MAG +16 · 8 linked (4 pairs) · Normal AP growth",
    "cost": "12,000 Gil",
    "effect": "Standard sword (8 linked (4 pairs)).",
    "sources": "Purchased From: Junon · Treasure Chest: Gaea’s Cliff",
    "recovery": "revisitable"
  },
  {
    "id": "item-organics",
    "name": "Organics",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +62 · Hit 103% · MAG +15 · 6 slots (2 linked pairs + 2 single) · Normal AP growth",
    "cost": "12,000 Gil",
    "effect": "Standard sword (6 slots (2 linked pairs + 2 single)).",
    "sources": "Purchased From: Icicle Inn",
    "recovery": "revisitable"
  },
  {
    "id": "item-crystal-sword",
    "name": "Crystal Sword",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +76 · Hit 105% · MAG +19 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "18,000 Gil",
    "effect": "Standard sword (6 linked (3 pairs)).",
    "sources": "Purchased From: Mideel",
    "recovery": "revisitable"
  },
  {
    "id": "item-force-stealer",
    "name": "Force Stealer",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +36 · Hit 100% · MAG +7 · 3 single · Double AP growth",
    "cost": "2,200 Gil",
    "effect": "Double AP Growth (3 single slots). Cloud’s earliest AP-farming sword (Junon Rufus send-off ≥100 pts or North Corel shop).",
    "sources": "Junon Rufus Send-Off (≥100 pts) · Purchased From: North Corel",
    "recovery": "revisitable"
  },
  {
    "id": "item-rune-blade",
    "name": "Rune Blade",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +40 · Hit 108% · MAG +9 · 4 single · Double AP growth",
    "cost": "3,800 Gil",
    "effect": "Double AP Growth (4 single slots). Top mid-game AP farming sword; buyable in post-Highwind Junon if skipped on Mt. Nibel.",
    "sources": "Purchased From: Junon · Treasure Chest: Mount Nibel",
    "recovery": "revisitable"
  },
  {
    "id": "item-murasame",
    "name": "Murasame",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +51 · Hit 100% · MAG +12 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "6,500 Gil",
    "effect": "Standard sword (5 slots (2 linked pairs + 1 single)).",
    "sources": "Purchased From: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-nail-bat",
    "name": "Nail Bat",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +70 · Hit 100% · 0 slots · No AP growth",
    "cost": "2,800 Gil",
    "effect": "Zero Materia slots, high raw ATK (+70) and elevated critical-hit rate. Buyable in post-Highwind Junon if missed in Temple of the Ancients.",
    "sources": "Purchased From: Junon · Treasure Chest: Temple of the Ancients",
    "recovery": "revisitable"
  },
  {
    "id": "item-yoshiyuki",
    "name": "Yoshiyuki",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +56 · Hit 100% · MAG +9 · 2 single · Normal AP growth",
    "cost": "Not sold (Rocket Town Old Man)",
    "effect": "Power scales up with KO’d allies (2× with 1 ally KO’d, 3× with 2 allies KO’d).",
    "sources": "Gift from the old man watching the launchpad in Rocket Town (talk twice before Disc 2 Carry Armor).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Speak twice to the old man watching the rocket in Rocket Town BEFORE Carry Armor / Huge Materia rocket launch."
  },
  {
    "id": "item-apocalypse",
    "name": "Apocalypse",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +88 · Hit 110% · MAG +43 · SPR +16 · 3 single · Triple AP growth",
    "cost": "Not sold (Ancient Forest)",
    "effect": "TRIPLE AP Growth (3 single slots) + SPR +16! Cloud’s #1 Materia mastering sword for Northern Cave Magic Pots & Movers.",
    "sources": "Ancient Forest — Screen 5 Forest Cave treasure chest (accessible via Green/Black/Gold Chocobo or after defeating Ultimate Weapon).",
    "recovery": "revisitable"
  },
  {
    "id": "item-heavens-cloud",
    "name": "Heaven’s Cloud",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +93 · Hit 100% · MAG +31 · 6 single · Normal AP growth",
    "cost": "Not sold (Sunken Gelnika)",
    "effect": "High ATK (+93) with 6 unlinked slots and Normal AP growth.",
    "sources": "Sunken Gelnika — Cargo Room treasure chest (Submarine, Disc 2–3).",
    "recovery": "revisitable"
  },
  {
    "id": "item-ragnarok",
    "name": "Ragnarok",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +97 · Hit 105% · MAG +43 · SPR +35 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "Not sold (Proud Clod Drop)",
    "effect": "6 linked slots (3 pairs) + huge SPR +35 with Normal AP growth—best all-around late-game sword when you still want AP.",
    "sources": "Dropped 100% by Proud Clod during the Disc 2 Midgar Raid.",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-proud-clod"
    ]
  },
  {
    "id": "item-ultima-weapon",
    "name": "Ultima Weapon",
    "category": "weapon",
    "subCategory": "Cloud · Sword",
    "stats": "ATK +100 · Hit 110% · MAG +51 · SPR +24 · 8 linked (4 pairs) · No AP growth",
    "cost": "Not sold (Ultimate Weapon Drop)",
    "effect": "Cloud’s Ultimate Weapon! Power = [(3 × BasePower × CurrentHP) / MaxHP] + 1 (~3.06× at full HP; blade glow dims as HP drops). Zero AP growth.",
    "sources": "Dropped 100% by Ultimate Weapon in its final battle above Cosmo Canyon (Disc 2–3).",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-ultimate-weapon"
    ],
    "checkId": "uwpn-ultima-weapon"
  },
  {
    "id": "item-gatling-gun",
    "name": "Gatling Gun",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +14 · Hit 97% · 1 single · Normal AP growth",
    "cost": "Not sold (Barret Initial)",
    "effect": "Long Range (deals full physical damage from Back Row).",
    "sources": "Comes Initially Equipped to: Barret",
    "recovery": "automatic"
  },
  {
    "id": "item-assault-gun",
    "name": "Assault Gun",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +17 · Hit 98% · MAG +1 · 2 linked (1 pair) · Normal AP growth",
    "cost": "350 Gil",
    "effect": "Long Range early upgrade dropped by Guard Scorpion.",
    "sources": "Drops From: Guard Scorpion in Midgar - Sector 1 · Purchased From: Midgar - Sector 7, Wall Market",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-guard-scorpion"
    ]
  },
  {
    "id": "item-cannon-ball",
    "name": "Cannon Ball",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +23 · Hit 98% · MAG +2 · 3 slots (1 linked pair + 1 single) · Normal AP growth",
    "cost": "950 Gil",
    "effect": "Short Range melee gun-arm—move Barret to Front Row when equipped!",
    "sources": "Purchased From: Junon, Kalm",
    "recovery": "revisitable"
  },
  {
    "id": "item-atomic-scissors",
    "name": "Atomic Scissors",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +32 · Hit 99% · MAG +4 · 4 slots (1 linked pair + 2 single) · Normal AP growth",
    "cost": "1,400 Gil",
    "effect": "Short Range melee claw—stealable early from Custom Sweeper outside Midgar.",
    "sources": "Purchased From: Gongaga, Junon · Stolen From: Custom Sweeper (Midgar Wastelands outside Kalm)",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-custom-sweeper"
    ]
  },
  {
    "id": "item-heavy-vulcan",
    "name": "Heavy Vulcan",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +39 · Hit 100% · MAG +8 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "2,700 Gil",
    "effect": "Long Range with 4 linked slots (2 pairs).",
    "sources": "Purchased From: Cosmo Canyon",
    "recovery": "revisitable"
  },
  {
    "id": "item-chainsaw",
    "name": "Chainsaw",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +52 · Hit 100% · MAG +10 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "6,300 Gil",
    "effect": "Short Range melee arm with 5 slots (2 linked pairs + 1 single).",
    "sources": "Purchased From: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-microlaser",
    "name": "Microlaser",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +63 · Hit 101% · MAG +13 · 6 slots (2 linked pairs + 2 single) · Normal AP growth",
    "cost": "12,000 Gil",
    "effect": "Long Range with 6 slots (2 linked pairs + 2 single).",
    "sources": "Purchased From: Icicle Inn",
    "recovery": "revisitable"
  },
  {
    "id": "item-a-m-cannon",
    "name": "A·M Cannon",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +77 · Hit 103% · MAG +16 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "18,000 Gil",
    "effect": "Long Range with 6 linked slots (3 pairs).",
    "sources": "Purchased From: Mideel",
    "recovery": "revisitable"
  },
  {
    "id": "item-w-machine-gun",
    "name": "W Machine Gun",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +30 · Hit 100% · MAG +3 · 3 single · Double AP growth",
    "cost": "2,000 Gil (Junon Disc 2+)",
    "effect": "Long Range with Double AP Growth (3 single slots).",
    "sources": "Purchased From: Junon · Stolen From: Death Machine in Junon · Treasure Chest: Mount Corel",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-death-machine"
    ]
  },
  {
    "id": "item-drill-arm",
    "name": "Drill Arm",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +37 · Hit 97% · 4 single · Double AP growth",
    "cost": "3,300 Gil (Junon Disc 2+)",
    "effect": "Short Range with Double AP Growth (4 single slots).",
    "sources": "Purchased From: Junon · Treasure Chest: Rocket Town",
    "recovery": "revisitable"
  },
  {
    "id": "item-solid-bazooka",
    "name": "Solid Bazooka",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +61 · Hit 100% · MAG +15 · 8 linked (4 pairs) · Normal AP growth",
    "cost": "16,000 Gil (Costa del Sol Disc 2+)",
    "effect": "Long Range with 8 linked slots (4 pairs) and Normal growth—buyable in Costa del Sol after Highwind.",
    "sources": "Purchased From: Costa del Sol",
    "recovery": "revisitable"
  },
  {
    "id": "item-rocket-punch",
    "name": "Rocket Punch",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +62 · Hit 110% · 0 slots · No AP growth",
    "cost": "3,200 Gil (Junon Disc 2+)",
    "effect": "Short Range, 0 Materia slots, high raw ATK (+62). Buyable in post-Highwind Junon if skipped in Temple of the Ancients.",
    "sources": "Purchased From: Junon · Treasure Chest: Temple of the Ancients",
    "recovery": "revisitable"
  },
  {
    "id": "item-enemy-launcher",
    "name": "Enemy Launcher",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +35 · Hit 100% · MAG +7 · 5 slots (1 linked pair + 3 single) · Normal AP growth",
    "cost": "3,200 Gil",
    "effect": "Long Range with 5 slots (1 linked pair + 3 single).",
    "sources": "Purchased From: Junon · Treasure Chest: Shinra Mansion",
    "recovery": "revisitable"
  },
  {
    "id": "item-pile-banger",
    "name": "Pile Banger",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +90 · Hit 80% · Crit +3% · 6 linked (3 pairs) · No AP growth",
    "cost": "Not sold (Disc 2 Shinra HQ)",
    "effect": "Long Range (despite melee animation) with +3% Crit, 6 linked slots, No AP growth, and 80% accuracy. Chest popup reads “Pile Bunker”; Equip menu reads “Pile Banger”.",
    "sources": "Shinra HQ 2F Item Shop chest (popup: “Pile Bunker”) during the Disc 2 Midgar Raid (re-enter via Area 0 ladder).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Loot from Shinra HQ 2F Item Shop chest during the one-time Disc 2 Midgar Raid."
  },
  {
    "id": "item-max-ray",
    "name": "Max Ray",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +97 · Hit 98% · MAG +30 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "Not sold (Disc 2 Midgar Raid)",
    "effect": "Long Range with 6 linked slots (3 pairs) and Normal AP growth.",
    "sources": "Midgar Sector 8 Underground chest during the Disc 2 Midgar Raid.",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Loot from Sector 8 Underground before Proud Clod/Hojo during the Disc 2 Midgar Raid."
  },
  {
    "id": "item-missing-score",
    "name": "Missing Score",
    "category": "weapon",
    "subCategory": "Barret · Gun-Arm",
    "stats": "ATK +98 · Hit 108% · MAG +49 · 8 linked (4 pairs) · No AP growth",
    "cost": "Not sold (Disc 2 Sister Ray)",
    "effect": "Barret’s long-range ultimate weapon. Power = [Base Power × (Total AP on Equipped Materia / 10,000) / 16] + 1. With eight mastered Knights of the Round (4,000,000 AP), a damage glitch can defeat even the hardest bosses in one hit.",
    "sources": "Chest on the Sister Ray stairwell right before Hojo during the Disc 2 Midgar Raid (Barret MUST be in active party!).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Chest on Sister Ray stairs ONLY spawns if Barret is in your active 3-person party during the Disc 2 Midgar Raid!",
    "checkId": "uwpn-missing-score"
  },
  {
    "id": "item-leather-glove",
    "name": "Leather Glove",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +13 · Hit 99% · 1 single · Normal AP growth",
    "cost": "Not sold (Tifa Initial)",
    "effect": "Tifa’s initial fighting glove (1 single slot).",
    "sources": "Comes Initially Equipped to: Tifa",
    "recovery": "automatic"
  },
  {
    "id": "item-metal-knuckle",
    "name": "Metal Knuckle",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +18 · Hit 102% · MAG +1 · 2 linked (1 pair) · Normal AP growth",
    "cost": "320 Gil",
    "effect": "Standard glove (2 linked (1 pair)).",
    "sources": "Purchased From: Wall Market",
    "recovery": "revisitable"
  },
  {
    "id": "item-mythril-claw",
    "name": "Mythril Claw",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +24 · Hit 106% · MAG +3 · 3 slots (1 linked pair + 1 single) · Normal AP growth",
    "cost": "750 Gil",
    "effect": "Standard glove (3 slots (1 linked pair + 1 single)).",
    "sources": "Purchased From: Junon, Kalm",
    "recovery": "revisitable"
  },
  {
    "id": "item-grand-glove",
    "name": "Grand Glove",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +31 · Hit 110% · MAG +6 · 4 slots (1 linked pair + 2 single) · Normal AP growth",
    "cost": "1,200 Gil",
    "effect": "Stealable early from Madouge in Mythril Mine before reaching Junon.",
    "sources": "Purchased From: Gongaga, Junon · Stolen From: Madouge in the Mythril Mine",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-madouge"
    ]
  },
  {
    "id": "item-tiger-fang",
    "name": "Tiger Fang",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +38 · Hit 110% · MAG +8 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "2,500 Gil",
    "effect": "Standard glove (4 linked (2 pairs)).",
    "sources": "Purchased From: Cosmo Canyon",
    "recovery": "revisitable"
  },
  {
    "id": "item-diamond-knuckle",
    "name": "Diamond Knuckle",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +51 · Hit 112% · MAG +10 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "5,800 Gil",
    "effect": "Standard glove (5 slots (2 linked pairs + 1 single)).",
    "sources": "Purchased From: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-dragon-claw",
    "name": "Dragon Claw",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +62 · Hit 114% · MAG +13 · 6 slots (2 linked pairs + 2 single) · Normal AP growth",
    "cost": "10,000 Gil",
    "effect": "Standard glove (6 slots (2 linked pairs + 2 single)).",
    "sources": "Purchased From: Icicle Inn",
    "recovery": "revisitable"
  },
  {
    "id": "item-crystal-glove",
    "name": "Crystal Glove",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +75 · Hit 115% · MAG +16 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "16,000 Gil",
    "effect": "Standard glove (6 linked (3 pairs)).",
    "sources": "Purchased From: Mideel",
    "recovery": "revisitable"
  },
  {
    "id": "item-motor-drive",
    "name": "Motor Drive",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +27 · Hit 106% · MAG +6 · 3 single · Double AP growth",
    "cost": "Not sold (Costa del Sol Chest)",
    "effect": "Double AP Growth (3 single slots). Found in Costa del Sol basement.",
    "sources": "Treasure Chest: Costa del Sol",
    "recovery": "revisitable"
  },
  {
    "id": "item-platinum-fist",
    "name": "Platinum Fist",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +30 · Hit 108% · MAG +7 · 4 single · Double AP growth",
    "cost": "2,700 Gil",
    "effect": "Double AP Growth (4 single slots). Found in Nibelheim or post-Highwind Junon.",
    "sources": "Purchased From: Junon · Treasure Chest: Nibelheim",
    "recovery": "revisitable"
  },
  {
    "id": "item-kaiser-knuckle",
    "name": "Kaiser Knuckle",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +44 · Hit 110% · MAG +13 · 8 slots (1 linked pair + 6 single) · Normal AP growth",
    "cost": "15,000 Gil",
    "effect": "Standard glove (8 slots (1 linked pair + 6 single)).",
    "sources": "Purchased From: Junon · Treasure Chest: Whirlwind Maze",
    "recovery": "revisitable"
  },
  {
    "id": "item-work-glove",
    "name": "Work Glove",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +68 · Hit 114% · 0 slots · No AP growth",
    "cost": "2,200 Gil",
    "effect": "0 Materia slots, high raw ATK (+68) and high crit rate. Buyable in post-Highwind Junon if skipped in Temple of the Ancients.",
    "sources": "Purchased From: Junon · Treasure Chest: Temple of the Ancients",
    "recovery": "revisitable"
  },
  {
    "id": "item-powersoul",
    "name": "Powersoul",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +28 · Hit 106% · MAG +7 · 4 single · Double AP growth",
    "cost": "4,200 Gil",
    "effect": "Double AP Growth (4 single slots). Deals 2× damage at Critical HP and 4× damage under Death Sentence (pair with Curse Ring for massive burst!).",
    "sources": "Purchased From: Junon · Treasure Chest: Mount Nibel",
    "recovery": "revisitable"
  },
  {
    "id": "item-master-fist",
    "name": "Master Fist",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +38 · Hit 108% · 6 single · Normal AP growth",
    "cost": "Not sold (Disc 2 Shinra HQ)",
    "effect": "Deals 2× damage under HP Critical/Poison/Sadness/Silence/Slow/Darkness and 3× under Death Sentence/Slow-numb.",
    "sources": "Shinra HQ 2F shop chest during the Disc 2 Midgar Raid (re-enter via Area 0 ladder).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Loot from Shinra HQ 2F shop chest during the one-time Disc 2 Midgar Raid."
  },
  {
    "id": "item-gods-hand",
    "name": "God’s Hand",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +86 · Hit 255% (Can’t Miss) · MAG +34 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "Not sold (Carry Armor Drop)",
    "effect": "255% Accuracy (Cannot Miss!)—guarantees 100% hit rate on Deathblow (+ Added Cut) critical combos!",
    "sources": "Dropped 100% by Carry Armor in the Disc 2 Underwater Reactor.",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-carry-armor"
    ]
  },
  {
    "id": "item-premium-heart",
    "name": "Premium Heart",
    "category": "weapon",
    "subCategory": "Tifa · Glove",
    "stats": "ATK +99 · Hit 112% · MAG +32 · 8 linked (4 pairs) · No AP growth",
    "cost": "Not sold (Wall Market Machine)",
    "effect": "Tifa’s Ultimate Weapon! Power = [BasePower × (LimitLevel × LimitGaugeUnits / 16) / 16] + 1 (~4× at Lv.4 near-full Limit bar; resets after spending Limit). Zero AP growth.",
    "sources": "Wall Market Item Shop broken vending machine (revisit Midgar via Key to Sector 5 dug up at Bone Village after Cloud returns on Disc 2).",
    "recovery": "revisitable",
    "checkId": "uwpn-premium-heart"
  },
  {
    "id": "item-guard-stick",
    "name": "Guard Stick",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +12 · Hit 99% · MAG +2 · VIT +1 · SPR +4 · 1 single · Normal AP growth",
    "cost": "Not sold (Aeris Initial)",
    "effect": "Aeris’s starting staff (+1 VIT, +4 SPR).",
    "sources": "Comes Initially Equipped on: Aeris",
    "recovery": "automatic"
  },
  {
    "id": "item-mythril-rod",
    "name": "Mythril Rod",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +16 · Hit 100% · MAG +3 · 2 linked (1 pair) · Normal AP growth",
    "cost": "370 Gil",
    "effect": "Standard staff (2 linked (1 pair)).",
    "sources": "Purchased From: Wall Market",
    "recovery": "revisitable"
  },
  {
    "id": "item-full-metal-staff",
    "name": "Full Metal Staff",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +22 · Hit 100% · MAG +4 · 3 slots (1 linked pair + 1 single) · Normal AP growth",
    "cost": "800 Gil",
    "effect": "Standard staff (3 slots (1 linked pair + 1 single)).",
    "sources": "Purchased From: Junon, Kalm",
    "recovery": "revisitable"
  },
  {
    "id": "item-striking-staff",
    "name": "Striking Staff",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +32 · Hit 100% · MAG +7 · 4 slots (1 linked pair + 2 single) · Normal AP growth",
    "cost": "1,300 Gil",
    "effect": "Huge early Disc 1 upgrade if stolen from Eligor in Midgar Train Graveyard (or Harpy in Gold Saucer desert).",
    "sources": "Purchased From: Junon, Gongaga · Stolen From: Eligor in the Train Graveyard, Harpy in the Gold Saucer Area",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-eligor",
      "enemy-harpy"
    ]
  },
  {
    "id": "item-prism-staff",
    "name": "Prism Staff",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +40 · Hit 105% · MAG +10 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "2,600 Gil",
    "effect": "Standard staff (4 linked (2 pairs)).",
    "sources": "Purchased From: Cosmo Canyon",
    "recovery": "revisitable"
  },
  {
    "id": "item-aurora-rod",
    "name": "Aurora Rod",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +51 · Hit 110% · MAG +14 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "5,800 Gil",
    "effect": "Standard staff (5 slots (2 linked pairs + 1 single)).",
    "sources": "Purchased From: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-wizard-staff",
    "name": "Wizard Staff",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +28 · Hit 100% · MAG +6 · 3 single · Double AP growth",
    "cost": "1,800 Gil",
    "effect": "Double AP Growth (3 single slots). Found on Mt. Corel or post-Highwind Junon.",
    "sources": "Purchased From: Junon · Treasure Chest: Mount Corel",
    "recovery": "revisitable"
  },
  {
    "id": "item-wizer-staff",
    "name": "Wizer Staff",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +33 · Hit 100% · MAG +7 · 4 single · Double AP growth",
    "cost": "3,200 Gil",
    "effect": "Double AP Growth (4 single slots). Dropped 100% by Gi Nattak or sold in post-Highwind Junon.",
    "sources": "Drops From: Gi Nattak in Cave of the Gi · Purchased From: Junon",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-gi-nattak"
    ]
  },
  {
    "id": "item-fairy-tale",
    "name": "Fairy Tale",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +37 · Hit 103% · MAG +8 · 7 single · Normal AP growth",
    "cost": "2,500 Gil",
    "effect": "7 unlinked Materia slots (Normal growth). Dropped by Reno in Gongaga or sold in post-Highwind Junon.",
    "sources": "Drops From: Reno in Gongaga · Purchased From: Junon",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-turks-reno-gongaga"
    ]
  },
  {
    "id": "item-umbrella",
    "name": "Umbrella",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +58 · Hit 118% · MAG +10 · VIT +20 · 0 slots · No AP growth",
    "cost": "Not sold (Speed Square 5,000+ pts)",
    "effect": "0 Materia slots, huge ATK (+58) & VIT (+20) for Disc 1.",
    "sources": "Gold Saucer Speed Square prize (≥5,000 points, before completing Whirlwind Maze ONLY).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Score ≥5,000 pts at Gold Saucer Speed Square BEFORE entering Gaea’s Cliff / completing Whirlwind Maze (prize permanently switches to Cid’s Flayer afterward!)."
  },
  {
    "id": "item-princess-guard",
    "name": "Princess Guard",
    "category": "weapon",
    "subCategory": "Aeris · Staff",
    "stats": "ATK +52 · Hit 111% · MAG +22 · VIT +12 · SPR +20 · 7 slots (3 linked pairs + 1 single) · Normal AP growth",
    "cost": "Not sold (Temple of the Ancients)",
    "effect": "Aeris’s Ultimate Weapon—the ONLY Ultimate Weapon with Normal AP growth (7 slots: 3 pairs + 1 single)! Damage × (1 + KO’d Allies): 2× with 1 KO’d, 3× with 2 KO’d.",
    "sources": "Temple of the Ancients — Clock Room Door IV (IIII) treasure chest (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Must be collected from Temple of the Ancients Clock Room Door IV before finishing the dungeon (Disc 1 availability cutoff).",
    "checkId": "uwpn-princess-guard"
  },
  {
    "id": "item-mythril-clip",
    "name": "Mythril Clip",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +24 · Hit 100% · MAG +6 · 3 slots (1 linked pair + 1 single) · Normal AP growth",
    "cost": "800 Gil",
    "effect": "Red XIII’s starting headdress (3 slots: 1 linked pair + 1 single).",
    "sources": "Comes Initially Equipped to: Red XIII (never sell!) · Purchased From: Upper Junon Weapon Shop (before completing Whirlwind Maze ONLY)",
    "recovery": "automatic"
  },
  {
    "id": "item-diamond-pin",
    "name": "Diamond Pin",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +33 · Hit 102% · MAG +8 · 4 slots (1 linked pair + 2 single) · Normal AP growth",
    "cost": "1,300 Gil",
    "effect": "4 slots (1 linked pair + 2 single). Stealable from Bagnadrana on Mt. Corel or bought in Junon.",
    "sources": "Purchased From: Junon · Stolen From: Bagnadrana in Mount Corel",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-bagnadrana"
    ]
  },
  {
    "id": "item-silver-barrette",
    "name": "Silver Barrette",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +40 · Hit 110% · MAG +10 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "2,500 Gil",
    "effect": "Standard headdress (4 linked (2 pairs)).",
    "sources": "Purchased From: Cosmo Canyon",
    "recovery": "revisitable"
  },
  {
    "id": "item-gold-barrette",
    "name": "Gold Barrette",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +50 · Hit 104% · MAG +13 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "6,000 Gil",
    "effect": "Standard headdress (5 slots (2 linked pairs + 1 single)).",
    "sources": "Purchased From: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-adaman-clip",
    "name": "Adaman Clip",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +60 · Hit 106% · MAG +15 · 6 slots (2 linked pairs + 2 single) · Normal AP growth",
    "cost": "11,000 Gil",
    "effect": "Standard headdress (6 slots (2 linked pairs + 2 single)).",
    "sources": "Purchased From: Icicle Inn",
    "recovery": "revisitable"
  },
  {
    "id": "item-crystal-comb",
    "name": "Crystal Comb",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +76 · Hit 108% · MAG +20 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "17,000 Gil",
    "effect": "Standard headdress (6 linked (3 pairs)).",
    "sources": "Purchased From: Mideel",
    "recovery": "revisitable"
  },
  {
    "id": "item-magic-comb",
    "name": "Magic Comb",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +37 · Hit 100% · MAG +4 · 3 single · Double AP growth",
    "cost": "3,500 Gil",
    "effect": "Double AP Growth (3 single slots). Earliest reward from Fort Condor Battle #1 or bought in post-Highwind Junon.",
    "sources": "Purchased From: Junon · Side Quest: Fort Condor",
    "recovery": "revisitable"
  },
  {
    "id": "item-plus-barrette",
    "name": "Plus Barrette",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +39 · Hit 104% · MAG +12 · 4 single · Double AP growth",
    "cost": "3,500 Gil (Junon Disc 2)",
    "effect": "Double AP Growth (4 single slots). Found on Mt. Nibel or bought in post-Highwind Junon.",
    "sources": "Purchased From: Junon · Treasure Chest: Mount Nibel",
    "recovery": "revisitable"
  },
  {
    "id": "item-centclip",
    "name": "Centclip",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +58 · Hit 108% · MAG +22 · 8 single · Normal AP growth",
    "cost": "14,000 Gil (Costa del Sol Disc 2+)",
    "effect": "Standard headdress (8 single).",
    "sources": "Purchased From: Costa del Sol",
    "recovery": "revisitable"
  },
  {
    "id": "item-hairpin",
    "name": "Hairpin",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +57 · Hit 120% · MAG +15 · 0 slots · No AP growth",
    "cost": "6,000 Gil",
    "effect": "Long Range headdress with 0 Materia slots and 120% accuracy.",
    "sources": "Purchased From: Junon · Treasure Chest: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-seraph-comb",
    "name": "Seraph Comb",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +68 · Hit 110% · MAG +14 · 4 single · Normal AP growth",
    "cost": "Not sold (Cave of the Gi Event)",
    "effect": "Story reward after completing Cave of the Gi (+68 ATK, 4 slots).",
    "sources": "Automatically Received: After completing: Cave of the Gi",
    "recovery": "automatic"
  },
  {
    "id": "item-behemoth-horn",
    "name": "Behemoth Horn",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +91 · Hit 75% · MAG +26 · 6 single · Normal AP growth",
    "cost": "Not sold (Disc 2 Shinra HQ)",
    "effect": "High ATK (+91) with 6 unlinked slots and low 75% accuracy.",
    "sources": "Shinra HQ Stairwell (6th stairwell screen UP from 1F—blends into floor!) during the Disc 2 Midgar Raid.",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Walk UP the Shinra HQ stairwell from 1F and grab the white bag on the 6th stairwell screen up (one screen above the 5th-screen Elixir) during the one-time Disc 2 Midgar Raid."
  },
  {
    "id": "item-spring-gun-clip",
    "name": "Spring Gun Clip",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +87 · Hit 100% · MAG +55 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "Not sold (Ancient Forest)",
    "effect": "Massive MAG +55 bonus with 6 linked slots (3 pairs) and Normal growth—top magic-casting weapon for Red XIII.",
    "sources": "Ancient Forest — Screen 1 far-right chest.",
    "recovery": "revisitable"
  },
  {
    "id": "item-limited-moon",
    "name": "Limited Moon",
    "category": "weapon",
    "subCategory": "Red XIII · Headdress",
    "stats": "ATK +93 · Hit 114% · MAG +31 · 8 linked (4 pairs) · No AP growth",
    "cost": "Not sold (Disc 3 Cosmo Canyon)",
    "effect": "Red XIII’s Ultimate Weapon! Power = [(3 × BasePower × CurrentMP) / MaxMP] + 1 (~3× at full MP). Zero AP growth.",
    "sources": "Speak to Bugenhagen in Cosmo Canyon on Disc 3 with Red XIII in your active party.",
    "recovery": "revisitable",
    "checkId": "uwpn-limited-moon"
  },
  {
    "id": "item-4-point-shuriken",
    "name": "4-point Shuriken",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +23 · Hit 100% · MAG +6 · 3 slots (1 linked pair + 1 single) · Normal AP growth",
    "cost": "Not sold (Yuffie Initial)",
    "effect": "Long Range initial throwing weapon (3 slots: 1 pair + 1 single).",
    "sources": "Comes Initially Equipped to: Yuffie",
    "recovery": "automatic"
  },
  {
    "id": "item-boomerang",
    "name": "Boomerang",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +30 · Hit 101% · MAG +7 · 4 slots (1 linked pair + 2 single) · Normal AP growth",
    "cost": "1,400 Gil",
    "effect": "Long Range shuriken stealable early from Formula in Junon Area.",
    "sources": "Purchased From: Junon · Stolen From: Formula in the Junon area",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-formula"
    ]
  },
  {
    "id": "item-pinwheel",
    "name": "Pinwheel",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +37 · Hit 104% · MAG +9 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "2,600 Gil",
    "effect": "Long Range shuriken (full physical damage from Back Row).",
    "sources": "Purchased From: Cosmo Canyon",
    "recovery": "revisitable"
  },
  {
    "id": "item-razor-ring",
    "name": "Razor Ring",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +49 · Hit 105% · MAG +12 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "6,000 Gil",
    "effect": "Long Range shuriken (full physical damage from Back Row).",
    "sources": "Purchased From: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-hawkeye",
    "name": "Hawkeye",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +61 · Hit 107% · MAG +14 · 6 slots (2 linked pairs + 2 single) · Normal AP growth",
    "cost": "12,000 Gil",
    "effect": "Long Range shuriken (full physical damage from Back Row).",
    "sources": "Purchased From: Icicle Inn",
    "recovery": "revisitable"
  },
  {
    "id": "item-crystal-cross",
    "name": "Crystal Cross",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +74 · Hit 110% · MAG +18 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "18,000 Gil",
    "effect": "Long Range shuriken (full physical damage from Back Row).",
    "sources": "Purchased From: Mideel",
    "recovery": "revisitable"
  },
  {
    "id": "item-wind-slash",
    "name": "Wind Slash",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +30 · Hit 103% · MAG +7 · 3 single · Double AP growth",
    "cost": "2,000 Gil (Junon Disc 2+)",
    "effect": "Long Range with Double AP Growth (3 single slots).",
    "sources": "Purchased From: Junon · Treasure Chest: Cargo Ship",
    "recovery": "revisitable"
  },
  {
    "id": "item-twin-viper",
    "name": "Twin Viper",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +36 · Hit 108% · MAG +8 · 4 single · Double AP growth",
    "cost": "3,200 Gil (Junon Disc 2+)",
    "effect": "Long Range with Double AP Growth (4 single slots).",
    "sources": "Purchased From: Junon · Treasure Chest: Shinra Mansion",
    "recovery": "revisitable"
  },
  {
    "id": "item-spiral-shuriken",
    "name": "Spiral Shuriken",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +68 · Hit 110% · MAG +18 · 8 slots (1 linked pair + 6 single) · Normal AP growth",
    "cost": "14,000 Gil",
    "effect": "Long Range shuriken (full physical damage from Back Row).",
    "sources": "Purchased From: Costa del Sol",
    "recovery": "revisitable"
  },
  {
    "id": "item-superball",
    "name": "Superball",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +68 · Hit 120% · MAG +10 · 0 slots · No AP growth",
    "cost": "3,000 Gil",
    "effect": "Long Range, 0 Materia slots, +68 ATK & 120% accuracy. Fort Condor Battle #7 reward or post-Highwind Junon.",
    "sources": "Purchased From: Junon · Side Quest: Fort Condor",
    "recovery": "revisitable"
  },
  {
    "id": "item-magic-shuriken",
    "name": "Magic Shuriken",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +64 · Hit 113% · DEX +10 · 3 single · Normal AP growth",
    "cost": "6,000 Gil (Junon Disc 2+)",
    "effect": "Long Range with DEX +10 and 3 unlinked slots.",
    "sources": "Purchased From: Junon · Treasure Chest: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-rising-sun",
    "name": "Rising Sun",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +68 · Hit 108% · MAG +16 · 4 linked (2 pairs) · Double AP growth",
    "cost": "Not sold (Diamond Weapon Steal)",
    "effect": "Long Range with Double AP Growth (4 linked slots / 2 pairs)—Yuffie’s premier AP-farming weapon!",
    "sources": "Steal (100%) from Diamond Weapon outside Midgar at the end of Disc 2.",
    "recovery": "permanent-missable",
    "enemyIds": [
      "enemy-diamond-weapon"
    ],
    "cutoffNote": "PERMANENTLY MISSABLE! SOLE source in FFVII is stealing from Diamond Weapon at the end of Disc 2!"
  },
  {
    "id": "item-oritsuru",
    "name": "Oritsuru",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +90 · Hit 116% · MAG +38 · 8 slots (2 linked pairs + 4 single) · Normal AP growth",
    "cost": "Not sold (Da-Chao Fire Cavern)",
    "effect": "Long Range with 8 slots (2 linked pairs + 4 single) and Normal AP growth (+90 ATK, +38 MAG).",
    "sources": "Da-Chao Fire Cavern in Wutai (extinguish flames with Leviathan Scales).",
    "recovery": "permanent-missable",
    "cutoffNote": "Requires Leviathan Scales from the one-time Disc 2 Underwater Reactor dock to extinguish Da-Chao Fire Cavern’s flames."
  },
  {
    "id": "item-conformer",
    "name": "Conformer",
    "category": "weapon",
    "subCategory": "Yuffie · Shuriken",
    "stats": "ATK +96 · Hit 112% · MAG +42 · 8 linked (4 pairs) · No AP growth",
    "cost": "Not sold (Sunken Gelnika)",
    "effect": "Yuffie’s Ultimate Weapon (Long Range)! Power = (BasePower × TargetLevel) / 16. IGNORES Morph’s 1/8th damage penalty (deals full damage when Morphing Gelnika Sources & Master Tonberry Ribbons!) and deals silent 1 HP to allies (Lucky 7s setup). Zero AP growth.",
    "sources": "Hidden treasure chest in the Sunken Gelnika Research Room (Submarine, Disc 2–3).",
    "recovery": "revisitable",
    "checkId": "uwpn-conformer"
  },
  {
    "id": "item-yellow-m-phone",
    "name": "Yellow M-phone",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +36 · Hit 100% · MAG +9 · 4 slots (1 linked pair + 2 single) · Normal AP growth",
    "cost": "500 Gil",
    "effect": "Cait Sith’s initial megaphone (4 slots: 1 linked pair + 2 single).",
    "sources": "Comes Initially Equipped on: Cait Sith · Purchased From: Junon",
    "recovery": "automatic"
  },
  {
    "id": "item-green-m-phone",
    "name": "Green M-phone",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +41 · Hit 100% · MAG +9 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "2,400 Gil",
    "effect": "Standard megaphone (4 linked (2 pairs)).",
    "sources": "Purchased From: Cosmo Canyon",
    "recovery": "revisitable"
  },
  {
    "id": "item-blue-m-phone",
    "name": "Blue M-phone",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +48 · Hit 100% · MAG +10 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "5,500 Gil",
    "effect": "Standard megaphone (5 slots (2 linked pairs + 1 single)).",
    "sources": "Purchased From: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-red-m-phone",
    "name": "Red M-phone",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +60 · Hit 100% · MAG +15 · 6 slots (2 linked pairs + 2 single) · Normal AP growth",
    "cost": "11,000 Gil",
    "effect": "Standard megaphone (6 slots (2 linked pairs + 2 single)).",
    "sources": "Purchased From: Icicle Inn",
    "recovery": "revisitable"
  },
  {
    "id": "item-crystal-m-phone",
    "name": "Crystal M-phone",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +74 · Hit 100% · MAG +20 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "18,000 Gil",
    "effect": "Standard megaphone (6 linked (3 pairs)).",
    "sources": "Purchased From: Mideel",
    "recovery": "revisitable"
  },
  {
    "id": "item-white-m-phone",
    "name": "White M-phone",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +35 · Hit 102% · MAG +8 · 3 single · Double AP growth",
    "cost": "2,300 Gil",
    "effect": "Double AP Growth (3 single slots). Found in Gongaga Village or post-Highwind Junon.",
    "sources": "Purchased From: Junon · Treasure Chest: Gongaga",
    "recovery": "revisitable"
  },
  {
    "id": "item-black-m-phone",
    "name": "Black M-phone",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +31 · Hit 104% · MAG +10 · 4 single · Double AP growth",
    "cost": "2,800 Gil",
    "effect": "Double AP Growth (4 single slots). Found in Cave of the Gi or post-Highwind Junon.",
    "sources": "Purchased From: Junon · Treasure Chest: Cave of the Gi",
    "recovery": "revisitable"
  },
  {
    "id": "item-silver-m-phone",
    "name": "Silver M-phone",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +28 · Hit 106% · MAG +14 · 8 single · Normal AP growth",
    "cost": "3,300 Gil",
    "effect": "8 unlinked Materia slots (Normal growth) early in Disc 1!",
    "sources": "Purchased From: Junon · Treasure Chest: Shinra Mansion",
    "recovery": "revisitable"
  },
  {
    "id": "item-trumpet-shell",
    "name": "Trumpet Shell",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +68 · Hit 118% · MAG +2 · 0 slots · No AP growth",
    "cost": "3,000 Gil",
    "effect": "0 Materia slots, +68 ATK & 118% accuracy. Buyable in post-Highwind Junon if missed in Temple of the Ancients.",
    "sources": "Purchased From: Junon · Treasure Chest: Temple of the Ancients",
    "recovery": "revisitable"
  },
  {
    "id": "item-gold-m-phone",
    "name": "Gold M-phone",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +58 · Hit 103% · MAG +28 · 8 linked (4 pairs) · Normal AP growth",
    "cost": "15,000 Gil (Costa del Sol Disc 2+)",
    "effect": "8 linked slots (4 pairs) + MAG +28 with Normal growth—buyable in Costa del Sol after Highwind.",
    "sources": "Purchased From: Costa del Sol",
    "recovery": "revisitable"
  },
  {
    "id": "item-battle-trumpet",
    "name": "Battle Trumpet",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +95 · Hit 95% · 6 linked (3 pairs) · No AP growth",
    "cost": "Not sold (Underwater Reactor)",
    "effect": "High ATK (+95) with 6 linked slots and No AP growth.",
    "sources": "Junon Underwater Reactor — Submarine Dock chest (Disc 2 one-time area).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Loot on the Junon Underwater Reactor submarine dock BEFORE boarding the submarine on Disc 2."
  },
  {
    "id": "item-starlight-phone",
    "name": "Starlight Phone",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +88 · Hit 102% · MAG +31 · VIT +30 · 8 linked (4 pairs) · Normal AP growth",
    "cost": "Not sold (Disc 2 Midgar Raid)",
    "effect": "8 linked slots (4 pairs) + massive VIT +30 & MAG +31 with Normal AP growth.",
    "sources": "Midgar Sector 8 Underground chest during the Disc 2 Midgar Raid.",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Loot in Sector 8 Underground during the one-time Disc 2 Midgar Raid."
  },
  {
    "id": "item-hp-shout",
    "name": "HP Shout",
    "category": "weapon",
    "subCategory": "Cait Sith · Megaphone",
    "stats": "ATK +95 · Hit 110% · MAG +44 · 8 linked (4 pairs) · No AP growth",
    "cost": "Not sold (Disc 2 Shinra HQ 64F)",
    "effect": "Cait Sith’s Ultimate Weapon! Power = [(3 × BasePower × CurrentHP) / MaxHP] + 1 (~3× at full HP). Zero AP growth.",
    "sources": "Shinra HQ Floor 64 locker room during the Disc 2 Midgar Raid.",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Re-enter Shinra HQ via Area 0 ladder during the Disc 2 Midgar Raid and open the 64F locker before Proud Clod/Hojo!",
    "checkId": "uwpn-hp-shout"
  },
  {
    "id": "item-quicksilver",
    "name": "Quicksilver",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +38 · Hit 110% · MAG +10 · 4 slots (1 linked pair + 2 single) · Normal AP growth",
    "cost": "1,000 Gil",
    "effect": "Long Range initial gun (4 slots: 1 linked pair + 2 single).",
    "sources": "Comes Initially Equipped on: Vincent · Purchased From: Junon",
    "recovery": "automatic"
  },
  {
    "id": "item-shotgun",
    "name": "Shotgun",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +48 · Hit 112% · MAG +12 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "3,100 Gil",
    "effect": "Long Range with 4 linked slots (2 pairs).",
    "sources": "Rocket Town Weapon Shop (3,100 Gil — before completing Whirlwind Maze ONLY).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE SHOP STOCK! Buy in Rocket Town Weapon Shop BEFORE entering Gaea’s Cliff / completing Whirlwind Maze (disappears permanently afterward!)."
  },
  {
    "id": "item-shortbarrel",
    "name": "Shortbarrel",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +51 · Hit 118% · MAG +14 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "6,400 Gil",
    "effect": "Long Range gun (full physical damage from Back Row).",
    "sources": "Purchased From: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-lariat",
    "name": "Lariat",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +64 · Hit 120% · MAG +16 · 6 slots (2 linked pairs + 2 single) · Normal AP growth",
    "cost": "12,000 Gil",
    "effect": "Long Range gun (full physical damage from Back Row).",
    "sources": "Purchased From: Icicle Inn",
    "recovery": "revisitable"
  },
  {
    "id": "item-winchester",
    "name": "Winchester",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +73 · Hit 120% · MAG +18 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "18,000 Gil",
    "effect": "Long Range gun (full physical damage from Back Row).",
    "sources": "Purchased From: Mideel",
    "recovery": "revisitable"
  },
  {
    "id": "item-peacemaker",
    "name": "Peacemaker",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +38 · Hit 118% · MAG +8 · 3 slots (1 linked pair + 1 single) · Double AP growth",
    "cost": "3,500 Gil (Junon Disc 2+)",
    "effect": "Long Range with Double AP Growth (1 linked pair + 1 single). Found in Kalm or post-Highwind Junon.",
    "sources": "Purchased From: Junon · Treasure Chest: Kalm",
    "recovery": "revisitable"
  },
  {
    "id": "item-buntline",
    "name": "Buntline",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +48 · Hit 124% · MAG +18 · 4 linked (2 pairs) · Double AP growth",
    "cost": "6,800 Gil (Junon Disc 2+)",
    "effect": "Long Range with Double AP Growth (2 linked pairs). Dug up at Bone Village or bought in post-Highwind Junon.",
    "sources": "Purchased From: Junon (post-Highwind) · Excavated at Bone Village",
    "recovery": "revisitable"
  },
  {
    "id": "item-long-barrel-r",
    "name": "Long Barrel R",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +66 · Hit 255% (Can’t Miss) · MAG +14 · 8 linked (4 pairs) · Normal AP growth",
    "cost": "13,000 Gil (Costa del Sol Disc 2+)",
    "effect": "Long Range with 255% Accuracy (Cannot Miss!)—guarantees 100% hit rate on Deathblow critical combos with 8 linked slots!",
    "sources": "Purchased From: Costa del Sol",
    "recovery": "revisitable"
  },
  {
    "id": "item-silver-rifle",
    "name": "Silver Rifle",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +62 · Hit 120% · 0 slots · No AP growth",
    "cost": "3,000 Gil",
    "effect": "Long Range, 0 Materia slots, +62 ATK. Buyable in post-Highwind Junon if skipped in Temple of the Ancients.",
    "sources": "Purchased From: Junon · Treasure Chest: Temple of the Ancients",
    "recovery": "revisitable"
  },
  {
    "id": "item-sniper-cr",
    "name": "Sniper CR",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +42 · Hit 255% (Can’t Miss) · MAG +7 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "3,000 Gil",
    "effect": "Long Range with 255% Accuracy (Cannot Miss!)—early Deathblow critical powerhouse found on Mt. Nibel or post-Highwind Junon.",
    "sources": "Purchased From: Junon · Treasure Chest: Mount Nibel",
    "recovery": "revisitable"
  },
  {
    "id": "item-supershot-st",
    "name": "Supershot ST",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +97 · Hit 120% · MAG +52 · 6 linked (3 pairs) · No AP growth",
    "cost": "Not sold (Ancient Forest)",
    "effect": "Long Range with +97 ATK, +52 MAG, 6 linked slots, No AP growth.",
    "sources": "Ancient Forest — Screen 1 edge of giant red flytrap.",
    "recovery": "revisitable"
  },
  {
    "id": "item-outsider",
    "name": "Outsider",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +80 · Hit 120% · MAG +48 · 8 slots (2 linked pairs + 4 single) · Normal AP growth",
    "cost": "Not sold (Sunken Gelnika)",
    "effect": "Long Range with 8 slots (2 linked pairs + 4 single), +80 ATK & +48 MAG with Normal AP growth.",
    "sources": "Sunken Gelnika — Cargo Room treasure chest (Submarine, Disc 2–3).",
    "recovery": "revisitable"
  },
  {
    "id": "item-death-penalty",
    "name": "Death Penalty",
    "category": "weapon",
    "subCategory": "Vincent · Gun",
    "stats": "ATK +99 · Hit 115% · MAG +34 · 8 linked (4 pairs) · No AP growth",
    "cost": "Not sold (Lucrecia’s Cave)",
    "effect": "Vincent’s long-range ultimate weapon. Power = [Base Power × (10 + Enemies Vincent Has Defeated / 128)] / 16. With enough kills, a damage-overflow glitch can defeat almost any boss in one hit (except Ruby Weapon, whose 480 Defense is too high to overflow). Hero Drinks or Berserk lower the number of kills needed. Gives no AP.",
    "sources": "Lucrecia’s Crystal Cave second visit (Submarine or Green/Black/Gold Chocobo; view scene, fight ~10 battles, return).",
    "recovery": "revisitable",
    "checkId": "uwpn-death-penalty"
  },
  {
    "id": "item-spear",
    "name": "Spear",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +44 · Hit 97% · MAG +8 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "1,200 Gil",
    "effect": "Cid’s initial spear (4 linked slots / 2 pairs).",
    "sources": "Comes Initially Equipped on: Cid · Purchased From: Junon",
    "recovery": "automatic"
  },
  {
    "id": "item-slash-lance",
    "name": "Slash Lance",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +56 · Hit 98% · MAG +10 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "6,500 Gil",
    "effect": "Standard spear (5 slots (2 linked pairs + 1 single)).",
    "sources": "Purchased From: Wutai",
    "recovery": "revisitable"
  },
  {
    "id": "item-trident",
    "name": "Trident",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +60 · Hit 105% · MAG +12 · 6 single · Normal AP growth",
    "cost": "7,500 Gil",
    "effect": "Standard spear (6 single).",
    "sources": "Purchased From: Junon · Treasure Chest: Temple of the Ancients",
    "recovery": "revisitable"
  },
  {
    "id": "item-mast-ax",
    "name": "Mast Ax",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +64 · Hit 99% · MAG +15 · 6 slots (2 linked pairs + 2 single) · Normal AP growth",
    "cost": "13,000 Gil",
    "effect": "Standard spear (6 slots (2 linked pairs + 2 single)).",
    "sources": "Purchased From: Icicle Inn",
    "recovery": "revisitable"
  },
  {
    "id": "item-partisan",
    "name": "Partisan",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +78 · Hit 100% · MAG +17 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "19,000 Gil",
    "effect": "Standard spear (6 linked (3 pairs)).",
    "sources": "Purchased From: Mideel",
    "recovery": "revisitable"
  },
  {
    "id": "item-viper-halberd",
    "name": "Viper Halberd",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +58 · Hit 102% · MAG +13 · 4 single · Double AP growth",
    "cost": "7,000 Gil (Junon Disc 2+)",
    "effect": "Double AP Growth (4 single slots). Found in Corel Valley / Forgotten Capital or post-Highwind Junon.",
    "sources": "Purchased From: Junon · Treasure Chest: Forgotten Capital",
    "recovery": "revisitable"
  },
  {
    "id": "item-javelin",
    "name": "Javelin",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +62 · Hit 104% · MAG +12 · 5 slots (2 linked pairs + 1 single) · Double AP growth",
    "cost": "Not sold (Gaea’s Cliff Chest)",
    "effect": "Unique Double AP Growth with 5 slots (2 linked pairs + 1 single)—one of FFVII’s best linked Double-AP weapons!",
    "sources": "Gaea’s Cliff ice cave treasure chest (Disc 2 one-time dungeon).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Loot from the treasure chest inside one-time Disc 2 Gaea’s Cliff."
  },
  {
    "id": "item-grow-lance",
    "name": "Grow Lance",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +78 · Hit 102% · MAG +31 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "Not sold (Disc 2 Shinra HQ 63F)",
    "effect": "6 linked slots (3 pairs) + MAG +31 with Normal AP growth.",
    "sources": "Shinra HQ Floor 63 during the Disc 2 Midgar Raid.",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Re-enter Shinra HQ via Area 0 ladder during the Disc 2 Midgar Raid and loot 63F (spelled \"Glow Lance\" in-game)."
  },
  {
    "id": "item-mop",
    "name": "Mop",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +68 · Hit 118% · MAG +3 · 0 slots · No AP growth",
    "cost": "3,200 Gil (Junon Disc 2+)",
    "effect": "0 Materia slots, +68 ATK & 118% accuracy. Dug up at Bone Village or bought in post-Highwind Junon.",
    "sources": "Purchased From: Junon (post-Highwind) · Excavated at Bone Village",
    "recovery": "revisitable"
  },
  {
    "id": "item-dragoon-lance",
    "name": "Dragoon Lance",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +66 · Hit 100% · MAG +7 · 8 single · Normal AP growth",
    "cost": "6,200 Gil",
    "effect": "8 unlinked Materia slots (Normal growth). Found in Da-Chao cave or post-Highwind Junon.",
    "sources": "Purchased From: Junon · Side Quest: Da-Chao Fire Cavern",
    "recovery": "revisitable"
  },
  {
    "id": "item-scimitar",
    "name": "Scimitar",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +86 · Hit 102% · MAG +20 · 2 linked (1 pair) · Triple AP growth",
    "cost": "Not sold (Underwater Reactor)",
    "effect": "TRIPLE AP Growth (2 linked slots / 1 pair)! Cid’s #1 Materia mastering spear for Northern Cave Magic Pots & Movers.",
    "sources": "Junon Underwater Reactor — Submarine Dock chest (Disc 2 one-time area).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Loot on the Junon Underwater Reactor submarine dock BEFORE boarding the submarine on Disc 2!"
  },
  {
    "id": "item-flayer",
    "name": "Flayer",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +100 · Hit 100% · MAG +20 · 6 single · Normal AP growth",
    "cost": "Not sold (Speed Square 5,000+ pts)",
    "effect": "Highest raw ATK spear (+100) with 6 unlinked slots and Normal AP growth.",
    "sources": "Gold Saucer Speed Square prize (≥5,000 points AFTER obtaining the Highwind).",
    "recovery": "revisitable"
  },
  {
    "id": "item-spirit-lance",
    "name": "Spirit Lance",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +92 · Hit 112% · MAG +43 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "Not sold (Sunken Gelnika)",
    "effect": "4 linked slots (2 pairs) + MAG +43 & +92 ATK with Normal AP growth.",
    "sources": "Sunken Gelnika — Cargo Room chest (Submarine, Disc 2–3).",
    "recovery": "revisitable"
  },
  {
    "id": "item-venus-gospel",
    "name": "Venus Gospel",
    "category": "weapon",
    "subCategory": "Cid · Spear",
    "stats": "ATK +97 · Hit 103% · MAG +42 · 8 linked (4 pairs) · No AP growth",
    "cost": "Not sold (Rocket Town Old Man)",
    "effect": "Cid’s Ultimate Weapon! Power = [(3 × BasePower × CurrentMP) / MaxMP] + 1 (~3× at full MP). Zero AP growth.",
    "sources": "Speak 3 times to the old man watching the launchpad in Rocket Town after the Disc 2 Huge Materia rocket launch.",
    "recovery": "revisitable",
    "checkId": "uwpn-venus-gospel"
  },
  {
    "id": "item-bronze-bangle",
    "name": "Bronze Bangle",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +8 · 0 slots · No AP growth",
    "cost": "Not sold (Initial Equipment)",
    "effect": "Initial starter bangle with no Materia slots.",
    "sources": "Comes Initially Equipped to: Cloud, Barret, Tifa, Aeris",
    "recovery": "automatic"
  },
  {
    "id": "item-iron-bangle",
    "name": "Iron Bangle",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +10 · MDEF +2 · 1 single · Normal AP growth",
    "cost": "160 Gil (Sector 7 ONLY)",
    "effect": "Earliest single-slot Materia armor (+10 DEF, +2 MDEF).",
    "sources": "Midgar — Sector 7 Slums Weapon Shop (160 Gil, Disc 1 BEFORE boarding the Reactor No. 5 train ONLY).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Sold ONLY at Sector 7 Slums Weapon Shop (160 Gil)—shop closes permanently the moment you board the Reactor No. 5 train in Step 2!"
  },
  {
    "id": "item-titan-bangle",
    "name": "Titan Bangle",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +14 · DEF% +2 · MDEF +4 · 2 single · Normal AP growth",
    "cost": "280 Gil",
    "effect": "Early 2-slot armor (+14 DEF, +4 MDEF).",
    "sources": "Drops From: Air Buster in Midgar - Sector 5 · Purchased From: Midgar - Sector 5",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-air-buster"
    ]
  },
  {
    "id": "item-mythril-armlet",
    "name": "Mythril Armlet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +18 · DEF% +3 · MDEF +8 · 2 linked (1 pair) · Normal AP growth",
    "cost": "350 Gil",
    "effect": "First linked-pair armor (1 linked pair) for early All / Elemental combos.",
    "sources": "Initially Equipped to: Red XIII when he joins your party in the Shinra Building · Drops From: Heli Gunner in the Shinra Building · Purchased From: Junon, Kalm, Wall Market",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-hundred-gunner",
      "enemy-heli-gunner"
    ]
  },
  {
    "id": "item-carbon-bangle",
    "name": "Carbon Bangle",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +27 · DEF% +3 · MDEF +14 · 3 slots (1 linked pair + 1 single) · Normal AP growth",
    "cost": "800 Gil",
    "effect": "3 slots (1 linked pair + 1 single). Stealable early from Moth Slasher in Disc 1 Shinra HQ.",
    "sources": "Initial equip on Yuffie · Purchased From: Costa del Sol, North Corel · Stolen From: Moth Slasher (Shinra HQ 67F–68F)",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-moth-slasher"
    ]
  },
  {
    "id": "item-silver-armlet",
    "name": "Silver Armlet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +34 · DEF% +4 · MDEF +22 · 4 slots (1 linked pair + 2 single) · Normal AP growth",
    "cost": "1,300 Gil",
    "effect": "4 slots (1 linked pair + 2 single); strong mid-Disc 1 upgrade.",
    "sources": "Initially Equipped to: Cait Sith when he joins your party in Gold Saucer, Vincent when he joins your party in Nibelheim · Drops From: Dyne in Corel Prison · Purchased From: Cosmo Canyon",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-dyne"
    ]
  },
  {
    "id": "item-gold-armlet",
    "name": "Gold Armlet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +46 · DEF% +4 · MDEF +28 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "2,000 Gil",
    "effect": "4 linked slots (2 pairs). Stealable early from Mt. Nibel Dragons before Rocket Town.",
    "sources": "Initially Equipped to: Cid when he joins your party in Rocket Town · Purchased From: Rocket Town · Stolen From: Dragons in Mount Nibel",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-dragon"
    ]
  },
  {
    "id": "item-diamond-bangle",
    "name": "Diamond Bangle",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +57 · DEF% +6 · MDEF +37 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "3,200 Gil",
    "effect": "5 slots (2 linked pairs + 1 single), solid +57 DEF / +37 MDEF.",
    "sources": "Purchased From: Bone Village",
    "recovery": "revisitable"
  },
  {
    "id": "item-crystal-bangle",
    "name": "Crystal Bangle",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +70 · DEF% +8 · MDEF +45 · MDEF% +1 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "4,800 Gil",
    "effect": "6 linked slots (3 pairs) with +70 DEF / +45 MDEF.",
    "sources": "Purchased From: Mideel (4,800 Gil) · Gold Saucer prize",
    "recovery": "revisitable"
  },
  {
    "id": "item-platinum-bangle",
    "name": "Platinum Bangle",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +20 · MDEF +12 · 2 single · Double AP growth",
    "cost": "1,800 Gil",
    "effect": "Double AP Growth (2 single slots) for early Materia farming.",
    "sources": "Purchased From: Costa del Sol, Junon · Stolen From: Death Claws in Corel Prison",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-death-claw"
    ]
  },
  {
    "id": "item-rune-armlet",
    "name": "Rune Armlet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +43 · DEF% +5 · MDEF +24 · 4 single · Double AP growth",
    "cost": "3,700 Gil",
    "effect": "Double AP Growth (4 single slots)! Best buyable AP-farming armor in FFVII (Bone Village, 3,700 Gil).",
    "sources": "Purchased From: Bone Village",
    "recovery": "revisitable"
  },
  {
    "id": "item-edincoat",
    "name": "Edincoat",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +50 · MDEF +33 · 7 single · Normal AP growth",
    "cost": "8,000 Gil (Rocket Town Disc 2+)",
    "effect": "7 unlinked Materia slots with +50 DEF / +33 MDEF.",
    "sources": "Drops From: Palmer in Rocket Town · Purchased From: Rocket Town",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-palmer"
    ]
  },
  {
    "id": "item-wizard-bracelet",
    "name": "Wizard Bracelet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +6 · DEF% +3 · MDEF +85 · MDEF% +3 · 8 linked (4 pairs) · Normal AP growth",
    "cost": "12,000 Gil",
    "effect": "8 linked slots (4 pairs) + massive +85 MDEF (only +6 DEF)—best buyable Materia-slot armor in FFVII (Mideel, 12,000 Gil).",
    "sources": "Drops From: Jenova·Life · Purchased From: Mideel · Stolen From: Epiolnis in the Ancient Forest",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-jenova-life",
      "enemy-epiolnis"
    ]
  },
  {
    "id": "item-adaman-bangle",
    "name": "Adaman Bangle",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +93 · MDEF +23 · 2 linked (1 pair) · Normal AP growth",
    "cost": "Not sold (Steal Adamantaimai)",
    "effect": "2 linked slots (1 pair) with massive +93 physical DEF.",
    "sources": "Stolen From: Adamantaimai in the area outside Wutai",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-adamantaimai"
    ]
  },
  {
    "id": "item-gigas-armlet",
    "name": "Gigas Armlet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +59 · 5 slots (2 linked pairs + 1 single) · No AP growth",
    "cost": "Not sold (Drop / Steal)",
    "effect": "+30 STR bonus (hidden stat!) with 5 slots (2 pairs + 1 single) and No AP growth.",
    "sources": "Drops From: Demon’s Gate in the Temple of the Ancients · Stolen From: Gigas in the Whirlwind Maze",
    "recovery": "conditional-missable",
    "enemyIds": [
      "enemy-demons-gate",
      "enemy-gigas"
    ],
    "cutoffNote": "1 guaranteed copy from mandatory Demons Gate; bonus steals from Gigas in one-time Whirlwind Maze are missable."
  },
  {
    "id": "item-imperial-guard",
    "name": "Imperial Guard",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +82 · MDEF +74 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "Not sold (Drop / Chest — 2 Natural, 3 w/ Split Dupe)",
    "effect": "6 linked slots (3 pairs) with elite +82 DEF & +74 MDEF and Normal AP growth.",
    "sources": "Drop from Lv.37 CMD. Grand Horn (Fort Condor mandatory Disc 2 battle) + 1 chest in Northern Cave (plus a 3rd duplicate from Cid via the Left/Up Northern Cave split!).",
    "recovery": "conditional-missable",
    "enemyIds": [
      "enemy-cmd-grand-horn"
    ],
    "cutoffNote": "2 natural copies (3 with Northern Cave split duplication)! Copy #1 is missable: let enemy reach the Fort Condor shack on the mandatory Disc 2 Huge Materia battle to defeat Lv.37 CMD. Grand Horn."
  },
  {
    "id": "item-aegis-armlet",
    "name": "Aegis Armlet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +55 · DEF% +15 · MDEF +86 · MDEF% +50 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "Not sold (Disc 2 Midgar — 1 Max)",
    "effect": "Huge +50% Magic Defense% (50% magic evade!) & +86 MDEF with 4 linked slots (2 pairs).",
    "sources": "Midgar Sector 8 Underground treasure chest during the Disc 2 Midgar Raid (sole copy in FFVII).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE SOLE COPY! Loot in Sector 8 Underground during the one-time Disc 2 Midgar Raid."
  },
  {
    "id": "item-fourth-bracelet",
    "name": "Fourth Bracelet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +74 · DEF% +3 · MDEF +100 · MDEF% +3 · 5 slots (2 linked pairs + 1 single) · Normal AP growth",
    "cost": "Not sold (Rocket Town — 1 Max)",
    "effect": "Huge +100 MDEF & +74 DEF with 5 slots (2 linked pairs + 1 single) and Normal growth.",
    "sources": "Rocket Town chest (available Disc 2–3, 1 copy).",
    "recovery": "revisitable"
  },
  {
    "id": "item-warrior-bangle",
    "name": "Warrior Bangle",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +96 · MDEF +21 · 4 linked (2 pairs) · No AP growth",
    "cost": "Not sold (Steal Eagle Gun)",
    "effect": "Massive +96 DEF & +20 STR (hidden bonus) with 4 linked slots (2 pairs) and No AP growth.",
    "sources": "Steal (~41% at Lv.46; 100% w/ Sneak Glove) from Eagle Gun on Car 4 of the Corel Runaway Coal Train (Disc 2 Huge Materia #1).",
    "recovery": "permanent-missable",
    "enemyIds": [
      "enemy-eagle-gun"
    ],
    "cutoffNote": "PERMANENTLY MISSABLE! Must steal from Lv.46 Eagle Gun (17,000 HP) on Car 4 during the Disc 2 Corel Coal Train mission (only appearance in the game)."
  },
  {
    "id": "item-shinra-beta",
    "name": "Shinra Beta",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +30 · 4 slots (1 linked pair + 2 single) · Normal AP growth",
    "cost": "Not sold (Steal / Drop)",
    "effect": "4 slots (1 linked pair + 2 single) with +30 DEF—huge early upgrade on Disc 1 Cargo Ship.",
    "sources": "Steal from Marine (Disc 1 Cargo Ship) or Drop from Submarine Crew (Disc 2 Underwater Reactor).",
    "recovery": "permanent-missable",
    "enemyIds": [
      "enemy-marine",
      "enemy-submarine-crew"
    ],
    "cutoffNote": "PERMANENTLY MISSABLE! Only obtainable by stealing from Marines on Disc 1 Cargo Ship or dropping from Submarine Crew in Disc 2 Underwater Reactor."
  },
  {
    "id": "item-shinra-alpha",
    "name": "Shinra Alpha",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +77 · MDEF +34 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "Not sold (Steal Only)",
    "effect": "6 linked slots (3 pairs) with +77 DEF & +34 MDEF and Normal AP growth.",
    "sources": "Steal from Underwater MP & Captain (Disc 2 Underwater Reactor) or SOLDIER:1st (Disc 2 Midgar Raid).",
    "recovery": "permanent-missable",
    "enemyIds": [
      "enemy-soldier-1st",
      "enemy-underwater-mp",
      "enemy-captain"
    ],
    "cutoffNote": "PERMANENTLY MISSABLE! Steal from Underwater MP / Captain (Disc 2 Underwater Reactor) or SOLDIER:1st (Disc 2 Midgar Raid)."
  },
  {
    "id": "item-four-slots",
    "name": "Four Slots",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +12 · MDEF +10 · 4 single · Normal AP growth",
    "cost": "1,300 Gil",
    "effect": "4 unlinked Materia slots early on Disc 1 (+12 DEF, +10 MDEF).",
    "sources": "Shinra HQ 63F (Coupon B, Disc 1) or Costa del Sol bar shop (1,300 Gil — before completing Whirlwind Maze ONLY).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Collect from Shinra HQ 63F Coupon B (Disc 1) OR buy at Costa del Sol BEFORE entering Gaea’s Cliff / completing Whirlwind Maze."
  },
  {
    "id": "item-fire-armlet",
    "name": "Fire Armlet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +72 · DEF% +8 · MDEF +52 · MDEF% +3 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "Not sold (Chest / Steal)",
    "effect": "Absorbs Fire attacks! 4 linked slots (2 pairs), +72 DEF / +52 MDEF.",
    "sources": "Treasure Chest: Gaea’s Cliff · Stolen From: Unknown (Sunken Gelnika)",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-unknown"
    ]
  },
  {
    "id": "item-aurora-armlet",
    "name": "Aurora Armlet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +76 · DEF% +8 · MDEF +54 · MDEF% +3 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "Not sold (Chest / Steal)",
    "effect": "Absorbs Ice attacks! 4 linked slots (2 pairs), +76 DEF / +54 MDEF.",
    "sources": "Treasure Chest: Forgotten Capital · Stolen From: Unknown 2 (Sunken Gelnika)",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-unknown-2"
    ]
  },
  {
    "id": "item-bolt-armlet",
    "name": "Bolt Armlet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +74 · DEF% +8 · MDEF +55 · MDEF% +3 · 4 linked (2 pairs) · Normal AP growth",
    "cost": "Not sold (Chest / Steal)",
    "effect": "Absorbs Lightning attacks! 4 linked slots (2 pairs), +74 DEF / +55 MDEF.",
    "sources": "Treasure Chest: Corel Valley · Stolen From: Unknown 3 (Sunken Gelnika)",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-unknown-3"
    ]
  },
  {
    "id": "item-dragon-armlet",
    "name": "Dragon Armlet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +58 · DEF% +3 · MDEF +47 · MDEF% +2 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "Not sold (Drop / Steal)",
    "effect": "Halves Fire, Ice, and Lightning damage! 6 linked slots (3 pairs).",
    "sources": "Drops From: Blue Dragon enemy in the Gaea’s Cliff, Red Dragon boss in the Temple of the Ancients · Stolen From: Dark Dragon enemy in the Northern Cave",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-red-dragon",
      "enemy-blue-dragon",
      "enemy-dark-dragon"
    ]
  },
  {
    "id": "item-minerva-band",
    "name": "Minerva Band",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +60 · DEF% +8 · MDEF +57 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "Not sold (Chest / Steal — 2 Max)",
    "effect": "Female-only (Tifa / Aeris / Yuffie). Nullifies Fire, Ice, Gravity & Holy! 6 linked slots (3 pairs).",
    "sources": "Ancient Forest Screen 2/3 canopy chest (Copy #1) + Steal from Elena during Disc 2 Midgar Raid (Copy #2).",
    "recovery": "conditional-missable",
    "enemyIds": [
      "enemy-turks-elena-midgar"
    ],
    "cutoffNote": "2 copies MAX! Copy #2 is PERMANENTLY MISSABLE—steal from Elena during the Disc 2 Midgar Raid tunnel fight (Copy #1 is revisitable in Ancient Forest)."
  },
  {
    "id": "item-escort-guard",
    "name": "Escort Guard",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +62 · DEF% +5 · MDEF +55 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "Not sold (Chest / Morph)",
    "effect": "Male-only. Nullifies Lightning, Earth, Water & Poison! 6 linked slots (3 pairs).",
    "sources": "Sunken Gelnika Research Room chest (Disc 2–3) + Morph Iron Man (Northern Cave final descent).",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-iron-man"
    ]
  },
  {
    "id": "item-mystile",
    "name": "Mystile",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +65 · DEF% +50 · MDEF +72 · MDEF% +60 · 6 linked (3 pairs) · Normal AP growth",
    "cost": "Not sold (Chest — 2 Natural, 3 w/ Split Dupe)",
    "effect": "Best evasion armor in FFVII: +50% physical DEF% & +60% magic MDEF% evasion with 6 linked slots (3 pairs)!",
    "sources": "Midgar Sector 8 chest before Sister Ray Save Point (Disc 2 Raid — missable!) + Northern Cave chest (plus a 3rd duplicate from Tifa via the Right Northern Cave split!).",
    "recovery": "conditional-missable",
    "cutoffNote": "2 natural copies (3 with Northern Cave split duplication)! Copy #1 is PERMANENTLY MISSABLE in Sector 8 during the Disc 2 Midgar Raid (before Hojo); Copy #2 is in Northern Cave."
  },
  {
    "id": "item-ziedrich",
    "name": "Ziedrich",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "STR +20 · MAG +20 · DEF +100 · DEF% +15 · MDEF +98 · MDEF% +18 · 0 slots · No AP growth",
    "cost": "Not sold (Steal Rude — 3 Max)",
    "effect": "Highest raw stats in FFVII: +100 DEF, +98 MDEF, +20 STR, +20 MAG, and halves ALL elemental damage! Zero Materia slots (ideal for 2-Materia Emerald Weapon builds).",
    "sources": "Steal 100% from Turks:Rude in Sunken Gelnika (pre-Midgar), Rocket Town, and Disc 2 Midgar Raid.",
    "recovery": "permanent-missable",
    "enemyIds": [
      "enemy-turks-rude-gelnika",
      "enemy-turks-rude-rocket",
      "enemy-turks-rude-midgar"
    ],
    "cutoffNote": "PERMANENTLY MISSABLE (3 MAX)! Steal from Rude in: (1) Sunken Gelnika BEFORE Midgar Raid, (2) Rocket Town launchpad, and (3) Midgar Raid tunnel (must choose to fight!)."
  },
  {
    "id": "item-precious-watch",
    "name": "Precious Watch",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "No base stat bonus · 8 single · Normal AP growth",
    "cost": "Not sold (Chocobo Racing)",
    "effect": "8 unlinked Materia slots (Normal growth) with 0 DEF/MDEF—Chocobo Racing bonus prize.",
    "sources": "Gold Saucer — Chocobo Square S-Class Racing bonus (10 wins)",
    "recovery": "revisitable"
  },
  {
    "id": "item-chocobracelet",
    "name": "Chocobracelet",
    "category": "armor",
    "subCategory": "Armor",
    "stats": "DEF +35 · DEF% +10 · MDEF +38 · MDEF% +10 · 4 single · Normal AP growth",
    "cost": "Not sold (Chocobo Racing)",
    "effect": "4 unlinked slots with +30 DEX & +20 LCK hidden bonuses—Chocobo Racing S-Class prize.",
    "sources": "Gold Saucer — Chocobo Square S-Class Racing bonus (10 wins)",
    "recovery": "revisitable"
  },
  {
    "id": "item-power-wrist",
    "name": "Power Wrist",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "STR +10",
    "cost": "7,500 Gil",
    "effect": "Strength: +10",
    "sources": "Drops From: Bottomswell · Purchased: Rocket Town",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-bottomswell"
    ]
  },
  {
    "id": "item-protect-vest",
    "name": "Protect Vest",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "VIT +10",
    "cost": "3,500 Gil",
    "effect": "Vitality: +10",
    "sources": "Drops From: Rufus · Purchased: Rocket Town · Reward: Completing all eight battles during the second visit to Gold Saucer",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-rufus"
    ]
  },
  {
    "id": "item-earring",
    "name": "Earring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "MAG +10",
    "cost": "7,500 Gil",
    "effect": "Magic: +10",
    "sources": "Purchased: Rocket Town",
    "recovery": "revisitable"
  },
  {
    "id": "item-talisman",
    "name": "Talisman",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "SPR +10",
    "cost": "4,000 Gil",
    "effect": "Spirit: +10",
    "sources": "Drops From: Sample:H0512 · Purchased: Gongaga, Rocket Town",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-sample-h0512"
    ]
  },
  {
    "id": "item-choco-feather",
    "name": "Choco Feather",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "DEX +10",
    "cost": "10,000 Gil",
    "effect": "Dexterity: +10",
    "sources": "Purchased: Wutai · Reward: Completing all eight battles during the second visit to Gold Saucer",
    "recovery": "revisitable"
  },
  {
    "id": "item-amulet",
    "name": "Amulet",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "LCK +10",
    "cost": "10,000 Gil",
    "effect": "Luck: +10",
    "sources": "Purchased: Mideel",
    "recovery": "revisitable"
  },
  {
    "id": "item-champion-belt",
    "name": "Champion Belt",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "STR +30 · VIT +30",
    "cost": "16,000–40,960 BP (Battle Square)",
    "effect": "Best pure physical offense/defense accessory (+30 Strength & +30 Vitality); won at Gold Saucer Battle Square.",
    "sources": "Reward: Battle Square",
    "recovery": "revisitable"
  },
  {
    "id": "item-poison-ring",
    "name": "Poison Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Absorbs Poison · Blocks Poison",
    "cost": "Not sold (Whirlwind Maze)",
    "effect": "Protects against the “Poison” status effect which slowly drains your character’s health and also absorbs Poison-based attacks.",
    "sources": "Whirlwind Maze treasure chest (Disc 2 one-time dungeon).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE SOLE COPY! Collect from the treasure chest inside the one-time Disc 2 Whirlwind Maze."
  },
  {
    "id": "item-touph-ring",
    "name": "Touph Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "VIT +50 · SPR +50",
    "cost": "Not sold (Steal Reno — 2 Max)",
    "effect": "Vitality: +50 · Spirit: +50",
    "sources": "Steal 100% from Turks:Reno in Sunken Gelnika (pre-Midgar) and Disc 2 Midgar Raid.",
    "recovery": "permanent-missable",
    "enemyIds": [
      "enemy-turks-reno-gelnika",
      "enemy-turks-reno-midgar"
    ],
    "cutoffNote": "PERMANENTLY MISSABLE (2 MAX)! Steal from Reno in Sunken Gelnika (BEFORE Disc 2 Midgar Raid!) AND in the Midgar Raid tunnel (choose to fight!)."
  },
  {
    "id": "item-circlet",
    "name": "Circlet",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "MAG +30 · SPR +30",
    "cost": "Not sold (Steal Snow / Ultimate Weapon)",
    "effect": "Magic: +30 · Spirit: +30",
    "sources": "Stolen From: Ultimate Weapon, Snow enemy in the Great Glacier",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-snow",
      "enemy-ultimate-weapon"
    ]
  },
  {
    "id": "item-star-pendant",
    "name": "Star Pendant",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Blocks Poison",
    "cost": "4,000 Gil",
    "effect": "Prevents the “Poison” status effect.",
    "sources": "Drops From: Motor Ball in the Shinra Building · Purchased From: Gongaga · Reward From: Coupon Mini-Game in the Shinra Building · Treasure Chest: Mount Corel",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-motor-ball"
    ]
  },
  {
    "id": "item-silver-glasses",
    "name": "Silver Glasses",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Blocks Darkness",
    "cost": "3,000 Gil",
    "effect": "Prevents the “Blind” status effect.",
    "sources": "Purchased From: Junon, Gongaga · Junon Rufus Send-Off drill reward",
    "recovery": "revisitable"
  },
  {
    "id": "item-headband",
    "name": "Headband",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Blocks Sleep",
    "cost": "3,000 Gil",
    "effect": "Prevents the “Sleep” status effect.",
    "sources": "Purchased From: Gongaga, Junon",
    "recovery": "revisitable"
  },
  {
    "id": "item-fairy-ring",
    "name": "Fairy Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Blocks Poison & Darkness",
    "cost": "7,000 Gil",
    "effect": "Prevents the “Poison” and “Blind” status effects.",
    "sources": "Purchased From: Mideel · Treasure Chest: Cave of the Gi",
    "recovery": "revisitable"
  },
  {
    "id": "item-jem-ring",
    "name": "Jem Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Blocks Paralyze, Petrify & Slow-numb",
    "cost": "7,500 Gil",
    "effect": "Prevents the “Petrify,” “Gradual Petrify,” and “Paralyze” status effects.",
    "sources": "Drops From: Materia Keeper · Purchased From: Mideel",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-materia-keeper"
    ]
  },
  {
    "id": "item-white-cape",
    "name": "White Cape",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Blocks Frog & Mini",
    "cost": "5,000 Gil",
    "effect": "Prevents the “Toad” and “Mini” status effects.",
    "sources": "Drops From: Jenova·Birth · Purchased From: Gongaga, Mideel",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-jenova-birth"
    ]
  },
  {
    "id": "item-sprint-shoes",
    "name": "Sprint Shoes",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Auto-Haste",
    "cost": "Not sold (Battle Square / Chocobo Racing)",
    "effect": "Grants permanent Auto-Haste in battle (Battle Square 8-round bonus & Chocobo S-Class prize).",
    "sources": "Reward From: Chocobo Races and Battle Square in Gold Saucer",
    "recovery": "revisitable"
  },
  {
    "id": "item-peace-ring",
    "name": "Peace Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Blocks Berserk, Fury, Sadness & Confuse",
    "cost": "7,500 Gil (Rocket Town Disc 2+)",
    "effect": "Prevents the “Berserk,” “Fury,” “Sadness,” and “Confuse” status effects.",
    "sources": "Drops From: Rapps (Wutai) · Purchased From: Rocket Town (Disc 2+) · Fort Condor Battle #2 reward",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-rapps"
    ]
  },
  {
    "id": "item-ribbon",
    "name": "Ribbon",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Blocks 14 Status Ailments (not Death/Slow/Stop)",
    "cost": "Not sold (Chest / Battle Sq / Morph)",
    "effect": "Essential endgame accessory blocking 14 status ailments: Sleep, Poison, Sadness, Fury, Confuse, Silence, Frog, Small, Slow-numb, Petrify, Death-sentence, Berserk, Paralyze, and Darkness. Does NOT block Instant Death, Slow, or Stop (use Safety Bit or Added Effect + Destruct/Odin for Instant Death).",
    "sources": "Temple of the Ancients chest (missable), Gaea’s Cliff secret room (missable), Battle Square (10 Special Battle wins), and UNLIMITED Morph from Master Tonberry in Northern Cave!",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-master-tonberry",
      "enemy-ho-chu"
    ]
  },
  {
    "id": "item-fire-ring",
    "name": "Fire Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Nullifies Fire",
    "cost": "8,000 Gil",
    "effect": "Nullifies Fire-based elemental damage and magic attacks.",
    "sources": "Purchased From: Mideel · Treasure Chest: Costa del Sol",
    "recovery": "revisitable"
  },
  {
    "id": "item-ice-ring",
    "name": "Ice Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Nullifies Ice",
    "cost": "8,000 Gil",
    "effect": "Nullifies Ice-based elemental and magic attacks.",
    "sources": "Drops From: Chekhov in Wutai · Purchased From: Mideel",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-chekhov"
    ]
  },
  {
    "id": "item-bolt-ring",
    "name": "Bolt Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Nullifies Lightning",
    "cost": "8,000 Gil",
    "effect": "Nullifies Lightning-based elemental and magic attacks.",
    "sources": "Mideel Accessory Shop (8,000 Gil) or Sleeping Man cave east of Junon with matching EVEN last two battle digits (22, 44, 66, 88).",
    "recovery": "revisitable"
  },
  {
    "id": "item-tetra-elemental",
    "name": "Tetra Elemental",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Absorbs Fire, Ice, Lightning & Earth",
    "cost": "Not sold (Chest / Morph Cactuer)",
    "effect": "Absorbs Fire, Ice, Lightning, and Earth-based elemental and magic attacks.",
    "sources": "Northern Cave chest + UNLIMITED Morph from Cactuer on Cactus Island.",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-cactuer"
    ]
  },
  {
    "id": "item-safety-bit",
    "name": "Safety Bit",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Blocks Death, Death Sentence, Petrify & Slow-numb",
    "cost": "7,500 Gil (Rocket Town Disc 2+)",
    "effect": "Essential protection when learning L5 Death and Roulette Enemy Skills.",
    "sources": "Reward From: Wonder Square in Gold Saucer · Purchased From: Rocket Town · Treasure Chest: Great Glacier",
    "recovery": "revisitable"
  },
  {
    "id": "item-fury-ring",
    "name": "Fury Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Auto-Berserk",
    "cost": "5,000 Gil",
    "effect": "Starts battle in Berserk (Attack-only with boosted physical damage).",
    "sources": "Purchased From: Gongaga · Reward From: Battle Square in Gold Saucer",
    "recovery": "revisitable"
  },
  {
    "id": "item-curse-ring",
    "name": "Curse Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "STR +35 · MAG +35 · DEX/VIT/SPR +15 · LCK +10 · Death Sentence",
    "cost": "Not sold (Mideel / Steal — 2 Max)",
    "effect": "Enormous all-stat boost paired with 60-second Death Sentence (negate Death Sentence by linking Added Effect = Destruct or Odin in armor, or combo with Tifa’s Powersoul for 4× damage!).",
    "sources": "Mideel Old Key quest (first visit only) + Steal from Ultimate Weapon during the Disc 2 Mideel battle.",
    "recovery": "permanent-missable",
    "enemyIds": [
      "enemy-ultimate-weapon"
    ],
    "cutoffNote": "PERMANENTLY MISSABLE (2 MAX)! Copy #1: Mideel Old Key secret shop event on FIRST visit ONLY (before Mideel changes). Copy #2: Steal from Ultimate Weapon during the mandatory Mideel battle ONLY!"
  },
  {
    "id": "item-protect-ring",
    "name": "Protect Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Auto-Barrier & Auto-MBarrier",
    "cost": "Not sold (Steal Schizo / Morph Mover)",
    "effect": "Your character will begin the battle with the “Barrier” and “MBarrier” status effects.",
    "sources": "Steal from Schizo Right Head (Gaea’s Cliff — missable) + UNLIMITED Morph from Mover (Northern Cave).",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-schizo",
      "enemy-mover"
    ]
  },
  {
    "id": "item-cats-bell",
    "name": "Cat’s Bell",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Walk to restore HP",
    "cost": "Not sold (Chocobo Racing)",
    "effect": "Gradually restores HP while walking; earned via Chocobo Square S-Class racing.",
    "sources": "Reward From: Chocobo Square in Gold Saucer",
    "recovery": "revisitable"
  },
  {
    "id": "item-reflect-ring",
    "name": "Reflect Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Auto-Reflect",
    "cost": "Not sold (Drop / Steal)",
    "effect": "Your character will begin the battle with the “Reflect” status effect, allowing magical attacks to be reflected (including healing spells).",
    "sources": "Drops From: Jenova·Death in the Whirlwind Maze · Stolen From: Ultimate Weapon during its ground battles",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-jenova-death",
      "enemy-ultimate-weapon"
    ]
  },
  {
    "id": "item-water-ring",
    "name": "Water Ring",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Absorbs Water",
    "cost": "Not sold (Chest / Steal)",
    "effect": "Absorbs all Water damage—completely trivializes Jenova·LIFE at Forgotten Capital!",
    "sources": "Stolen From: Serpents in the Sunken Gelnika, Acrophies in the Corel Valley · Treasure Chest: Corel Valley",
    "recovery": "revisitable",
    "enemyIds": [
      "enemy-serpent",
      "enemy-acrophies"
    ]
  },
  {
    "id": "item-sneak-glove",
    "name": "Sneak Glove",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Boosts Steal Rate",
    "cost": "129,000 Gil (Wall Market Disc 2–3)",
    "effect": "Dramatically increases Steal success rate (WARNING: NEVER wear Sneak Glove when stealing Vagyrisk Claw from Bagrisk—it forces Slot 1/2 Soft to roll 100%!).",
    "sources": "Wall Market Weapon Shop (129,000 Gil — revisitable on Disc 2–3 via Key to Sector 5).",
    "recovery": "revisitable"
  },
  {
    "id": "item-hypnocrown",
    "name": "HypnoCrown",
    "category": "accessory",
    "subCategory": "Accessory",
    "stats": "Boosts Manipulate Rate",
    "cost": "Not sold (Corel Valley Cave)",
    "effect": "Raises Manipulate success rate—invaluable when learning Big Guard, White Wind, Trine (Stilva), Angel Whisper, Dragon Force, L5 Death, and Roulette.",
    "sources": "Treasure Chest: Corel Valley Cave",
    "recovery": "revisitable"
  },
  {
    "id": "item-potion",
    "name": "Potion",
    "category": "consumable",
    "subCategory": "Recovery",
    "stats": "Restores 100 HP",
    "cost": "50 Gil",
    "effect": "Restores 100 HP to one target (or damages Undead foes).",
    "sources": "Sold in almost every Item Shop worldwide; common early drops.",
    "recovery": "revisitable"
  },
  {
    "id": "item-hi-potion",
    "name": "Hi-Potion",
    "category": "consumable",
    "subCategory": "Recovery",
    "stats": "Restores 500 HP",
    "cost": "300 Gil",
    "effect": "Restores 500 HP to one target; crucial during the no-Materia Rapps fight in Wutai.",
    "sources": "Sold from Kalm / Junon / Costa del Sol onward; common mid-game drops.",
    "recovery": "revisitable"
  },
  {
    "id": "item-x-potion",
    "name": "X-Potion",
    "category": "consumable",
    "subCategory": "Recovery",
    "stats": "Restores Full HP",
    "cost": "Not sold (Steal / Drop / Chest)",
    "effect": "Fully restores one ally’s HP—or INSTANTLY KILLS Undead boss Gi Nattak in 1 turn!",
    "sources": "Steal from Spiral (Mideel Area), drop from Turks:Rude (Gongaga), Pollensalta, and late chests.",
    "enemyIds": [
      "enemy-spiral",
      "enemy-turks-rude-gongaga",
      "enemy-pollensalta"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-ether",
    "name": "Ether",
    "category": "consumable",
    "subCategory": "Recovery",
    "stats": "Restores 100 MP",
    "cost": "1,500 Gil",
    "effect": "Restores 100 MP to one target (sells for 750 Gil each).",
    "sources": "Sold in Bone Village, Cosmo Canyon, Icicle Inn, and Mideel; common drops & steals.",
    "enemyIds": [
      "enemy-turks-reno-pillar",
      "enemy-deenglow"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-turbo-ether",
    "name": "Turbo Ether",
    "category": "consumable",
    "subCategory": "Recovery",
    "stats": "Restores Full MP",
    "cost": "Not sold (Drop / Steal / Chest)",
    "effect": "Fully restores one ally’s MP; easily duplicated via W-Item glitch in battle.",
    "sources": "100% drop from Magic Pot & Mover (Northern Cave); steal from Poodler (Gelnika) and Mover.",
    "enemyIds": [
      "enemy-magic-pot",
      "enemy-mover",
      "enemy-poodler",
      "enemy-sea-worm"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-elixir",
    "name": "Elixir",
    "category": "consumable",
    "subCategory": "Recovery",
    "stats": "Restores Full HP & MP",
    "cost": "Not sold (Steal / Drop / Chest)",
    "effect": "Fully restores HP and MP for one target—AND required to feed Magic Pots in Northern Cave (duplicate freely via W-Item!).",
    "sources": "Steal from Master Tonberry, Gighee & Iron Man (Northern Cave); drop from Dark Dragon & Turks; Morph Vlakorados.",
    "enemyIds": [
      "enemy-master-tonberry",
      "enemy-gighee",
      "enemy-iron-man",
      "enemy-dark-dragon",
      "enemy-vlakorados"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-megalixir",
    "name": "Megalixir",
    "category": "consumable",
    "subCategory": "Recovery",
    "stats": "Full Party HP & MP",
    "cost": "Not sold (Drop / Chest / Reward)",
    "effect": "Fully restores HP and MP for the ENTIRE party—the ultimate W-Item duplication target for Ruby & Emerald Weapon.",
    "sources": "Drop from Master Tonberry (Northern Cave); Turtle’s Paradise reward; Fort Condor Battle #4; Northern Cave chests.",
    "enemyIds": [
      "enemy-master-tonberry"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-phoenix-down",
    "name": "Phoenix Down",
    "category": "consumable",
    "subCategory": "Recovery",
    "stats": "Revives KO’d Ally",
    "cost": "300 Gil",
    "effect": "Revives a fallen ally with 25% HP—or has a 25% (1/4) chance to instant-KO Undead bosses like Gi Nattak (use X-Potion for 100% 1-hit KO!).",
    "sources": "Sold in almost every Item Shop; drop from Aps & Ghost Ship; steal from Heavy Tank.",
    "enemyIds": [
      "enemy-aps",
      "enemy-ghost-ship",
      "enemy-heavy-tank"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-remedy",
    "name": "Remedy",
    "category": "consumable",
    "subCategory": "Recovery",
    "stats": "Cures All Ailments",
    "cost": "1,000 Gil",
    "effect": "Removes all negative status ailments from one ally.",
    "sources": "Sold in Wutai, Icicle Inn, Mideel, and Rocket Town (Disc 2+); Morph Bagrisk.",
    "enemyIds": [
      "enemy-bagrisk"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-tent",
    "name": "Tent",
    "category": "consumable",
    "subCategory": "Recovery",
    "stats": "Full Party Heal (Save Pt)",
    "cost": "500 Gil",
    "effect": "Fully restores party HP & MP at any Save Point or on the World Map.",
    "sources": "Sold in most Town Item Shops from Sector 5 onward.",
    "recovery": "revisitable"
  },
  {
    "id": "item-antidote",
    "name": "Antidote",
    "category": "consumable",
    "subCategory": "Status Cure",
    "stats": "Cures Poison",
    "cost": "80 Gil",
    "effect": "Removes Poison status in or out of battle.",
    "sources": "Sold in almost every Item Shop worldwide.",
    "recovery": "revisitable"
  },
  {
    "id": "item-maidens-kiss",
    "name": "Maiden’s Kiss",
    "category": "consumable",
    "subCategory": "Status Cure",
    "stats": "Cures Frog",
    "cost": "150 Gil",
    "effect": "Removes Frog (Toad) status.",
    "sources": "Sold in North Corel, Gongaga, Cosmo Canyon, and Mideel.",
    "recovery": "revisitable"
  },
  {
    "id": "item-cornucopia",
    "name": "Cornucopia",
    "category": "consumable",
    "subCategory": "Status Cure",
    "stats": "Cures Mini",
    "cost": "150 Gil",
    "effect": "Removes Mini (Small) status.",
    "sources": "Sold in North Corel, Gongaga, Cosmo Canyon, and Mideel.",
    "recovery": "revisitable"
  },
  {
    "id": "item-soft",
    "name": "Soft",
    "category": "consumable",
    "subCategory": "Status Cure",
    "stats": "Cures Petrify",
    "cost": "150 Gil",
    "effect": "Removes Petrify and Slow-numb (Gradual Petrify).",
    "sources": "Sold in North Corel, Gongaga, Cosmo Canyon, and Mideel; steals from Bagrisk.",
    "enemyIds": [
      "enemy-bagrisk"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-echo-screen",
    "name": "Echo Screen",
    "category": "consumable",
    "subCategory": "Status Cure",
    "stats": "Cures Silence",
    "cost": "100 Gil",
    "effect": "Removes Silence status.",
    "sources": "Sold in most Item Shops; drops from Eligor.",
    "enemyIds": [
      "enemy-eligor"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-eye-drop",
    "name": "Eye Drop",
    "category": "consumable",
    "subCategory": "Status Cure",
    "stats": "Cures Darkness",
    "cost": "50 Gil",
    "effect": "Removes Darkness (Blind) status.",
    "sources": "Sold in most Item Shops worldwide.",
    "recovery": "revisitable"
  },
  {
    "id": "item-hyper",
    "name": "Hyper",
    "category": "consumable",
    "subCategory": "Mood Buff",
    "stats": "Inflicts Fury / Cures Sadness",
    "cost": "100 Gil",
    "effect": "Applies Fury (fills Limit Break gauge 2× faster at the cost of -30% accuracy)—essential for unlocking Lv.1–Lv.3 Limit Breaks quickly!",
    "sources": "Sold in Kalm, Fort Condor, Junon, Costa del Sol, and Mideel; steals from Pollensalta.",
    "enemyIds": [
      "enemy-pollensalta"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-tranquilizer",
    "name": "Tranquilizer",
    "category": "consumable",
    "subCategory": "Mood Buff",
    "stats": "Inflicts Sadness / Cures Fury",
    "cost": "100 Gil",
    "effect": "Applies Sadness (reduces ALL incoming damage by 30%!)—key survival tool for Midgar Zolom’s Beta and Demons Gate.",
    "sources": "Sold in Kalm, Fort Condor, Junon, Costa del Sol, and Mideel.",
    "recovery": "revisitable"
  },
  {
    "id": "item-vaccine",
    "name": "Vaccine",
    "category": "consumable",
    "subCategory": "Status Buff",
    "stats": "Casts Resist",
    "cost": "Not sold (Morph / Chest)",
    "effect": "Grants Resist (locks current statuses and blocks new ailments); Morph result of Dragon Zombie.",
    "sources": "Morph Dragon Zombie (Northern Cave); late-game chests.",
    "enemyIds": [
      "enemy-dragon-zombie"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-hero-drink",
    "name": "Hero Drink",
    "category": "consumable",
    "subCategory": "Battle Buff",
    "stats": "ATK/DEF/MAG/MDEF +30% (stacks to +100%)",
    "cost": "Not sold (Reward / Chest / Chocobo Racing)",
    "effect": "Stacks up to 4 times (+100% effective offensive/defensive stats!)—critical for Ruby/Emerald Weapon and Death Penalty/Missing Score overflow setups (W-Item duplicatable!).",
    "sources": "Chocobo Racing prizes, Battle Square, Northern Cave & Gelnika chests, and snowboarding/sub rewards.",
    "recovery": "revisitable"
  },
  {
    "id": "item-dazers",
    "name": "Dazers",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Inflicts Paralysis (1 target)",
    "cost": "Not sold (Steal / Drop)",
    "effect": "Paralyzes one target—WORKS ON RUBY WEAPON! Lock Ruby down completely so it cannot counter Knights of the Round with Ultima.",
    "sources": "Steal (50.8%) from Battery Cap (Nibel Forest — earliest Disc 1 farm!) or Boundfat (Corel Valley); Drop from Bad Rap (Sunken Gelnika).",
    "enemyIds": [
      "enemy-battery-cap",
      "enemy-boundfat",
      "enemy-bad-rap"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-vagyrisk-claw",
    "name": "Vagyrisk Claw",
    "category": "consumable",
    "subCategory": "Missable Battle Item",
    "stats": "Inflicts Petrify + Damage",
    "cost": "Not sold (Steal Bug!)",
    "effect": "Deals physical damage and inflicts Petrify on one enemy.",
    "sources": "Steal (Slot 3, 12.7%) from Bagrisk on Cosmo Area World Map well below Lv. 75 (0% from Lv. 78 onward or at any level with Sneak Glove!).",
    "enemyIds": [
      "enemy-bagrisk"
    ],
    "recovery": "permanent-missable",
    "cutoffNote": "STEAL-LEVEL BUG: From Lv. 78 onward (or at any level with Sneak Glove), Bagrisk’s Slot 1 Soft succeeds 100% and Slot 3 Vagyrisk Claw drops to 0%."
  },
  {
    "id": "item-ghost-hand",
    "name": "Ghost Hand",
    "category": "consumable",
    "subCategory": "Missable Battle Item",
    "stats": "Drains MP from 1 Enemy",
    "cost": "Not sold (Steal / Drop)",
    "effect": "Drains MP from a single enemy to restore the user’s MP.",
    "sources": "Steal (50.8%) or Drop (3.2%) from Ghost in Midgar Train Graveyard (Disc 1 one-time dungeon).",
    "enemyIds": [
      "enemy-ghost"
    ],
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Midgar Train Graveyard seals permanently after Sector 7 Pillar (Gi Spector only Morphs it, before Morph Materia exists)."
  },
  {
    "id": "item-graviball",
    "name": "Graviball",
    "category": "consumable",
    "subCategory": "Missable Battle Item",
    "stats": "Casts Demi (1 Enemy)",
    "cost": "Not sold (Drop / Steal)",
    "effect": "Casts Gravity-elemental Demi (removes 25% of target’s current HP).",
    "sources": "Drop (12.7%) from Deenglow in Disc 1 Train Graveyard, OR Steal (100%) from Shadow Maker in Disc 2 Midgar Raid.",
    "enemyIds": [
      "enemy-deenglow",
      "enemy-shadow-maker"
    ],
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Both Train Graveyard (Disc 1) and Midgar Raid (Disc 2) are one-time areas."
  },
  {
    "id": "item-earth-mallet",
    "name": "Earth Mallet",
    "category": "consumable",
    "subCategory": "Missable Battle Item",
    "stats": "Casts Quake3 (All Enemies)",
    "cost": "Not sold (Drop Only)",
    "effect": "Deals heavy AoE Earth magic damage (~2,560 base) to all grounded enemies.",
    "sources": "Drop (14.06%) from Gigas on the first slope of Disc 2 Whirlwind Maze (do NOT steal from Gigas or its item drop is disabled!).",
    "enemyIds": [
      "enemy-gigas"
    ],
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Whirlwind Maze cannot be revisited after Jenova·DEATH."
  },
  {
    "id": "item-dragon-scales",
    "name": "Dragon Scales",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Aqualung (All Enemies)",
    "cost": "Not sold (Steal / Morph)",
    "effect": "Deals heavy AoE Water damage (~3,680 base) to all enemies.",
    "sources": "Steal or Morph Sea Worm (Mideel / Corel beaches).",
    "enemyIds": [
      "enemy-sea-worm"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-cauldron",
    "name": "Cauldron",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Inflicts 6 Ailments",
    "cost": "Not sold (Steal / Drop)",
    "effect": "Inflicts Poison, Confuse, Sleep, Silence, Mini, and Frog on one target.",
    "sources": "Steal (50.8%) or Drop (12.7%) from Dragon Zombie in Northern Cave.",
    "enemyIds": [
      "enemy-dragon-zombie"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-power-source",
    "name": "Power Source",
    "category": "consumable",
    "subCategory": "Stat Source",
    "stats": "Permanent STR +1",
    "cost": "Not sold (Morph / Reward)",
    "effect": "Permanently increases one character’s Strength by +1 (up to 255).",
    "sources": "Morph Heavy Tank in Gongaga (the earliest reliable enemy for this), Screamer on Mt. Nibel, or Unknown in Sunken Gelnika’s Research Room (fastest with Yuffie’s Conformer). Also drops from Lifeform-HOJO N and comes as a reward from Turtle’s Paradise.",
    "enemyIds": [
      "enemy-unknown",
      "enemy-heavy-tank",
      "enemy-screamer",
      "enemy-lifeform-hojo"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-guard-source",
    "name": "Guard Source",
    "category": "consumable",
    "subCategory": "Stat Source",
    "stats": "Permanent VIT +1",
    "cost": "Not sold (Morph / Reward)",
    "effect": "Permanently increases one character’s Vitality by +1 (up to 255).",
    "sources": "Morph Unknown 2 (Sunken Gelnika Research Room — #1 farm!), Spiral (Mideel), Armored Golem (Northern Cave), or Bagnadrana (Mt. Corel); Dark Nation drop; Turtle’s Paradise reward.",
    "enemyIds": [
      "enemy-unknown-2",
      "enemy-spiral",
      "enemy-armored-golem",
      "enemy-bagnadrana",
      "enemy-dark-nation"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-magic-source",
    "name": "Magic Source",
    "category": "consumable",
    "subCategory": "Stat Source",
    "stats": "Permanent MAG +1",
    "cost": "Not sold (Morph / Reward)",
    "effect": "Permanently increases one character’s Magic by +1 (up to 255).",
    "sources": "Morph Unknown 3 (Sunken Gelnika Research Room — #1 farm!) or 8 eye (Temple of the Ancients); Turtle’s Paradise reward.",
    "enemyIds": [
      "enemy-unknown-3",
      "enemy-8-eye"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-mind-source",
    "name": "Mind Source",
    "category": "consumable",
    "subCategory": "Stat Source",
    "stats": "Permanent SPR +1",
    "cost": "Not sold (Morph / Reward)",
    "effect": "Permanently increases one character’s Spirit by +1 (up to 255).",
    "sources": "Morph Serpent (Sunken Gelnika Cargo Room — #1 farm!), Dragon Rider, or Killbin (Whirlwind Maze); Turtle’s Paradise reward; Shinra HQ 64F vending machine (Disc 2 if paid 250G on Disc 1).",
    "enemyIds": [
      "enemy-serpent",
      "enemy-dragon-rider",
      "enemy-killbin"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-speed-source",
    "name": "Speed Source",
    "category": "consumable",
    "subCategory": "Stat Source",
    "stats": "Permanent DEX +1",
    "cost": "Not sold (Morph / Reward)",
    "effect": "Permanently increases one character’s Dexterity by +1 (up to 255).",
    "sources": "Morph Poodler (Sunken Gelnika Hallway — 6,000 HP, 1-shot w/ Conformer!); Turtle’s Paradise reward; Shinra HQ 64F vending machine (Disc 2).",
    "enemyIds": [
      "enemy-poodler"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-luck-source",
    "name": "Luck Source",
    "category": "consumable",
    "subCategory": "Stat Source",
    "stats": "Permanent LCK +1",
    "cost": "Not sold (Morph / Reward)",
    "effect": "Permanently increases one character’s Luck by +1 (raises Critical Hit rate & Evasion massively!).",
    "sources": "Morph Bad Rap (Sunken Gelnika Hallway — sole repeatable Luck Source farm!); Turtle’s Paradise reward.",
    "enemyIds": [
      "enemy-bad-rap"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-carob-nut",
    "name": "Carob Nut",
    "category": "consumable",
    "subCategory": "Chocobo Nut",
    "stats": "Breeds Blue / Green / Black Chocobos",
    "cost": "500 GP (Wonder Square) or Steal",
    "effect": "Required breeding nut (3× total) to hatch River (Blue), Mountain (Green), and Black Chocobos.",
    "sources": "Steal (50.8%) or Drop (50.8%) from Vlakorados (grasslands south of Bone Village), OR 500 GP at Gold Saucer Wonder Square.",
    "enemyIds": [
      "enemy-vlakorados"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-zeio-nut",
    "name": "Zeio Nut",
    "category": "consumable",
    "subCategory": "Chocobo Nut",
    "stats": "Breeds Gold Chocobo",
    "cost": "Not sold (Steal / Drop)",
    "effect": "Required breeding nut to mate Black Chocobo (select FIRST!) + Wonderful Chocobo into a Gold Chocobo.",
    "sources": "Steal or Drop from Goblin on Goblin Island (northeast forested island).",
    "enemyIds": [
      "enemy-goblin"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-sylkis-greens",
    "name": "Sylkis Greens",
    "category": "consumable",
    "subCategory": "Chocobo Greens",
    "stats": "Max Chocobo Speed / Stamina / Intel",
    "cost": "5,000 Gil",
    "effect": "Top-tier Chocobo stat food—feed 10+ per breeding/racing bird (can be W-Item duplicated in battle!).",
    "sources": "Sold exclusively at the Chocobo Sage’s House on the Northern Continent (Disc 2–3).",
    "recovery": "revisitable"
  },
  {
    "id": "item-mimett-greens",
    "name": "Mimett Greens",
    "category": "consumable",
    "subCategory": "Chocobo Greens",
    "stats": "Contain Materia & Chocobuckle Trigger",
    "cost": "1,500 Gil",
    "effect": "Feed to the white Chocobo in Mideel (tickle behind ears) for Contain Materia, and feed to Lv.16/Lv.36 wild Chocobos before L4 Suicide to learn Chocobuckle.",
    "sources": "Sold at Chocobo Farm (Choco Billy).",
    "enemyIds": [
      "enemy-chocobo"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-krakka-greens",
    "name": "Krakka Greens",
    "category": "consumable",
    "subCategory": "Chocobo Greens",
    "stats": "Modern HD Breeding RNG Shifter",
    "cost": "250 Gil",
    "effect": "Raises Chocobo Intelligence—and on Modern HD Remasters (PS4/Xbox/Switch/Steam), feeding 1 Krakka Green cleanly shifts the in-memory Chocobo breeding RNG after reloading!",
    "sources": "Sold at Chocobo Farm (Choco Billy).",
    "recovery": "revisitable"
  },
  {
    "id": "item-gysahl-greens",
    "name": "Gysahl Greens",
    "category": "consumable",
    "subCategory": "Chocobo Greens",
    "stats": "Wild Chocobo Distraction (2 turns)",
    "cost": "100 Gil",
    "effect": "Cheap greens to keep wild Chocobos occupied while you clear escorts during capture.",
    "sources": "Sold at Chocobo Farm (Choco Billy).",
    "enemyIds": [
      "enemy-chocobo"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-key-to-sector-5",
    "name": "Key to Sector 5",
    "category": "key-item",
    "subCategory": "Exploration Key",
    "stats": "Unlocks Midgar Slums Revisit",
    "cost": "100 Gil (Bone Village Dig)",
    "effect": "Reopens the Midgar Sector 5 Gate on Disc 2–3 to claim Tifa’s Premium Heart (Wall Market), buy Sneak Glove (129,000 Gil), and grab Flyer #1 if missed.",
    "sources": "Dig up as \"Normal Treasure\" at Bone Village (near the downed plane’s nose) during mid-Disc 2 (after the Mideel chapter).",
    "recovery": "revisitable"
  },
  {
    "id": "item-lunar-harp",
    "name": "Lunar Harp",
    "category": "key-item",
    "subCategory": "Story Key Item",
    "stats": "Clears Sleeping Forest Mist",
    "cost": "100 Gil (Bone Village Dig)",
    "effect": "Allows passage through the Sleeping Forest to reach Corel Valley and the Forgotten Capital.",
    "sources": "Dig up as \"Lunar Harp\" at Bone Village (upper ledge left of smoke/tent) on Disc 1.",
    "recovery": "automatic"
  },
  {
    "id": "item-glacier-map",
    "name": "Glacier Map",
    "category": "key-item",
    "subCategory": "Exploration Key",
    "stats": "Great Glacier Navigation Map",
    "cost": "Free (Icicle Inn)",
    "effect": "Displays your position and landmarks across the Great Glacier whiteout maze (press Select / View).",
    "sources": "Wall inside the first house on the right in Icicle Inn (Disc 2).",
    "recovery": "revisitable"
  },
  {
    "id": "item-snowboard",
    "name": "Snowboard",
    "category": "key-item",
    "subCategory": "Story Key Item",
    "stats": "Descend to Great Glacier",
    "cost": "Free (Icicle Inn)",
    "effect": "Required to ride down the Icicle Inn slope into the Great Glacier (and unlocks Gold Saucer Wonder Square snowboarding).",
    "sources": "Kid’s house in Icicle Inn (Disc 2).",
    "recovery": "automatic"
  },
  {
    "id": "item-mythril",
    "name": "Mythril",
    "category": "key-item",
    "subCategory": "Limit Manual Trade",
    "stats": "Trades for Aeris’s Great Gospel!",
    "cost": "Free (Sleeping Man Cave)",
    "effect": "Trade to the Weapon Seller SE of Gold Saucer and open the SMALL upstairs chest (left) for Aeris’s permanently missable Great Gospel manual (See the Light trophy)!",
    "sources": "Visit Sleeping Man’s cave east of Junon when total battles fought ends in matching ODD last two digits (11, 33, 55, 77, 99, 111, etc.).",
    "recovery": "revisitable",
    "cutoffNote": "Repeatable whenever battle count ends in matching odd digits, but MUST be traded and taught to Aeris BEFORE completing Temple of the Ancients!"
  },
  {
    "id": "item-key-to-the-ancients",
    "name": "Key to the Ancients",
    "category": "key-item",
    "subCategory": "Story Key Item",
    "stats": "Activates Forgotten Capital Music Box",
    "cost": "Free (Submarine Trench)",
    "effect": "Required by Bugenhagen at the Forgotten Capital altar to advance the Disc 2 endgame story.",
    "sources": "Northern underwater trench accessible only via Shinra Submarine (Disc 2).",
    "recovery": "automatic"
  },
  {
    "id": "item-desert-rose",
    "name": "Desert Rose",
    "category": "key-item",
    "subCategory": "Superboss Trophy Item",
    "stats": "Trades for Gold Chocobo",
    "cost": "Ruby Weapon Drop",
    "effect": "Trade to the Kalm Traveler (2F house NE of Kalm Inn) to receive a free Gold Chocobo capable of crossing oceans to Round Island!",
    "sources": "100% Drop from defeating Ruby Weapon in the Gold Saucer Desert (Disc 3).",
    "enemyIds": [
      "enemy-ruby-weapon"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-earth-harp",
    "name": "Earth Harp",
    "category": "key-item",
    "subCategory": "Superboss Trophy Item",
    "stats": "Trades for All 3 Master Materia",
    "cost": "Emerald Weapon Drop",
    "effect": "Trade to the Kalm Traveler for Master Magic, Master Command, and Master Summon Materia (pops Transcendent Convoker trophy even if a summon was missed!).",
    "sources": "100% Drop from defeating Emerald Weapon on the Ocean Floor (Disc 3).",
    "enemyIds": [
      "enemy-emerald-weapon"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-guide-book",
    "name": "Guide Book",
    "category": "key-item",
    "subCategory": "Superboss Prep Item",
    "stats": "Trades for Underwater Materia",
    "cost": "Morph Ghost Ship",
    "effect": "Trade to the Kalm Traveler for Underwater Materia—permanently removes Emerald Weapon’s 20:00 countdown timer!",
    "sources": "Morph Ghost Ship (6,600 HP) inside the Junon Underwater Reactor glass corridor.",
    "enemyIds": [
      "enemy-ghost-ship"
    ],
    "recovery": "conditional-missable",
    "cutoffNote": "Requires Morph Materia (Temple of the Ancients—missable) or Master Command from Emerald Weapon."
  },
  {
    "id": "item-save-crystal",
    "name": "Save Crystal",
    "category": "key-item",
    "subCategory": "Dungeon Utility",
    "stats": "Creates 1 Portable Save Point",
    "cost": "Free (Northern Cave)",
    "effect": "Places a single permanent Save Point inside the Northern Cave (WARNING: avoid placing in the split-junction or swamp screen where an infamous softlock bug can trap exiting the crater!).",
    "sources": "Treasure chest at the top of Northern Cave’s First Descent (Disc 3).",
    "recovery": "revisitable"
  },
  {
    "id": "item-huge-materia-green",
    "name": "Huge Materia (Green)",
    "category": "key-item",
    "subCategory": "Huge Materia",
    "stats": "Synthesizes Master Magic",
    "cost": "Huge Materia Mission #1",
    "effect": "Placed in Bugenhagen’s Cosmo Canyon observatory; touch with all 21 standard Magic Materia mastered to forge Master Magic. Corel awards Green, Fort Condor awards Yellow, Underwater awards Red, and Rocket #4 awards Blue only if all 3 prior missions succeeded (otherwise Rocket substitutes the missed color)!",
    "sources": "Disc 2 Huge Materia Quest (Corel Runaway Coal Train — stop train within 10:00).",
    "recovery": "permanent-missable",
    "cutoffNote": "Missing ANY of the 4 Huge Materia quests permanently forfeits Blue Huge Materia (Bahamut ZERO)!"
  },
  {
    "id": "item-huge-materia-yellow",
    "name": "Huge Materia (Yellow)",
    "category": "key-item",
    "subCategory": "Huge Materia",
    "stats": "Synthesizes Master Command",
    "cost": "Huge Materia Mission #2",
    "effect": "Placed in Cosmo Canyon observatory; touch with the 7 core Command Materia mastered (Deathblow, Manipulate, Sense, Steal, Throw, Mime, Morph) to forge Master Command.",
    "sources": "Disc 2 Huge Materia Quest (Fort Condor Final Defense — fight CMD. Grand Horn for Imperial Guard too!).",
    "enemyIds": [
      "enemy-cmd-grand-horn"
    ],
    "recovery": "permanent-missable",
    "cutoffNote": "Required alongside all other 3 Huge Materia quests to earn Blue Huge Materia (Bahamut ZERO)."
  },
  {
    "id": "item-huge-materia-red",
    "name": "Huge Materia (Red)",
    "category": "key-item",
    "subCategory": "Huge Materia",
    "stats": "Synthesizes Master Summon",
    "cost": "Huge Materia Mission #3",
    "effect": "Placed in Cosmo Canyon observatory; touch with all 16 standard Summon Materia mastered to forge Master Summon.",
    "sources": "Disc 2 Huge Materia Quest (Junon Underwater Reactor — sink the Red Submarine and dive to its wreckage north of Costa del Sol).",
    "recovery": "permanent-missable",
    "cutoffNote": "Must sink the Red Submarine within 10:00 to recover Huge Materia #3."
  },
  {
    "id": "item-huge-materia-blue",
    "name": "Huge Materia (Blue)",
    "category": "key-item",
    "subCategory": "Huge Materia",
    "stats": "Grants Bahamut ZERO Materia!",
    "cost": "Huge Materia Mission #4",
    "effect": "Touch in Cosmo Canyon observatory while holding BOTH Bahamut and Neo Bahamut to receive Bahamut ZERO (Bahamutype-0 trophy)!",
    "sources": "Disc 2 Rocket Town Launch (passcode: Circle, Square, X, X [PlayStation] / B, X, A, A [Xbox & Switch] / A, X, B, B [Mobile] — i.e., [OK], [Switch], [Cancel], [Cancel] on PC/remapped controls within 3:00) after succeeding in all 3 prior Huge Materia quests.",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE TROPHY GATE! Winning fewer than all 4 Huge Materia quests prevents Blue from ever spawning."
  },
  {
    "id": "item-silk-dress",
    "name": "Silk Dress",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Optimal Cross-Dress Piece (1/5)",
    "cost": "Free (Wall Market Quest)",
    "effect": "Top-tier disguise dress needed to guarantee Don Corneo picks Cloud (Consummate Cross-dresser trophy).",
    "sources": "Wall Market Dress Shop → speak to drunken tailor in Bar → request \"Soft\" + \"Shimmers\" (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence."
  },
  {
    "id": "item-blonde-wig",
    "name": "Blonde Wig",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Optimal Cross-Dress Piece (2/5)",
    "cost": "Free (Squats Victory)",
    "effect": "Top-tier wig needed to guarantee Don Corneo picks Cloud (Consummate Cross-dresser trophy).",
    "sources": "Wall Market Gym — defeat Big Bro in the Squats minigame (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence."
  },
  {
    "id": "item-diamond-tiara",
    "name": "Diamond Tiara",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Optimal Cross-Dress Piece (3/5)",
    "cost": "200 Gil (Inn Vending Machine)",
    "effect": "Top-tier tiara boosting Don Corneo’s appeal score to guarantee Cloud is chosen.",
    "sources": "Speak to Wall Market Materia Shop owner → stay at Inn & buy the 200 Gil vending-machine item → return to owner (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence."
  },
  {
    "id": "item-sexy-cologne",
    "name": "Sexy Cologne",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Optimal Cross-Dress Piece (4/5)",
    "cost": "70 Gil (Diner Meal)",
    "effect": "Top-tier fragrance boosting Don Corneo’s appeal score for Consummate Cross-dresser.",
    "sources": "Wall Market Diner (\"It was all right\") → Pharmacy Coupon → trade for Digestive → give to woman in Bar restroom (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence."
  },
  {
    "id": "item-bikini-briefs",
    "name": "Bikini Briefs",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Optimal Cross-Dress Piece (5/5)",
    "cost": "Free (Honey Bee Inn)",
    "effect": "Top-tier undergarment (equal to Lingerie) completing the guaranteed 5-piece disguise for Consummate Cross-dresser.",
    "sources": "Obtain Member’s Card outside Honey Bee Inn → enter the Group Room (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence."
  },
  {
    "id": "item-shinra-keycard-60",
    "name": "Keycard 60",
    "category": "key-item",
    "subCategory": "Shinra HQ Keycard",
    "stats": "Unlocks Shinra HQ 60F",
    "cost": "Drop (59F Mighty Grunts)",
    "effect": "Grants elevator/stair access to Floor 60 stealth hallway.",
    "sources": "Defeat the Mighty Grunt squad on Shinra HQ 59F (Disc 1).",
    "enemyIds": [
      "enemy-mighty-grunt"
    ],
    "recovery": "automatic"
  },
  {
    "id": "item-shinra-keycard-62",
    "name": "Keycard 62",
    "category": "key-item",
    "subCategory": "Shinra HQ Keycard",
    "stats": "Unlocks Shinra HQ 62F",
    "cost": "Free (61F Employee)",
    "effect": "Grants access to Mayor Domino’s 62F library puzzle (first-try Elemental Materia!).",
    "sources": "Tell the pacing employee on Shinra HQ 61F \".....\" to receive Keycard 62 (Disc 1).",
    "recovery": "automatic"
  },
  {
    "id": "item-shinra-keycard-65",
    "name": "Keycard 65",
    "category": "key-item",
    "subCategory": "Shinra HQ Keycard",
    "stats": "Unlocks Shinra HQ 65F",
    "cost": "Free (62F Mayor Domino)",
    "effect": "Grants access to 65F Midgar Model puzzle → 66F–70F.",
    "sources": "Solve Mayor Domino’s library password on 62F (Disc 1).",
    "recovery": "automatic"
  },
  {
    "id": "item-old-key",
    "name": "Old Key (Mideel Shop Back Door)",
    "category": "key-item",
    "subCategory": "Missable Quest Key",
    "stats": "Unlocks Curse Ring #1 in Mideel!",
    "cost": "Free (Mideel Walkway)",
    "effect": "Pick up on the wooden walkway outside Mideel’s clinic, try the locked rear door of the Item/Accessory Shop (it breaks!), then confess to the clerk to receive Curse Ring #1!",
    "sources": "Sparkling spot on Mideel’s walkway on your FIRST visit ONLY (before the Lifestream changes Mideel on Disc 2).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Must collect and trigger the Mideel shop back-door event BEFORE finishing Mideel’s Disc 2 story sequence!"
  },
  {
    "id": "item-midgar-parts",
    "name": "Midgar Parts (×5)",
    "category": "key-item",
    "subCategory": "Shinra HQ Puzzle Key",
    "stats": "Repairs 65F Midgar Model → Keycard 66",
    "cost": "Free (Shinra HQ 65F Chests)",
    "effect": "Five architectural model pieces inserted into the 65F Midgar diorama to unlock the final chest containing Keycard 66.",
    "sources": "Treasure chests inside Shinra HQ Floor 65 (Disc 1).",
    "recovery": "automatic"
  },
  {
    "id": "item-keystone",
    "name": "Keystone",
    "category": "key-item",
    "subCategory": "Story Key Item",
    "stats": "Unlocks Temple of the Ancients",
    "cost": "Free (Dio’s Showroom)",
    "effect": "Key artifact required to open the Temple of the Ancients pedestal after the Gold Saucer Date.",
    "sources": "Earned from Dio after surviving the mandatory Gold Saucer Battle Square exhibition match (Disc 1).",
    "recovery": "automatic"
  },
  {
    "id": "item-phs",
    "name": "PHS",
    "category": "key-item",
    "subCategory": "Party Utility",
    "stats": "Swap Party Members Anywhere",
    "cost": "Free (Kalm Exit)",
    "effect": "Allows swapping active party members on the World Map and at Save Points (essential for placing Barret in party before Missing Score!).",
    "sources": "Received automatically upon leaving Kalm on Disc 1.",
    "recovery": "automatic"
  },
  {
    "id": "item-leviathan-scales",
    "name": "Leviathan Scales",
    "category": "key-item",
    "subCategory": "Dungeon Key Item",
    "stats": "Extinguishes Da-Chao Fire Cavern",
    "cost": "Free (Underwater Dock Chest)",
    "effect": "Extinguishes the flames inside Wutai’s Da-Chao Fire Cavern to unlock Steal as Well Materia (permanent missable!) and Yuffie’s Oritsuru!",
    "sources": "Junon Underwater Reactor — Submarine Dock chest right after Carry Armor (Disc 2 one-time area).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE! Skipping this dock chest permanently locks out Steal as Well Materia and Oritsuru!"
  },
  {
    "id": "item-basement-key",
    "name": "Basement Key",
    "category": "key-item",
    "subCategory": "Character Recruitment Key",
    "stats": "Unlocks Vincent’s Coffin Room",
    "cost": "Lost Number Drop",
    "effect": "Opens the locked basement door in Nibelheim’s Shinra Mansion to wake and recruit optional hero Vincent Valentine.",
    "sources": "Dropped by Lost Number inside the Nibelheim Shinra Mansion 2F safe (combo: R36, L10, R59, R97).",
    "enemyIds": [
      "enemy-lost-number"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-battery",
    "name": "Battery",
    "category": "key-item",
    "subCategory": "Sector 6 Utility Item",
    "stats": "Powers Sector 6 Wire Climb",
    "cost": "100 Gil each (300 Gil for 3 · Wall Market)",
    "effect": "Powers the machinery climbing from Sector 6 up to Shinra HQ—use only 2 of the 3 Batteries (skip the 3rd socket’s common Ether) to preserve 1 Battery for 100% inventory!",
    "sources": "Wall Market Weapon Shop (100 Gil each / 300 Gil total for 3 after Sector 7 Pillar, Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Only needed for 100% item-inventory collectors; skip the 3rd Sector 6 Ether socket to retain 1 spare Battery."
  },
  {
    "id": "item-world-map-vehicles",
    "name": "World Map Fleet (Tiny Bronco / Highwind / Submarine)",
    "category": "key-item",
    "subCategory": "Vehicle Access Reference",
    "stats": "Shallow Water · Airship · Ocean Floor",
    "cost": "Story Unlocks (Disc 1–2)",
    "effect": "Tiny Bronco (Disc 1 Rocket Town) crosses shallow water to reach Wutai, Bone Village & Temple of the Ancients; Highwind (Disc 2 Junon escape) flies worldwide (triggers permanent shop stock cutoffs!); Shinra Submarine (Disc 2 Underwater Reactor) dives to Sunken Gelnika, Key to the Ancients, Lucrecia’s Cave & Emerald Weapon.",
    "sources": "Story unlocks in Rocket Town (Disc 1), Upper Junon (Disc 2), and Junon Underwater Reactor (Disc 2).",
    "recovery": "automatic"
  },
  {
    "id": "item-smoke-bomb",
    "name": "Smoke Bomb",
    "category": "consumable",
    "subCategory": "Party Utility",
    "stats": "Instant Escape (All Allies)",
    "cost": "Not sold (Steal / Drop / Morph)",
    "effect": "Allows the entire party to flee immediately from any escapable random encounter.",
    "sources": "Steal from Smogger (Reactor #5) or Slalom (Junon Path); Drop from Edgehead (Wutai) or Gi Spector (Cave of the Gi); Morph Hammer Blaster (Shinra HQ).",
    "enemyIds": [
      "enemy-smogger",
      "enemy-slalom",
      "enemy-edgehead",
      "enemy-gi-spector",
      "enemy-hammer-blaster"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-speed-drink",
    "name": "Speed Drink",
    "category": "consumable",
    "subCategory": "Battle Buff",
    "stats": "Casts Haste (1 Ally)",
    "cost": "Not sold (Steal / Morph)",
    "effect": "Inflicts Haste on one party member (doubles ATB fill speed without costing MP).",
    "sources": "Steal (50.8%) from Vice (Midgar Sector 5/6); Morph Formula (Junon Area) or Sonic Speed (Mt. Nibel).",
    "enemyIds": [
      "enemy-vice",
      "enemy-formula",
      "enemy-sonic-speed"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-grenade",
    "name": "Grenade",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "160 Base Damage (1 Enemy)",
    "cost": "80 Gil",
    "effect": "Deals ~160 non-elemental Shoot-type explosive damage to one opponent—great early Midgar burst.",
    "sources": "Purchased From: Sector 5 Slums, Under Junon Weapon Shop · Steal from MP or Mighty Grunt.",
    "enemyIds": [
      "enemy-mp",
      "enemy-mighty-grunt"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-shrapnel",
    "name": "Shrapnel",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "416 Base Damage (All Enemies)",
    "cost": "320 BP (Battle Square) or Drop/Morph",
    "effect": "Deals ~416 non-elemental Shoot-type explosive damage to all enemies.",
    "sources": "Drop (12.7%) or Morph from Bomb (Mt. Corel); Battle Square Tier 1 prize (320 BP).",
    "enemyIds": [
      "enemy-bomb"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-right-arm",
    "name": "Right Arm",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "1,600 Base Damage (All Enemies)",
    "cost": "500 BP (Battle Square) or Steal/Morph",
    "effect": "Deals about 1,600 non-elemental Shoot damage to all enemies. Useful against Disc 1 and 2 bosses, especially when you are without Materia in Wutai.",
    "sources": "Steal (12.7%) from Bomb (Mt. Corel); Steal/Drop/Morph Grenade (Whirlwind Maze); Battle Square prize (500 BP post-Highwind).",
    "enemyIds": [
      "enemy-bomb",
      "enemy-grenade"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-hourglass",
    "name": "Hourglass",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Inflicts Stop (All Enemies)",
    "cost": "Not sold (Drop / Morph)",
    "effect": "Attempts to inflict Stop (78% base chance) on all enemies, freezing their ATB gauges.",
    "sources": "Drop from Edgehead (Wutai Area); Morph Kimara Bug (Gongaga Area).",
    "enemyIds": [
      "enemy-edgehead",
      "enemy-kimara-bug"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-kiss-of-death",
    "name": "Kiss of Death",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Death (All Enemies)",
    "cost": "Not sold (Drop Only)",
    "effect": "Attempts to inflict instant Death (67% base chance) on all non-immune enemies.",
    "sources": "Drop (12.7%) from Death Dealer in Northern Cave (Right Graveyard path).",
    "enemyIds": [
      "enemy-death-dealer"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-spider-web",
    "name": "Spider Web",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Inflicts Slow (All Enemies)",
    "cost": "Not sold (Steal / Drop / Morph)",
    "effect": "Inflicts Slow on all enemies—useful for slowing early/mid-game bosses vulnerable to Slow.",
    "sources": "Steal (50.8%) from Grashtrike (Midgar Sector 4) or Kimara Bug (Gongaga Area); Drop/Morph Grashtrike.",
    "enemyIds": [
      "enemy-grashtrike",
      "enemy-kimara-bug"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-dream-powder",
    "name": "Dream Powder",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Sleepel (All Enemies)",
    "cost": "Not sold (Morph Only)",
    "effect": "Attempts to inflict Sleep (78% base chance) on all enemies.",
    "sources": "Morph Crown Lance (Cosmo Area) or Crysales (Mideel Area).",
    "enemyIds": [
      "enemy-crown-lance",
      "enemy-crysales"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-mute-mask",
    "name": "Mute Mask",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Silence (All Enemies)",
    "cost": "Not sold (Steal / Drop / Morph)",
    "effect": "Attempts to inflict Silence (78% base chance) on all enemies, shutting down casters.",
    "sources": "Steal (50.8%) from Crazy Saw (Midgar Raid); Drop from Bahba Velamyu (Nibel Area) or Garuda (Wutai); Morph Bahba Velamyu, Dorky Face, or Eligor.",
    "enemyIds": [
      "enemy-crazy-saw",
      "enemy-bahba-velamyu",
      "enemy-garuda",
      "enemy-dorky-face",
      "enemy-eligor"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-war-gong",
    "name": "War Gong",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Berserk (All Enemies)",
    "cost": "Not sold (Steal / Drop)",
    "effect": "Inflicts Berserk (78% base chance) on all enemies, or guaranteed Berserk when used on allies.",
    "sources": "Drop (12.7%) from Grand Horn (Gongaga / Cosmo Area); Steal (50.8%) from Behemoth (Midgar Raid).",
    "enemyIds": [
      "enemy-grand-horn",
      "enemy-behemoth"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-loco-weed",
    "name": "Loco Weed",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Confu (All Enemies)",
    "cost": "Not sold (Drop Only)",
    "effect": "Attempts to inflict Confusion (78% base chance) on all enemies.",
    "sources": "Drop (12.7%) from Razor Weed (Wutai Area), Sword Dance, Hammer Blaster, SOLDIER:3rd (Shinra HQ), or Corvette (Underwater Reactor).",
    "enemyIds": [
      "enemy-razor-weed",
      "enemy-sword-dance",
      "enemy-hammer-blaster",
      "enemy-soldier-3rd",
      "enemy-corvette"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-fire-fang",
    "name": "Fire Fang",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Fire2 (All Enemies)",
    "cost": "Not sold (Drop / Morph / Racing)",
    "effect": "Deals ~960 Fire-elemental magic damage to all enemies.",
    "sources": "Drop (12.7%) from Dragon (Mt. Nibel); Morph Land Worm (Corel Desert); Chocobo Racing prize (all ranks).",
    "enemyIds": [
      "enemy-dragon",
      "enemy-land-worm"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-fire-veil",
    "name": "Fire Veil",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Fire3 (All Enemies)",
    "cost": "800 Gil",
    "effect": "Deals ~1,200 Fire-elemental magic damage to all enemies—buyable in Wutai for Materia-less Wutai battles.",
    "sources": "Purchased From: Wutai Item Shop (800 Gil) · Chocobo Racing A/S-Rank prize.",
    "recovery": "revisitable"
  },
  {
    "id": "item-antarctic-wind",
    "name": "Antarctic Wind",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Ice2 (All Enemies)",
    "cost": "Not sold (Morph / Racing)",
    "effect": "Deals ~1,200 Ice-elemental magic damage to all enemies.",
    "sources": "Morph Jumping (Icicle Area Snowfields); Chocobo Racing prize (all ranks).",
    "enemyIds": [
      "enemy-jumping"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-ice-crystal",
    "name": "Ice Crystal",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Ice3 (All Enemies)",
    "cost": "Not sold (Drop / Morph / Racing)",
    "effect": "Deals ~2,080 Ice-elemental magic damage to all enemies.",
    "sources": "Drop from Garuda (Wutai) or Snow (Great Glacier, 14.06% if you do not steal her Circlet); Morph Bandersnatch (Icicle Area); Chocobo Racing prize.",
    "enemyIds": [
      "enemy-garuda",
      "enemy-snow",
      "enemy-bandersnatch"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-bolt-plume",
    "name": "Bolt Plume",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Bolt2 (All Enemies)",
    "cost": "Not sold (Steal / Drop / Morph)",
    "effect": "Deals ~416 Lightning-elemental magic damage to all enemies.",
    "sources": "Steal/Drop from Thunderbird (Wutai); Drop from Needle Kiss (Mt. Corel) or Garuda; Morph SOLDIER:3rd; Chocobo Racing prize.",
    "enemyIds": [
      "enemy-thunderbird",
      "enemy-needle-kiss",
      "enemy-garuda",
      "enemy-soldier-3rd"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-swift-bolt",
    "name": "Swift Bolt",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Bolt3 (All Enemies)",
    "cost": "800 Gil",
    "effect": "Deals ~1,200 Lightning-elemental magic damage to all enemies.",
    "sources": "Purchased From: Wutai Item Shop (800 Gil) · Chocobo Racing A/S-Rank prize.",
    "recovery": "revisitable"
  },
  {
    "id": "item-earth-drum",
    "name": "Earth Drum",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Quake2 (All Enemies)",
    "cost": "Not sold (Steal / Drop)",
    "effect": "Deals ~640 Earth-elemental magic damage to all grounded enemies.",
    "sources": "Steal from Christopher (Northern Cave); Drop from Flower Prong (Gongaga) or Screamer (Mt. Nibel).",
    "enemyIds": [
      "enemy-christopher",
      "enemy-flower-prong",
      "enemy-screamer"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-deadly-waste",
    "name": "Deadly Waste",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Bio2 (All Enemies)",
    "cost": "Not sold (Steal / Drop / Morph)",
    "effect": "Deals Poison-elemental magic damage (~96 base) with a 20% chance to inflict Poison on all enemies.",
    "sources": "Steal from Zenene (Shinra HQ); Drop from Smogger (Reactor #5), Brain Pod, Jayjujayme (Mt. Da-Chao), or Slalom (Junon Path); Morph Brain Pod.",
    "enemyIds": [
      "enemy-zenene",
      "enemy-smogger",
      "enemy-brain-pod",
      "enemy-jayjujayme",
      "enemy-slalom"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-m-tentacles",
    "name": "M-Tentacles",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Bio3 (All Enemies)",
    "cost": "Not sold (Steal / Drop)",
    "effect": "Deals heavy Poison-elemental magic damage (~2,400 base) with a 47% chance to inflict Poison on all enemies.",
    "sources": "Steal or Drop from Malboro (Gaea’s Cliff / Northern Cave); Drop from Sneaky Step (Cave of the Gi).",
    "enemyIds": [
      "enemy-malboro",
      "enemy-sneaky-step"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-stardust",
    "name": "Stardust",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Comet2 (4 Random Hits)",
    "cost": "8,000 BP (Battle Square) or Drop",
    "effect": "Calls down 4 random non-elemental meteors (~1,120 base damage per hit) across enemy targets.",
    "sources": "Drop from Serpent (Sunken Gelnika) or Behemoth (Midgar Raid); Battle Square prize (8,000 BP post-Cloud return).",
    "enemyIds": [
      "enemy-serpent",
      "enemy-behemoth"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-vampire-fang",
    "name": "Vampire Fang",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Drains HP (1 Enemy)",
    "cost": "Not sold (Drop / Morph)",
    "effect": "Drains ~192 base HP from one opponent to heal the user.",
    "sources": "Drop or Morph from Black Bat (Shinra Mansion); Drop from Evilhead (Gaea’s Cliff).",
    "enemyIds": [
      "enemy-black-bat",
      "enemy-evilhead"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-light-curtain",
    "name": "Light Curtain",
    "category": "consumable",
    "subCategory": "Battle Buff",
    "stats": "Casts Barrier (All Allies)",
    "cost": "Not sold (Drop / Morph)",
    "effect": "Applies physical Barrier (halves physical damage taken) across the entire party.",
    "sources": "Drop from Garuda (Wutai) or Unknown (Sunken Gelnika); Morph Sword Dance (Shinra HQ) or Corvette (Underwater Reactor).",
    "enemyIds": [
      "enemy-garuda",
      "enemy-unknown",
      "enemy-sword-dance",
      "enemy-corvette"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-lunar-curtain",
    "name": "Lunar Curtain",
    "category": "consumable",
    "subCategory": "Battle Buff",
    "stats": "Casts MBarrier (All Allies)",
    "cost": "Not sold (Drop Only)",
    "effect": "Applies magical MBarrier (halves magic damage taken) across the entire party.",
    "sources": "Drop from Foulander (Mt. Da-Chao) or Unknown 2 (Sunken Gelnika).",
    "enemyIds": [
      "enemy-foulander",
      "enemy-unknown-2"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-mirror",
    "name": "Mirror",
    "category": "consumable",
    "subCategory": "Battle Buff",
    "stats": "Casts Reflect (All Allies)",
    "cost": "Not sold (Drop Only)",
    "effect": "Applies Reflect across the entire party, bouncing reflectable single/AoE magic back at casters.",
    "sources": "Drop (12.7%) from Mirage inside Nibelheim’s Shinra Mansion (sole enemy source!).",
    "enemyIds": [
      "enemy-mirage"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-holy-torch",
    "name": "Holy Torch",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts DeSpell (All Enemies)",
    "cost": "Not sold (Drop / Morph)",
    "effect": "Strips Barrier, MBarrier, Reflect, Shield, Haste, Regen, Slow, Stop, and Small from all enemies.",
    "sources": "Drop from Unknown 3 (Sunken Gelnika); Morph Evilhead or Stilva (Gaea’s Cliff).",
    "enemyIds": [
      "enemy-unknown-3",
      "enemy-evilhead",
      "enemy-stilva"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-bird-wing",
    "name": "Bird Wing",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Whirlwind (All Enemies)",
    "cost": "1,600 BP (Battle Square) or Steal/Drop",
    "effect": "Deals ~1,040 Wind-elemental magic damage to all enemies.",
    "sources": "Steal (100%) or Drop (100%) from Tonadu (Woodlands Area); Steal/Drop/Morph Zuu (Mt. Nibel); Battle Square prize (1,600 BP).",
    "enemyIds": [
      "enemy-tonadu",
      "enemy-zuu"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-impaler",
    "name": "Impaler",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Inflicts Frog (1 Target)",
    "cost": "500 Gil",
    "effect": "Transforms one target into a Frog (or cures Frog if already afflicted).",
    "sources": "Purchased From: Gongaga Item Shop (500 Gil) · Steal/Drop from Touch Me (Gongaga) or Toxic Frog (Temple of the Ancients).",
    "enemyIds": [
      "enemy-touch-me",
      "enemy-toxic-frog"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-shrivel",
    "name": "Shrivel",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Mini (1 Target)",
    "cost": "500 Gil",
    "effect": "Inflicts Small/Mini on one target (reducing physical attacks to 1 damage while leaving magic intact).",
    "sources": "Purchased From: Gongaga Item Shop (500 Gil) · Steal/Drop from Grimguard (Corel Valley Cave); Drop from Gremlin (Whirlwind Maze).",
    "enemyIds": [
      "enemy-grimguard",
      "enemy-gremlin"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-molotov",
    "name": "Molotov",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "400 Fire Damage (1 Enemy)",
    "cost": "400 Gil",
    "effect": "Deals ~400 Fire-elemental damage to a single opponent.",
    "sources": "Purchased From: Costa del Sol (pre-Highwind), North Corel & Gongaga Weapon Shops (400 Gil) · Drop from Guard System or Hard Attacker.",
    "enemyIds": [
      "enemy-guard-system",
      "enemy-hard-attacker"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-s-mine",
    "name": "S-Mine",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "1,600 Base Damage (1 Enemy)",
    "cost": "1,000 Gil",
    "effect": "Deals ~1,600 non-elemental Shoot-type explosive damage to one enemy.",
    "sources": "Purchased From: Rocket Town (post-Highwind), Costa del Sol & Fort Condor · Drop from Attack Squad, Captain, Gun Carrier, or Submarine Crew.",
    "enemyIds": [
      "enemy-attack-squad",
      "enemy-captain",
      "enemy-gun-carrier",
      "enemy-submarine-crew"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-8inch-cannon",
    "name": "8inch Cannon",
    "category": "consumable",
    "subCategory": "Missable Battle Item",
    "stats": "3,200 Base Damage (1 Enemy)",
    "cost": "Not sold (Steal / Drop Only)",
    "effect": "Deals massive ~3,200 non-elemental Shoot-type explosive damage to a single enemy (highest single-target battle-item damage in FFVII!).",
    "sources": "Guaranteed 100% Drop from Grosspanzer-Big (Disc 2 Midgar Raid); Drop (3.2%) from Cromwell; Steal (12.7%) from Attack Squad or Submarine Crew.",
    "enemyIds": [
      "enemy-grosspanzer-big",
      "enemy-cromwell",
      "enemy-attack-squad",
      "enemy-submarine-crew"
    ],
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE INVENTORY ITEM! All four enemy sources vanish permanently after the Disc 2 Midgar Raid (keep at least 1 copy for 100% item collection)."
  },
  {
    "id": "item-ts-bomb",
    "name": "T/S Bomb",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Casts Demi2 (1 Enemy)",
    "cost": "Not sold (Steal / Drop / Morph)",
    "effect": "Casts Gravity-elemental Demi2 on one enemy, cutting its current HP by 50% (if not Gravity-immune).",
    "sources": "Steal (50.8%), Drop (12.7%), or Morph from Flapbeat (Gold Saucer Area World Map).",
    "enemyIds": [
      "enemy-flapbeat"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-ink",
    "name": "Ink",
    "category": "consumable",
    "subCategory": "Battle Item",
    "stats": "Inflicts Darkness (1 Enemy)",
    "cost": "Not sold (Steal / Minigame)",
    "effect": "Blinds a single enemy with Darkness (halving its physical accuracy).",
    "sources": "Steal (12.7%) from Bad Rap (Sunken Gelnika); one-time prize from Gold Saucer Wonder Square Submarine minigame.",
    "enemyIds": [
      "enemy-bad-rap"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-dragon-fang",
    "name": "Dragon Fang",
    "category": "consumable",
    "subCategory": "Missable Battle Item",
    "stats": "2,400 Lightning Damage (All Enemies)",
    "cost": "Not sold (Finite Drop / Chest / Prize)",
    "effect": "Deals ~2,400 Lightning-elemental magic damage across all enemies.",
    "sources": "Dropped (100%) by Schizo (Left) in Gaea’s Cliff; one-time prize from Gold Saucer Wonder Square Submarine minigame (Torpedo Attack).",
    "enemyIds": [
      "enemy-schizo"
    ],
    "recovery": "conditional-missable",
    "cutoffNote": "FINITE QUANTITY ITEM! Only 2–3 copies exist per save file (Gaea’s Cliff + one-time Submarine minigame prize)—keep 1 copy unspent for a 100% inventory!"
  },
  {
    "id": "item-reagan-greens",
    "name": "Reagan Greens",
    "category": "consumable",
    "subCategory": "Chocobo Greens",
    "stats": "High Speed/Stamina + 8-Turn Distraction",
    "cost": "3,000 Gil",
    "effect": "Boosts Chocobo Speed & Stamina (second only to Sylkis Greens) and keeps wild Chocobos distracted for 8–9 rounds while cutting flee odds to 12.5%.",
    "sources": "Sold exclusively at the Chocobo Sage’s House on the Northern Continent (Disc 2–3).",
    "enemyIds": [
      "enemy-chocobo"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-curiel-greens",
    "name": "Curiel Greens",
    "category": "consumable",
    "subCategory": "Chocobo Greens",
    "stats": "Mid Speed/Stamina + 5-Turn Distraction",
    "cost": "1,000 Gil",
    "effect": "Moderately raises Chocobo Speed & Stamina and distracts wild Chocobos for 5–6 turns during capture.",
    "sources": "Sold at Chocobo Farm (Choco Billy).",
    "enemyIds": [
      "enemy-chocobo"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-pahsana-greens",
    "name": "Pahsana Greens",
    "category": "consumable",
    "subCategory": "Chocobo Greens",
    "stats": "Raises Intelligence + Cuts Flee to 20%",
    "cost": "800 Gil",
    "effect": "Raises Chocobo Intelligence and reduces wild Chocobo escape probability to 20%.",
    "sources": "Sold at Chocobo Farm (Choco Billy).",
    "enemyIds": [
      "enemy-chocobo"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-tantal-greens",
    "name": "Tantal Greens",
    "category": "consumable",
    "subCategory": "Chocobo Greens",
    "stats": "Balanced Boost + 3-Turn Distraction",
    "cost": "400 Gil",
    "effect": "Lightly raises Chocobo Speed, Stamina & Intelligence and keeps wild Chocobos occupied for 3–4 turns.",
    "sources": "Sold at Chocobo Farm (Choco Billy).",
    "enemyIds": [
      "enemy-chocobo"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-porov-nut",
    "name": "Porov Nut",
    "category": "consumable",
    "subCategory": "Chocobo Nut",
    "stats": "Standard Breeding Nut (Tier 2)",
    "cost": "2,000 Gil",
    "effect": "Shop-bought breeding nut: cannot hatch River, Mountain, or Gold Chocobos (use Carob and Zeio Nuts), though mating Blue + Green with Porov gives a 25% Black chance.",
    "sources": "Sold at the Chocobo Sage’s House (Disc 2–3).",
    "recovery": "revisitable"
  },
  {
    "id": "item-pram-nut",
    "name": "Pram Nut",
    "category": "consumable",
    "subCategory": "Chocobo Nut",
    "stats": "Standard Breeding Nut (Tier 3)",
    "cost": "1,500 Gil",
    "effect": "Shop-bought breeding nut for standard yellow Chocobos.",
    "sources": "Sold at the Chocobo Sage’s House (Disc 2–3).",
    "recovery": "revisitable"
  },
  {
    "id": "item-lasan-nut",
    "name": "Lasan Nut",
    "category": "consumable",
    "subCategory": "Chocobo Nut",
    "stats": "Standard Breeding Nut (Tier 4)",
    "cost": "600 Gil",
    "effect": "Basic breeding nut for standard yellow Chocobos.",
    "sources": "Sold at Chocobo Farm (Choco Billy, post-Highwind).",
    "recovery": "revisitable"
  },
  {
    "id": "item-saraha-nut",
    "name": "Saraha Nut",
    "category": "consumable",
    "subCategory": "Chocobo Nut",
    "stats": "Standard Breeding Nut (Tier 5)",
    "cost": "400 Gil",
    "effect": "Basic breeding nut for standard yellow Chocobos.",
    "sources": "Sold at Chocobo Farm (Choco Billy, post-Highwind).",
    "recovery": "revisitable"
  },
  {
    "id": "item-luchile-nut",
    "name": "Luchile Nut",
    "category": "consumable",
    "subCategory": "Chocobo Nut",
    "stats": "Standard Breeding Nut (Tier 6)",
    "cost": "200 Gil (or Nibel Wolf Steal/Drop)",
    "effect": "Basic breeding nut for standard yellow Chocobos; the sole non-Carob/Zeio nut obtainable from an enemy.",
    "sources": "Sold at Chocobo Farm (post-Highwind); Steal (12.7%) or Drop (12.7%) from Nibel Wolf (Nibel & Rocket Areas).",
    "enemyIds": [
      "enemy-nibel-wolf"
    ],
    "recovery": "revisitable"
  },
  {
    "id": "item-pepio-nut",
    "name": "Pepio Nut",
    "category": "consumable",
    "subCategory": "Chocobo Nut",
    "stats": "Entry Breeding Nut (Tier 7)",
    "cost": "100 Gil",
    "effect": "Cheapest shop-bought breeding nut for standard yellow Chocobos.",
    "sources": "Sold at Chocobo Farm (Choco Billy, post-Highwind).",
    "recovery": "revisitable"
  },
  {
    "id": "item-tissue",
    "name": "Tissue",
    "category": "consumable",
    "subCategory": "Battle Square Souvenir",
    "stats": "Novelty Consolation Prize (No Effect)",
    "cost": "Not sold (Battle Square Prize)",
    "effect": "Comedic consolation item (“This one’s a little tough…”) with no battle or field effect—collector’s inventory souvenir.",
    "sources": "Awarded at Gold Saucer Battle Square upon winning or losing regular bouts (also 1× in Gongaga/early rewards).",
    "recovery": "revisitable"
  },
  {
    "id": "item-1-35-soldier",
    "name": "1/35 Soldier",
    "category": "consumable",
    "subCategory": "Speed Square Souvenir",
    "stats": "Collector’s Figurine (No Effect)",
    "cost": "Not sold (Junon / Speed Square)",
    "effect": "Miniature Shinra armored soldier figurine (“12 in the set!”—though only 2 field pickups exist plus repeatable Speed Square prizes). Serves no gameplay purpose beyond 100% inventory collection.",
    "sources": "2× in Upper Junon apartments (Disc 1), plus repeatable Gold Saucer Speed Square prize (score 3,000+ pts).",
    "recovery": "revisitable"
  },
  {
    "id": "item-super-sweeper",
    "name": "Super Sweeper",
    "category": "consumable",
    "subCategory": "Speed Square Souvenir",
    "stats": "Collector’s Model (No Effect)",
    "cost": "Not sold (Speed Square Prize)",
    "effect": "Novelty model of a Shinra reactor Sweeper with no combat or quest function—pure Gold Saucer collector souvenir.",
    "sources": "Gold Saucer Speed Square repeatable prize (score 3,000+ pts).",
    "recovery": "revisitable"
  },
  {
    "id": "item-masamune-blade",
    "name": "Masamune Blade",
    "category": "consumable",
    "subCategory": "Speed Square Souvenir",
    "stats": "Replica Sword Souvenir (No Effect)",
    "cost": "Not sold (Speed Square Prize)",
    "effect": "Non-equippable replica souvenir (“A perfect copy of Sephiroth’s sword!”) with zero combat use—famous 1997 playground rumor bait.",
    "sources": "Gold Saucer Speed Square repeatable prize (score 3,000+ pts).",
    "recovery": "revisitable"
  },
  {
    "id": "item-combat-diary",
    "name": "Combat Diary",
    "category": "consumable",
    "subCategory": "Battle Square Souvenir",
    "stats": "Dio’s Special Battle Souvenir (No Effect)",
    "cost": "Not sold (Special Battle Prize)",
    "effect": "Record of Master Dio’s fiercest battles—pure Battle Square Special Battle souvenir item.",
    "sources": "Gold Saucer Battle Square Special Battle prize (after winning Final Attack Materia).",
    "recovery": "revisitable"
  },
  {
    "id": "item-autograph",
    "name": "Autograph",
    "category": "consumable",
    "subCategory": "Battle Square Souvenir",
    "stats": "Dio’s Special Battle Souvenir (No Effect)",
    "cost": "Not sold (Special Battle Prize)",
    "effect": "Master Dio’s personal autograph—pure Battle Square Special Battle collector’s souvenir.",
    "sources": "Gold Saucer Battle Square Special Battle prize.",
    "recovery": "revisitable"
  },
  {
    "id": "item-gambler",
    "name": "Gambler",
    "category": "consumable",
    "subCategory": "Battle Square Souvenir",
    "stats": "Dio’s Special Battle Souvenir (No Effect)",
    "cost": "Not sold (Special Battle Prize)",
    "effect": "Second volume of Dio’s memoirs (“The Gold Saucer years”)—pure Battle Square Special Battle souvenir.",
    "sources": "Gold Saucer Battle Square Special Battle prize.",
    "recovery": "revisitable"
  },
  {
    "id": "item-limit-omnislash",
    "name": "Omnislash (Limit Manual)",
    "category": "consumable",
    "subCategory": "Limit Break Manual",
    "stats": "Teaches Cloud Lv.4 Limit Break",
    "cost": "51,200 BP (Disc 1) / 32,000 BP (Disc 2–3)",
    "effect": "Teaches Cloud his 15-hit critical Lv.4 Limit Break once all 6 prior Limits are learned (required for The Slash to End All Slashes trophy on PS4/Xbox/Steam 2026!).",
    "sources": "Gold Saucer Battle Square prize exchange (51,200 BP pre-Highwind; drops to 32,000 BP post-Highwind).",
    "recovery": "revisitable",
    "checkId": "limit-omnislash"
  },
  {
    "id": "item-limit-catastrophe",
    "name": "Catastrophe (Limit Manual)",
    "category": "consumable",
    "subCategory": "Limit Break Manual",
    "stats": "Teaches Barret Lv.4 Limit Break",
    "cost": "Free (North Corel Gift)",
    "effect": "Teaches Barret his 10-hit non-elemental Lv.4 Limit Break once all 6 prior Limits are learned.",
    "sources": "Speak to the woman inside the westernmost hut in North Corel after the Disc 2 Corel Coal Train sequence (awarded even if the train crashed).",
    "recovery": "revisitable",
    "checkId": "limit-catastrophe"
  },
  {
    "id": "item-limit-final-heaven",
    "name": "Final Heaven (Limit Manual)",
    "category": "consumable",
    "subCategory": "Limit Break Manual",
    "stats": "Teaches Tifa Lv.4 Limit Break",
    "cost": "Free (Nibelheim Piano)",
    "effect": "Teaches Tifa her 7th Limit Slot Lv.4 finisher once all 6 prior Limits are learned.",
    "sources": "Bring Tifa to her house in Nibelheim after Cloud recovers on Disc 2 and play the Highwind theme on the piano (PS: X, □, △, L1+△, L1+□, X, □, △, L1+X, ○, X, □, X).",
    "recovery": "revisitable",
    "checkId": "limit-final-heaven"
  },
  {
    "id": "item-limit-great-gospel",
    "name": "Great Gospel (Limit Manual)",
    "category": "consumable",
    "subCategory": "Limit Break Manual",
    "stats": "Teaches Aeris Lv.4 Limit Break",
    "cost": "Trade Mythril (Weapon Seller)",
    "effect": "Teaches Aeris her full-HP/MP + Peerless Invincibility Lv.4 Limit Break (required for the permanently missable See the Light trophy!).",
    "sources": "Trade Mythril (from Sleeping Man east of Junon on matching ODD battle-count digits) to the Weapon Seller SE of Gold Saucer and open the SMALL upstairs chest (left).",
    "recovery": "permanent-missable",
    "cutoffNote": "PERMANENTLY MISSABLE TROPHY GATE! Must obtain AND teach to Aeris BEFORE completing Disc 1 Temple of the Ancients!",
    "checkId": "limit-great-gospel"
  },
  {
    "id": "item-limit-cosmo-memory",
    "name": "Cosmo Memory (Limit Manual)",
    "category": "consumable",
    "subCategory": "Limit Break Manual",
    "stats": "Teaches Red XIII Lv.4 Limit Break",
    "cost": "Lost Number Drop (Shinra Mansion)",
    "effect": "Teaches Red XIII his AoE non-elemental Lv.4 Limit Break once all 6 prior Limits are learned.",
    "sources": "100% Drop from optional boss Lost Number inside Nibelheim’s Shinra Mansion 2F safe (combo: R36, L10, R59, R97).",
    "enemyIds": [
      "enemy-lost-number"
    ],
    "recovery": "revisitable",
    "checkId": "limit-cosmo-memory"
  },
  {
    "id": "item-limit-all-creation",
    "name": "All Creation (Limit Manual)",
    "category": "consumable",
    "subCategory": "Limit Break Manual",
    "stats": "Teaches Yuffie Lv.4 Limit Break",
    "cost": "Godo Drop (Wutai Pagoda)",
    "effect": "Teaches Yuffie her massive AoE non-elemental Lv.4 Limit Break once all 6 prior Limits are learned.",
    "sources": "100% Drop from defeating Godo at the top of Wutai’s Five-Story Pagoda (delay until Disc 2 with all 4 Enemy Skill Materia to learn Trine #4!).",
    "enemyIds": [
      "enemy-godo"
    ],
    "recovery": "revisitable",
    "checkId": "limit-all-creation"
  },
  {
    "id": "item-limit-chaos",
    "name": "Chaos (Limit Manual)",
    "category": "consumable",
    "subCategory": "Limit Break Manual",
    "stats": "Teaches Vincent Lv.4 Limit Break",
    "cost": "Free (Lucrecia’s Crystal Cave)",
    "effect": "Teaches Vincent his ultimate demonic transformation Lv.4 Limit Break once Galian Beast, Death Gigas & Hellmasker are learned.",
    "sources": "Visit Lucrecia’s Cave (waterfall behind submarine/Green-Black-Gold Chocobo lake) with Vincent on Disc 2, fight ~10 battles, and return to receive Chaos + Death Penalty.",
    "recovery": "revisitable",
    "checkId": "limit-chaos"
  },
  {
    "id": "item-limit-highwind",
    "name": "Highwind (Limit Manual)",
    "category": "consumable",
    "subCategory": "Limit Break Manual",
    "stats": "Teaches Cid Lv.4 Limit Break",
    "cost": "Free (Sunken Gelnika Chest)",
    "effect": "Teaches Cid his 18-missile Lv.4 Limit Break (highest non-overflow total damage Limit in FFVII!) once all 6 prior Limits are learned.",
    "sources": "Treasure chest in the Sunken Gelnika Research Room (accessible via Shinra Submarine on Disc 2–3).",
    "recovery": "revisitable",
    "checkId": "limit-highwind"
  },
  {
    "id": "item-pharmacy-coupons",
    "name": "Pharmacy Coupons",
    "category": "key-item",
    "subCategory": "Wall Market Quest Key",
    "stats": "Trades for 1 Wall Market Medicine",
    "cost": "70 Gil (Wall Market Diner)",
    "effect": "Exchanged at the Wall Market Pharmacy for Digestive (optimal for Sexy Cologne!), Deodorant, or Disinfectant.",
    "sources": "Order any meal at the Wall Market Diner and answer “It was all right” (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence."
  },
  {
    "id": "item-cotton-dress",
    "name": "Cotton Dress",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Tier 1 Dress (Lowest Appeal)",
    "cost": "Free (Wall Market Tailor)",
    "effect": "Entry-tier disguise dress (mutually exclusive with Satin Dress & Silk Dress—choose “Soft” + “Shimmers” for Silk Dress instead to guarantee Consummate Cross-dresser!).",
    "sources": "Wall Market Tailor in the Bar (choose “Feels clean” + “Something dark”, Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Satin & Silk Dress)."
  },
  {
    "id": "item-satin-dress",
    "name": "Satin Dress",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Tier 2 Dress (Medium Appeal)",
    "cost": "Free (Wall Market Tailor)",
    "effect": "Mid-tier disguise dress (mutually exclusive with Cotton Dress & Silk Dress—choose Silk Dress for guaranteed Consummate Cross-dresser!).",
    "sources": "Wall Market Tailor in the Bar (choose one optimal + one non-optimal fabric option, Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Cotton & Silk Dress)."
  },
  {
    "id": "item-wig",
    "name": "Wig",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Tier 1 Wig (Lowest Appeal)",
    "cost": "Free (Squats Loss)",
    "effect": "Messy entry-tier wig awarded if Cloud loses the Wall Market Gym Squats match (win for Blonde Wig instead!).",
    "sources": "Lose to Big Bro in the Wall Market Gym Squats minigame (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Dyed & Blonde Wig)."
  },
  {
    "id": "item-dyed-wig",
    "name": "Dyed Wig",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Tier 2 Wig (Medium Appeal)",
    "cost": "Free (Squats Tie)",
    "effect": "Light-brown mid-tier wig awarded if Cloud ties Big Bro in the Wall Market Gym Squats match (win for Blonde Wig instead!).",
    "sources": "Tie Big Bro in the Wall Market Gym Squats minigame (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Wig & Blonde Wig)."
  },
  {
    "id": "item-glass-tiara",
    "name": "Glass Tiara",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Tier 1 Tiara (Lowest Appeal)",
    "cost": "50 Gil (Inn Vending Machine)",
    "effect": "Entry-tier tiara earned from the 50 Gil Wall Market Inn vending-machine item (buy the 200 Gil item for Diamond Tiara instead!).",
    "sources": "Wall Market Materia Shop errand → buy the 50 Gil Inn vending-machine item (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Ruby & Diamond Tiara)."
  },
  {
    "id": "item-ruby-tiara",
    "name": "Ruby Tiara",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Tier 2 Tiara (Medium Appeal)",
    "cost": "100 Gil (Inn Vending Machine)",
    "effect": "Mid-tier tiara earned from the 100 Gil Wall Market Inn vending-machine item (buy the 200 Gil item for Diamond Tiara instead!).",
    "sources": "Wall Market Materia Shop errand → buy the 100 Gil Inn vending-machine item (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Glass & Diamond Tiara)."
  },
  {
    "id": "item-disinfectant",
    "name": "Disinfectant",
    "category": "key-item",
    "subCategory": "Wall Market Quest Key",
    "stats": "Trades for Cologne (Tier 1)",
    "cost": "Pharmacy Coupons",
    "effect": "Medicine traded to the woman in the Wall Market Bar restroom for standard Cologne (pick Digestive instead for Sexy Cologne!).",
    "sources": "Exchange Pharmacy Coupons at the Wall Market Pharmacy (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Deodorant & Digestive)."
  },
  {
    "id": "item-deodorant",
    "name": "Deodorant",
    "category": "key-item",
    "subCategory": "Wall Market Quest Key",
    "stats": "Trades for Flower Cologne (Tier 2)",
    "cost": "Pharmacy Coupons",
    "effect": "Medicine traded to the woman in the Wall Market Bar restroom for Flower Cologne (pick Digestive instead for Sexy Cologne!).",
    "sources": "Exchange Pharmacy Coupons at the Wall Market Pharmacy (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Disinfectant & Digestive)."
  },
  {
    "id": "item-digestive",
    "name": "Digestive",
    "category": "key-item",
    "subCategory": "Wall Market Quest Key",
    "stats": "Trades for Sexy Cologne (Optimal!)",
    "cost": "Pharmacy Coupons",
    "effect": "Optimal medicine to hand the woman in the Wall Market Bar restroom in exchange for Sexy Cologne (Consummate Cross-dresser route!).",
    "sources": "Exchange Pharmacy Coupons at the Wall Market Pharmacy (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Disinfectant & Deodorant)."
  },
  {
    "id": "item-cologne",
    "name": "Cologne",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Tier 1 Fragrance (Lowest Appeal)",
    "cost": "Trade Disinfectant",
    "effect": "Entry-tier perfume received for handing Disinfectant to the Bar restroom patron (trade Digestive for Sexy Cologne instead!).",
    "sources": "Give Disinfectant to the woman in the Wall Market Bar restroom (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Flower & Sexy Cologne)."
  },
  {
    "id": "item-flower-cologne",
    "name": "Flower Cologne",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Tier 2 Fragrance (Medium Appeal)",
    "cost": "Trade Deodorant",
    "effect": "Mid-tier floral perfume received for handing Deodorant to the Bar restroom patron (trade Digestive for Sexy Cologne instead!).",
    "sources": "Give Deodorant to the woman in the Wall Market Bar restroom (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Cologne & Sexy Cologne)."
  },
  {
    "id": "item-members-card",
    "name": "Member’s Card",
    "category": "key-item",
    "subCategory": "Wall Market Quest Key",
    "stats": "Grants Entry to Honey Bee Inn",
    "cost": "Free (Man near Honey Bee Inn)",
    "effect": "Allows Cloud to enter the Honey Bee Inn in Wall Market to obtain Bikini Briefs (Group Room) or Lingerie ($&%# Room) for the optimal disguise.",
    "sources": "Speak to the man standing near the entrance of the Honey Bee Inn in Wall Market (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence."
  },
  {
    "id": "item-lingerie",
    "name": "Lingerie",
    "category": "key-item",
    "subCategory": "Wall Market Disguise",
    "stats": "Optimal Cross-Dress Piece (5/5 Alt)",
    "cost": "Free (Honey Bee Inn)",
    "effect": "Perfumed undergarment equal in appeal score to Bikini Briefs—either completes the guaranteed 5-piece disguise for Consummate Cross-dresser!",
    "sources": "Enter the $&%# Room inside the Honey Bee Inn using Member’s Card (Disc 1).",
    "recovery": "permanent-missable",
    "cutoffNote": "Disc 1 Wall Market one-time sequence (mutually exclusive with Bikini Briefs)."
  },
  {
    "id": "item-shinra-keycard-66",
    "name": "Keycard 66",
    "category": "key-item",
    "subCategory": "Shinra HQ Keycard",
    "stats": "Unlocks Shinra HQ 66F",
    "cost": "Free (65F Midgar Model Puzzle)",
    "effect": "Grants access to Shinra HQ Floor 66 (boardroom vent eavesdropping scene → 67F).",
    "sources": "Insert all 5 Midgar Parts into the Shinra HQ 65F scale model to unlock the final chest (Disc 1).",
    "recovery": "automatic"
  },
  {
    "id": "item-shinra-keycard-68",
    "name": "Keycard 68",
    "category": "key-item",
    "subCategory": "Shinra HQ Keycard",
    "stats": "Unlocks Shinra HQ 68F–70F",
    "cost": "Free (68F Hojo’s Lab)",
    "effect": "Opens the upper doors of Shinra HQ Floors 68F–70F during the Disc 1 rescue escape.",
    "sources": "Received from Hojo’s assistant after defeating Sample:H0512 on Shinra HQ 68F (Disc 1).",
    "enemyIds": [
      "enemy-sample-h0512"
    ],
    "recovery": "automatic"
  },
  {
    "id": "item-shinra-a-coupon",
    "name": "A Coupon",
    "category": "key-item",
    "subCategory": "Shinra HQ 63F Coupon",
    "stats": "Exchanges for Star Pendant",
    "cost": "Free (Shinra HQ 63F Vent Puzzle)",
    "effect": "Exchanged at the Shinra HQ 63F console for an early Star Pendant (Poison immunity—great for Sample:H0512!).",
    "sources": "Ventilation-duct puzzle room inside Shinra HQ Floor 63 (Disc 1 one-time puzzle).",
    "recovery": "permanent-missable",
    "cutoffNote": "Shinra HQ 63F coupon puzzle is only playable during the Disc 1 Shinra HQ Raid."
  },
  {
    "id": "item-shinra-b-coupon",
    "name": "B Coupon",
    "category": "key-item",
    "subCategory": "Shinra HQ 63F Coupon",
    "stats": "Exchanges for Four Slots Armor",
    "cost": "Free (Shinra HQ 63F Vent Puzzle)",
    "effect": "Exchanged at the Shinra HQ 63F console for Four Slots (early 4-slot armor; also sold in Costa del Sol before completing Whirlwind Maze).",
    "sources": "Ventilation-duct puzzle room inside Shinra HQ Floor 63 (Disc 1 one-time puzzle).",
    "recovery": "permanent-missable",
    "cutoffNote": "Shinra HQ 63F coupon puzzle is only playable during the Disc 1 Shinra HQ Raid."
  },
  {
    "id": "item-shinra-c-coupon",
    "name": "C Coupon",
    "category": "key-item",
    "subCategory": "Shinra HQ 63F Coupon",
    "stats": "Exchanges for All Materia",
    "cost": "Free (Shinra HQ 63F Vent Puzzle)",
    "effect": "Exchanged at the Shinra HQ 63F console for an extra All Materia (early 1.4M Gil investment once mastered!).",
    "sources": "Ventilation-duct puzzle room inside Shinra HQ Floor 63 (Disc 1 one-time puzzle).",
    "recovery": "permanent-missable",
    "cutoffNote": "Shinra HQ 63F coupon puzzle is only playable during the Disc 1 Shinra HQ Raid."
  },
  {
    "id": "item-gold-ticket",
    "name": "Gold Ticket",
    "category": "key-item",
    "subCategory": "Gold Saucer Pass",
    "stats": "Permanent Free Gold Saucer Entry",
    "cost": "30,000 Gil",
    "effect": "Grants unlimited lifetime admission to the Gold Saucer (pays for itself after 10 visits vs. 3,000 Gil single passes—essential for Chocobo Racing & Battle Square!).",
    "sources": "Purchased at the Gold Saucer Welcome Square entrance ticket booth (30,000 Gil).",
    "recovery": "revisitable"
  },
  {
    "id": "item-black-materia",
    "name": "Black Materia",
    "category": "key-item",
    "subCategory": "Story Key Item",
    "stats": "Ancient Meteor-Summoning Artifact",
    "cost": "Story Item (Temple of the Ancients)",
    "effect": "The miniaturized heart of the Temple of the Ancients—central story Key Item driving the Disc 1–2 climax.",
    "sources": "Obtained inside the Temple of the Ancients after defeating Demons Gate (Disc 1).",
    "enemyIds": [
      "enemy-demons-gate"
    ],
    "recovery": "automatic"
  }
];

export const ITEM_ID_MAP: Map<string, ItemEncyclopediaEntry> = new Map(
  ITEMS_ENCYCLOPEDIA.map((entry) => [entry.id, entry]),
);

let searchRegistered = false;

export type ExtraSearchRegistrar = (
  docs: readonly SearchDocument[],
  spoilerKeywordsMap?: Readonly<Record<string, string>>,
) => void;

export function registerItemSearchDocuments(
  registerFn: ExtraSearchRegistrar,
): void {
  if (searchRegistered) return;
  searchRegistered = true;

  const docs: SearchDocument[] = [];
  for (const item of ITEMS_ENCYCLOPEDIA) {
    const docId = `search-item-${item.id}`;
    docs.push({
      id: docId,
      kind: 'item',
      view: 'sidequests',
      title: item.name,
      ...(item.spoilerName ? { spoilerTitle: item.spoilerName } : {}),
      subtitle: `${item.subCategory} · ${item.stats} · ${item.cost}`,
      badge:
        item.recovery === 'permanent-missable'
          ? 'Missable'
          : item.checkId?.startsWith('uwpn-')
            ? 'Ultimate'
            : item.category === 'key-item'
              ? 'Key Item'
              : item.category.charAt(0).toUpperCase() + item.category.slice(1),
      targetId: item.id,
      subTab: 'items',
      keywords: [
        item.name,
        item.category,
        item.subCategory,
        item.stats,
        item.cost,
        item.effect,
        item.sources,
        item.cutoffNote ?? '',
        ...(item.enemyIds ?? []),
      ]
        .filter(Boolean)
        .join(' '),
    });
  }

  registerFn(docs);
}
