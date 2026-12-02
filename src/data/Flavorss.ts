import { FLAVORS } from './content';

const hexToRgba = (hex: string, alpha: number) => {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
};

export interface ShowcaseFlavor {
  name: string;
  src: string;
  hex: string;
  accent: string;
  glow: string;
  glowSoft: string;
  details: string;
  signature?: boolean;
}

export const SHOWCASE_FLAVORS: ShowcaseFlavor[] = FLAVORS.map((flavor, index) => ({
  name: flavor.name.toUpperCase(),
  src: flavor.src,
  hex: flavor.theme.base,
  accent: hexToRgba(flavor.theme.base, 1),
  glow: hexToRgba(flavor.theme.base, 0.55),
  glowSoft: hexToRgba(flavor.theme.base, 0.18),
  details: flavor.subline,
  signature: index === 0,
}));
