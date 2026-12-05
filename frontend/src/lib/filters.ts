import type { ProductFilters, SortOption } from "@/types";

const SORTS: SortOption[] = ["price-asc", "price-desc", "rating", "name-asc"];

export function parseFilters(params: URLSearchParams): ProductFilters {
  const sort = params.get("sort");
  return {
    category: params.get("category") ?? "",
    search: params.get("search") ?? "",
    minPrice: params.get("minPrice") ?? "",
    maxPrice: params.get("maxPrice") ?? "",
    minRating: params.get("minRating") ?? "",
    inStock: params.get("inStock") ?? "",
    sort: SORTS.includes(sort as SortOption) ? (sort as SortOption) : "",
  };
}

// Sort isn't counted: it orders results but doesn't narrow them
export function countActiveFilters(f: ProductFilters): number {
  return [
    f.category,
    f.search,
    f.minPrice,
    f.maxPrice,
    f.minRating,
    f.inStock,
  ].filter(Boolean).length;
}
