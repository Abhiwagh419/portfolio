import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const read = (): Theme => (document.documentElement.dataset["theme"] === "dark" ? "dark" : "light");

/** Switches theme with a circular reveal from the click point (View Transitions API). */
export function toggleTheme(origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const next: Theme = read() === "dark" ? "light" : "dark";
  const apply = () => {
    root.dataset["theme"] = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be blocked */
    }
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.remove());
    const meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.content = next === "dark" ? "#17140f" : "#f4efe6";
    document.head.append(meta);
    window.dispatchEvent(new Event("themechange"));
  };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || still) return apply();
  root.classList.add("theme-switching");
  const x = origin?.x ?? innerWidth / 2,
    y = origin?.y ?? 0;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(apply);
  void transition.ready.then(() =>
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      {
        duration: 650,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        pseudoElement: "::view-transition-new(root)",
      },
    ),
  );
  void transition.finished.finally(() => root.classList.remove("theme-switching"));
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    setTheme(read());
    const sync = () => setTheme(read());
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      onClick={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: b.left + b.width / 2, y: b.top + b.height / 2 });
      }}
    >
      <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
    </button>
  );
}
