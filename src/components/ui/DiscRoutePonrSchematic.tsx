import type { KeyboardEvent } from 'react';
import { evaluateGate } from '../../data/progressIds';
import { WALKTHROUGH_STEPS } from '../../data/walkthrough';
import type { DiscEra, PlaystyleMode } from '../../types/guide';

export interface DiscRoutePonrSchematicProps {
  checked: Readonly<Record<string, boolean>>;
  playstyle: PlaystyleMode;
  spoilerSafe: boolean;
  onJumpToStep: (stepId: string) => void;
}

interface PonrCardMeta {
  stepId: string;
  discLabel: string;
  safeTitle: string;
  spoilerTitle?: string;
  safeReminder: string;
}

const PONR_CARD_META: readonly PonrCardMeta[] = [
  {
    stepId: 'step-04',
    discLabel: 'D1',
    safeTitle: 'Midgar Slums & Pillar',
    safeReminder: 'Iron Bangle · Steal · Choco/Mog',
  },
  {
    stepId: 'step-05',
    discLabel: 'D1',
    safeTitle: 'Shinra HQ Disc 1 Raid',
    safeReminder: 'Flyer #2 · E.Skill #1 · Coupons',
  },
  {
    stepId: 'step-08',
    discLabel: 'D1',
    safeTitle: 'Junon & Cargo Ship',
    safeReminder: 'Ifrit · All · Shinra Beta Steal',
  },
  {
    stepId: 'step-09',
    discLabel: 'D1',
    safeTitle: 'Corel Prison Lounge',
    safeReminder: 'Ramuh Summon (1-Time Room!)',
  },
  {
    stepId: 'step-13',
    discLabel: 'D1',
    safeTitle: 'Gold Saucer 2nd Visit',
    safeReminder: 'Barret Date · Great Gospel',
  },
  {
    stepId: 'step-14',
    discLabel: 'D1',
    safeTitle: 'Temple of the Ancients',
    safeReminder: 'Princess Guard · Bahamut · Morph',
  },
  {
    stepId: 'step-17',
    discLabel: 'D2',
    safeTitle: "Gaea's Cliff Interior",
    safeReminder: 'Javelin · Magic & Bad Breath',
  },
  {
    stepId: 'step-18',
    discLabel: 'D2',
    safeTitle: 'Whirlwind Maze',
    safeReminder: 'Neo Bahamut · MP Turbo · Gigas',
  },
  {
    stepId: 'step-19',
    discLabel: 'D2',
    safeTitle: 'Mideel 1st Visit',
    safeReminder: 'Tifa Piano · Curse Ring #1 & #2',
  },
  {
    stepId: 'step-22',
    discLabel: 'D2',
    safeTitle: 'Wutai, Gelnika & Huge',
    safeReminder: '4 Huge Materia · Flyer #6 · Turks',
  },
  {
    stepId: 'step-23',
    discLabel: 'D2',
    safeTitle: 'Midgar Raid (Disc 2)',
    safeReminder: 'Missing Score · HP Shout · W-Item',
  },
  {
    stepId: 'step-25',
    discLabel: 'D3',
    safeTitle: 'Northern Cave Core',
    spoilerTitle: 'Crater Core · Sephiroth',
    safeReminder: "Pandora's Box (1st Kill!) · Mystile",
  },
];

const DISC_BANDS: readonly {
  disc: DiscEra;
  title: string;
  range: string;
  ponrCount: number;
  x: number;
}[] = [
  {
    disc: 'disc-1',
    title: 'DISC 1 · MIDGAR TO CAPITAL',
    range: 'Stops 01–15',
    ponrCount: 6,
    x: 18,
  },
  {
    disc: 'disc-2',
    title: 'DISC 2 · HUGE MATERIA & RAID',
    range: 'Stops 16–23',
    ponrCount: 5,
    x: 340,
  },
  {
    disc: 'disc-3',
    title: 'DISC 3 · CRATER & WEAPONS',
    range: 'Stops 24–26',
    ponrCount: 1,
    x: 662,
  },
];

const STEP_BY_ID = new Map(WALKTHROUGH_STEPS.map((s) => [s.id, s]));

function handleSvgKeyDown(e: KeyboardEvent<SVGGElement>, action: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    action();
  }
}

