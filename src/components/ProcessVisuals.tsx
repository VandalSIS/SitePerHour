"use client";

/** Clear, bold step scenes — readable at a glance (not abstract micro-icons). */

type VisualProps = { className?: string };

export function ProcessVisualDiscover({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="pv1s" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      {/* Big target */}
      <circle cx="70" cy="72" r="44" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
      <circle cx="70" cy="72" r="30" stroke="rgba(125,211,252,0.35)" strokeWidth="2.5" />
      <circle cx="70" cy="72" r="16" stroke="url(#pv1s)" strokeWidth="3" />
      <circle cx="70" cy="72" r="6" fill="url(#pv1s)" />
      <path
        d="M70 40v10M70 94v10M38 72h10M92 72h10"
        stroke="url(#pv1s)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Large magnifier — unmistakable */}
      <circle
        cx="112"
        cy="112"
        r="26"
        fill="rgba(15,23,42,0.85)"
        stroke="url(#pv1s)"
        strokeWidth="4"
      />
      <circle cx="112" cy="112" r="14" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
      <path d="M130 130l18 18" stroke="url(#pv1s)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function ProcessVisualPlan({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="pv2s" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      {/* Checklist card */}
      <rect
        x="24"
        y="28"
        width="112"
        height="104"
        rx="16"
        fill="rgba(255,255,255,0.06)"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="2"
      />
      <text
        x="80"
        y="52"
        textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize="13"
        fontFamily="system-ui,sans-serif"
        fontWeight="700"
      >
        PLAN
      </text>
      {/* Rows with checkmarks */}
      <circle cx="44" cy="72" r="8" fill="url(#pv2s)" />
      <path d="M40 72l3 3 6-7" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="60" y="66" width="58" height="12" rx="4" fill="rgba(255,255,255,0.18)" />

      <circle cx="44" cy="98" r="8" fill="url(#pv2s)" />
      <path d="M40 98l3 3 6-7" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="60" y="92" width="48" height="12" rx="4" fill="rgba(255,255,255,0.14)" />

      <circle cx="44" cy="124" r="8" stroke="url(#pv2s)" strokeWidth="2.5" fill="rgba(15,23,42,0.5)" />
      <rect x="60" y="118" width="40" height="12" rx="4" fill="rgba(255,255,255,0.08)" />
    </svg>
  );
}

export function ProcessVisualBuild({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="pv3s" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </defs>
      {/* Browser window — obvious */}
      <rect
        x="18"
        y="36"
        width="124"
        height="96"
        rx="14"
        fill="rgba(255,255,255,0.06)"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="2"
      />
      <rect x="18" y="36" width="124" height="24" rx="14" fill="rgba(20,184,166,0.2)" />
      <rect x="18" y="48" width="124" height="12" fill="rgba(20,184,166,0.2)" />
      <circle cx="34" cy="48" r="4" fill="#f87171" />
      <circle cx="48" cy="48" r="4" fill="#fbbf24" />
      <circle cx="62" cy="48" r="4" fill="#34d399" />
      <rect x="78" y="43" width="50" height="10" rx="5" fill="rgba(255,255,255,0.12)" />
      {/* Layout blocks */}
      <rect
        x="32"
        y="72"
        width="48"
        height="44"
        rx="8"
        fill="rgba(45,212,191,0.2)"
        stroke="url(#pv3s)"
        strokeWidth="2"
      />
      <rect x="90" y="72" width="38" height="14" rx="4" fill="rgba(255,255,255,0.2)" />
      <rect x="90" y="94" width="32" height="10" rx="3" fill="rgba(255,255,255,0.12)" />
      <rect x="90" y="110" width="26" height="10" rx="3" fill="rgba(255,255,255,0.08)" />
      {/* </> badge */}
      <rect x="100" y="28" width="36" height="20" rx="6" fill="url(#pv3s)" />
      <text
        x="118"
        y="42"
        textAnchor="middle"
        fill="#0f172a"
        fontSize="11"
        fontFamily="ui-monospace,monospace"
        fontWeight="700"
      >
        {"</>"}
      </text>
    </svg>
  );
}

export function ProcessVisualLaunch({ className }: VisualProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="pv4s" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <linearGradient id="pv4bar" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>

      {/* Rising bars — “creștere” readable instantly */}
      <rect x="22" y="108" width="22" height="28" rx="5" fill="url(#pv4bar)" opacity="0.45" />
      <rect x="50" y="88" width="22" height="48" rx="5" fill="url(#pv4bar)" opacity="0.65" />
      <rect x="78" y="64" width="22" height="72" rx="5" fill="url(#pv4bar)" opacity="0.85" />
      <rect x="106" y="42" width="22" height="94" rx="5" fill="url(#pv4bar)" />

      {/* Big up arrow */}
      <path
        d="M128 36l14 18h-9v22h-10V54h-9l14-18z"
        fill="url(#pv4s)"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1"
      />

      {/* +% chip */}
      <rect
        x="24"
        y="28"
        width="52"
        height="28"
        rx="10"
        fill="rgba(15,23,42,0.75)"
        stroke="#fbbf24"
        strokeWidth="2"
      />
      <text
        x="50"
        y="47"
        textAnchor="middle"
        fill="#fbbf24"
        fontSize="16"
        fontFamily="system-ui,sans-serif"
        fontWeight="800"
      >
        +%
      </text>
    </svg>
  );
}

export const PROCESS_VISUALS = [
  ProcessVisualDiscover,
  ProcessVisualPlan,
  ProcessVisualBuild,
  ProcessVisualLaunch,
] as const;
