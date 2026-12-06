import { useEffect, useState } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "@/app/router";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { ApiError } from "@/api/apiError";
import { authApi } from "@/api/auth.api";
import { clearUser, setUser } from "@/store/authSlice";
import Spinner from "@/components/common/Spinner";
import ErrorState from "@/components/common/ErrorState";
import "./App.css";

export default function App() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((s) => s.auth.status);
  const [attempt, setAttempt] = useState(0);
  const [bootError, setBootError] = useState("");

  useEffect(() => {
    authApi
      .me()
      .then((user) => {
        dispatch(user ? setUser(user) : clearUser());
      })
      .catch((err: unknown) => {
        // Server unreachable or crashing: we can't know if the user is signed in
        if (
          err instanceof ApiError &&
          (err.status === 0 || err.status >= 500)
        ) {
          setBootError(err.message);
        } else {
          dispatch(clearUser());
        }
      });
  }, [dispatch, attempt]);

  if (bootError) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <ErrorState
          message={bootError}
          onRetry={() => {
            setBootError("");
            setAttempt((a) => a + 1);
          }}
        />
      </div>
    );
  }

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  return <RouterProvider router={router} useTransitions={false} />;
}
