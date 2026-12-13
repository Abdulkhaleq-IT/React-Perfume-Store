export interface ProductNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  gender: 'رجالي' | 'نسائي' | 'للجنسين' | '';
  category: string;
  concentration: string;
  size: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  description: string;
  notes: ProductNotes;
  longevity: string;
  season: string;
  occasion: string;
  collection: string;
  scentFamily: string;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isOnOffer: boolean;
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  search: string;
  category: string;
  gender: string;
  brand: string;
  scentFamily: string;
  concentration: string;
  size: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  sort: string;
}
