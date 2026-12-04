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

export interface User {
  id: string;
  name: string;
  email: string; // always stored lowercase
  phone: string;
  password: string; // plain text (kept simple for this project)
  createdAt: string;
}

export type PublicUser = Omit<User, "password">;

export interface Session {
  id: string; // random value stored in the cookie
  userId: string;
  expiresAt: number; // ms timestamp
}

// What we store: just the product id and how many. Prices are looked up at read time.
export interface CartItem {
  productId: number;
  quantity: number;
}
