import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer site-shell">
      <p className="footer-note">Built by hand in Mumbai, {site.currentYear}</p>
      <nav className="footer-links" aria-label="Social links">
        <a href={site.githubUrl} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={site.linkedInUrl} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={site.instagramUrl} target="_blank" rel="noreferrer">
          Instagram
        </a>
        <a href={`mailto:${site.email}`}>Email</a>
      </nav>
    </footer>
  );
}
