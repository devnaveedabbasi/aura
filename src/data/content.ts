export const BRAND = {
  name: 'AURA',
  badge: 'Unleash the Aura',
  shopLabel: 'Shop the range',
};

const toRgb = (hex: string) => {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
};

const toHex = (r: number, g: number, b: number) =>
  '#' +
  [r, g, b]
    .map((v) =>
      Math.max(0, Math.min(255, Math.round(v)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');

const mix = (hex: string, target: number, amt: number) => {
  const [r, g, b] = toRgb(hex);
  return toHex(
    r + (target - r) * amt,
    g + (target - g) * amt,
    b + (target - b) * amt,
  );
};

const rgba = (hex: string, a: number) => {
  const [r, g, b] = toRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

const makeTheme = (hex: string) => ({
  base: hex,
  light: mix(hex, 255, 0.35),
  dark: mix(hex, 0, 0.45),
  glow: rgba(hex, 0.4),
  glowSoft: rgba(mix(hex, 0, 0.45), 0.2),
  stripFrom: 'rgba(255,255,255,0.06)',
  stripVia: rgba(hex, 0.22),
  stripTo: 'rgba(0,0,0,0.4)',
});


/**
 * Hero slides. Every product photo in /public/assets/hero is Classic Aura,
 * so the hero tells one product's story across three shots instead of
 * labelling the same can as three different flavours.
 */
export const FLAVORS = [
  {
    id: 'classic-aura',
    name: 'Classic Aura',
    tagline: 'THE ORIGINAL. THE ICON.',
    headline: 'UNLEASH THE AURA',
    subline:
      'Meet the original AURA energy drink: a bold, refreshing classic made for people who bring their own energy.',
    features: [
      { title: 'The Original', text: 'The signature AURA energy drink, with a distinctive classic taste.' },
      { title: 'Made for Your Momentum', text: 'A convenient can for days that do not slow down.' },
      { title: 'Own Your Moment', text: 'Bring the unmistakable AURA attitude wherever you go.' },
    ],
    stats: [
      { n: '01', title: 'The Original', text: 'The signature AURA experience.' },
      { n: '02', title: 'Bold Taste', text: 'A distinctive, refreshing classic.' },
      { n: '03', title: '250 ml', text: 'Ready when you are.' },
    ],
    src: '/assets/hero/da98c9ec-e656-4723-904a-f35beb820b0b-Photoroom.png',
    theme: makeTheme('#e21d2b'),
  },
  {
    id: 'classic-aura-cold',
    name: 'Classic Aura',
    tagline: 'ORIGINAL ENERGY BLEND.',
    headline: 'CRACK IT COLD',
    subline:
      'Ice-cold, straight from the fridge. The original energy blend, poured with the attitude the can promised.',
    features: [
      { title: 'Original Energy Blend', text: 'The recipe that started the AURA range.' },
      { title: 'Best Served Cold', text: 'Chill it, crack it, and get moving.' },
      { title: 'One Can, Any Moment', text: 'Training, studying, driving or the late shift.' },
    ],
    stats: [
      { n: '01', title: 'Original Blend', text: 'Where the range began.' },
      { n: '02', title: 'Served Cold', text: 'Crisp from the first sip.' },
      { n: '03', title: '250 ml', text: 'Fits every bag.' },
    ],
    src: '/assets/hero/122.png',
    theme: makeTheme('#ef3340'),
  },
  {
    id: 'classic-aura-move',
    name: 'Classic Aura',
    tagline: 'MADE FOR YOUR NEXT MOVE.',
    headline: 'OWN YOUR NEXT MOVE',
    subline:
      'For the people who show up first and leave last. Keep a can close and let your energy do the talking.',
    features: [
      { title: 'Bold by Design', text: 'Matte black, chrome and red. You will know it on the shelf.' },
      { title: 'The Markhor Mark', text: 'A mountain climber on every can, built for steep days.' },
      { title: 'Go Your Own Way', text: 'Made for people who do things a little differently.' },
    ],
    stats: [
      { n: '01', title: 'Classic Aura', text: 'The flagship can.' },
      { n: '02', title: 'Markhor Mark', text: 'Our mountain mascot.' },
      { n: '03', title: '250 ml', text: 'Unleash your next move.' },
    ],
    src: '/assets/hero/93.png',
    theme: makeTheme('#a80e24'),
  },
] as const;

/**
 * The wider range, taken from the lineup photo (/assets/about-me.png).
 * `slot` is the can's column in that photo, used to crop it with CSS.
 */
export interface RangeFlavor {
  id: string;
  name: string;
  notes: string;
  color: string;
  slot: number | null; // null = use its own photo (Classic Aura)
  src?: string;
}

export const LINEUP_SRC = '/assets/about-me.png';

export const RANGE: RangeFlavor[] = [
  {
    id: 'classic-aura',
    name: 'Classic Aura',
    notes: 'The original energy blend. Where it all started.',
    color: '#e21d2b',
    slot: null,
    src: '/assets/hero/da98c9ec-e656-4723-904a-f35beb820b0b-Photoroom.png',
  },
  { id: 'crimson-surge', name: 'Crimson Surge', notes: 'A deep red twist on the original energy blend.', color: '#e0353d', slot: 0 },
  { id: 'wild-ignite', name: 'Wild Ignite', notes: 'Black cherry and raspberry, the bold side of AURA.', color: '#c1213a', slot: 1 },
  { id: 'pomegranate-acai', name: 'Pomegranate Acai', notes: 'Rich pomegranate meets dark açaí berry.', color: '#9b1f45', slot: 2 },
  { id: 'sweet-watermelon', name: 'Sweet Watermelon', notes: 'Bright, juicy watermelon with an energy kick.', color: '#f2553f', slot: 3 },
  { id: 'dragonfruit-plum', name: 'Dragonfruit Plum', notes: 'Tropical dragonfruit and ripe plum.', color: '#d63a86', slot: 4 },
];
