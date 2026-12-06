export interface ProductVariant {
  id: string;
  name: string;
  colorHex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  shortDescription: string;
  description: string;
  priceInr: number;
  isFlagship?: boolean;
  images: {
    main: string;
    secondary: string;
    detail?: string;
  };
  variants: ProductVariant[];
  features: string[];
  specs: ProductSpec[];
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface StorytellingStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  image: string;
}

export interface DetailShowcaseBlock {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  specs: ProductSpec[];
  align: "left" | "right";
}
