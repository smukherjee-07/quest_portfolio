import React from 'react';

const pixelStyle = { shapeRendering: 'crispEdges', display: 'block' };

/**
 * Small pixel-art explorer character that moves across the forest quest map.
 */
export function ExplorerSprite({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className={className}
      style={pixelStyle}
      aria-hidden="true"
    >
      {/* Hat brim & crown (forest green) */}
      <rect x="5" y="1" width="6" height="2" fill="#2D4A36" />
      <rect x="4" y="2" width="8" height="2" fill="#3F6649" />
      <rect x="3" y="4" width="10" height="1" fill="#243B2B" />
      {/* Feather accent (mustard) */}
      <rect x="11" y="1" width="2" height="1" fill="#D9A441" />
      <rect x="10" y="2" width="2" height="1" fill="#E8B955" />
      {/* Face */}
      <rect x="5" y="5" width="6" height="4" fill="#F0C7A0" />
      {/* Eyes */}
      <rect x="6" y="6" width="1" height="2" fill="#2B1D14" />
      <rect x="9" y="6" width="1" height="2" fill="#2B1D14" />
      {/* Scarf (terracotta) */}
      <rect x="4" y="9" width="8" height="1" fill="#C46A4A" />
      <rect x="9" y="10" width="2" height="2" fill="#C46A4A" />
      {/* Backpack (warm brown) */}
      <rect x="3" y="10" width="2" height="3" fill="#6E4735" />
      {/* Tunic */}
      <rect x="5" y="10" width="5" height="3" fill="#4A6B4E" />
      <rect x="7" y="11" width="1" height="1" fill="#D9A441" />
      {/* Boots */}
      <rect x="5" y="13" width="2" height="2" fill="#4F3224" />
      <rect x="9" y="13" width="2" height="2" fill="#4F3224" />
    </svg>
  );
}

/**
 * Pixel-art icon switcher for project levels, power-ups, and UI accents.
 */
