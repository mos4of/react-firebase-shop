export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export interface CartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
  stock: number;
}

export type FavoriteItem = Pick<
  Product,
  'id' | 'title' | 'price' | 'thumbnail' | 'rating' | 'discountPercentage'
>;

export interface AppUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: string;
  createdAt: Date | null;
}

export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc';
