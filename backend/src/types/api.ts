import { PublicUser } from "./models";

export type ProductSort = "price-asc" | "price-desc" | "rating" | "name-asc";

export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStock?: boolean;
  sort?: ProductSort;
}

export interface SignupBody {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface AuthResult {
  user: PublicUser;
  sessionId: string;
}

export type FieldErrors = Record<string, string>;
export type Validator = (body: Record<string, unknown>) => FieldErrors;
