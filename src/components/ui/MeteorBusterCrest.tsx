import { useId } from 'react';

export interface MeteorBusterCrestProps {
  className?: string;
}

/**
 * Bespoke 1997 Classic Meteor & Buster Sword Crest (inline SVG, strict CSP-clean).
 */
export function MeteorBusterCrest({ className = 'h-9 w-9' }: MeteorBusterCrestProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const meteorGlowId = `ff7-meteor-glow-${uid}`;
  const busterBladeId = `ff7-buster-blade-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={meteorGlowId} cx="38%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#a7f3d0" />
          <stop offset="48%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#064e3b" />
        </radialGradient>
        <linearGradient id={busterBladeId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>

      {/* Outer Shinra Navy Medallion */}
      <circle
        cx="32"
        cy="32"
        r="30"
        fill="#07133e"
        stroke="#34d399"
        strokeWidth="2.2"
      />
      <circle
        cx="32"
        cy="32"
        r="26"
        fill="none"
        stroke="#93c5fd"
        strokeOpacity="0.45"
        strokeWidth="1"
      />

      {/* Lifestream Meteor Tail Sweeping Right-to-Left */}
      <path
        d="M17 44 C26 42, 42 30, 56 12 C45 19, 34 23, 21 22 C33 17, 45 12, 54 7 C40 12, 26 15, 16 25 Z"
        fill="#34d399"
        fillOpacity="0.82"
      />
      <path
        d="M22 47 C32 43, 45 34, 57 18 C47 26, 38 32, 26 36 Z"
        fill="#a7f3d0"
        fillOpacity="0.55"
      />

      {/* Meteor Core */}
      <circle
        cx="25"
        cy="35"
        r="12"
        fill={`url(#${meteorGlowId})`}
        stroke="#ecfdf5"
        strokeWidth="1.2"
      />

      {/* Cloud's Buster Sword Crossing Diagonally */}
      <g transform="rotate(-42 32 32)">
        {/* Broad Steel Blade */}
        <path
          d="M27 7 L37 14 L37 42 L27 42 Z"
          fill={`url(#${busterBladeId})`}
          stroke="#0f172a"
          strokeWidth="1.3"
        />
        {/* Beveled Spine Highlight */}
        <line
          x1="34"
          y1="13"
          x2="34"
          y2="41"
          stroke="#f8fafc"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
        {/* Twin Linked Materia Slots */}
        <circle cx="31.5" cy="30" r="2.2" fill="#047857" stroke="#a7f3d0" strokeWidth="0.9" />
        <circle cx="31.5" cy="36.5" r="2.2" fill="#1d4ed8" stroke="#93c5fd" strokeWidth="0.9" />
        <line x1="31.5" y1="32.2" x2="31.5" y2="34.3" stroke="#e2e8f0" strokeWidth="1.1" />
        {/* Brass Crossguard & Wrapped Hilt */}
        <rect x="24.5" y="42" width="15" height="3.2" rx="1" fill="#d97706" stroke="#0f172a" strokeWidth="0.9" />
        <rect x="30" y="45.2" width="4" height="10.5" rx="1" fill="#7c2d12" stroke="#0f172a" strokeWidth="0.9" />
        <circle cx="32" cy="56.5" r="2" fill="#cbd5e1" stroke="#0f172a" strokeWidth="0.8" />
      </g>
    </svg>
  );
}
