// app/queryClient.ts
import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "@/api/apiError";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      // Don't retry 4xx errors (404, 401...). Retrying can't fix them.
      retry: (failureCount, error) => {
        if (
          error instanceof ApiError &&
          error.status >= 400 &&
          error.status < 500
        )
          return false;
        return failureCount < 2;
      },
    },
  },
});
