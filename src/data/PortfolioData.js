// Single source of truth for all copy and project data.
// Plain data only: no component imports here (fixes the old circular import
// caused by the `tabs` map, which now lives in components/Desktop.jsx).

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://jpadelasalas-portfoliov2.vercel.app",
  name: "JP-OS",
  version: "JP-OS 4.0",
  title: "John Patrick de las Alas — Laravel & React Developer (EHR, HL7 v2)",
  description:
    "John Patrick de las Alas builds Laravel and React systems: EHR clinical platforms, HL7 v2 integrations, concurrency-safe marketplaces and multi-tenant SaaS. I design for the what-ifs, not just the happy path.",
  keywords: [
    "John Patrick de las Alas",
    "jpadelasalas",
    "Laravel developer",
    "React developer",
    "full-stack developer Philippines",
    "EHR developer",
    "HL7 v2 integration",
    "healthcare software engineer",
    "TypeScript",
    "PostgreSQL",
    "Supervisor Developer",
  ],
};

export const profile = {
  name: "John Patrick de las Alas",
  givenName: "John Patrick",
  familyName: "de las Alas",
  handle: "jpadelasalas",
  role: "Supervisor Developer", // official title: used in career.log + structured data
  focus: "Full-stack · Laravel / React · EHR · HL7 v2", // what the hero highlights
  tagline: "I design for the what-ifs, not just the happy path.",
  email: "jpadelasalas@gmail.com",
  photo: "/JP.jpg",
  photoAlt: "Portrait of John Patrick de las Alas",
  sticker: "cum laude",
  resume: "/Resume.pdf",
  school: "Southern Luzon State University",
  country: "PH",
  bio: [
    "I'm a full-stack developer working in Laravel and React, with a solid foundation in RDBMS and system design. My work ranges from transactional audit trails and concurrency-safe inventory to multi-tenant SaaS integrations, HL7 v2 interfaces, and drag-and-drop form builders. I plan for the cases most people skip: the race condition, the stale lock, the order that arrives twice.",
    "I graduated cum laude from Southern Luzon State University (SLSU). Fully committed to life-long learning, I have a strong passion for logic and algorithms; the blend of creativity and technology, and the endless opportunities for discovery, keeps me building. Outside of coding, I enjoy gaming, staying active, and music.",
  ],
};

// Social Links
export const socialLinks = [
  { id: "github", name: "GitHub", url: "https://github.com/jpadelasalas" },
  { id: "linkedin", name: "LinkedIn", url: "https://linkedin.com/in/jpadelasalas/" },
];

// Desktop windows: id, file-style title, human label, title-bar gradient.
export const windows = [
  { id: "about", title: "hello_world.exe", label: "About", icon: "about", color: ["#7A1240", "#D9536F"], wide: true },
  { id: "projects", title: "C:\\projects", label: "Projects", icon: "folder", color: ["#0A246A", "#3A6EA5"], wide: true },
  { id: "career", title: "career.log", label: "Career", icon: "terminal", color: ["#0F4D3A", "#3E9C7A"] },
  { id: "skills", title: "skills.cfg", label: "Skills", icon: "gear", color: ["#6B4300", "#C58F22"] },
  { id: "contact", title: "new_message.eml", label: "Contact", icon: "mail", color: ["#3B1A6E", "#8C5AA8"] },
  { id: "trash", title: "Recycle Bin", label: "Recycle Bin", icon: "trash", color: ["#3E3E4E", "#8A8AA0"], closed: true },
];

// Skill chips, grouped
export const skillGroups = {
  languages: ["PHP", "TypeScript", "JavaScript", "SQL", "HTML5", "CSS3"],
  frontend: ["React", "Next.js", "Tailwind CSS", "Redux", "Zustand", "TanStack Query", "Vite Module Federation", "Bootstrap", "jQuery"],
  backend: ["Laravel", "Eloquent", "Laravel Queues", "Sanctum", "Passport (OAuth2)", "JWT", "Node.js", "Express", "REST APIs", "HL7 v2"],
  data: ["MySQL", "PostgreSQL", "SQL Server", "Query optimization", "Indexing", "Eager loading"],
  ship_it: ["Git", "GitHub Actions", "Docker", "Playwright", "PowerShell", "Vercel", "Cloudflare Pages", "Render", "Composer", "npm"],
  ai_pair: ["Claude Code", "OpenAI Codex"],
};

