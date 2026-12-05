import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { productsApi } from "@/api/products.api";
import type { ProductFilters } from "@/types";

export function useProducts(filters: ProductFilters) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () => productsApi.list(filters),
    placeholderData: keepPreviousData, // keep the old grid visible while new filters load
    staleTime: 10_000, // stock changes, so don't cache for long
  });
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => productsApi.get(id),
    staleTime: 10_000,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: productsApi.categories,
    staleTime: 5 * 60_000, // categories almost never change
  });
}
