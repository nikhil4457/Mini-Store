import { api } from "./axios";
import type {
  Category,
  Product,
  ProductFilters,
  ProductsResponse,
} from "@/types";

export const productsApi = {
  list: async (filters: ProductFilters) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value) params.set(key, value); // skip empty values
    }
    // Axios serialises URLSearchParams and encodes "Home & Living" correctly
    return (await api.get<ProductsResponse>("/products", { params })).data;
  },

  categories: async () =>
    (await api.get<{ categories: Category[] }>("/products/categories")).data
      .categories,

  get: async (id: number) =>
    (await api.get<{ product: Product }>(`/products/${id}`)).data.product,
};
