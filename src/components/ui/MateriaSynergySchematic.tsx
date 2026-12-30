import type { KeyboardEvent } from 'react';
import { MATERIA_CATALOG } from '../../data/materiaAndEnemySkills';
import type { MateriaColor } from '../../types/guide';

export type MateriaSchematicFilter = 'all' | MateriaColor | 'master';

export interface MateriaSynergySchematicProps {
  checked: Readonly<Record<string, boolean>>;
  activeFilter?: string;
  onSelectFilter?: (filter: MateriaSchematicFilter) => void;
}

const COLOR_NODES: readonly {
  color: MateriaColor;
  label: string;
  orbFill: string;
  darkBarFill: string;
  orbStroke: string;
  note: string;
  x: number;
}[] = [
  {
    color: 'magic',
    label: 'MAGIC',
    orbFill: '#047857',
    darkBarFill: '#34d399',
    orbStroke: '#a7f3d0',
    note: '21 → Master Magic',
    x: 18,
  },
  {
    color: 'support',
    label: 'SUPPORT',
    orbFill: '#1d4ed8',
    darkBarFill: '#60a5fa',
    orbStroke: '#93c5fd',
    note: 'Final Attack · Quadra',
    x: 209,
  },
  {
    color: 'command',
    label: 'COMMAND',
    orbFill: '#b45309',
    darkBarFill: '#fbbf24',
    orbStroke: '#fde68a',
    note: '7 → Master Command',
    x: 400,
  },
  {
    color: 'independent',
    label: 'INDEPENDENT',
    orbFill: '#6d28d9',
    darkBarFill: '#c084fc',
    orbStroke: '#e9d5ff',
    note: 'HP Plus · Underwater',
    x: 591,
  },
  {
    color: 'summon',
    label: 'SUMMON',
    orbFill: '#be123c',
    darkBarFill: '#fb7185',
    orbStroke: '#fecdd3',
    note: '16 → Master Summon',
    x: 782,
  },
];

const MASTER_NODES: readonly {
  id: string;
  title: string;
  hugeOrb: string;
  requirement: string;
  orbFill: string;
  x: number;
}[] = [
  {
    id: 'mat-master-magic',
    title: 'MASTER MAGIC',
    hugeOrb: 'Cosmo Huge Green Orb',
    requirement: '21 Mastered Magic Materia',
    orbFill: '#047857',
    x: 18,
  },
  {
    id: 'mat-master-command',
    title: 'MASTER COMMAND',
    hugeOrb: 'Cosmo Huge Yellow Orb',
    requirement: '7 Mastered Core Commands',
    orbFill: '#b45309',
    x: 257,
  },
  {
    id: 'mat-master-summon',
    title: 'MASTER SUMMON',
    hugeOrb: 'Cosmo Huge Red Orb',
    requirement: '16 Mastered Summons (KotR)',
    orbFill: '#be123c',
    x: 496,
  },
];

const SYNERGY_CARDS: readonly {
  title: string;
  subtitle: string;
  leftFill: string;
  rightFill: string;
  x: number;
}[] = [
  {
    title: 'Final Attack = Phoenix',
    subtitle: 'Auto-revives full party upon KO',
    leftFill: '#1d4ed8',
    rightFill: '#be123c',
    x: 18,
  },
  {
    title: 'Knights of Round = HP Absorb',
    subtitle: '13× 9,999 hits + instant full HP',
    leftFill: '#be123c',
    rightFill: '#1d4ed8',
    x: 337,
  },
  {
    title: 'Added Effect = Hades (Armor)',
    subtitle: 'Blocks Sleep/Confuse/Frog/Slow',
    leftFill: '#1d4ed8',
    rightFill: '#be123c',
    x: 656,
  },
];

function handleSvgKeyDown(e: KeyboardEvent<SVGGElement>, action: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    action();
  }
}