export function PixelIcon({ name, size = 20, className = '' }) {
  const icons = {
    campfire: (
      <>
        <rect x="7" y="2" width="2" height="2" fill="#E8B955" />
        <rect x="6" y="4" width="4" height="3" fill="#D9A441" />
        <rect x="5" y="6" width="6" height="3" fill="#C46A4A" />
        <rect x="7" y="6" width="2" height="3" fill="#F7E3A1" />
        <rect x="3" y="10" width="10" height="2" fill="#6E4735" />
        <rect x="4" y="12" width="8" height="2" fill="#4F3224" />
      </>
    ),
    cabin: (
      <>
        <rect x="7" y="2" width="2" height="2" fill="#C46A4A" />
        <rect x="5" y="4" width="6" height="2" fill="#C46A4A" />
        <rect x="3" y="6" width="10" height="2" fill="#A85337" />
        <rect x="4" y="8" width="8" height="6" fill="#8C6248" />
        <rect x="7" y="10" width="2" height="4" fill="#4F3224" />
        <rect x="5" y="9" width="1" height="2" fill="#E8B955" />
        <rect x="10" y="9" width="1" height="2" fill="#E8B955" />
      </>
    ),
    lantern: (
      <>
        <rect x="6" y="2" width="4" height="1" fill="#4F3224" />
        <rect x="5" y="3" width="6" height="2" fill="#6E4735" />
        <rect x="4" y="5" width="8" height="6" fill="#D9A441" />
        <rect x="6" y="6" width="4" height="4" fill="#FAF0C8" />
        <rect x="4" y="5" width="1" height="6" fill="#4F3224" />
        <rect x="11" y="5" width="1" height="6" fill="#4F3224" />
        <rect x="5" y="11" width="6" height="2" fill="#6E4735" />
        <rect x="6" y="13" width="4" height="1" fill="#4F3224" />
      </>
    ),
    compass: (
      <>
        <rect x="5" y="2" width="6" height="1" fill="#6E4735" />
        <rect x="3" y="4" width="10" height="8" fill="#6E4735" />
        <rect x="5" y="13" width="6" height="1" fill="#6E4735" />
        <rect x="4" y="5" width="8" height="6" fill="#F4EFE2" />
        <rect x="5" y="4" width="6" height="8" fill="#F4EFE2" />
        <rect x="7" y="4" width="2" height="4" fill="#C46A4A" />
        <rect x="7" y="8" width="2" height="4" fill="#2D4A36" />
        <rect x="7" y="7" width="2" height="2" fill="#D9A441" />
      </>
    ),
    leaf: (
      <>
        <rect x="9" y="2" width="4" height="2" fill="#3F6649" />
        <rect x="7" y="3" width="6" height="3" fill="#4A7A54" />
        <rect x="5" y="5" width="6" height="4" fill="#5D9166" />
        <rect x="4" y="8" width="5" height="3" fill="#4A7A54" />
        <rect x="3" y="11" width="2" height="3" fill="#6E4735" />
        <rect x="6" y="7" width="2" height="1" fill="#9BC49E" />
      </>
    ),
    potion: (
      <>
        <rect x="6" y="2" width="4" height="2" fill="#8C6248" />
        <rect x="5" y="4" width="6" height="2" fill="#C8D6CF" />
        <rect x="3" y="6" width="10" height="6" fill="#C8D6CF" />
        <rect x="4" y="8" width="8" height="4" fill="#C46A4A" />
        <rect x="5" y="9" width="2" height="2" fill="#E69A7B" />
        <rect x="5" y="12" width="6" height="2" fill="#A85337" />
      </>
    ),
    shield: (
      <>
        <rect x="3" y="2" width="10" height="2" fill="#6E4735" />
        <rect x="3" y="4" width="10" height="5" fill="#4A6B4E" />
        <rect x="4" y="9" width="8" height="2" fill="#3F6649" />
        <rect x="5" y="11" width="6" height="2" fill="#2D4A36" />
        <rect x="7" y="13" width="2" height="1" fill="#2D4A36" />
        <rect x="7" y="4" width="2" height="7" fill="#D9A441" />
        <rect x="5" y="6" width="6" height="2" fill="#D9A441" />
      </>
    ),
    gem: (
      <>
        <rect x="5" y="2" width="6" height="2" fill="#E8B955" />
        <rect x="3" y="4" width="10" height="3" fill="#D9A441" />
        <rect x="4" y="7" width="8" height="3" fill="#BD8528" />
        <rect x="5" y="10" width="6" height="2" fill="#9E6C1D" />
        <rect x="7" y="12" width="2" height="2" fill="#7D5414" />
        <rect x="5" y="4" width="2" height="2" fill="#FAF0C8" />
      </>
    ),
    mushroom: (
      <>
        <rect x="5" y="2" width="6" height="2" fill="#C46A4A" />
        <rect x="3" y="4" width="10" height="4" fill="#C46A4A" />
        <rect x="5" y="4" width="2" height="2" fill="#FAF6EE" />
        <rect x="9" y="5" width="2" height="2" fill="#FAF6EE" />
        <rect x="5" y="8" width="6" height="5" fill="#EFE4CC" />
        <rect x="6" y="13" width="4" height="1" fill="#D6C4A3" />
      </>
    ),
    scroll: (
      <>
        <rect x="3" y="2" width="10" height="2" fill="#8C6248" />
        <rect x="4" y="4" width="8" height="8" fill="#F2E7CF" />
        <rect x="6" y="6" width="4" height="1" fill="#6E4735" />
        <rect x="6" y="8" width="4" height="1" fill="#6E4735" />
        <rect x="6" y="10" width="3" height="1" fill="#C46A4A" />
        <rect x="3" y="12" width="10" height="2" fill="#8C6248" />
      </>
    ),
    tree: (
      <>
        <rect x="7" y="1" width="2" height="2" fill="#4A7A54" />
        <rect x="5" y="3" width="6" height="2" fill="#3F6649" />
        <rect x="4" y="5" width="8" height="2" fill="#4A7A54" />
        <rect x="3" y="7" width="10" height="2" fill="#2D4A36" />
        <rect x="4" y="9" width="8" height="2" fill="#243B2B" />
        <rect x="7" y="11" width="2" height="4" fill="#6E4735" />
      </>
    ),
    sun: (
      <>
        <rect x="7" y="1" width="2" height="2" fill="#D9A441" />
        <rect x="7" y="13" width="2" height="2" fill="#D9A441" />
        <rect x="1" y="7" width="2" height="2" fill="#D9A441" />
        <rect x="13" y="7" width="2" height="2" fill="#D9A441" />
        <rect x="5" y="5" width="6" height="6" fill="#E8B955" />
        <rect x="4" y="6" width="8" height="4" fill="#E8B955" />
        <rect x="6" y="4" width="4" height="8" fill="#E8B955" />
      </>
    ),
    moon: (
      <>
        <rect x="6" y="2" width="4" height="2" fill="#E8B955" />
        <rect x="4" y="4" width="4" height="2" fill="#E8B955" />
        <rect x="3" y="6" width="4" height="4" fill="#E8B955" />
        <rect x="4" y="10" width="4" height="2" fill="#E8B955" />
        <rect x="6" y="12" width="5" height="2" fill="#E8B955" />
        <rect x="10" y="11" width="2" height="2" fill="#E8B955" />
      </>
    ),
    spark: (
      <>
        <rect x="7" y="2" width="2" height="4" fill="#E8B955" />
        <rect x="7" y="10" width="2" height="4" fill="#E8B955" />
        <rect x="2" y="7" width="4" height="2" fill="#E8B955" />
        <rect x="10" y="7" width="4" height="2" fill="#E8B955" />
        <rect x="6" y="6" width="4" height="4" fill="#FAF0C8" />
      </>
    ),
    briefcase: (
      <>
        <rect x="6" y="3" width="4" height="2" fill="#6E4735" />
        <rect x="2" y="5" width="12" height="8" fill="#8C6248" />
        <rect x="2" y="8" width="12" height="1" fill="#4F3224" />
        <rect x="7" y="7" width="2" height="3" fill="#D9A441" />
      </>
    ),
    mail: (
      <>
        <rect x="2" y="4" width="12" height="8" fill="#EFE4CC" />
        <rect x="2" y="4" width="12" height="1" fill="#6E4735" />
        <rect x="2" y="11" width="12" height="1" fill="#6E4735" />
        <rect x="2" y="5" width="1" height="6" fill="#6E4735" />
        <rect x="13" y="5" width="1" height="6" fill="#6E4735" />
        <rect x="3" y="5" width="2" height="2" fill="#C46A4A" />
        <rect x="11" y="5" width="2" height="2" fill="#C46A4A" />
        <rect x="5" y="7" width="2" height="1" fill="#C46A4A" />
        <rect x="9" y="7" width="2" height="1" fill="#C46A4A" />
        <rect x="7" y="8" width="2" height="1" fill="#C46A4A" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className={className}
      style={pixelStyle}
      aria-hidden="true"
    >
      {icons[name] || icons.leaf}
    </svg>
  );
}
