export type Material =
  | "Tritan"
  | "304 Stainless Steel"
  | "Silicone"
  | "Organic Canvas"
  | "Vegetable-Tanned Leather"
  | "Brass & Copper";

export type Capacity = "180ml" | "350ml" | "500ml" | "650ml" | "750ml" | "900ml" | "1000ml";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  colorName: string;
  colorHex: string;
  material: Material;
  capacity?: Capacity;
  price: number;
  image: string;
  sku: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  collectionSlug: string;
  price: number;
  compareAtPrice?: number;
  material: Material;
  capacity?: Capacity;
  colors: ProductColor[];
  availableSizes?: string[];
  description: string;
  features: string[];
  specifications: Record<string, string>;
  dimensions: string;
  weight: string;
  careInstructions: string[];
  images: string[];
  variants: ProductVariant[];
  inStock: boolean;
  featured?: boolean;
  badge?: "Best Seller" | "New Arrival" | "Limited Release";
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  productCount: number;
  featured?: boolean;
}

export interface CartItem {
  id: string;
  productSlug: string;
  variantId: string;
  name: string;
  variantName: string;
  colorName: string;
  price: number;
  image: string;
  quantity: number;
}