export function MateriaSynergySchematic({
  checked,
  activeFilter,
  onSelectFilter,
}: MateriaSynergySchematicProps) {
  const totalOwned = MATERIA_CATALOG.filter((m) => checked[m.checkId] === true).length;
  const allMastersOwned = MASTER_NODES.every((m) => checked[m.id] === true);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 980 410"
        className="h-auto w-full min-w-[680px] select-none"
        role="group"
        aria-label={`83 Materia 5-color matrix, 3 Master Materia synthesis paths, Emerald Weapon Earth Harp shortcut, and linked-slot synergies. ${totalOwned} of 83 owned.`}
      >
        {/* Outer Plate */}
        <rect x="4" y="4" width="972" height="402" rx="10" strokeWidth="2" className="svg-bg" />

        {/* Top Header */}
        <rect x="18" y="16" width="944" height="38" rx="6" strokeWidth="1.5" className="svg-bg-inner" />
        <text x="32" y="40" fontSize="14.5" className="svg-title">
          83 MATERIA 5-COLOR MATRIX · 3 MASTER PATHS · LINKED SYNERGIES
        </text>
        <g
          role="button"
          tabIndex={0}
          aria-pressed={activeFilter === 'all'}
          aria-label="Show all 83 Materia"
          onClick={() => onSelectFilter?.('all')}
          onKeyDown={(e) => handleSvgKeyDown(e, () => onSelectFilter?.('all'))}
          className="cursor-pointer"
        >
          <rect
            x="808"
            y="23"
            width="142"
            height="24"
            rx="12"
            strokeWidth="1.2"
            className="svg-mako-badge"
          />
          <text
            x="879"
            y="39"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            className="fill-white dark:fill-slate-950"
          >
            {totalOwned} / {MATERIA_CATALOG.length} OWNED
          </text>
        </g>

        {/* Row 1: 5 Authentic Materia Color Cards */}
        {COLOR_NODES.map((node) => {
          const items = MATERIA_CATALOG.filter((m) => m.color === node.color);
          const done = items.filter((m) => checked[m.checkId] === true).length;
          const fillW = items.length === 0 ? 0 : Math.round((done / items.length) * 156);
          const isSelected = activeFilter === node.color;

          return (
            <g
              key={node.color}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`Filter Materia catalog by ${node.label} (${done} of ${items.length} owned)`}
              onClick={() => onSelectFilter?.(node.color)}
              onKeyDown={(e) => handleSvgKeyDown(e, () => onSelectFilter?.(node.color))}
              className="cursor-pointer"
            >
              <rect
                x={node.x}
                y="66"
                width="180"
                height="104"
                rx="8"
                strokeWidth={isSelected ? '2.8' : '1.6'}
                className={done === items.length ? 'svg-card-done' : 'svg-card'}
              />
              {/* Glowing Materia Orb */}
              <circle
                cx={node.x + 28}
                cy="98"
                r="16"
                fill={node.orbFill}
                stroke={node.orbStroke}
                strokeWidth="1.6"
              />
              <circle cx={node.x + 23} cy="93" r="4.5" fill="#ffffff" fillOpacity="0.45" />

              <text x={node.x + 52} y="94" fontSize="13" className="svg-title">
                {node.label}
              </text>
              <text
                x={node.x + 52}
                y="111"
                fontSize="11.5"
                className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]"
              >
                {done} / {items.length}
              </text>

              {/* Pure SVG Progress Bar */}
              <rect
                x={node.x + 12}
                y="126"
                width="156"
                height="8"
                rx="4"
                className="fill-slate-400 dark:fill-slate-900"
              />
              {fillW > 0 && (
                <>
                  <rect
                    x={node.x + 12}
                    y="126"
                    width={fillW}
                    height="8"
                    rx="4"
                    fill={node.orbFill}
                    className="dark:hidden"
                  />
                  <rect
                    x={node.x + 12}
                    y="126"
                    width={fillW}
                    height="8"
                    rx="4"
                    fill={node.darkBarFill}
                    className="hidden dark:block"
                  />
                </>
              )}

              <text x={node.x + 12} y="155" fontSize="10.2" className="svg-sublabel">
                {node.note}
              </text>
            </g>
          );
        })}

        {/* Synthesis Connectors from Magic, Command & Summon to Master Row */}
        <line x1="108" y1="170" x2="108" y2="192" strokeWidth="2.2" className="svg-route-branch" />
        <line x1="490" y1="170" x2="490" y2="181" strokeWidth="2.2" className="svg-route-branch" />
        <line x1="490" y1="181" x2="370" y2="181" strokeWidth="2.2" className="svg-route-branch" />
        <line x1="370" y1="181" x2="370" y2="192" strokeWidth="2.2" className="svg-route-branch" />
        <line x1="872" y1="170" x2="872" y2="181" strokeWidth="2.2" className="svg-route-branch" />
        <line x1="872" y1="181" x2="609" y2="181" strokeWidth="2.2" className="svg-route-branch" />
        <line x1="609" y1="181" x2="609" y2="192" strokeWidth="2.2" className="svg-route-branch" />

        {/* Row 2: 3 Master Materia Cards */}
        {MASTER_NODES.map((m) => {
          const owned = checked[m.id] === true;
          const isSelected = activeFilter === 'master';
          return (
            <g
              key={m.id}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`Filter Materia catalog by Master Materia (${m.title}: ${owned ? 'Owned' : 'Not yet owned'})`}
              onClick={() => onSelectFilter?.('master')}
              onKeyDown={(e) => handleSvgKeyDown(e, () => onSelectFilter?.('master'))}
              className="cursor-pointer"
            >
              <rect
                x={m.x}
                y="192"
                width="226"
                height="112"
                rx="8"
                strokeWidth={isSelected ? '2.6' : '1.6'}
                className={owned ? 'svg-card-done' : 'svg-card'}
              />
              <circle cx={m.x + 24} cy="218" r="11" fill={m.orbFill} stroke="#ffffff" strokeWidth="1.2" />
              <text x={m.x + 42} y="222" fontSize="13" className="svg-title">
                {m.title}
              </text>
              <text
                x={m.x + 14}
                y="246"
                fontSize="10.5"
                className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]"
              >
                {m.hugeOrb}
              </text>
              <text x={m.x + 14} y="266" fontSize="10.5" className="svg-sublabel">
                {m.requirement}
              </text>
              <rect
                x={m.x + 14}
                y="277"
                width="84"
                height="19"
                rx="9.5"
                strokeWidth="1"
                className={owned ? 'svg-mako-badge' : 'svg-bg-inner'}
              />
              <text
                x={m.x + 56}
                y="290"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                className={
                  owned
                    ? 'fill-white dark:fill-slate-950'
                    : 'svg-label'
                }
              >
                {owned ? 'OWNED' : 'SYNTHESIS'}
              </text>
            </g>
          );
        })}

        {/* Row 2 Card 4: Emerald Weapon Earth Harp Shortcut */}
        <g
          role="button"
          tabIndex={0}
          aria-pressed={activeFilter === 'master'}
          aria-label={`Filter by Master Materia — Emerald Weapon Earth Harp Shortcut (${allMastersOwned ? 'All 3 Masters owned' : 'Revisitable endgame shortcut'})`}
          onClick={() => onSelectFilter?.('master')}
          onKeyDown={(e) => handleSvgKeyDown(e, () => onSelectFilter?.('master'))}
          className="cursor-pointer"
        >
          <rect
            x="735"
            y="192"
            width="227"
            height="112"
            rx="8"
            strokeWidth={activeFilter === 'master' ? '2.6' : '1.6'}
            className={allMastersOwned ? 'svg-card-done' : 'svg-card'}
          />
          <rect
            x="749"
            y="204"
            width="136"
            height="19"
            rx="9.5"
            strokeWidth="1"
            className={allMastersOwned ? 'svg-mako-badge' : 'svg-bg-inner'}
          />
          <text
            x="817"
            y="217"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            className={
              allMastersOwned ? 'fill-white dark:fill-slate-950' : 'svg-label'
            }
          >
            {allMastersOwned ? '3 MASTERS OWNED' : 'EARTH HARP SHORTCUT'}
          </text>
          <text x="749" y="242" fontSize="12.5" className="svg-title">
            Emerald Weapon (1M HP)
          </text>
          <text x="749" y="262" fontSize="10.2" className="svg-sublabel">
            Trade Earth Harp → Kalm Traveler
          </text>
          <text
            x="749"
            y="281"
            fontSize="10.2"
            className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]"
          >
            Grants ALL 3 Masters instantly!
          </text>
        </g>

        {/* Row 3: Top Linked-Slot Synergies Strip */}
        {SYNERGY_CARDS.map((syn) => (
          <g key={syn.title}>
            <rect
              x={syn.x}
              y="320"
              width="306"
              height="72"
              rx="8"
              strokeWidth="1.4"
              className="svg-bg-inner"
            />
            {/* Linked Materia Slot Glyph o═o */}
            <line
              x1={syn.x + 28}
              y1="356"
              x2={syn.x + 56}
              y2="356"
              strokeWidth="4"
              className="svg-route-line"
            />
            <circle cx={syn.x + 26} cy="356" r="10" fill={syn.leftFill} stroke="#ffffff" strokeWidth="1.3" />
            <circle cx={syn.x + 58} cy="356" r="10" fill={syn.rightFill} stroke="#ffffff" strokeWidth="1.3" />

            <text x={syn.x + 78} y="349" fontSize="12.5" className="svg-title">
              {syn.title}
            </text>
            <text x={syn.x + 78} y="369" fontSize="10.5" className="svg-sublabel">
              {syn.subtitle}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
