/* eslint-disable react-refresh/only-export-components */
import { useEffect } from "react";
import { useFavorites } from "../context/FavoritesContext";

//// wrapper that compares data in context and data in storage
/// created in an attempt to show why we should not double-wrap in a context provider
export function useDebugFavorites(componentName) {
  const { favorites } = useFavorites();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites") || "[]");
    const inSync = favorites.length !== stored.length;
    const status = inSync ? "!!!NOT!!!" : "OK";

    console.log(status, componentName, {
      contextProvider: favorites.length,
      localStorage: stored.length,
    });
  }, [favorites, componentName]);
}

export default function DebugProvider({ children, name }) {
  useDebugFavorites(name);
  return <>{children}</>;
}
