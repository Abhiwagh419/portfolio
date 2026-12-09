import type { CSSProperties } from "react";

type Segment = [kind: "k" | "a" | "s" | "p", text: string];

// Only facts that are already on the page: name, city, studies, stack, availability.
const lines: Segment[][] = [
  [
    ["k", "const"],
    ["p", " me = {"],
  ],
  [
    ["p", "  "],
    ["a", "name"],
    ["p", ": "],
    ["s", '"Abhishek Wagh"'],
    ["p", ","],
  ],
  [
    ["p", "  "],
    ["a", "city"],
    ["p", ": "],
    ["s", '"Mumbai"'],
    ["p", ","],
  ],
  [
    ["p", "  "],
    ["a", "studying"],
    ["p", ": "],
    ["s", '"Computer Engineering"'],
    ["p", ","],
  ],
  [
    ["p", "  "],
    ["a", "builds"],
    ["p", ": ["],
    ["s", '"React"'],
    ["p", ", "],
    ["s", '"Node"'],
    ["p", ", "],
    ["s", '"Python"'],
    ["p", "],"],
  ],
  [
    ["p", "  "],
    ["a", "openTo"],
    ["p", ": "],
    ["s", '"Internships 2027"'],
    ["p", ","],
  ],
  [["p", "};"]],
];

export function HeroCodeCard() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-parallax">
        <div className="code-card">
          <div className="code-toolbar">
            <span />
            <span />
            <span />
            <b>portfolio.ts</b>
          </div>
          <pre className="code-body">
            {lines.map((segments, n) => {
              const length = segments.reduce((sum, [, text]) => sum + text.length, 0);
              return (
                <span
                  className="code-line"
                  key={n}
                  style={{ "--n": n, "--ch": length } as CSSProperties}
                >
                  {segments.map(([kind, text], i) => (
                    <span className={`code-${kind}`} key={i}>
                      {text}
                    </span>
                  ))}
                </span>
              );
            })}
            <span className="code-caret" />
          </pre>
        </div>
      </div>
    </div>
  );
}
