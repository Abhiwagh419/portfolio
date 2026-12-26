import { site } from "@/data/site";

/**
 * Social crawlers (LinkedIn, WhatsApp, X) and search engines need absolute URLs for
 * canonical links and share images. They are only emitted once `site.siteUrl` is set
 * in src/data/site.ts, so a relative or empty value is never published.
 */
export function absoluteUrl(path = "/"): string | null {
  if (!site.siteUrl) return null;
  return new URL(path, site.siteUrl).toString();
}

export function pageSeo(path: string) {
  const url = absoluteUrl(path);
  return {
    meta: url ? [{ property: "og:url", content: url }] : [],
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}

export function shareImageMeta() {
  const image = absoluteUrl("/og-share.png");
  if (!image) return [];
  return [
    { property: "og:image", content: image },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: "Abhishek Wagh, full-stack product builder from Mumbai" },
    { name: "twitter:image", content: image },
  ];
}

export function personJsonLd() {
  const url = absoluteUrl("/");
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    alternateName: site.name,
    jobTitle: "Computer Engineering student and full-stack developer",
    ...(url ? { url, image: absoluteUrl("/portrait.jpg") } : {}),
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Government Polytechnic Mumbai" },
    sameAs: [site.githubUrl, site.linkedInUrl, site.instagramUrl],
  });
}
