import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ThemeProvider } from "next-themes";
import "./lightGreenIndex.css";
import App from "./App";
import { store } from "@/app/store";
import { queryClient } from "@/app/queryClient";
import { setupInterceptors } from "@/api/axios";
import { clearUser } from "@/store/authSlice";
import { Toaster } from "@/components/ui/sonner";

// Any 401 from a protected endpoint means the session is gone
setupInterceptors(() => {
  store.dispatch(clearUser());
  queryClient.clear();
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <App />
          <Toaster richColors />
          {/* <ReactQueryDevtools initialIsOpen={false} /> */}
        </QueryClientProvider>
      </Provider>
    </ThemeProvider>
  </StrictMode>,
);
