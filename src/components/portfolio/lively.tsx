import { useEffect, useRef, useState } from "react";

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
  ["Dec 2026", "Full Stack Developer Intern at Infinity Automation Systems, Pune (hybrid)."],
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
