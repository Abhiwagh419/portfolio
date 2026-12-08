import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PortfolioNotFound } from "@/components/portfolio/portfolio-not-found";
import { ScreenshotPlaceholder } from "@/components/portfolio/screenshot-placeholder";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  component: ProjectPage,
  head: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    const title = project ? `${project.name} — Abhishek Wagh` : "Page not found — Abhishek Wagh";
    const description = project
      ? `${project.tagline} Project details, stack, and technical notes by Abhishek Wagh.`
      : "This project page could not be found in Abhishek Wagh’s portfolio.";

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/projects/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/projects/${params.slug}` }],
    };
  },
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <PortfolioNotFound />;

  const index = projects.findIndex((item) => item.slug === project.slug);
  const previousProject = projects[(index + projects.length - 1) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <div className="portfolio-site project-page">
      <SiteHeader />
      <main id="main-content">
        <section className="project-hero site-shell" aria-labelledby="project-title">
          <Link className="project-back-link" to="/">
            <ArrowLeft aria-hidden="true" /> All work
          </Link>
          <div className="project-hero-copy">
            <h1 id="project-title" className="project-hero-title">
              {project.name}
            </h1>
            <p className="project-hero-tagline">{project.tagline}</p>
          </div>
          <p className="project-hero-stamp">{project.status.toUpperCase()}</p>
        </section>

        <div className="project-meta-strip site-shell">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Format</dt>
            <dd>{project.format}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
        </div>

        <section className="project-stack-row site-shell" aria-label="Technology stack">
          <p className="eyebrow">Stack</p>
          <div className="project-tags">
            {project.stack.map((technology) => (
              <span className="stack-tag" key={technology}>
                {technology}
              </span>
            ))}
          </div>
        </section>

        <div className="project-links site-shell">
          {project.liveUrl ? (
            <a className="ink-link" href={project.liveUrl} target="_blank" rel="noreferrer">
              Live site <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
          {project.githubUrl ? (
            <a className="ink-link" href={project.githubUrl} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <div className="project-content site-shell">
          <section className="project-copy-section">
            <h2>Overview</h2>
            <p>{project.overview}</p>
          </section>
          <section className="project-copy-section">
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </section>
          <section className="project-copy-section">
            <h2>What I built</h2>
            <p>{project.solution}</p>
          </section>
          <section className="project-copy-section">
            <h2>Technical decisions</h2>
            <ul>
              {project.decisions.map((decision) => (
                <li key={decision}>{decision}</li>
              ))}
            </ul>
          </section>

          <section className="project-gallery" aria-labelledby="gallery-heading">
            <div className="gallery-heading">
              <div>
                <h2 id="gallery-heading">Screenshots</h2>
              </div>
              <p className="eyebrow">
                {String(project.screenshots.length).padStart(2, "0")} frames
              </p>
            </div>
            <div className="gallery-grid">
              {project.screenshots.map((screenshot, shotIndex) => (
                <ScreenshotPlaceholder
                  key={screenshot.id}
                  label={`${project.name}: ${screenshot.label}`}
                  accent={project.accent}
                  tone={shotIndex}
                  imageUrl={screenshot.imageUrl}
                />
              ))}
            </div>
          </section>

          {previousProject && nextProject ? (
            <nav className="project-navigation" aria-label="Other projects">
              <Link
                className="project-nav-link"
                to="/projects/$slug"
                params={{ slug: previousProject.slug }}
              >
                <span className="project-nav-label">← Previous project</span>
                <strong>{previousProject.name}</strong>
              </Link>
              <Link
                className="project-nav-link"
                to="/projects/$slug"
                params={{ slug: nextProject.slug }}
              >
                <span className="project-nav-label">Next project →</span>
                <strong>{nextProject.name}</strong>
              </Link>
            </nav>
          ) : null}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
