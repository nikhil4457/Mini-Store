import axios from "axios";
import { ApiError } from "./apiError";
import type { FieldErrors } from "@/types";

export const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

let onUnauthorized: (() => void) | null = null;

// Called once from main.tsx. A callback avoids a circular import
// (store -> slices -> api -> store).
export function setupInterceptors(handler: () => void) {
  onUnauthorized = handler;
}

interface ErrorBody {
  message?: string;
  errors?: FieldErrors;
}

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    // acts as a type guard
    if (!axios.isAxiosError(error)) return Promise.reject(error);

    // No response at all: server down or network problem
    if (!error.response) {
      return Promise.reject(
        new ApiError(
          0,
          "Can't reach the server. Check your connection and try again.",
        ),
      );
    }

    const { status, data } = error.response;
    const body: ErrorBody =
      typeof data === "object" && data !== null ? data : {};

    // 401 on login means wrong credentials, not "session expired"
    if (status === 401 && error.config?.url !== "/auth/login") {
      onUnauthorized?.();
    }

    return Promise.reject(
      new ApiError(
        status,
        body.message ?? "Something went wrong. Please try again.",
        body.errors,
      ),
    );
  },
);
