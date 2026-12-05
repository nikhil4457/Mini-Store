import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { cartApi } from "@/api/cart.api";
import { ApiError, getErrorMessage } from "@/api/apiError";
import { useAppSelector } from "@/app/hooks";
import type { Cart } from "@/types";

export const CART_KEY = ["cart"] as const;

export function useCart() {
  const status = useAppSelector((s) => s.auth.status);
  return useQuery({
    queryKey: CART_KEY,
    queryFn: cartApi.get,
    enabled: status === "authenticated", // guests never call the cart endpoint
    staleTime: 10_000,
  });
}

// Shared by all three mutations
function cartErrorHandler(queryClient: QueryClient) {
  return (err: unknown) => {
    // A 401 was already handled by the axios interceptor (user signed out)
    if (err instanceof ApiError && err.status === 401) return;
    toast.error(getErrorMessage(err));
    // 409 means the cart is out of date (stock changed): reload it
    if (err instanceof ApiError && err.status === 409) {
      queryClient.invalidateQueries({ queryKey: CART_KEY });
    }
  };
}

function useCartMutationOptions() {
  const queryClient = useQueryClient();
  return {
    // Every cart endpoint returns the whole cart, so we just store it
    onSuccess: (cart: Cart) => queryClient.setQueryData(CART_KEY, cart),
    onError: cartErrorHandler(queryClient),
  };
}

export function useAddToCart() {
  const options = useCartMutationOptions();
  return useMutation({
    mutationFn: cartApi.add,
    ...options,
    onSuccess: (cart) => {
      options.onSuccess(cart);
      toast.success("Added to cart");
    },
  });
}

export function useUpdateCartItem() {
  return useMutation({
    mutationFn: cartApi.update,
    ...useCartMutationOptions(),
  });
}

export function useRemoveCartItem() {
  return useMutation({
    mutationFn: cartApi.remove,
    ...useCartMutationOptions(),
  });
}
