import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Sticky pill menu that follows the section you are reading. */
export function ProjectRail({ items }: { items: [string, string][] }) {
  const [active, setActive] = useState(items[0]?.[0] ?? "");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    for (const [id] of items) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="project-rail" aria-label="On this page">
      {items.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          className={active === id ? "active" : undefined}
          aria-current={active === id ? "true" : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      setN(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1100);
        setN(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return <strong ref={ref}>{n}</strong>;
}

export function ProjectStats({ stats }: { stats: [number, string][] }) {
  return (
    <dl className="project-stats site-shell" data-reveal>
      {stats.map(([value, label]) => (
        <div key={label}>
          <dd>
            <CountUp to={value} />
          </dd>
          <dt>{label}</dt>
        </div>
      ))}
    </dl>
  );
}

/** The request path as connected nodes with a pulse travelling along the lines. */
export function Pipeline({ steps }: { steps: string[] }) {
  return (
    <ol className="pipe">
      {steps.map((step, i) => (
        <li key={step} className="pipe-step" style={{ "--i": i } as CSSProperties}>
          <span className="pipe-node">
            <small>{String(i + 1).padStart(2, "0")}</small>
            {step}
          </span>
          {i < steps.length - 1 ? <span className="pipe-line" aria-hidden="true" /> : null}
        </li>
      ))}
    </ol>
  );
}

export function FeatureCards({ items }: { items: string[] }) {
  return (
    <div className="fcards">
      {items.map((item, i) => (
        <article key={item} className="fcard" style={{ "--i": i } as CSSProperties}>
          <small>{String(i + 1).padStart(2, "0")}</small>
          <p>{item}</p>
        </article>
      ))}
    </div>
  );
}

/** Footer link to the next project, drawn as a small door that opens on hover. */
export function NextDoor({
  previous,
  next,
  color,
}: {
  previous: { slug: string; name: string };
  next: { slug: string; name: string; tagline: string };
  color: string;
}) {
  return (
    <nav className="next-door-nav" aria-label="Other projects" data-reveal>
      <Link className="prev-link" to="/projects/$slug" params={{ slug: previous.slug }}>
        <small>← Previous</small>
        <strong>{previous.name}</strong>
      </Link>
      <Link
        className="next-door"
        to="/projects/$slug"
        params={{ slug: next.slug }}
        style={{ "--door": color } as CSSProperties}
      >
        <span className="mini-door" aria-hidden="true">
          <i />
        </span>
        <span className="next-door-copy">
          <small>Next door</small>
          <strong>{next.name}</strong>
          <em>{next.tagline}</em>
        </span>
        <span className="next-door-arrow" aria-hidden="true">
          →
        </span>
      </Link>
    </nav>
  );
}
