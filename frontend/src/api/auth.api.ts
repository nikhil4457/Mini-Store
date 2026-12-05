import { api } from "./axios";
import type { LoginInput, SignupInput, User } from "@/types";

export const authApi = {
  me: async () => (await api.get<{ user: User | null }>("/auth/me")).data.user,

  login: async (input: LoginInput) =>
    (await api.post<{ user: User }>("/auth/login", input)).data.user,

  signup: async (input: SignupInput) =>
    (await api.post<{ user: User }>("/auth/signup", input)).data.user,

  logout: async () => {
    await api.post("/auth/logout");
  },
};
