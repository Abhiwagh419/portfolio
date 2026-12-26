import { toggleTheme } from "@/components/portfolio/theme-toggle";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Cursor spotlight on cards and rows, plus magnetic buttons. */
export function useLively() {
  useEffect(() => {
    if (reduced() || !window.matchMedia("(pointer: fine)").matches) return;
    let last: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>(
        ".project-row, .stack-group, .portfolio-button, .home-hero",
      );
      if (last && last !== el) last.style.translate = "";
      last = el;
      if (!el) return;
      const b = el.getBoundingClientRect();
      const x = e.clientX - b.left,
        y = e.clientY - b.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (el.matches(".portfolio-button"))
        el.style.translate = `${(x - b.width / 2) * 0.2}px ${(y - b.height / 2) * 0.35}px`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
}

const steps = [
  ["School", "St. Mary’s Malankara High School. Class 10: 91.60%."],
  ["2024", "Started the Computer Engineering diploma at Government Polytechnic Mumbai, Bandra."],
  ["Mar 2026", "Joined a three-member team building InterVue, an AI recruitment platform."],
  ["Sep 2026", "Tech Quiz, INFINITY FORUM 2026 at Government Polytechnic Thane (participation)."],
  [
    "Dec 2026",
    "Started a six-month Full Stack Developer internship at Infinity Automation Systems, Pune (hybrid), running to June 2027.",
  ],
];

/** Timeline whose line draws itself as you scroll. */
export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const update = () => {
      const b = list.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.75 - b.top) / b.height));
      list.style.setProperty("--p", String(reduced() ? 1 : p));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <ol className="journey" ref={ref}>
      {steps.map(([when, what]) => (
        <li key={when} data-reveal>
          <strong>{when}</strong>
          <span>{what}</span>
        </li>
      ))}
    </ol>
  );
}

/** Ctrl/Cmd + K menu for jumping around the page. */
export function CommandMenu({ email, github }: { email: string; github: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const open = () => {
    if (!ref.current?.open) ref.current?.showModal();
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <>
      <button type="button" className="command-trigger" onClick={open}>
        ⌘ Menu
      </button>
      <dialog
        ref={ref}
        className="command-menu"
        aria-label="Quick menu"
        onClick={() => ref.current?.close()}
      >
        {["work", "experience", "how-i-build", "journey", "about", "contact"].map((id) => (
          <a key={id} href={`#${id}`}>
            Go to {id.replace(/-/g, " ")}
          </a>
        ))}
        <a href={github} target="_blank" rel="noreferrer">
          Open GitHub
        </a>
        <button type="button" onClick={() => toggleTheme()}>
          Switch theme
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            void navigator.clipboard.writeText(email).then(() => setCopied(true));
          }}
        >
          {copied ? "Email copied" : "Copy email"}
        </button>
      </dialog>
    </>
  );
}

export const DOOR_COLORS = ["#d9442a", "#2f5d8a", "#6f9a7d", "#d9772b", "#5b5f77"];

type DoorProject = {
  slug: string;
  name: string;
  tagline: string;
  overview: string;
  stack: string[];
  features: string[];
  flow: string[];
  liveUrl: string | null;
};

/** One door per project. Opening a door floods it with light and reveals the project. */
export function Doors({ projects }: { projects: DoorProject[] }) {
  const [open, setOpen] = useState(-1);
  const wraps = useRef<(HTMLDivElement | null)[]>([]);
  const navigate = useNavigate();
  const p = projects[open];

  const dive = async (slug: string) => {
    const wrap = wraps.current[open];
    const go = () => navigate({ to: "/projects/$slug", params: { slug } });
    if (!wrap || reduced()) return void go();
    let r = wrap.getBoundingClientRect();
    if (r.top < 90 || r.bottom > innerHeight - 20) {
      wrap.scrollIntoView({ block: "center", behavior: "smooth" });
      await new Promise((done) => setTimeout(done, 800));
      r = wrap.getBoundingClientRect();
    }
    const cx = r.left + r.width / 2,
      cy = r.top + r.height * 0.6;
    const page = document.querySelector<HTMLElement>("main");
    const veil = document.createElement("div");
    veil.className = "door-dive";
    Object.assign(veil.style, {
      left: `${r.left}px`,
      top: `${r.top}px`,
      width: `${r.width}px`,
      height: `${r.height}px`,
      transformOrigin: `50% ${((cy - r.top) / r.height) * 100}%`,
    });
    document.body.append(veil);
    const scale = Math.max(innerWidth / r.width, innerHeight / r.height) * 3.2;
    const ease = "cubic-bezier(0.75, 0, 0.9, 0.4)";
    const settle = () =>
      new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    page?.animate(
      [
        { transformOrigin: `${cx}px ${cy + scrollY}px`, transform: "scale(1)" },
        { transformOrigin: `${cx}px ${cy + scrollY}px`, transform: "scale(1.6)" },
      ],
      { duration: 1300, easing: ease },
    );
    veil
      .animate([{ transform: "scale(1)" }, { transform: `scale(${scale})` }], {
        duration: 1300,
        easing: ease,
        fill: "forwards",
      })
      .finished.then(() => go())
      .then(settle)
      .then(() => {
        window.scrollTo(0, 0);
        document.querySelector<HTMLElement>("main")?.animate(
          [
            { transform: "scale(1.22)", opacity: 0, filter: "blur(10px)" },
            { transform: "scale(1)", opacity: 1, filter: "blur(0)" },
          ],
          { duration: 1500, easing: "cubic-bezier(0.16, 0.7, 0.2, 1)" },
        );
        return veil.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 1100,
          delay: 150,
          easing: "ease-out",
          fill: "forwards",
        }).finished;
      })
      .then(() => veil.remove())
      .catch(() => veil.remove());
    window.setTimeout(() => veil.remove(), 6000);
  };

  return (
    <>
      <div className="doors">
        {projects.map((project, i) => (
          <div
            key={project.slug}
            ref={(el) => {
              wraps.current[i] = el;
            }}
            className={`door-wrap${open === i ? " open" : ""}`}
            style={{ "--door": DOOR_COLORS[i % DOOR_COLORS.length] } as CSSProperties}
            data-reveal
          >
            <div className="door-inside" aria-hidden="true"></div>
            <button
              type="button"
              className="door"
              aria-expanded={open === i}
              aria-label={`${open === i ? "Close" : "Open"} the door to ${project.name}`}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span className="door-plate">{project.name}</span>
            </button>
          </div>
        ))}
      </div>
      <div className="door-detail" aria-live="polite">
        {p ? (
          <div key={p.slug} className="door-detail-body">
            <div>
              <h3>{p.name}</h3>
              <p className="body-copy">{p.overview}</p>
              <p className="path-line">{p.flow.join("  →  ")}</p>
              <ul className="door-chips">
                {p.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="door-links">
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="portfolio-button primary"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    void dive(p.slug);
                  }}
                >
                  Walk through the door
                </Link>
                {p.liveUrl ? (
                  <a
                    className="portfolio-button secondary"
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live site
                  </a>
                ) : null}
              </div>
            </div>
            <ul className="door-features">
              {p.features.map((f, n) => (
                <li key={f} style={{ "--i": n } as CSSProperties}>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="door-hint">Tap a door to step inside a project.</p>
        )}
      </div>
    </>
  );
}
