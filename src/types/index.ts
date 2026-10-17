export interface Flavor {
  id: string;
  name: string;
  tagline: string;
  category: string;
  badge: string;
  heroHeadline: string;
  description: string;
  tastingNotes: {
    top: string;
    heart: string;
    base: string;
  };
  nutrition: {
    calories: number;
    sugar: string;
    caffeine: string;
    antioxidants: string;
    servingSize: string;
  };
  keyBotanicals: string[];
  themeColor: {
    primary: string;
    secondary: string;
    accent: string;
    glow: string;
    gradient: string;
    badgeBg: string;
  };
  canVisual: {
    baseColor: string;
    accentColor: string;
    stripColor: string;
    metalTone: string;
  };
  price: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
}

export interface CartItem {
  flavorId: string;
  packType: 'sampler-4' | 'case-12' | 'master-24';
  packName: string;
  cansCount: number;
  price: number;
  quantity: number;
}

export interface DistributorPartner {
  id: string;
  name: string;
  region: string;
  territory: string;
  type: 'Wholesale' | 'QSR & Fast Casual' | 'Luxury Hospitality' | 'Direct Retail';
  leadTime: string;
  status: 'Accepting Accounts' | 'High Demand' | 'Waitlist';
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  quote: string;
  flavorId: string;
  verified: boolean;
}
