import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ordersApi } from "@/api/orders.api";
import { CART_KEY } from "./useCart";

export function useStates() {
  return useQuery({
    queryKey: ["states"],
    queryFn: ordersApi.states,
    staleTime: Infinity, // the list of states never changes
  });
}

export function useOrders() {
  return useQuery({ queryKey: ["orders"], queryFn: ordersApi.list });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: ["order", id],
    queryFn: () => ordersApi.get(id),
  });
}

export function usePlaceOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ordersApi.place,
    onSuccess: (order) => {
      // The confirmation page can show instantly, with no extra request
      queryClient.setQueryData(["order", order.id], order);
      // The server emptied the cart and reduced stock, so refetch both
      queryClient.invalidateQueries({ queryKey: CART_KEY });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["product"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}