// Project filters
export const projectNavs = {
  All: "All",
  Personal: "Personal",
  Professional: "Professional",
};

// Recycle Bin
export const recycleBin = {
  files: ["happy_path_only.js", "untested_hotfix_FINAL_v3.php", "SELECT_star_in_a_loop.sql"],
  restoreLabel: "Restore all",
  denied: "Access denied. Some things stay deleted.",
};

// List of Projects. `image: null` or `url: null` are handled by the UI
// (gray placeholder / on-premise note).
export const projectList = {
  common_market: {
    image: "/common_market.png",
    title: "Common Market",
    role: "Sole Developer",
    type: "Personal",
    url: "https://cm-shell.pages.dev",
    stack: ["React", "TypeScript", "Vite Module Federation", "Laravel", "PostgreSQL", "Docker", "Playwright", "Claude Code", "OpenAI Codex"],
    summary: "Microfrontend marketplace with idempotent, oversell-safe checkout.",
    label:
      "A multi-seller marketplace built as a microfrontend system: a React + TypeScript shell loads independently deployed storefront, seller and admin apps at runtime through Vite Module Federation, backed by a Laravel modular monolith on PostgreSQL. Features idempotent checkout split per seller, oversell-safe inventory verified with real concurrency tests, versioned remote releases with rollback, and Playwright end-to-end and accessibility coverage, deployed on Cloudflare Pages, Render and Neon. Planning and UI/UX were done with OpenAI Codex; the code was written with Anthropic's Claude under my direction.",
  },
  releaselens: {
    image: "/releaselens.png",
    title: "ReleaseLens",
    role: "Sole Developer",
    type: "Personal",
    url: "https://github.com/jpadelasalas/releaselens",
    stack: ["React", "TypeScript", "Tailwind CSS", "Laravel", "PostgreSQL", "Laravel Queues", "GitHub App API", "Docker"],
    summary: "Multi-tenant SaaS that surfaces pull-request review bottlenecks.",
    label:
      "A multi-tenant SaaS built with React and Laravel that surfaces pull-request review-flow bottlenecks, like median review time, stale PRs, and attention flags, through a read-only GitHub App integration. Includes a deterministic no-signup demo workspace, Docker deployment, and CI with accessibility and end-to-end test coverage.",
  },
  supplylink: {
    image: "/supplylink.png",
    title: "SupplyLink",
    role: "Sole Developer",
    type: "Personal",
    url: "https://supplylink-fawn.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    summary: "B2B wholesale marketplace with a transactional audit trail.",
    label:
      "A multi-vendor B2B wholesale marketplace built with Next.js and PostgreSQL, where buyers submit purchase orders across vendors and every state change (confirm, ship, deliver, dispute) is written to an immutable audit trail in the same transaction as the change itself. Handles oversell-safe inventory under concurrency and tier-based bulk pricing, with a writable no-signup demo seeded for buyer, vendor, and admin roles.",
  },
  task_management: {
    image: "/task_management.png",
    title: "Task Management & Analytics",
    role: "Sole Developer",
    type: "Personal",
    url: "https://task-management-frontend-laiw.onrender.com",
    stack: ["React", "Laravel", "Node.js", "Express", "JWT", "SQL"],
    summary: "Laravel API plus a Node microservice for analytics and exports.",
    label:
      "A role-based task management platform split across a Laravel API (JWT auth, task/team CRUD) and a separate Node/Express microservice (notifications, analytics, CSV/XLSX export, scheduled digests) that talks to Laravel over HTTP using a shared-secret service token, with a React frontend consuming both.",
  },
  his: {
    image: "/his.png",
    title: "Hospital Information",
    role: "Full-stack Developer",
    type: "Professional",
    url: null,
    stack: ["React", "JavaScript", "Tailwind CSS", "Laravel", "SQL", "HL7 v2"],
    summary: "Hospital platform with CPOE and HL7 v2 lab/radiology integration.",
    label:
      "A hospital management platform covering patient records, CPOE electronic ordering, and case ordering across labs, radiology, and diagnostics. I built the HL7 v2 integration layer connecting the hospital to third-party laboratory (LIS) and radiology (RIS) providers, constructing, parsing, and acknowledging MSH, PID, PV1, OBR, OBX, ORM, and ACK segments so orders and results flow between systems without manual re-entry.",
  },
  clinical_docs: {
    image: "/clinical_docs.png",
    title: "Clinical Document",
    role: "Back-end Developer / API",
    type: "Professional",
    url: null,
    stack: ["Laravel", "React", "SQL Server", "JavaScript", "jQuery"],
    summary: "EHR form builder with heartbeat-based form locking.",
    label:
      "A drag-and-drop custom form builder for a hospital EHR system: admins visually design clinical forms with a row-based layout, resizable fields, conditional inputs, and live preview, assign them per department, and store them as reusable JSON templates. Backed by session-based form locking with heartbeat renewal to prevent concurrent edits, plus audit-trail and census reporting.",
  },
  schedule_tracker: {
    image: "/schedule_tracker.png",
    title: "Schedule Tracker",
    role: "Freelance Project",
    type: "Professional",
    url: null,
    stack: ["React", "Tailwind CSS", "Laravel", "SQL"],
    summary: "Employee scheduling with automatic same-day email reminders.",
    label:
      "An on-premise employee scheduling system built with React and Laravel. It manages on-site work, field assignments, official business, and leave events, supports employee-specific notes, and automatically sends email reminders to users for events scheduled on the current day.",
  },
  e_projectdocs: {
    image: "/e_projectdocs.png",
    title: "E-ProjectDocs",
    role: "Freelance Project",
    type: "Professional",
    url: null,
    stack: ["React", "Tailwind CSS", "Laravel", "SQL"],
    summary: "Engineering document repository with controlled downloads and archiving.",
    label:
      "An on-premise engineering document repository built with React and Laravel, focused on organizing project deliverables across their lifecycle. It centralizes project files per engineer, enables controlled downloads, and archives completed projects to preserve records and reduce document sprawl.",
  },
  cleanstack: {
    image: "/cleanstack.png",
    title: "React-Laravel Cleanstack",
    role: "Sole Developer",
    type: "Personal",
    url: "https://github.com/jpadelasalas/react-laravel-cleanstack",
    stack: ["React", "Tailwind CSS", "Laravel", "SQL"],
    summary: "Full-stack React + Laravel boilerplate with a clean structure.",
    label:
      "A clean and scalable full-stack boilerplate using React for the frontend and Laravel for the backend. Features organized folder structure, reusable components, and RESTful APIs for rapid and maintainable web app development.",
  },
  mini_erp: {
    image: "/mini_erp.png",
    title: "Mini ERP",
    role: "Sole Developer",
    type: "Personal",
    url: "https://mini-erp-pat.vercel.app/",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    summary: "Lightweight ERP for sales, inventory and employees.",
    label:
      "A lightweight Enterprise Resource Planning system covering core business operations such as sales, inventory, and employee management.",
  },
  portfoliov2: {
    image: "/portfoliov2.png",
    title: "Portfolio v2",
    role: "Sole Developer",
    type: "Personal",
    url: "https://jpadelasalas-portfoliov2.vercel.app/",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    summary: "Previous portfolio with animations and tabbed sections.",
    label:
      "An upgraded version of my portfolio with modern UI/UX, animations, and enhanced responsiveness. Focused on interactivity and better project presentation.",
  },
  portfolio: {
    image: "/portfolio.png",
    title: "Portfolio",
    role: "Sole Developer",
    type: "Personal",
    url: "https://jp-delasalas.vercel.app/",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    summary: "First portfolio, built with Next.js and TypeScript.",
    label:
      "A personal portfolio website showcasing my skills, projects, and experiences. Built with clean design and responsive layout to highlight my work.",
  },
  document_management: {
    image: "/document_management.png",
    title: "Document Management",
    role: "Freelance Project",
    type: "Professional",
    url: null,
    stack: ["Laravel", "SQL", "JavaScript", "jQuery", "Bootstrap 5"],
    summary: "Document control with secure storage and auto-generated reports.",
    label:
      "A system for managing documents with features like secure storage, retrieval, and automatic report generation for better document control.",
  },
  location_clearance: {
    image: "/location_clearance.png",
    title: "Location Clearance",
    role: "Freelance Project",
    type: "Professional",
    url: null,
    stack: ["PHP", "SQL", "JavaScript", "Bootstrap 5"],
    summary: "Locational clearance applications with automated reports.",
    label:
      "A system for processing and managing locational clearance applications, including form submissions and automated report generation.",
  },
  archival_system: {
    image: "/archival_system.png",
    title: "Digital Archival",
    role: "Freelance Project",
    type: "Professional",
    url: null,
    stack: ["PHP", "SQL", "JavaScript", "Bootstrap 5"],
    summary: "Newspaper archive: upload PDFs, read them online.",
    label:
      "A digital archive for newspapers, where users can upload PDF files and view them online for long-term e-storage and retrieval.",
  },
};

