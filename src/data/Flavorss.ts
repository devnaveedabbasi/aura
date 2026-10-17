// data/showcase.ts
// Separate from your hero FLAVORS so the existing hero keeps working untouched.

const hexToRgba = (hex: string, alpha: number) => {
  const h = hex.replace('#', '');
  const n = parseInt(h, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
};

export interface ShowcaseFlavor {
  name: string;
  src: string;
  hex: string;
  /** rgba strings (GSAP tweens these reliably) */
  accent: string;
  glow: string;
  glowSoft: string;
  details: string;
  signature?: boolean;
}

const make = (
  name: string,
  hex: string,
  src: string,
  details: string,
  signature = false
): ShowcaseFlavor => ({
  name,
  src,
  hex,
  accent: hexToRgba(hex, 1),
  glow: hexToRgba(hex, 0.55),
  glowSoft: hexToRgba(hex, 0.18),
  details,
  signature,
});

const SHARED = 'ORIGINAL ENERGY BLEND FLAVORED, Natural energy';

export const SHOWCASE_FLAVORS: ShowcaseFlavor[] = [
  make(
    'CLASSIC AURA',
    '#FF0000',
    '/images/can-classic.png',
    'Instant energy boost with our classic formula.',
    true
  ),
  make('CRIMSON SURGE', '#E60000', '/images/can-1.png', SHARED),
  make('WILD IGNITE', '#8B0000', '/images/can-2.png', SHARED),
  make('POMEGRANATE ACAI', '#4A0404', '/images/can-3.png', SHARED),
  make('SWEET WATERMELON', '#FF6666', '/images/can-4.png', SHARED),
  make('DRAGONFRUIT PLUM', '#D01C8B', '/images/can-5.png', SHARED),
];