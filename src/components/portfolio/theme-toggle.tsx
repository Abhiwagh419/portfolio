import { Moon, Sun } from "lucide-react";

/**
 * Flips between the light "paper" theme and the dark one. The choice is stored in
 * localStorage and applied by a tiny inline script in the document head (see
 * src/routes/__root.tsx) before first paint, so there is no flash on load.
 */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const current =
      root.dataset["theme"] ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset["theme"] = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be blocked; the theme still applies for this visit */
    }
  };

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label="Toggle dark theme">
      <Moon className="icon-moon" aria-hidden="true" />
      <Sun className="icon-sun" aria-hidden="true" />
    </button>
  );
}
