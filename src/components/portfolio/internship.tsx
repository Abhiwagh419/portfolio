import { useEffect, useState } from "react";

const START = Date.UTC(2026, 11, 9);
const END = Date.UTC(2027, 5, 9);
const DAY = 86_400_000;
const TOTAL_DAYS = Math.round((END - START) / DAY);

const scope = [
  "Frontend development",
  "Backend development",
  "REST API integration",
  "Database management",
  "Testing and debugging",
  "Application maintenance",
  "Code reviews",
  "Technical discussions",
  "Documentation",
];

/** Current internship, with a progress bar computed from the real start and end dates. */
export function Internship() {
  const [day, setDay] = useState(0);
  useEffect(() => {
    const d = Math.floor((Date.now() - START) / DAY) + 1;
    setDay(Math.max(0, Math.min(TOTAL_DAYS, d)));
  }, []);
  const month = Math.min(6, Math.max(1, Math.ceil((day / TOTAL_DAYS) * 6)));
  return (
    <article className="internship" data-reveal>
      <p className="eyebrow">Dec 2026 to Jun 2027 · Six-month internship · Hybrid</p>
      <h3>Full Stack Developer Intern</h3>
      <p className="internship-company">Infinity Automation Systems Pvt. Ltd., Pune</p>
      <p className="body-copy">
        A Pune company, founded in 2006, that builds industrial automation: assembly lines, leak
        testing machines, Andon systems and vision inspection systems. I work with the software
        development team under a reporting manager.
      </p>
      <div className="internship-progress" role="img" aria-label={`Day ${day} of ${TOTAL_DAYS}`}>
        <span style={{ width: `${(day / TOTAL_DAYS) * 100}%` }} />
      </div>
      <p className="internship-meta">
        Day {day} of {TOTAL_DAYS} · Month {month} of 6
      </p>
      <p className="internship-label">Scope of the role</p>
      <ul className="internship-scope">
        {scope.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
