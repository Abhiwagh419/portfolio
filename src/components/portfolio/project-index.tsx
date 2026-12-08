import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ScreenshotPlaceholder } from "@/components/portfolio/screenshot-placeholder";

export function ProjectIndex() {
  return (
    <div className="project-index" role="list" aria-label="Selected projects">
      <div className="project-index-head" aria-hidden="true">
        <span>No.</span>
        <span>Project / brief</span>
        <span>Stack</span>
        <span>Preview</span>
        <span>State</span>
        <span>Year</span>
        <span />
      </div>
      {projects.map((project, index) => (
        <Link
          key={project.slug}
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="project-row"
          data-reveal
          style={{ "--i": index } as CSSProperties}
          role="listitem"
          aria-label={`${project.name}: ${project.tagline}`}
        >
          <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="project-main">
            <span className="project-name">{project.name}</span>
            <span className="project-tagline">{project.tagline}</span>
          </span>
          <span className="project-tags" aria-label={`Stack: ${project.stack.join(", ")}`}>
            {project.stack.slice(0, 4).map((technology) => (
              <span className="stack-tag" key={technology}>
                {technology}
              </span>
            ))}
          </span>
          <span className="project-preview-cell" aria-hidden="true">
            <ScreenshotPlaceholder
              label={project.name}
              accent={project.accent}
              tone={index}
              imageUrl={project.screenshots[0]?.imageUrl ?? null}
              compact
            />
          </span>
          <span className="project-meta">
            <span
              className={`project-status${project.status === "In progress" ? " status-in-progress" : ""}`}
            >
              {project.status}
            </span>
          </span>
          <span className="project-meta project-year">{project.year}</span>
          <ArrowUpRight className="row-arrow" aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
