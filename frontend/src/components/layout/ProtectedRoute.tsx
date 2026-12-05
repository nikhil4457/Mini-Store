import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";

export default function ProtectedRoute() {
  const status = useAppSelector((s) => s.auth.status);
  const location = useLocation();

  if (status !== "authenticated") {
    // Remember where they were going so login can send them back
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
}
