import { cn } from "@/lib/utils";

interface SteelNailVisualProps {
  className?: string;
  size?: "hero" | "card";
}

/**
 * Studio-lit metallic SVG representation of an industrial MS wire nail.
 * Serves as the high-craft placeholder visual until final 3D/photo assets are attached.
 */
export function SteelNailVisual({
  className,
  size = "hero",
}: SteelNailVisualProps) {
  const isHero = size === "hero";

  return (
    <div
      className={cn(
        "relative flex items-center justify-center select-none",
        className
      )}
      aria-hidden="true"
    >
      {/* Subtle Industrial Ember Rim Glow */}
      <div
        className={cn(
          "pointer-events-none absolute rounded-full blur-3xl",
          isHero
            ? "h-72 w-72 bg-accent/18 sm:h-96 sm:w-96"
            : "h-40 w-40 bg-accent/15"
        )}
      />

      <svg
        viewBox="0 0 260 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "relative drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]",
          isHero ? "h-[340px] w-auto sm:h-[430px] lg:h-[500px]" : "h-56 w-auto"
        )}
      >
        <defs>
          {/* Metallic Shaft Gradient */}
          <linearGradient
            id={`nailShaft-${size}`}
            x1="106"
            y1="72"
            x2="154"
            y2="72"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#3B414D" />
            <stop offset="18%" stopColor="#AEB6C4" />
            <stop offset="38%" stopColor="#F1F4F8" />
            <stop offset="62%" stopColor="#7C8594" />
            <stop offset="86%" stopColor="#262A33" />
            <stop offset="100%" stopColor="#E85D24" stopOpacity="0.85" />
          </linearGradient>

          {/* Nail Head Top Gradient */}
          <linearGradient
            id={`nailHead-${size}`}
            x1="68"
            y1="36"
            x2="192"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#454C59" />
            <stop offset="32%" stopColor="#E6EAF0" />
            <stop offset="68%" stopColor="#8891A0" />
            <stop offset="92%" stopColor="#2A2F38" />
            <stop offset="100%" stopColor="#E85D24" stopOpacity="0.8" />
          </linearGradient>

          {/* Under-Head Taper Gradient */}
          <linearGradient
            id={`nailNeck-${size}`}
            x1="82"
            y1="54"
            x2="178"
            y2="82"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2B303A" />
            <stop offset="35%" stopColor="#B8C0CE" />
            <stop offset="70%" stopColor="#4C5361" />
            <stop offset="100%" stopColor="#C95224" />
          </linearGradient>

          {/* Diamond Point Tip Gradient */}
          <linearGradient
            id={`nailTipLeft-${size}`}
            x1="108"
            y1="430"
            x2="130"
            y2="504"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#D7DDE6" />
            <stop offset="100%" stopColor="#6D7685" />
          </linearGradient>

          <linearGradient
            id={`nailTipRight-${size}`}
            x1="130"
            y1="430"
            x2="152"
            y2="504"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#5C6472" />
            <stop offset="75%" stopColor="#20242C" />
            <stop offset="100%" stopColor="#E85D24" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        {/* Subtle Architectural Measurement Crosshair */}
        <line
          x1="130"
          y1="8"
          x2="130"
          y2="514"
          stroke="rgba(216,222,233,0.12)"
          strokeDasharray="3 5"
        />

        {/* Flat Circular Nail Head (Top Rim & Bevel) */}
        <ellipse
          cx="130"
          cy="38"
          rx="62"
          ry="11"
          fill={`url(#nailHead-${size})`}
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />
        <path
          d="M68 38V50C68 56.5 95.8 61 130 61C164.2 61 192 56.5 192 50V38C192 44.5 164.2 49 130 49C95.8 49 68 44.5 68 38Z"
          fill={`url(#nailHead-${size})`}
        />

        {/* Countersunk Tapered Neck */}
        <path
          d="M84 56L108 82H152L176 56C162 59.5 146 61 130 61C114 61 98 59.5 84 56Z"
          fill={`url(#nailNeck-${size})`}
        />

        {/* Main Cylindrical Steel Shank */}
        <rect
          x="108"
          y="82"
          width="44"
          height="348"
          fill={`url(#nailShaft-${size})`}
        />

        {/* Gripper Ribs near Upper Shank */}
        <g stroke="rgba(11,13,16,0.55)" strokeWidth="2.2">
          <line x1="108" y1="98" x2="152" y2="98" />
          <line x1="108" y1="108" x2="152" y2="108" />
          <line x1="108" y1="118" x2="152" y2="118" />
          <line x1="108" y1="128" x2="152" y2="128" />
        </g>
        <g stroke="rgba(255,255,255,0.25)" strokeWidth="1">
          <line x1="112" y1="100" x2="142" y2="100" />
          <line x1="112" y1="110" x2="142" y2="110" />
          <line x1="112" y1="120" x2="142" y2="120" />
          <line x1="112" y1="130" x2="142" y2="130" />
        </g>

        {/* Specular Axial Highlight */}
        <rect
          x="120"
          y="82"
          width="5"
          height="348"
          fill="rgba(255,255,255,0.34)"
        />

        {/* Diamond Point Tip */}
        <polygon points="108,430 130,430 130,504" fill={`url(#nailTipLeft-${size})`} />
        <polygon points="130,430 152,430 130,504" fill={`url(#nailTipRight-${size})`} />
        <line
          x1="130"
          y1="430"
          x2="130"
          y2="504"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