export function DiscRoutePonrSchematic({
  checked,
  playstyle,
  spoilerSafe,
  onJumpToStep,
}: DiscRoutePonrSchematicProps) {
  const cardRows = PONR_CARD_META.map((meta) => {
    const step = STEP_BY_ID.get(meta.stepId);
    const evalRes = evaluateGate(step?.gate, checked, playstyle);
    const title = !spoilerSafe && meta.spoilerTitle ? meta.spoilerTitle : meta.safeTitle;
    const reminder = meta.safeReminder;
    return {
      ...meta,
      order: step?.order ?? 0,
      title,
      reminder,
      remaining: evalRes.remainingIds.length,
      cleared: evalRes.completedIds.length,
      total: evalRes.totalScoped,
      isSafe: evalRes.isSafe,
    };
  });

  const clearedGates = cardRows.filter((c) => c.isSafe).length;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 980 430"
        className="h-auto w-full min-w-[680px] select-none"
        role="group"
        aria-label={`Final Fantasy VII Disc 1 to Disc 3 chronological route and 12 Permanent PONR cutoffs schematic. ${clearedGates} of 12 gates cleared.`}
      >
        {/* Outer Schematic Plate */}
        <rect x="4" y="4" width="972" height="422" rx="10" strokeWidth="2" className="svg-bg" />

        {/* Top Header Plate */}
        <rect x="18" y="16" width="944" height="40" rx="6" strokeWidth="1.5" className="svg-bg-inner" />
        <text x="32" y="41" fontSize="15.5" className="svg-title">
          DISC 1 → DISC 2 → DISC 3 ROUTE &amp; 12 PERMANENT PONR CUTOFFS
        </text>
        <rect
          x="764"
          y="24"
          width="184"
          height="24"
          rx="12"
          strokeWidth="1.2"
          className={clearedGates === 12 ? 'svg-mako-badge' : 'svg-ponr-badge'}
        />
        <text
          x="856"
          y="40"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          className={
            clearedGates === 12
              ? 'fill-white dark:fill-slate-950'
              : 'fill-white'
          }
        >
          {clearedGates === 12 ? 'ALL 12/12 GATES CLEAR' : `${clearedGates}/12 PONR GATES CLEAR`}
        </text>

        {/* Disc Era Route Connector Lines */}
        <line x1="318" y1="95" x2="340" y2="95" strokeWidth="2.5" className="svg-route-line" />
        <polygon points="334,90 340,95 334,100" className="fill-blue-950 dark:fill-blue-300" />
        <line x1="640" y1="95" x2="662" y2="95" strokeWidth="2.5" className="svg-route-line" />
        <polygon points="656,90 662,95 656,100" className="fill-blue-950 dark:fill-blue-300" />

        {/* 3 Clickable Disc Era Bands */}
        {DISC_BANDS.map((band) => {
          const discSteps = WALKTHROUGH_STEPS.filter((s) => s.disc === band.disc);
          const doneCount = discSteps.filter((s) => checked[s.checkId] === true).length;
          const nextStep = discSteps.find((s) => !checked[s.checkId]) ?? discSteps[0];
          const allDone = doneCount === discSteps.length;
          const jumpId = nextStep?.id;

          return (
            <g
              key={band.disc}
              role="button"
              tabIndex={0}
              aria-label={`Jump to ${band.title} (${doneCount} of ${discSteps.length} stops cleared)`}
              onClick={() => {
                if (jumpId) onJumpToStep(jumpId);
              }}
              onKeyDown={(e) =>
                handleSvgKeyDown(e, () => {
                  if (jumpId) onJumpToStep(jumpId);
                })
              }
              className="cursor-pointer"
            >
              <rect
                x={band.x}
                y="66"
                width="300"
                height="58"
                rx="7"
                strokeWidth="1.6"
                className={allDone ? 'svg-card-done' : 'svg-card'}
              />
              <text x={band.x + 14} y="88" fontSize="12.5" className="svg-title">
                {band.title}
              </text>
              <text x={band.x + 14} y="109" fontSize="11" className="svg-sublabel">
                {band.range} · {band.ponrCount} PONR {band.ponrCount === 1 ? 'Gate' : 'Gates'}
              </text>
              <text
                x={band.x + 286}
                y="109"
                textAnchor="end"
                fontSize="11.5"
                className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]"
              >
                {doneCount}/{discSteps.length}
              </text>
            </g>
          );
        })}

        {/* 12 Permanent PONR Cutoff Cards (4 Columns × 3 Rows) */}
        {cardRows.map((card, idx) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          const x = 18 + col * 239;
          const y = 136 + row * 94;

          return (
            <g
              key={card.stepId}
              role="button"
              tabIndex={0}
              aria-label={`Jump to Stop ${card.order} ${card.title}: ${card.isSafe ? 'Gate clear' : `${card.remaining} required checks remaining`}`}
              onClick={() => onJumpToStep(card.stepId)}
              onKeyDown={(e) => handleSvgKeyDown(e, () => onJumpToStep(card.stepId))}
              className="cursor-pointer"
            >
              <rect
                x={x}
                y={y}
                width="226"
                height="82"
                rx="7"
                strokeWidth="1.6"
                className={card.isSafe ? 'svg-card-done' : 'svg-card-ponr'}
              />
              {/* Top Row: Stop + Disc Tag & Status Pill */}
              <text
                x={x + 12}
                y={y + 22}
                fontSize="10.5"
                className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]"
              >
                STOP {String(card.order).padStart(2, '0')} · {card.discLabel}
              </text>
              <rect
                x={x + 148}
                y={y + 8}
                width="68"
                height="19"
                rx="9.5"
                strokeWidth="1"
                className={card.isSafe ? 'svg-mako-badge' : 'svg-ponr-badge'}
              />
              <text
                x={x + 182}
                y={y + 21}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                className={
                  card.isSafe ? 'fill-white dark:fill-slate-950' : 'fill-white'
                }
              >
                {card.isSafe ? 'CLEAR' : `${card.remaining} LEFT`}
              </text>

              {/* Middle Row: Concise Cutoff Title */}
              <text x={x + 12} y={y + 45} fontSize="13" className="svg-title">
                {card.title}
              </text>

              {/* Bottom Row: Key Missable Reminder */}
              <text x={x + 12} y={y + 66} fontSize="9.8" className="svg-sublabel">
                {card.reminder}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
