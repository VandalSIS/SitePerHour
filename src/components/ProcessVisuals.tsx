"use client";

/** Custom step illustrations for Process sticky stage — light SVG, no images. */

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
        <radialGradient id="pv1g" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="hsl(199 89% 55%)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="hsl(217 91% 50%)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pv1s" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="hsl(199 89% 65%)" />
          <stop offset="100%" stopColor="hsl(217 91% 55%)" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="78" r="52" fill="url(#pv1g)" />
      {/* Target rings */}
      <circle cx="72" cy="70" r="36" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
      <circle cx="72" cy="70" r="24" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />
      <circle cx="72" cy="70" r="12" stroke="url(#pv1s)" strokeWidth="1.6" />
      <circle cx="72" cy="70" r="4" fill="url(#pv1s)" />
      {/* Crosshair */}
      <path d="M72 46v8M72 86v8M48 70h8M88 70h8" stroke="url(#pv1s)" strokeWidth="1.4" strokeLinecap="round" />
      {/* Magnifier */}
      <circle cx="108" cy="108" r="18" fill="rgba(15,23,42,0.75)" stroke="url(#pv1s)" strokeWidth="2" />
      <circle cx="108" cy="108" r="10" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
      <path d="M120 120l12 12" stroke="url(#pv1s)" strokeWidth="3" strokeLinecap="round" />
      {/* Floating nodes */}
      <circle cx="42" cy="48" r="3.5" fill="hsl(199 89% 60%)" opacity="0.9" />
      <circle cx="118" cy="52" r="2.5" fill="hsl(217 91% 65%)" opacity="0.7" />
      <circle cx="38" cy="98" r="2.5" fill="hsl(199 80% 55%)" opacity="0.6" />
      <path d="M45 50l22 14M116 54l-28 10" stroke="rgba(125,185,255,0.35)" strokeWidth="1" strokeDasharray="3 3" />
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
          <stop offset="0%" stopColor="hsl(263 70% 68%)" />
          <stop offset="100%" stopColor="hsl(280 65% 55%)" />
        </linearGradient>
        <linearGradient id="pv2card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.12)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
        </linearGradient>
      </defs>
      {/* Board */}
      <rect x="28" y="32" width="104" height="96" rx="14" fill="url(#pv2card)" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
      <rect x="28" y="32" width="104" height="22" rx="14" fill="rgba(139,92,246,0.18)" />
      <rect x="28" y="42" width="104" height="12" fill="rgba(139,92,246,0.18)" />
      <circle cx="42" cy="43" r="3" fill="#f87171" />
      <circle cx="52" cy="43" r="3" fill="#fbbf24" />
      <circle cx="62" cy="43" r="3" fill="#34d399" />
      {/* Timeline rail */}
      <path d="M52 70v48" stroke="rgba(255,255,255,0.12)" strokeWidth="2" strokeLinecap="round" />
      {/* Steps */}
      <circle cx="52" cy="70" r="5" fill="url(#pv2s)" />
      <rect x="66" y="64" width="48" height="10" rx="3" fill="rgba(255,255,255,0.14)" />
      <circle cx="52" cy="94" r="5" fill="url(#pv2s)" opacity="0.85" />
      <rect x="66" y="88" width="40" height="10" rx="3" fill="rgba(255,255,255,0.1)" />
      <circle cx="52" cy="118" r="5" stroke="url(#pv2s)" strokeWidth="1.5" fill="rgba(15,23,42,0.6)" />
      <rect x="66" y="112" width="34" height="10" rx="3" fill="rgba(255,255,255,0.07)" />
      {/* Price chip */}
      <rect x="98" y="100" width="40" height="22" rx="7" fill="rgba(139,92,246,0.25)" stroke="url(#pv2s)" strokeWidth="1" />
      <path d="M108 111h20M108 117h12" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeLinecap="round" />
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
          <stop offset="0%" stopColor="hsl(173 80% 50%)" />
          <stop offset="100%" stopColor="hsl(190 85% 45%)" />
        </linearGradient>
        <linearGradient id="pv3win" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
        </linearGradient>
      </defs>
      {/* Back layer */}
      <rect x="44" y="28" width="88" height="64" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" transform="rotate(6 88 60)" />
      {/* Main browser */}
      <rect x="26" y="40" width="100" height="78" rx="12" fill="url(#pv3win)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.3" />
      <rect x="26" y="40" width="100" height="18" rx="12" fill="rgba(34,211,238,0.12)" />
      <rect x="26" y="50" width="100" height="8" fill="rgba(34,211,238,0.12)" />
      <circle cx="38" cy="49" r="2.5" fill="#f87171" />
      <circle cx="47" cy="49" r="2.5" fill="#fbbf24" />
      <circle cx="56" cy="49" r="2.5" fill="#34d399" />
      <rect x="68" y="46" width="46" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
      {/* UI blocks */}
      <rect x="36" y="68" width="36" height="36" rx="6" fill="rgba(34,211,238,0.15)" stroke="url(#pv3s)" strokeWidth="1" />
      <rect x="80" y="68" width="34" height="10" rx="3" fill="rgba(255,255,255,0.14)" />
      <rect x="80" y="84" width="28" height="6" rx="2" fill="rgba(255,255,255,0.08)" />
      <rect x="80" y="94" width="22" height="6" rx="2" fill="rgba(255,255,255,0.06)" />
      {/* Code lines floating */}
      <path d="M40 78h20M40 86h14M40 94h18" stroke="url(#pv3s)" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      {/* Cursor */}
      <path d="M118 108l6 14 4-3 6 8 3-2-6-8 5-1z" fill="url(#pv3s)" opacity="0.9" />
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
        <linearGradient id="pv4s" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="hsl(38 95% 55%)" />
          <stop offset="100%" stopColor="hsl(24 95% 55%)" />
        </linearGradient>
        <linearGradient id="pv4chart" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="hsl(38 95% 55%)" stopOpacity="0" />
          <stop offset="100%" stopColor="hsl(38 95% 55%)" stopOpacity="0.35" />
        </linearGradient>
        <filter id="pv4glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Growth chart */}
      <path
        d="M28 118 L28 52 L132 52 L132 118 Z"
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="1"
      />
      <path
        d="M36 108 C52 104, 58 88, 72 82 C86 76, 94 70, 108 48 L108 118 L36 118 Z"
        fill="url(#pv4chart)"
      />
      <path
        d="M36 108 C52 104, 58 88, 72 82 C86 76, 94 70, 108 48"
        stroke="url(#pv4s)"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="108" cy="48" r="4" fill="url(#pv4s)" filter="url(#pv4glow)" />
      {/* Rocket */}
      <g transform="translate(96 28) rotate(28)" filter="url(#pv4glow)">
        <path
          d="M12 4 C16 12, 16 28, 12 40 C8 28, 8 12, 12 4 Z"
          fill="url(#pv4s)"
        />
        <circle cx="12" cy="18" r="3.5" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        <path d="M6 28 L2 36 L8 32 Z" fill="hsl(24 95% 50%)" />
        <path d="M18 28 L22 36 L16 32 Z" fill="hsl(24 95% 50%)" />
        <path d="M10 40 L12 50 L14 40" stroke="hsl(38 95% 65%)" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      </g>
      {/* Orbit dash */}
      <ellipse
        cx="80"
        cy="78"
        rx="54"
        ry="22"
        stroke="rgba(251,191,36,0.25)"
        strokeWidth="1"
        strokeDasharray="4 6"
        transform="rotate(-18 80 78)"
      />
    </svg>
  );
}

export const PROCESS_VISUALS = [
  ProcessVisualDiscover,
  ProcessVisualPlan,
  ProcessVisualBuild,
  ProcessVisualLaunch,
] as const;
