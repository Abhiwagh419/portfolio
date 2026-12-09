const tools = [
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "Python",
  "Flask",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "Tailwind CSS",
  "PyTorch",
  "OpenCV",
  "Git",
];

export function TechMarquee() {
  return (
    <div className="tech-marquee site-shell" role="img" aria-label={`Tools: ${tools.join(", ")}`}>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul className="marquee-set" key={copy}>
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
