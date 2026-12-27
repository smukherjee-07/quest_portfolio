import React from 'react';

const FIREFLIES = [
  { left: '10%', top: '28%', delay: '0s', duration: '7.5s', size: 4 },
  { left: '26%', top: '52%', delay: '1.8s', duration: '9s', size: 3 },
  { left: '48%', top: '24%', delay: '3.2s', duration: '8.2s', size: 4 },
  { left: '67%', top: '46%', delay: '0.9s', duration: '10s', size: 3 },
  { left: '84%', top: '30%', delay: '2.4s', duration: '8.6s', size: 4 },
  { left: '92%', top: '62%', delay: '4.1s', duration: '9.4s', size: 3 },
];

/**
 * Subtle, non-interactive pixel-art forest backdrop for the hero section.
 * Uses CSS custom properties so it stays faint and adapts between light & dark themes.
 */
export function HeroForestBackdrop() {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      {/* Slow, faint fireflies */}
      <div className="hero-fireflies">
        {FIREFLIES.map((fly, idx) => (
          <span
            key={idx}
            className="hero-firefly"
            style={{
              left: fly.left,
              top: fly.top,
              width: `${fly.size}px`,
              height: `${fly.size}px`,
              animationDelay: fly.delay,
              animationDuration: fly.duration,
            }}
          />
        ))}
      </div>

      {/* Layered pixel-stepped hills and tree silhouettes along the bottom */}
      <svg
        className="hero-forest-svg"
        viewBox="0 0 1200 180"
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
      >
        {/* Distant hill layer */}
        <path
          fill="var(--hero-hill-far)"
          d="M0,180 L0,118 L80,118 L80,104 L180,104 L180,90 L300,90 L300,106 L420,106 L420,120 L560,120 L560,102 L680,102 L680,86 L820,86 L820,100 L960,100 L960,114 L1080,114 L1080,98 L1200,98 L1200,180 Z"
        />

        {/* Mid-ground hill layer */}
        <path
          fill="var(--hero-hill-mid)"
          d="M0,180 L0,136 L120,136 L120,122 L240,122 L240,134 L380,134 L380,118 L500,118 L500,132 L640,132 L640,140 L760,140 L760,120 L900,120 L900,130 L1040,130 L1040,118 L1200,118 L1200,180 Z"
        />

        {/* Pixel pine tree silhouettes (far/mid) */}
        <g fill="var(--hero-tree-far)">
          {/* Left cluster */}
          <rect x="44" y="88" width="8" height="8" />
          <rect x="36" y="96" width="24" height="8" />
          <rect x="28" y="104" width="40" height="10" />
          <rect x="22" y="114" width="52" height="10" />
          <rect x="44" y="124" width="8" height="14" />

          <rect x="196" y="76" width="8" height="8" />
          <rect x="188" y="84" width="24" height="8" />
          <rect x="180" y="92" width="40" height="10" />
          <rect x="174" y="102" width="52" height="10" />
          <rect x="196" y="112" width="8" height="16" />

          {/* Center-left distant pine */}
          <rect x="412" y="96" width="6" height="6" />
          <rect x="406" y="102" width="18" height="6" />
          <rect x="400" y="108" width="30" height="8" />
          <rect x="394" y="116" width="42" height="8" />
          <rect x="412" y="124" width="6" height="12" />

          {/* Right cluster */}
          <rect x="740" y="70" width="8" height="8" />
          <rect x="732" y="78" width="24" height="8" />
          <rect x="724" y="86" width="40" height="10" />
          <rect x="716" y="96" width="56" height="10" />
          <rect x="740" y="106" width="8" height="18" />

          <rect x="1014" y="86" width="8" height="8" />
          <rect x="1006" y="94" width="24" height="8" />
          <rect x="998" y="102" width="40" height="10" />
          <rect x="990" y="112" width="56" height="10" />
          <rect x="1014" y="122" width="8" height="14" />
        </g>

        {/* Foreground hill layer */}
        <path
          fill="var(--hero-hill-near)"
          d="M0,180 L0,152 L160,152 L160,144 L320,144 L320,154 L480,154 L480,146 L680,146 L680,156 L860,156 L860,144 L1060,144 L1060,152 L1200,152 L1200,180 Z"
        />

        {/* Foreground pixel pine silhouettes */}
        <g fill="var(--hero-tree-near)">
          <rect x="116" y="108" width="10" height="10" />
          <rect x="106" y="118" width="30" height="10" />
          <rect x="96" y="128" width="50" height="12" />
          <rect x="88" y="140" width="66" height="12" />
          <rect x="116" y="152" width="10" height="18" />

          <rect x="576" y="116" width="8" height="8" />
          <rect x="568" y="124" width="24" height="8" />
          <rect x="560" y="132" width="40" height="10" />
          <rect x="552" y="142" width="56" height="10" />
          <rect x="576" y="152" width="8" height="16" />

          <rect x="916" y="102" width="10" height="10" />
          <rect x="906" y="112" width="30" height="10" />
          <rect x="896" y="122" width="50" height="12" />
          <rect x="888" y="134" width="66" height="12" />
          <rect x="916" y="146" width="10" height="18" />

          <rect x="1116" y="112" width="10" height="10" />
          <rect x="1106" y="122" width="30" height="10" />
          <rect x="1096" y="132" width="50" height="12" />
          <rect x="1088" y="144" width="66" height="12" />
          <rect x="1116" y="156" width="10" height="16" />
        </g>
      </svg>
    </div>
  );
}
