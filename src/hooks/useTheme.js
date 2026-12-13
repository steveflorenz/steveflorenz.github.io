import { useCallback, useState } from "react";
import { safeSet } from "../utils/storage";

const KEY = "flo-portfolio-theme";

// Active theme ("light" | "dark") plus a toggle that persists the choice.
// index.html applies the saved theme before first paint, so we just read it back.
export default function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "light"
  );

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      safeSet(KEY, next);
      return next;
    });
  }, []);

  return { theme, toggle };
}
