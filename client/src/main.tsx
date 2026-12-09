// Library imports
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";

// Local imports
import { RouterProvider } from "react-router/dom";
import "./index.css";
import { queryClient } from "./api/query";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider.tsx";
import { router } from "./routes";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <RouterProvider router={router} />,
        <Toaster />
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>
);
