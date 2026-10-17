// data/content.ts

export const BRAND = {
  name: 'AURA',
  badge: 'Now on TikTok Shop',
  shopLabel: 'Shop on TikTok',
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

export const FLAVORS = [
  {
    id: 'classic-aura',
    name: 'Classic Aura',
    tagline: 'THE ORIGINAL. THE ICON.',
    headline: 'UNLEASH THE AURA',
    subline:
      'Meet the original bold flavor. A refreshing, full-bodied taste made for those who bring their own energy to every moment.',
    features: [
      {
        title: 'Bold Original Taste',
        text: 'A distinctive classic flavor with a refreshing finish.',
      },
      {
        title: 'Made for Your Momentum',
        text: 'A convenient companion for busy days and active routines.',
      },
      {
        title: 'Vitamin Enriched',
        text: 'Contains B3, B5, B6 and B12 vitamins.',
      },
    ],
    stats: [
      { n: '01', title: 'The Original', text: 'The signature AURA experience.' },
      { n: '02', title: 'Bold Flavor', text: 'A distinctive, refreshing taste.' },
      { n: '03', title: 'B-Vitamins', text: 'Includes B3, B5, B6 and B12.' },
    ],
    src: '/assets/hero/21.png',
    theme: makeTheme('#FF0000'),
  },

  {
    id: 'crimson-surge',
    name: 'Crimson Surge',
    tagline: 'BOLD TASTE. BIG ENERGY.',
    headline: 'FEEL THE SURGE',
    subline:
      'Turn up the intensity with Crimson Surge. A striking red identity and a bold flavor experience made to stand out from the crowd.',
    features: [
      {
        title: 'Intense Flavor',
        text: 'A bold taste profile for those who like to make a statement.',
      },
      {
        title: 'Standout Character',
        text: 'A vibrant red look with unmistakable AURA attitude.',
      },
      {
        title: 'Vitamin Enriched',
        text: 'Contains B3, B5, B6 and B12 vitamins.',
      },
    ],
    stats: [
      { n: '01', title: 'Crimson Identity', text: 'A bold, unmistakable red.' },
      { n: '02', title: 'Full Character', text: 'A flavor experience with attitude.' },
      { n: '03', title: 'B-Vitamins', text: 'Includes B3, B5, B6 and B12.' },
    ],
    src: '/assets/hero/21.png',
    theme: makeTheme('#E60000'),
  },

  {
    id: 'wild-ignite',
    name: 'Wild Ignite',
    tagline: 'BREAK ROUTINE. OWN THE MOMENT.',
    headline: 'IGNITE YOUR WILD SIDE',
    subline:
      'Meet Wild Ignite, the daring member of the AURA lineup. Expressive, adventurous and built around a flavor identity that refuses to blend in.',
    features: [
      {
        title: 'Wild Character',
        text: 'A distinctive identity inspired by bold, adventurous energy.',
      },
      {
        title: 'Made to Stand Out',
        text: 'A deep red aesthetic with an unmistakable presence.',
      },
      {
        title: 'Everyday Companion',
        text: 'A refreshing option for your everyday routine.',
      },
    ],
    stats: [
      { n: '01', title: 'Wild Spirit', text: 'For a bold, expressive lifestyle.' },
      { n: '02', title: 'Deep Red', text: 'A powerful visual identity.' },
      { n: '03', title: 'Pure Character', text: 'Distinctive AURA personality.' },
    ],
    src: '/assets/hero/21.png',
    theme: makeTheme('#8B0000'),
  },

  {
    id: 'pomegranate-acai',
    name: 'Pomegranate Acai',
    tagline: 'DEEP FLAVOR. DISTINCTIVE AURA.',
    headline: 'DISCOVER THE DEEPER SIDE',
    subline:
      'Explore the rich-inspired character of Pomegranate Acai. A deep, dramatic color story paired with a fruit-inspired flavor identity.',
    features: [
      {
        title: 'Fruit-Inspired Identity',
        text: 'Inspired by the distinctive character of pomegranate and acai.',
      },
      {
        title: 'Rich Visual Character',
        text: 'Deep burgundy tones create an elegant, bold presence.',
      },
      {
        title: 'A Different Experience',
        text: 'A distinctive addition to the AURA flavor collection.',
      },
    ],
    stats: [
      { n: '01', title: 'Fruit Inspired', text: 'Pomegranate and acai character.' },
      { n: '02', title: 'Deep Burgundy', text: 'A rich and dramatic palette.' },
      { n: '03', title: 'Distinctive Blend', text: 'A unique flavor identity.' },
    ],
    src: '/assets/hero/21.png',
    theme: makeTheme('#4A0404'),
  },

  {
    id: 'sweet-watermelon',
    name: 'Sweet Watermelon',
    tagline: 'FRESH VIBES. SUMMER ENERGY.',
    headline: 'MAKE EVERY MOMENT REFRESHING',
    subline:
      'Bring a brighter mood to your day with Sweet Watermelon. A playful, summery flavor identity with a vibrant and refreshing personality.',
    features: [
      {
        title: 'Summer-Inspired',
        text: 'A bright identity inspired by the spirit of summer.',
      },
      {
        title: 'Fresh Personality',
        text: 'Playful watermelon-inspired character and color.',
      },
      {
        title: 'Bright & Bold',
        text: 'A vibrant addition to the AURA collection.',
      },
    ],
    stats: [
      { n: '01', title: 'Summer Mood', text: 'Bright, playful visual character.' },
      { n: '02', title: 'Watermelon Inspired', text: 'A recognizable fruit identity.' },
      { n: '03', title: 'Vibrant Color', text: 'A lively watermelon-red palette.' },
    ],
    src: '/assets/hero/21.png',
    theme: makeTheme('#FF6666'),
  },

  {
    id: 'dragonfruit-plum',
    name: 'Dragonfruit Plum',
    tagline: 'UNEXPECTED FLAVOR. UNDENIABLE STYLE.',
    headline: 'DARE TO BE DIFFERENT',
    subline:
      'Step into a more expressive side of AURA with Dragonfruit Plum. A vivid magenta identity inspired by adventurous fruit flavors and creative individuality.',
    features: [
      {
        title: 'Adventurous Identity',
        text: 'A distinctive concept inspired by dragonfruit and plum.',
      },
      {
        title: 'Vivid Character',
        text: 'Expressive magenta tones with a modern edge.',
      },
      {
        title: 'Made to Be Different',
        text: 'A standout personality within the AURA lineup.',
      },
    ],
    stats: [
      { n: '01', title: 'Fruit Inspired', text: 'Dragonfruit and plum character.' },
      { n: '02', title: 'Vivid Magenta', text: 'A striking, expressive palette.' },
      { n: '03', title: 'Unique Identity', text: 'A bold alternative to the ordinary.' },
    ],
    src: '/assets/hero/21.png',
    theme: makeTheme('#D01C8B'),
  },
] as const;

