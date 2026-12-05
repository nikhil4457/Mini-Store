export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  stock: number;
  image: string;
  tags: string[];
  featured: boolean;
}

export interface Category {
  name: string;
  count: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
}

export interface DeliveryDetails {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  deliveryNotes: string;
}

export interface OrderItem {
  productId: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  delivery: DeliveryDetails;
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: "cod";
  status: string;
  placedAt: string;
}

/* ---------- request inputs ---------- */

export interface LoginInput {
  email: string;
  password: string;
}

export interface SignupInput extends LoginInput {
  name: string;
  phone: string;
}

export type SortOption = "price-asc" | "price-desc" | "rating" | "name-asc";

export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: string;
  maxPrice?: string;
  minRating?: string;
  inStock?: string;
  sort?: SortOption | "";
}

/* ---------- errors ---------- */

export type FieldErrors = Record<string, string>;

/* ---------- response ---------- */

export interface ProductsResponse {
  products: Product[];
  total: number;
}
