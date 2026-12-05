import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { authApi } from "@/api/auth.api";
import { profileApi } from "@/api/profile.api";
import { useAppDispatch } from "@/app/hooks";
import { clearUser, setUser } from "@/store/authSlice";

export function useLogin() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: authApi.login,
    // GuestRoute sees the user in Redux and redirects, so no navigate() needed
    onSuccess: (user) => dispatch(setUser(user)),
  });
}

export function useSignup() {
  const dispatch = useAppDispatch();
  return useMutation({
    mutationFn: authApi.signup,
    onSuccess: (user) => dispatch(setUser(user)), // signup also signs the user in
  });
}

export function useLogout() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.logout,
    // onSettled, not onSuccess: even if the request fails, sign out locally
    onSettled: () => {
      dispatch(clearUser());
      queryClient.clear(); // wipe cart, orders, profile from the cache
      navigate("/");
    },
  });
}

export function useProfile() {
  return useQuery({
    queryKey: ["profile"],
    queryFn: profileApi.get,
  });
}
