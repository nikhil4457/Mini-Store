import { api } from "./axios";
import type { Cart } from "@/types";

interface CartLineInput {
  productId: number;
  quantity: number;
}

export const cartApi = {
  get: async () => (await api.get<{ cart: Cart }>("/cart")).data.cart,

  add: async ({ productId, quantity }: CartLineInput) =>
    (await api.post<{ cart: Cart }>("/cart/items", { productId, quantity }))
      .data.cart,

  // PATCH sets the quantity; it doesn't add to it
  update: async ({ productId, quantity }: CartLineInput) =>
    (await api.patch<{ cart: Cart }>(`/cart/items/${productId}`, { quantity }))
      .data.cart,

  remove: async (productId: number) =>
    (await api.delete<{ cart: Cart }>(`/cart/items/${productId}`)).data.cart,
};
