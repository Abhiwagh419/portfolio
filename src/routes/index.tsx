import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Github, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TechMarquee } from "@/components/portfolio/tech-marquee";
import { ContactForm } from "@/components/portfolio/contact-form";
import { CopyEmailButton } from "@/components/portfolio/copy-email-button";
import { ProjectIndex } from "@/components/portfolio/project-index";
import { SectionLabel } from "@/components/portfolio/section-label";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SiteHeader } from "@/components/portfolio/site-header";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { HeroCodeCard } from "@/components/portfolio/hero-code-card";
import { CommandMenu, Doors, Journey, useLively } from "@/components/portfolio/lively";
import { pageSeo } from "@/lib/seo";
import { useDynamicPage } from "@/hooks/use-dynamic-page";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Abhishek Wagh : Full-stack Product Builder" },
      {
        name: "description",
        content:
          "Abhishek Wagh is an 18-year-old final-year Computer Engineering diploma student in Mumbai who builds full-stack products.",
      },
      { property: "og:title", content: "Abhishek Wagh : Full-stack Product Builder" },
      {
        property: "og:description",
        content:
          "Final-year Computer Engineering diploma student in Mumbai, building full-stack products from screen to database.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...pageSeo("/").meta,
    ],
    links: pageSeo("/").links,
  }),
});

