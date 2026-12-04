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
