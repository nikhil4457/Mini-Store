import type { CartItem } from "@/types";

export const MAX_PER_PRODUCT = 10;

// Display-only estimate. The server calculates the real fee when the order is placed.
export const FREE_SHIPPING_THRESHOLD = 999;
export const SHIPPING_FEE = 99;

export function estimateShipping(subtotal: number): number {
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
}

export function maxQuantity(stock: number): number {
  return Math.min(MAX_PER_PRODUCT, stock);
}

export type LineProblem = "out-of-stock" | "over-stock";

// The server doesn't re-check stock when loading the cart, so we check it here
export function getLineProblem(item: CartItem): LineProblem | null {
  if (item.product.stock === 0) return "out-of-stock";
  if (item.quantity > item.product.stock) return "over-stock";
  return null;
}
