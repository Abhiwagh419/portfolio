import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PortfolioNotFound } from "@/components/portfolio/portfolio-not-found";
import { ScreenshotPlaceholder } from "@/components/portfolio/screenshot-placeholder";
import { DOOR_COLORS } from "@/components/portfolio/lively";
import {
  FeatureCards,
  NextDoor,
  Pipeline,
  ProjectRail,
  ProjectStats,
} from "@/components/portfolio/project-sections";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { projects } from "@/data/projects";
import { pageSeo } from "@/lib/seo";
import { useDynamicPage } from "@/hooks/use-dynamic-page";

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
        { name: "twitter:card", content: "summary_large_image" },
        ...pageSeo(`/projects/${params.slug}`).meta,
      ],
      links: pageSeo(`/projects/${params.slug}`).links,
    };
  },
});

function SplitTitle({ text }: { text: string }) {
  const words = text.split(" ");
  const starts = words.map((_, w) => words.slice(0, w).join("").length);
  return (
    <>
      {words.map((word, w) => (
        <span key={w}>
          <span className="split-word" aria-hidden="true">
            {Array.from(word).map((char, i) => (
              <span
                className="split-char"
                key={i}
                style={{ "--i": (starts[w] ?? 0) + i } as CSSProperties}
              >
                {char}
              </span>
            ))}
          </span>
          {w < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

function ProjectPage() {
  const { slug } = Route.useParams();
  useDynamicPage(slug);
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <PortfolioNotFound />;

  const hasScreenshots = project.screenshots.some((shot) => shot.imageUrl);
  const index = projects.findIndex((item) => item.slug === project.slug);
  const previousProject = projects[(index + projects.length - 1) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];
  const tint = DOOR_COLORS[index % DOOR_COLORS.length] ?? "#d9442a";

  return (
    <div className="portfolio-site project-page" style={{ "--tint": tint } as CSSProperties}>
      <div className="scroll-progress" aria-hidden="true" />
      <SiteHeader />
      <main id="main-content" key={project.slug}>
        <section className="project-hero site-shell" aria-labelledby="project-title">
          <Link className="project-back-link" to="/">
            <ArrowLeft aria-hidden="true" /> All work
          </Link>
          <div className="project-hero-copy">
            <h1 id="project-title" className="project-hero-title" aria-label={project.name}>
              <SplitTitle text={project.name} />
            </h1>
            <p className="project-hero-tagline">{project.tagline}</p>
          </div>
          <span className="project-hero-index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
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
              <span
                className="stack-tag"
                key={technology}
                style={{ "--i": project.stack.indexOf(technology) } as CSSProperties}
              >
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

        <ProjectStats
          stats={[
            [project.features.length, "key features"],
            [project.stack.length, "technologies"],
            [project.flow.length, "steps, end to end"],
          ]}
        />

        <div className="project-content site-shell">
          <ProjectRail
            items={[
              ["overview", "Overview"],
              ["problem", "Problem"],
              ["built", "What I built"],
              ["features", "Features"],
              ["flow", "How it works"],
              ["decisions", "Decisions"],
            ]}
          />
          <section className="project-copy-section" id="overview" data-reveal>
            <h2>Overview</h2>
            <p>{project.overview}</p>
          </section>
          <section className="project-copy-section" id="problem" data-reveal>
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </section>
          <section className="project-copy-section" id="built" data-reveal>
            <h2>What I built</h2>
            <p>{project.solution}</p>
          </section>
          <section className="project-copy-section" id="features" data-reveal>
            <h2>Key features</h2>
            <FeatureCards items={project.features} />
          </section>
          <section className="project-copy-section" id="flow" data-reveal>
            <h2>How it works</h2>
            <Pipeline steps={project.flow} />
          </section>
          <section className="project-copy-section" id="decisions" data-reveal>
            <h2>Technical decisions</h2>
            <ul className="decision-list">
              {project.decisions.map((decision, i) => (
                <li key={decision} style={{ "--i": i } as CSSProperties}>
                  {decision}
                </li>
              ))}
            </ul>
          </section>

          {hasScreenshots ? (
            <section className="project-gallery" aria-labelledby="gallery-heading" data-reveal>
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
                  <div
                    className="gallery-tile"
                    key={screenshot.id}
                    data-reveal
                    style={{ "--i": shotIndex } as CSSProperties}
                  >
                    <ScreenshotPlaceholder
                      label={`${project.name}: ${screenshot.label}`}
                      accent={project.accent}
                      tone={shotIndex}
                      imageUrl={screenshot.imageUrl}
                    />
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <section className="project-cta" aria-labelledby="cta-heading" data-reveal>
              <p className="eyebrow">{project.liveUrl ? "See it running" : "Read the source"}</p>
              <h2 id="cta-heading">
                {project.liveUrl ? (
                  <>
                    Open <span className="marker-word">{project.name}</span> and try it.
                  </>
                ) : (
                  <>
                    Browse the code behind <span className="marker-word">{project.name}</span>.
                  </>
                )}
              </h2>
              <div className="project-cta-actions">
                {project.liveUrl ? (
                  <Button asChild size="lg" className="portfolio-button primary-button">
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Visit live site <ArrowUpRight aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}
                {project.githubUrl ? (
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="portfolio-button secondary-button"
                  >
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      View on GitHub <ArrowUpRight aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}
              </div>
            </section>
          )}

          {previousProject && nextProject ? (
            <NextDoor
              previous={previousProject}
              next={nextProject}
              color={DOOR_COLORS[(index + 1) % DOOR_COLORS.length] ?? tint}
            />
          ) : null}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
