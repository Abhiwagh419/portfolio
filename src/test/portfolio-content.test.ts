import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

describe("portfolio project records", () => {
  it("lists the five projects in display order", () => {
    expect(projects.map((project) => project.name)).toEqual([
      "QuickConcession",
      "InterVue",
      "MadeForYou",
      "Orbit",
      "FakeDetect AI",
    ]);
    expect(projects.map((project) => project.order)).toEqual([1, 2, 3, 4, 5]);
  });

  it("uses unique slugs", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("keeps the live links from the resume", () => {
    const bySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));
    expect(bySlug["quickconcession"]?.liveUrl).toBe("https://quickconcession.online");
    expect(bySlug["intervue"]?.liveUrl).toBe("https://intervue.site");
    expect(bySlug["orbit"]?.liveUrl).toBe("https://orbit-evaluator.vercel.app/");
  });

  it("only uses GitHub links under the owner's account or the InterVue team organisation", () => {
    const allowed = [`${site.githubUrl}/`, "https://github.com/intervueofficial/"];
    for (const project of projects) {
      if (project.githubUrl) {
        expect(allowed.some((prefix) => project.githubUrl!.startsWith(prefix))).toBe(true);
      }
    }
  });

  it("has a live link for MadeForYou and a repo link for InterVue", () => {
    const bySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));
    expect(bySlug["madeforyou"]?.liveUrl).toContain("madeforyou");
    expect(bySlug["intervue"]?.githubUrl).toBe("https://github.com/intervueofficial/InterVue");
  });

  it("has real copy and three screenshot slots for every project", () => {
    for (const project of projects) {
      expect(project.overview.length).toBeGreaterThan(40);
      expect(project.decisions.length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.screenshots).toHaveLength(3);
      expect(project.accent).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
  });
});
