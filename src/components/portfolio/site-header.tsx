import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";

const navigation = [
  { label: "Work", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "How I build", id: "how-i-build" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

import { ThemeToggle } from "@/components/portfolio/theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-header site-shell">
      <Link to="/" className="site-identity" aria-label={`${site.name}, home`}>
        <span className="identity-mark" aria-hidden="true">
          A
        </span>
        <span className="identity-name">{site.name}</span>
        <span className="identity-note">Portfolio, 2026</span>
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <a
            key={item.id}
            href={`/#${item.id}`}
            className={item.id === "contact" ? "nav-cta" : undefined}
          >
            {item.label}
          </a>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
