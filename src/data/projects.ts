export type ProjectStatus = "Live" | "In progress" | "Completed";

export type ProjectScreenshot = {
  id: string;
  label: string;
  imageUrl: string | null;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  year: string;
  role: string;
  format: string;
  stack: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  overview: string;
  problem: string;
  solution: string;
  decisions: string[];
  features: string[];
  flow: string[];
  /** Base colour for the screenshot placeholders until real images are added. */
  accent: string;
  screenshots: ProjectScreenshot[];
  order: number;
};

// Swap imageUrl for a path in /public (e.g. "/shots/quickconcession-1.png") to show a real screenshot.
const shots = (): ProjectScreenshot[] => [
  { id: "screen-01", label: "Screenshot 01", imageUrl: null },
  { id: "screen-02", label: "Screenshot 02", imageUrl: null },
  { id: "screen-03", label: "Screenshot 03", imageUrl: null },
];

export const projects: Project[] = [
  {
    slug: "quickconcession",
    name: "QuickConcession",
    tagline: "Student railway concession applications, handled in one web app.",
    status: "Live",
    year: "2026",
    role: "Solo: design, frontend, backend, deployment",
    format: "Individual project",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "JWT",
    ],
    liveUrl: "https://quickconcession.online",
    githubUrl: "https://github.com/Abhiwagh419/QuickConcession",
    overview:
      "QuickConcession moves the student railway concession process online. Students apply and follow the status of their application, and staff review and process it from their own side of the same system.",
    problem:
      "A concession application means forms, staff approvals and repeated follow-ups, and the student rarely knows where it stands. I wanted one place where an application can be submitted, reviewed and tracked.",
    solution:
      "I built separate student and staff workflows with login, a status for every application, and a PostgreSQL database behind a Node and Express API. Applications expire automatically, and the whole thing is deployed and in use.",
    features: [
      "Student applications with live status tracking",
      "Staff-side review and processing",
      "Login for students and staff",
      "Automatic expiry of applications",
    ],
    flow: ["React client", "Express API with JWT", "Prisma", "PostgreSQL"],
    decisions: [
      "Two roles, two workflows: students and staff each see only what they need.",
      "JWT-based authentication for both roles.",
      "Applications expire automatically, so stale requests don't sit open.",
      "Prisma for database access, so the schema stays typed and easy to change.",
      "Frontend on Vercel, API on Render and PostgreSQL on Neon.",
    ],
    accent: "#B5532F",
    screenshots: shots(),
    order: 1,
  },
  {
    slug: "intervue",
    name: "InterVue",
    tagline: "AI-assisted hiring and technical interviews, in the browser.",
    status: "Live",
    year: "2026",
    role: "Full-stack developer (frontend and backend)",
    format: "Final-year diploma project, team of 3",
    stack: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Monaco Editor", "MediaPipe"],
    liveUrl: "https://intervue.site",
    githubUrl: "https://github.com/intervueofficial/InterVue",
    overview:
      "InterVue is a platform for hiring and technical interviews. Recruiters run interviews and assessments, and candidates take them in the browser with a real code editor and identity checks.",
    problem:
      "Remote technical interviews raise two questions: is the right person on the other side, and how do you assess their code fairly without a shared screen? Our diploma project tries to answer both in one platform.",
    solution:
      "I worked on core frontend and backend features: candidate and recruiter workflows, API integration, authentication and database operations, the Monaco-based coding environment, and the candidate identity-verification feature. The team also integrated AI-powered evaluation and interview features.",
    features: [
      "Candidate and recruiter workflows",
      "Collaborative coding in Monaco Editor",
      "Candidate identity verification",
      "AI-powered candidate evaluation",
    ],
    flow: ["React client", "Node and Express API", "MongoDB", "Gemini API"],
    decisions: [
      "Monaco Editor for browser-based coding assessments that feel like a real editor.",
      "MediaPipe for candidate identity verification during interviews.",
      "Gemini API for AI-assisted candidate evaluation.",
      "Separate candidate and recruiter workflows over one Node and Express API.",
    ],
    accent: "#2F5D62",
    screenshots: shots(),
    order: 2,
  },
  {
    slug: "madeforyou",
    name: "MadeForYou",
    tagline: "A page builder for personal tribute pages, no code needed.",
    status: "Live",
    year: "2026",
    role: "Solo: design, frontend, backend",
    format: "Individual project",
    stack: ["React", "TypeScript", "Vite", "Hono", "Cloudflare D1", "Clerk", "Zod"],
    liveUrl: "https://1339da4d.madeforyou-9pj.pages.dev/",
    githubUrl: "https://github.com/Abhiwagh419/MadeForYou",
    overview:
      "MadeForYou lets anyone build a personalised digital tribute page through a guided flow, a set of templates and a visual editor, then share it with a link.",
    problem:
      "Making something personal for a birthday, an anniversary or a farewell usually means a generic card or a lot of design work. I wanted a builder where the person only has to bring the photos and the words.",
    solution:
      "The editor renders pages from 26 content block types and 76 templates, including galleries, timelines, quizzes, countdowns and guest interaction. A Hono API with Cloudflare D1 stores the pages, and publishing controls decide who can see them and when.",
    features: [
      "Guided creation flow and visual page editor",
      "26 content block types and 76 templates",
      "Private pages, passwords, scheduled unlock and expiry",
      "WhatsApp links, QR codes and story images",
    ],
    flow: ["React editor", "Hono API with Zod", "Cloudflare D1", "Shared page"],
    decisions: [
      "One modular block renderer, so a new block type slots into every template.",
      "Zod schemas validate content on the way in, and D1 migrations track every schema change.",
      "Access control: shareable URLs, private pages, passwords, scheduled unlocking and expiry.",
      "Sharing built in: WhatsApp links, QR codes and downloadable story images.",
      "Clerk for authentication instead of rolling my own.",
    ],
    accent: "#6B3E5E",
    screenshots: shots(),
    order: 3,
  },
  {
    slug: "orbit",
    name: "Orbit",
    tagline: "Monthly staff rosters that check their own rules.",
    status: "Live",
    year: "2026",
    role: "Solo: design, frontend, database, deployment",
    format: "Individual project, built for a technical assessment",
    stack: ["JavaScript", "Vite", "Supabase", "PostgreSQL", "Row Level Security", "Vercel"],
    liveUrl: "https://orbit-evaluator.vercel.app/",
    githubUrl: "https://github.com/Abhiwagh419/Orbit",
    overview:
      "Orbit plans and manages monthly employee rosters across brands, processes and operational pods. A manager configures the rules, generates a draft, reviews coverage gaps and publishes only a roster that passes validation.",
    problem:
      "A roster is a scheduling problem, not a calendar. Each process needs a set number of eligible people on certain days, while employees have weekly offs and leave, and different processes follow different operating calendars.",
    solution:
      "Orbit solves the whole month at once with a min-cost maximum-flow scheduler, then a separate validator re-checks the result. A change-impact preview suggests replacements when someone becomes unavailable, and the manager decides what to apply.",
    features: [
      "Monthly roster generation",
      "Separate rule validator",
      "Replacement suggestions when someone drops out",
      "Publishing only when validation passes",
    ],
    flow: ["Rules and leave", "Min-cost max-flow scheduler", "Validator", "Supabase PostgreSQL"],
    decisions: [
      "Hard rules (availability, eligibility, one shift a day, minimum coverage) can never be overridden by preferences.",
      "A separate validator recalculates demand instead of trusting the generator.",
      "PostgreSQL re-checks coverage at publish time, and stale saves are rejected by revision number.",
      "Gaps stay visible instead of being filled with an ineligible employee.",
      "The README lists the current limits openly, such as browser-side generation and a manager-only interface.",
    ],
    accent: "#3B4A7A",
    screenshots: shots(),
    order: 4,
  },
  {
    slug: "fakedetect-ai",
    name: "FakeDetect AI",
    tagline: "Image analysis that shows its reasoning, not just a verdict.",
    status: "Completed",
    year: "2026",
    role: "Solo: model, backend, frontend",
    format: "Individual project",
    stack: ["Python", "Flask", "PyTorch", "ResNet18", "OpenCV", "React", "SQLite"],
    liveUrl: null,
    githubUrl: "https://github.com/Abhiwagh419/FakeDetect",
    overview:
      "FakeDetect AI examines an image with a classifier and with classic digital-forensics checks, then produces a report so the person can see why it reached its answer.",
    problem:
      "A single fake-or-real score is hard to trust. I wanted to pair a model's prediction with evidence a person can inspect.",
    solution:
      "A ResNet18 classifier gives the prediction, and Grad-CAM shows which parts of the image drove it. The app also extracts image metadata, computes cryptographic hashes and runs Error Level Analysis. A Flask backend serves a React interface that generates the report.",
    features: [
      "ResNet18 image classification",
      "Grad-CAM visual explanations",
      "Metadata, hashing and Error Level Analysis",
      "Report generation",
    ],
    flow: ["Image upload", "Flask API", "Model and forensic checks", "Report"],
    decisions: [
      "Grad-CAM heatmaps so a prediction can be questioned instead of just accepted.",
      "Forensic signals (metadata, hashing, Error Level Analysis) alongside the model.",
      "Flask for the analysis API and React for the interface, so the Python tooling stays in one place.",
      "SQLite for storing reports, which keeps setup simple.",
    ],
    accent: "#6B7A3A",
    screenshots: shots(),
    order: 5,
  },
];
