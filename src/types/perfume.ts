export interface PerfumeSize {
  ml: number;
  label: string;
  priceInr: number;
}

export interface NoteStage {
  tier: "Top Notes" | "Heart Notes" | "Base Notes";
  subtitle: string;
  ingredients: string[];
  description: string;
  image: string;
  atmosphereBg: string;
  atmosphereText: string;
}

export interface Perfume {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  family: string;
  concentration: string;
  isSignature?: boolean;
  theme: {
    bg: string;
    surface: string;
    accent: string;
    text: string;
    muted: string;
    isLight?: boolean;
  };
  images: {
    bottle: string;
    gallery: string[];
  };
  sizes: PerfumeSize[];
  notes: {
    top: NoteStage;
    heart: NoteStage;
    base: NoteStage;
  };
  description: string;
  craftsmanship: string;
  occasion: string;
  usage: string;
  demoNote: string;
}

export interface CartItem {
  perfume: Perfume;
  size: PerfumeSize;
  quantity: number;
}