function Index() {
  useDynamicPage();
  useLively();
  return (
    <div className="portfolio-site">
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <section className="home-hero site-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow hero-status">
              <i aria-hidden="true" /> Interning at Infinity Automation Systems
            </p>
            <h1 id="hero-title" className="hero-title">
              <span className="hero-hi">Hi, I’m</span>
              <span className="hero-title-last">Abhishek.</span>
            </h1>
            <p className="hero-roles">
              <span aria-hidden="true">I am a</span>
              <span className="sr-only">Full-stack developer</span>
              <span className="roles-tag">
                <span className="roles-window" aria-hidden="true">
                  <span className="roles-track">
                    {[
                      "Full-stack developer",
                      "React builder",
                      "API designer",
                      "Full-stack developer",
                    ].map((role, i) => (
                      <b key={i}>{role}</b>
                    ))}
                  </span>
                </span>
              </span>
            </p>
            <p className="hero-lede">
              I build full-stack products, from the first screen to the database behind it.
            </p>
            <div className="hero-actions">
              <Button asChild size="lg" className="portfolio-button primary-button">
                <a href="#work">
                  See work <ArrowDown aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="portfolio-button secondary-button"
              >
                <a href={site.resumeUrl} download="Abhishek-Wagh-Resume.pdf">
                  Download resume <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="hero-socials" aria-label="Contact and social links">
              <a className="ink-link" href={site.githubUrl} target="_blank" rel="noreferrer">
                <Github aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="ink-link" href={site.linkedInUrl} target="_blank" rel="noreferrer">
                <Linkedin aria-hidden="true" /> LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="ink-link" href={site.instagramUrl} target="_blank" rel="noreferrer">
                <Instagram aria-hidden="true" /> Instagram <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="ink-link" href={`mailto:${site.email}`}>
                <Mail aria-hidden="true" /> Email <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <aside
            className="hero-stamp"
            aria-label="Currently interning at Infinity Automation Systems"
          >
            <span className="stamp-topline">Now</span>
            <span className="stamp-main">Interning</span>
            <span className="stamp-bottomline">Infinity, Pune</span>
          </aside>
          <div className="hero-stack">
            <figure className="hero-photo">
              <picture>
                <source srcSet="/portrait.webp" type="image/webp" />
                <img
                  src="/portrait.jpg"
                  alt="Abhishek Wagh"
                  width={480}
                  height={600}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </figure>
            <HeroCodeCard />
          </div>
          <ul className="hero-chips" aria-hidden="true">
            {["React", "TypeScript", "Node.js", "PostgreSQL", "Python"].map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <dl className="hero-stats">
            {[
              ["5", "projects"],
              ["91.33%", "semester 4"],
              ["2027", "diploma"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <TechMarquee />

        <section id="work" className="portfolio-section site-shell" aria-labelledby="work-heading">
          <SectionLabel title="Work" />
          <div className="section-content">
            <div className="section-intro" data-reveal>
              <div>
                <h2 id="work-heading" className="section-heading">
                  Projects built
                  <br />
                  <span className="marker-word">end to end.</span>
                </h2>
              </div>
              <p className="section-aside">
                Five projects, from a live student platform to an image-forensics tool. Open a row
                for the decisions and details.
              </p>
            </div>
            <ProjectIndex />
          </div>
        </section>

        <section
          id="doors"
          className="portfolio-section site-shell"
          aria-labelledby="doors-heading"
        >
          <SectionLabel title="Projects" />
          <div className="section-content">
            <h2 id="doors-heading" className="section-heading" data-reveal>
              Magic happens <span className="marker-word">behind the doors.</span>
            </h2>
            <Doors projects={projects} />
          </div>
        </section>

        <section
          id="experience"
          className="portfolio-section site-shell"
          aria-labelledby="experience-heading"
        >
          <SectionLabel title="Experience" />
          <div className="section-content">
            <h2 id="experience-heading" className="section-heading" data-reveal>
              Where I’m <span className="marker-word">working.</span>
            </h2>
            <div className="xp">
              <article data-reveal>
                <p className="eyebrow">Dec 2026 to present · Internship · Hybrid</p>
                <h3>Full Stack Developer Intern</h3>
                <p>Infinity Automation Systems Private Limited, Pune</p>
              </article>
              <article data-reveal>
                <p className="eyebrow">Mar 2026 to Dec 2026</p>
                <h3>Team member, InterVue</h3>
                <p>Government Polytechnic Mumbai</p>
                <p className="body-copy">
                  Worked in a three-member team on full-stack development, architecture, real-time
                  interviews and deployment of an AI recruitment platform.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          id="how-i-build"
          className="portfolio-section site-shell"
          aria-labelledby="build-heading"
        >
          <SectionLabel title="How I build" />
          <div className="section-content build-content">
            <div className="build-copy" data-reveal>
              <h2 id="build-heading" className="section-heading">
                I like the parts
                <br />
                <span className="marker-word">that make it real.</span>
              </h2>
              <p className="body-copy">
                I work across the whole product: interfaces, authentication, databases, and
                deployment. The useful test is simple — can someone open it and get something done?
              </p>
            </div>
            <div className="stack-list" aria-label="Tools and technologies">
              <div className="stack-group" data-reveal>
                <h3>Languages</h3>
                <p>JavaScript, TypeScript, Python, Java, C</p>
              </div>
              <div className="stack-group" data-reveal>
                <h3>Frontend</h3>
                <p>React, HTML5, CSS3, Tailwind CSS</p>
              </div>
              <div className="stack-group" data-reveal>
                <h3>Backend</h3>
                <p>Node.js, Express, Flask, REST APIs, JWT</p>
              </div>
              <div className="stack-group" data-reveal>
                <h3>Data</h3>
                <p>PostgreSQL, MongoDB, SQLite, Prisma</p>
              </div>
              <div className="stack-group" data-reveal>
                <h3>Tools</h3>
                <p>Git, GitHub, Postman, PyTorch, OpenCV</p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="journey"
          className="portfolio-section site-shell"
          aria-labelledby="journey-heading"
        >
          <SectionLabel title="Journey" />
          <div className="section-content">
            <h2 id="journey-heading" className="section-heading" data-reveal>
              Let’s go <span className="marker-word">back in time.</span>
            </h2>
            <Journey />
          </div>
        </section>

        <section
          id="about"
          className="portfolio-section site-shell"
          aria-labelledby="about-heading"
        >
          <SectionLabel title="About" />
          <div className="section-content about-content">
            <div className="portrait-frame" data-reveal>
              <picture>
                <source srcSet="/portrait.webp" type="image/webp" />
                <img
                  className="portrait-image"
                  src="/portrait.jpg"
                  alt="Abhishek Wagh"
                  width="720"
                  height="867"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <span className="portrait-caption">Mumbai, 2026</span>
            </div>
            <div className="about-copy" data-reveal>
              <h2 id="about-heading" className="section-heading">
                Student by day.
                <br />
                <span className="marker-word">Builder after class.</span>
              </h2>
              <p className="body-copy">
                I’m Abhishek, an 18-year-old final-year diploma student in Computer Engineering. I
                enjoy taking a rough idea and staying with it until there’s something real to use.
              </p>
              <div className="education-line">
                <span className="eyebrow">Education</span>
                <p>Diploma in Computer Engineering</p>
                <p>Government Polytechnic Mumbai (Bandra), 2024 to 2027</p>
                <p>Semesters 1 to 3: 83.76%, 86.93%, 87.46%</p>
                <p>
                  Semester 4:{" "}
                  <span data-count="91.33" data-decimals="2" data-suffix="%">
                    91.33%
                  </span>
                </p>
                <p>
                  St. Mary’s Malankara High School, Class 10:{" "}
                  <span data-count="91.6" data-decimals="2" data-suffix="%">
                    91.60%
                  </span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="portfolio-section contact-section site-shell"
          aria-labelledby="contact-heading"
        >
          <SectionLabel title="Contact" />
          <div className="section-content contact-content">
            <div className="contact-intro" data-reveal>
              <h2 id="contact-heading" className="section-heading">
                Got a project?
                <br />
                <span className="marker-word">Let’s build it together.</span>
              </h2>
              <p className="body-copy">
                I’m currently interning as a full-stack developer. I’m always glad to talk.
              </p>
              <div className="contact-links">
                <a className="direct-email ink-link" href={`mailto:${site.email}`}>
                  <Mail aria-hidden="true" /> {site.email} <ArrowUpRight aria-hidden="true" />
                </a>
                <CopyEmailButton />
                <a className="direct-email ink-link" href={site.phoneHref}>
                  <Phone aria-hidden="true" /> {site.phone} <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <SiteFooter />
      <CommandMenu email={site.email} github={site.githubUrl} />
    </div>
  );
}