export const projectCount = Object.keys(projectList).length;

// Stat boxes on hello_world.exe. Entries with a `key` are replaced by live
// GitHub numbers when GITHUB_TOKEN is set (src/lib/github.js); `value` is the fallback.
export const stats = [
  { value: "4+", label: "years shipping" },
  { value: String(projectCount), label: "projects" },
  { key: "prs", value: "477", label: "PRs merged" },
  { key: "contributions", value: "1,150", label: "contributions / yr" },
];

// Career log. Titles stay official; bullets focus on the engineering work.
export const experienceData = {
  onedoc: {
    company: "One Document Corporation",
    title: "Supervisor Developer",
    year: "Feb 2026 - Present",
    desc: [
      "Lead developer on the EHR Clinical Documentation platform (Laravel 12, React 19, SQL Server): authored the repository and service architecture spanning 26 repositories, 31 services, 121 API endpoints, and 68 custom React hooks.",
      "Migrated authentication, form-locking, and utility endpoints from controller-embedded queries to a layered request/service/repository architecture, shrinking the form-lock controller from 525 to 83 lines across 48 files.",
      "Designed a TTL-based form-locking system with heartbeat renewal and automatic stale-lock expiry, preventing concurrent edits to the same clinical document across users and sessions.",
      "Own CI/CD and release engineering: GitHub Actions pipelines and PowerShell environment provisioning for test and production deployments.",
      "Built the clinical-record audit-trail service supporting access traceability.",
    ],
  },
  onedoc_dev: {
    company: "One Document Corporation",
    title: "Full-Stack Developer (Laravel / React)",
    year: "Nov 2023 - Feb 2026",
    desc: [
      "Built HL7 v2 laboratory and radiology (LIS/RIS) integration connecting the hospital system to third-party diagnostic providers, covering message construction, parsing, and acknowledgement across MSH, PID, PV1, OBR, OBX, ORM, and ACK segments.",
      "Designed package order processing to batch item, tax-rate, and physician lookups into keyed collections joined in memory: a fixed 3 queries per package regardless of item count, avoiding per-item N+1 lookups.",
      "Sole author of the cash/POS module on the population health platform (repository, service, validation, and controller layers), including conditional relation loading that hydrates only the payment relations a transaction's type requires.",
      "Delivered CPOE request handling, radiology result views, surgery module, and patient portal API for the hospital information system.",
      "Reviewed 180+ pull requests across the hospital information system, catching integration issues before release.",
    ],
  },
  free: {
    company: "Freelance",
    title: "Full Stack Developer",
    year: "2022 - 2023",
    desc: [
      "Delivered 7 production systems as sole developer for government offices, engineering firms, and schools, from requirements gathering through deployment and handoff.",
      "Built Schedule Tracker, an on-premise scheduling platform replacing manual coordination with a real-time calendar and automated email reminders for same-day events.",
      "Developed E-ProjectDocs, an engineering document repository organizing project deliverables by lifecycle stage with per-engineer file ownership, controlled downloads, and archival of completed projects.",
      "Created a Document Management System and Location Clearance workflow with automated report generation, improving data accuracy and accountability for permit processing.",
      "Delivered a Digital Newspaper Archive for long-term preservation of historical editions with on-premise PDF storage and retrieval.",
    ],
  },
};

export const careerFooter = "0 unhandled exceptions";

export const bootLines = [
  "JP-OS 4.0 BIOS (c) de las Alas Systems",
  `Checking memory .... ${stats[0].value} years OK`,
  `Mounting C:\\projects ... ${projectCount} found`,
  "Loading career.log ... done",
  "Handling edge cases .... all of them",
  "Starting desktop ...",
];
