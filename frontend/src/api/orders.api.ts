import { api } from "./axios";
import type { DeliveryDetails, Order } from "@/types";

export const ordersApi = {
  states: async () =>
    (await api.get<{ states: string[] }>("/orders/states")).data.states,

  list: async () => (await api.get<{ orders: Order[] }>("/orders")).data.orders,

  get: async (id: string) =>
    (await api.get<{ order: Order }>(`/orders/${encodeURIComponent(id)}`)).data
      .order,

  // Only delivery details are sent. The server reads items from the server-side cart.
  place: async (input: DeliveryDetails) =>
    (await api.post<{ order: Order }>("/orders", input)).data.order,
};
