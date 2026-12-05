// components/layout/GuestRoute.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";

export default function GuestRoute() {
  const status = useAppSelector((s) => s.auth.status);
  const location = useLocation();

  if (status === "authenticated") {
    const from = (location.state as { from?: { pathname: string } } | null)
      ?.from?.pathname;
    return <Navigate to={from ?? "/"} replace />;
  }
  return <Outlet />;
}
