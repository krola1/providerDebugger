import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/index.jsx";
import FavoritesProvider from "./context/FavoritesContext.jsx";
import DebugProvider from "./hooks/useDebugFavorites.jsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FavoritesProvider>
      {/* debugger is placed inside context to debug */}
      <DebugProvider name="main.jsx, yttre wrapper">
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </DebugProvider>
    </FavoritesProvider>
  </StrictMode>,
);
