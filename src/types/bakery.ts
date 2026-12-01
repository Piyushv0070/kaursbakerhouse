export type DietaryOption = 'Classic' | '100% Eggless' | 'Vegan' | 'Gluten-Friendly';

export type CakeStyleId = 'bento' | 'heart' | 'single-6' | 'single-8' | 'single-10' | 'two-tier' | 'cupcake-box';

export type FrostingFinish =
  | 'Smooth Minimalist'
  | 'Palette Knife Texture'
  | 'Belgian Ganache Drip'
  | 'Piped Vintage Lambeth';

export type AppView = 'home' | 'menu' | 'product' | 'studio' | 'instagram' | 'whatsapp';

export interface CakeStyleOption {
  id: CakeStyleId;
  label: string;
  serves: string;
  dimensions: string;
  basePrice: number;
  tiers: 1 | 2;
  isCupcake?: boolean;
  isBento?: boolean;
  isHeart?: boolean;
}

export interface WeightOption {
  id: string;
  label: string;
  serves: string;
  multiplier: number;
  isTwoTier?: boolean;
}

export interface SpongeFlavour {
  id: string;
  name: string;
  note: string;
  spongeColor: string;
  surcharge: number;
  popular?: boolean;
  egglessFriendly: boolean;
}

export interface FillingOption {
  id: string;
  name: string;
  note: string;
  surcharge: number;
}

export interface ColorPalette {
  id: string;
  name: string;
  primaryHex: string;
  secondaryHex: string;
  accentHex: string;
}

export interface ToppingExtra {
  id: string;
  name: string;
  price: number;
  badge?: string;
}

export interface CustomCakeConfig {
  styleId: CakeStyleId;
  dietary: DietaryOption;
  flavourId: string;
  fillingId: string;
  paletteId: string;
  finish: FrostingFinish;
  toppings: string[];
  inscription: string;
  giftMessage?: string;
  sweetness: 'Less Sweet' | 'Balanced' | 'Indulgent';
  notes: string;
}

export interface DesignerThemeTile {
  id: string;
  label: string;
  image: string;
  filterQuery: string;
}

export type AddOnCategory = 'Candles & Decor' | 'Toppers' | 'Desserts';

export interface AddOnItem {
  id: string;
  name: string;
  category: AddOnCategory;
  price: number;
  unitLabel?: string;
  image: string;
  requiresDigit?: boolean;
}

export interface SignatureItem {
  id: string;
  designCode: string;
  name: string;
  category: 'Celebration Cakes' | '100% Eggless' | 'Gift Hampers' | 'Bento & Cupcakes' | 'Bridal & Heart Cakes';
  occasions: string[];
  description: string;
  price: number;
  serves: string;
  dietaryTags: DietaryOption[];
  image: string;
  badge?: string;
  bestsellerRank: number;
  defaultInscription?: string;
  presetCustom?: Partial<CustomCakeConfig>;
}

export interface CartItem {
  id: string;
  kind: 'signature' | 'custom';
  title: string;
  image: string;
  unitPrice: number;
  quantity: number;
  dietary: DietaryOption;
  summaryLines: string[];
  customConfig?: CustomCakeConfig;
}

export interface DeliverySuburb {
  name: string;
  fee: number;
  zone: string;
}

export interface CheckoutInfo {
  customerName: string;
  customerPhone: string;
  fulfilment: 'delivery' | 'pickup';
  suburb: string;
  streetAddress: string;
  eventDate: string;
  timeSlot: string;
  occasion: string;
  specialNotes: string;
}

export interface InstagramReelReview {
  id: string;
  customerName: string;
  customerHandle: string;
  suburb: string;
  rating: number;
  cakeOrdered: string;
  dietary: DietaryOption;
  quote: string;
  likes: string;
  views: string;
  duration: string;
  thumbnail: string;
  /** Optional real Instagram Reel URL (e.g. https://www.instagram.com/reel/XXXX/). */
  reelUrl?: string;
  presetConfig: Partial<CustomCakeConfig>;
}
