import React from "react";

const CENTER = 220;
const DEGREE_STEPS = Array.from({ length: 72 }, (_, idx) => idx * 5);
const CARDINALS: Array<{ label: string; deg: number }> = [
  { label: "N", deg: 0 },
  { label: "E", deg: 90 },
  { label: "S", deg: 180 },
  { label: "W", deg: 270 },
];
const INTERCARDINAL_DEGS = [0, 45, 90, 135, 180, 225, 270, 315];

function polar(radius: number, angleDeg: number): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: Math.round((CENTER + radius * Math.cos(rad)) * 100) / 100,
    y: Math.round((CENTER + radius * Math.sin(rad)) * 100) / 100,
  };
}

export function CompassWatermark({
  className = "h-[340px] w-[340px] sm:h-[440px] sm:w-[440px] opacity-[0.14]",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 440 440"
        fill="none"
        className="compass-watermark-rotate h-full w-full text-[#C8A25A]"
      >
        {/* Outer & inner architectural rings */}
        <circle cx={CENTER} cy={CENTER} r={208} stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
        <circle cx={CENTER} cy={CENTER} r={192} stroke="currentColor" strokeWidth="1.2" />
        <circle cx={CENTER} cy={CENTER} r={156} stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.7" />
        <circle cx={CENTER} cy={CENTER} r={108} stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" strokeOpacity="0.65" />
        <circle cx={CENTER} cy={CENTER} r={52} stroke="currentColor" strokeWidth="1" strokeOpacity="0.8" />
        <circle cx={CENTER} cy={CENTER} r={6} fill="currentColor" fillOpacity="0.7" />

        {/* 72 degree ticks (5° minor, 15° medium, 45° major) */}
        {DEGREE_STEPS.map((deg) => {
          const isMajor = deg % 45 === 0;
          const isMedium = deg % 15 === 0;
          const innerR = isMajor ? 174 : isMedium ? 180 : 185;
          const p1 = polar(innerR, deg);
          const p2 = polar(192, deg);
          return (
            <line
              key={deg}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="currentColor"
              strokeWidth={isMajor ? "1.6" : isMedium ? "1.1" : "0.75"}
              strokeOpacity={isMajor ? "0.95" : isMedium ? "0.75" : "0.5"}
            />
          );
        })}

        {/* 8-direction radial hairlines */}
        {INTERCARDINAL_DEGS.map((deg) => {
          const inner = polar(52, deg);
          const outer = polar(156, deg);
          return (
            <line
              key={`ray-${deg}`}
              x1={inner.x}
              y1={inner.y}
              x2={outer.x}
              y2={outer.y}
              stroke="currentColor"
              strokeWidth={deg % 90 === 0 ? "1.1" : "0.7"}
              strokeOpacity={deg % 90 === 0 ? "0.75" : "0.45"}
            />
          );
        })}

        {/* Sacred Vastu square & rotated Paramasayika diamond */}
        <rect
          x={CENTER - 76}
          y={CENTER - 76}
          width={152}
          height={152}
          stroke="currentColor"
          strokeWidth="0.85"
          strokeOpacity="0.55"
        />
        <polygon
          points={`${CENTER},${CENTER - 108} ${CENTER + 108},${CENTER} ${CENTER},${CENTER + 108} ${CENTER - 108},${CENTER}`}
          stroke="currentColor"
          strokeWidth="0.85"
          strokeOpacity="0.55"
        />

        {/* Cardinal N / E / S / W markers */}
        {CARDINALS.map((c) => {
          const pt = polar(166, c.deg);
          return (
            <text
              key={c.label}
              x={pt.x}
              y={pt.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="currentColor"
              fontSize="13"
              fontWeight="700"
              letterSpacing="0.08em"
            >
              {c.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
