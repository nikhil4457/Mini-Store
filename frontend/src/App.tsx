import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { authApi } from "@/api/auth.api";
import { clearUser, setUser } from "@/store/authSlice";
import Spinner from "@/components/common/Spinner";
import "./App.css";

export default function App() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((s) => s.auth.status);

  useEffect(() => {
    authApi
      .me()
      .then((user) => dispatch(user ? setUser(user) : clearUser()))
      .catch(() => dispatch(clearUser()));
  }, [dispatch]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  return <RouterProvider router={router} />;
}
