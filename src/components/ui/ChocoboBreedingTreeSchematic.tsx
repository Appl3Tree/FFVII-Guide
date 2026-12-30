import type { KeyboardEvent } from 'react';
import { CHOCOBO_BREED_STEPS } from '../../data/sidequestsAndShops';

export interface ChocoboBreedingTreeSchematicProps {
  checked: Readonly<Record<string, boolean>>;
  onSelectStep?: (stepId: string) => void;
}

function handleSvgKeyDown(e: KeyboardEvent<SVGGElement>, action: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    action();
  }
}

export function ChocoboBreedingTreeSchematic({
  checked,
  onSelectStep,
}: ChocoboBreedingTreeSchematicProps) {
  const stepsDone = CHOCOBO_BREED_STEPS.filter((s) => checked[s.checkId] === true).length;
  const s1 = checked['chocobo-step-1'] === true;
  const s2 = checked['chocobo-step-2'] === true;
  const s3 = checked['chocobo-step-3'] === true;
  const s4 = checked['chocobo-step-4'] === true;
  const s5 = checked['chocobo-step-5'] === true;
  const s6 = checked['chocobo-step-6'] === true;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 980 400"
        className="h-auto w-full min-w-[680px] select-none"
        role="group"
        aria-label={`Gold Chocobo breeding lineage tree schematic. ${stepsDone} of 6 breeding steps completed.`}
      >
        {/* Outer Plate */}
        <rect x="4" y="4" width="972" height="392" rx="10" strokeWidth="2" className="svg-bg" />

        {/* Header Bar */}
        <rect x="18" y="16" width="944" height="38" rx="6" strokeWidth="1.5" className="svg-bg-inner" />
        <text x="32" y="40" fontSize="14.5" className="svg-title">
          GOLD CHOCOBO BREEDING LINEAGE TREE &amp; MODERN HD RNG
        </text>
        <g
          role="button"
          tabIndex={0}
          aria-label={`Jump to Step 1: Rent 6 Stalls and Farm Nuts + Sylkis Greens (${s1 ? 'Completed' : 'Not yet completed'})`}
          onClick={() => onSelectStep?.('chocobo-step-1')}
          onKeyDown={(e) => handleSvgKeyDown(e, () => onSelectStep?.('chocobo-step-1'))}
          className="cursor-pointer"
        >
          <rect
            x="616"
            y="23"
            width="198"
            height="24"
            rx="12"
            strokeWidth="1.3"
            className={s1 ? 'svg-mako-badge' : 'svg-card'}
          />
          <text
            x="715"
            y="39"
            textAnchor="middle"
            fontSize="10.2"
            fontWeight="700"
            className={s1 ? 'fill-white dark:fill-slate-950' : 'svg-label'}
          >
            {s1 ? 'STEP 1: BARN & NUTS ✓' : 'STEP 1: 6 STALLS & NUTS'}
          </text>
        </g>
        <rect
          x="824"
          y="23"
          width="126"
          height="24"
          rx="12"
          strokeWidth="1.2"
          className="svg-mako-badge"
        />
        <text
          x="887"
          y="39"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          className="fill-white dark:fill-slate-950"
        >
          {stepsDone} / 6 STEPS DONE
        </text>

        {/* Tier Connectors */}
        {/* Tier 1 -> Tier 2 (clean fork at x=244 before card rounded corners at x=254) */}
        <path
          d="M224 111 H236 V213 H224 M236 162 H244 M244 111 H254 M244 111 V213 H254"
          strokeWidth="2.2"
          className="svg-route-line"
        />
        {/* Tier 2 -> Tier 3 (Black) */}
        <path
          d="M464 111 H479 V213 H464 M479 116 H494"
          strokeWidth="2.2"
          className="svg-route-branch"
        />
        {/* Tier 3 (Black + Wonderful) -> Tier 4 (Gold) */}
        <path
          d="M708 116 H723 V218 H708 M723 168 H738"
          strokeWidth="2.4"
          className="svg-route-branch"
        />

        {/* TIER 1 (Step 2): Good + Great Parents */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Jump to Step 2: Catch Good and Great Chocobo parents"
          onClick={() => onSelectStep?.('chocobo-step-2')}
          onKeyDown={(e) => handleSvgKeyDown(e, () => onSelectStep?.('chocobo-step-2'))}
          className="cursor-pointer"
        >
          <rect
            x="18"
            y="68"
            width="206"
            height="86"
            rx="8"
            strokeWidth="1.6"
            className={s2 ? 'svg-card-done' : 'svg-card'}
          />
          <text x="30" y="90" fontSize="13" className="svg-title">
            GOOD CHOCOBO
          </text>
          <text x="30" y="110" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
            Gold Saucer Tracks
          </text>
          <text x="30" y="130" fontSize="10.2" className="svg-sublabel">
            Escort: 2× Spencer ONLY
          </text>

          <rect
            x="18"
            y="170"
            width="206"
            height="86"
            rx="8"
            strokeWidth="1.6"
            className={s2 ? 'svg-card-done' : 'svg-card'}
          />
          <text x="30" y="192" fontSize="13" className="svg-title">
            GREAT CHOCOBO
          </text>
          <text x="30" y="212" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
            Mideel Area Tracks
          </text>
          <text x="30" y="232" fontSize="10.2" className="svg-sublabel">
            Escort: 1–2× Spiral ONLY
          </text>

          <rect x="18" y="268" width="206" height="30" rx="6" strokeWidth="1.2" className="svg-bg-inner" />
          <text x="121" y="287" textAnchor="middle" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
            + Carob Nut (×2) · Step 2
          </text>
        </g>

        {/* TIER 2 (Step 3): Blue (River) + Green (Mountain) */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Jump to Step 3: Breed Blue River and Green Mountain Chocobos"
          onClick={() => onSelectStep?.('chocobo-step-3')}
          onKeyDown={(e) => handleSvgKeyDown(e, () => onSelectStep?.('chocobo-step-3'))}
          className="cursor-pointer"
        >
          <rect
            x="254"
            y="68"
            width="210"
            height="86"
            rx="8"
            strokeWidth="1.6"
            className={s3 ? 'svg-card-done' : 'svg-card'}
          />
          <circle cx="272" cy="86" r="7" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="1.2" />
          <text x="286" y="90" fontSize="13" className="svg-title">
            BLUE (RIVER)
          </text>
          <text x="266" y="110" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
            Crosses Shallow Water
          </text>
          <text x="266" y="130" fontSize="10.2" className="svg-sublabel">
            Unlocks Quadra Magic Cave
          </text>

          <rect
            x="254"
            y="170"
            width="210"
            height="86"
            rx="8"
            strokeWidth="1.6"
            className={s3 ? 'svg-card-done' : 'svg-card'}
          />
          <circle cx="272" cy="188" r="7" fill="#047857" stroke="#a7f3d0" strokeWidth="1.2" />
          <text x="286" y="192" fontSize="13" className="svg-title">
            GREEN (MOUNTAIN)
          </text>
          <text x="266" y="212" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
            Climbs Steep Peaks
          </text>
          <text x="266" y="232" fontSize="10.2" className="svg-sublabel">
            Mime Cave + Ancient Forest
          </text>

          <rect x="254" y="268" width="210" height="30" rx="6" strokeWidth="1.2" className="svg-bg-inner" />
          <text x="359" y="287" textAnchor="middle" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
            + Carob Nut · Win ≥4 Races
          </text>
        </g>

        {/* TIER 3 (Steps 4 & 5): Black (SELECT BLACK FIRST!) + Wonderful */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Jump to Step 4: Breed Black Chocobo"
          onClick={() => onSelectStep?.('chocobo-step-4')}
          onKeyDown={(e) => handleSvgKeyDown(e, () => onSelectStep?.('chocobo-step-4'))}
          className="cursor-pointer"
        >
          <rect
            x="494"
            y="68"
            width="214"
            height="96"
            rx="8"
            strokeWidth="1.8"
            className={s4 ? 'svg-card-done' : 'svg-card-ponr'}
          />
          <circle cx="512" cy="86" r="7" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.3" />
          <text x="526" y="90" fontSize="13" className="svg-title">
            BLACK CHOCOBO
          </text>
          <rect
            x="506"
            y="100"
            width="154"
            height="20"
            rx="10"
            strokeWidth="1"
            className="svg-ponr-badge"
          />
          <text
            x="583"
            y="114"
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="700"
            className="fill-white"
          >
            SELECT BLACK FIRST!
          </text>
          <text x="506" y="142" fontSize="10.2" className="svg-sublabel">
            River + Mountain · HP↔MP Cave
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-label="Jump to Step 5: Catch Wonderful Chocobo in Icicle Area"
          onClick={() => onSelectStep?.('chocobo-step-5')}
          onKeyDown={(e) => handleSvgKeyDown(e, () => onSelectStep?.('chocobo-step-5'))}
          className="cursor-pointer"
        >
          <rect
            x="494"
            y="176"
            width="214"
            height="80"
            rx="8"
            strokeWidth="1.6"
            className={s5 ? 'svg-card-done' : 'svg-card'}
          />
          <text x="506" y="198" fontSize="13" className="svg-title">
            WONDERFUL CHOCOBO
          </text>
          <text x="506" y="218" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
            Icicle Area Snow Tracks
          </text>
          <text x="506" y="238" fontSize="10.2" className="svg-sublabel">
            Escort: 1–2× Jumping ONLY
          </text>

          <rect x="494" y="268" width="214" height="30" rx="6" strokeWidth="1.2" className="svg-bg-inner" />
          <text x="601" y="287" textAnchor="middle" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
            + Zeio Nut (Goblin Island)
          </text>
        </g>

        {/* TIER 4 (Step 6): GOLD CHOCOBO -> KNIGHTS OF THE ROUND */}
        <g
          role="button"
          tabIndex={0}
          aria-label="Jump to Step 6: Breed Gold Chocobo and claim Knights of the Round"
          onClick={() => onSelectStep?.('chocobo-step-6')}
          onKeyDown={(e) => handleSvgKeyDown(e, () => onSelectStep?.('chocobo-step-6'))}
          className="cursor-pointer"
        >
          <rect
            x="738"
            y="68"
            width="224"
            height="230"
            rx="9"
            strokeWidth="2"
            className={s6 ? 'svg-card-done' : 'svg-card'}
          />
          <rect x="752" y="82" width="144" height="24" rx="12" fill="#b45309" stroke="#fde68a" strokeWidth="1.2" />
          <text
            x="824"
            y="98"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            className="fill-white"
          >
            GOLD CHOCOBO
          </text>
          <text x="752" y="128" fontSize="12.5" className="svg-title">
            All-Terrain · Deep Ocean
          </text>
          <text x="752" y="148" fontSize="10.5" className="svg-sublabel">
            Parent Class A/S + ~20 Sylkis
          </text>
          <text x="752" y="167" fontSize="10.5" className="svg-sublabel">
            Win ≥12 combined races
          </text>

          <line x1="752" y1="184" x2="948" y2="184" strokeWidth="1.2" className="svg-accent-stroke" />

          <text x="752" y="206" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
            ROUND ISLAND (NE CORNER)
          </text>
          <text x="752" y="229" fontSize="13.5" className="svg-title">
            KNIGHTS OF THE ROUND
          </text>
          <text x="752" y="250" fontSize="10.2" className="svg-sublabel">
            13-Hit Ultimate Summon
          </text>
          <text x="752" y="271" fontSize="10.2" className="svg-sublabel">
            + Gold Chocobo Trophy!
          </text>
        </g>

        {/* Bottom Companion Plates: Modern HD Krakka Green RNG + Manual Stamina Secret */}
        <rect x="18" y="312" width="464" height="72" rx="8" strokeWidth="1.4" className="svg-bg-inner" />
        <text x="32" y="335" fontSize="12.5" className="svg-title">
          MODERN HD · KRAKKA GREEN RNG SHIFT
        </text>
        <text x="32" y="355" fontSize="10.5" className="svg-sublabel">
          Save OUTSIDE barn before moving/breeding. Wrong color or gender?
        </text>
        <text x="32" y="373" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
          Reload → feed 1 Krakka Green or re-enter barn → retry!
        </text>

        <rect x="498" y="312" width="464" height="72" rx="8" strokeWidth="1.4" className="svg-bg-inner" />
        <text x="512" y="335" fontSize="12.5" className="svg-title">
          CHOCOBO RACING STAMINA SECRET
        </text>
        <text x="512" y="355" fontSize="10.5" className="svg-sublabel">
          Switch controls to Manual before race start for free stamina!
        </text>
        <text x="512" y="373" fontSize="10.5" className="font-mono font-bold fill-[#065f46] dark:fill-[#6ee7b7]">
          Hold R1 + R2 (or all 4 shoulders) to refill stamina nonstop!
        </text>
      </svg>
    </div>
  );
}
