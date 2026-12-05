import { api } from "./axios";
import type { User } from "@/types";

export const profileApi = {
  get: async () => (await api.get<{ user: User }>("/users/profile")).data.user,
};
