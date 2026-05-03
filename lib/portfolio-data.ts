export type Project = {
  title: string;
  repo: string;
  githubUrl: string;
  liveUrl?: string;
  summary: string;
  stack: string[];
  accent: string;
  metrics: string[];
};

export type SkillGroup = {
  label: string;
  value: number;
  tools: string[];
  note: string;
  featured?: boolean;
};

export type ExplorationCard = {
  title: string;
  eyebrow: string;
  detail: string;
  variant: "code" | "pipeline" | "mobile" | "dashboard" | "community" | "web3";
};

export const identity = {
  name: "Syamantak Pyne",
  initials: "SP",
  github: "https://github.com/Phynxxx",
  linkedin: "https://linkedin.com/in/syamantak-pyne",
  email: "mail2syamantak@gmail.com",
  resume:
    "https://drive.google.com/file/d/1qQlWJMiFVKUBIvvvSVHvtYR2H42i2sN9/view?usp=drive_link",
  location: "India",
  profile: "Computer Science and Engineering student",
  roles: [
    "Full Stack Engineer",
    "AI Product Developer",
    "System Builder",
    "Backend-Focused Developer",
  ],
  description:
    "Building scalable systems and thoughtful digital products with a focus on performance, usability, and real-world impact.",
};

export const repoStats = {
  publicRepos: 22,
  githubSince: 2022,
  featuredProjects: 3,
  leadershipRoles: 4,
};

export const featuredProjects: Project[] = [
  {
    title: "RAG Chatbot",
    repo: "Phynxxx/RAG-Chatbot",
    githubUrl: "https://github.com/Phynxxx/RAG-Chatbot",
    liveUrl: "https://rag-chatbot-teal.vercel.app/",
    summary:
      "An AI document intelligence app that turns PDFs into searchable knowledge using Gemini, embeddings, PostgreSQL, and pgvector.",
    stack: [
      "Next.js",
      "TypeScript",
      "Google Gemini",
      "pgvector",
      "Drizzle",
      "Clerk",
    ],
    accent: "AI retrieval system",
    metrics: ["Semantic search", "PDF ingestion", "Auth-gated upload"],
  },
  {
    title: "NFTree",
    repo: "Phynxxx/nftree",
    githubUrl: "https://github.com/Phynxxx/nftree",
    summary:
      "A web3-oriented product build using the T3 stack, PocketBase, thirdweb, webcam/dropzone flows, and stateful product UI.",
    stack: [
      "Next.js",
      "TypeScript",
      "PocketBase",
      "thirdweb",
      "React Query",
      "Zustand",
    ],
    accent: "Award-winning web3 build",
    metrics: ["StatusCode1 runner up", "Product workflow", "Web3 tooling"],
  },
  {
    title: "Quiz App Flutter",
    repo: "Phynxxx/Quiz-app-flutter",
    githubUrl: "https://github.com/Phynxxx/Quiz-app-flutter",
    summary:
      "A polished Flutter quiz app with a 100-question bank, randomized sessions, timer-driven gameplay, hints, themed UI, and tests.",
    stack: ["Flutter", "Dart", "JSON", "google_fonts", "flutter_test"],
    accent: "Cross-platform app",
    metrics: ["100-question bank", "Timed sessions", "Test coverage"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    value: 95,
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    note: "Repeated across RAG Chatbot, NFTree, and several deployed web builds.",
    featured: true,
  },
  {
    label: "AI Systems",
    value: 91,
    tools: ["Gemini", "Embeddings", "RAG", "pgvector", "PDF parsing"],
    note: "Document intelligence work with retrieval, semantic search, and answer generation.",
    featured: true,
  },
  {
    label: "Flutter & Mobile",
    value: 88,
    tools: ["Flutter", "Dart", "Stateful UI", "Testing", "Design tokens"],
    note: "QuizMaster Pro shows app structure, reusable widgets, timed flows, and QA habits.",
    featured: true,
  },
  {
    label: "Web3 Tooling",
    value: 78,
    tools: ["thirdweb", "Wallet flows", "Rust/Soroban exposure", "Product prototyping"],
    note: "NFTree and Stellar-oriented experiments point to blockchain product curiosity.",
  },
  {
    label: "Backend & Data",
    value: 70,
    tools: ["API routes", "Drizzle", "PostgreSQL", "SQLite", "PocketBase"],
    note: "Used where product features need auth, persistence, vector search, and dashboards.",
  },
];

export const experience = [
  {
    role: "Developer Intern",
    organization: "Empaithy",
    url: "https://empaithy.com",
    summary:
      "Contributing as a developer intern at Empaithy, with a focus on practical product engineering.",
  },
];

export const responsibilities = [
  "Chief Training and Placement Representative at KGEC T&P Cell",
  "Convenor of Developers' Community KGEC",
  "Lead Organizer of Binary, National Level Hackathon",
  "Convenor of Shutterbug, Official photography and videography club of KGEC",
];

export const achievements = [
  "1st Runners Up at StatusCode1 by IIIT Kalyani for NFTree",
  "Grand Finalist of SIH 2023 for Takshashakti",
];

export const thoughts = [
  {
    title: "Building RAG like a product, not a demo",
    detail:
      "The RAG Chatbot combines ingestion, embeddings, semantic search, auth, and a usable chat surface into one coherent workflow.",
    tag: "AI systems",
  },
  {
    title: "Why NFTree stood out",
    detail:
      "NFTree pairs web3 tooling with product interactions like capture, upload, state management, and a structured app shell.",
    tag: "Award project",
  },
  {
    title: "Flutter as a discipline exercise",
    detail:
      "Quiz App Flutter uses timers, randomized sessions, reusable widgets, theme tokens, and tests to keep gameplay predictable.",
    tag: "Mobile build",
  },
  {
    title: "Leadership through shipping culture",
    detail:
      "From Developers' Community KGEC to Binary, the focus is helping builders learn, organize, and ship in public.",
    tag: "Community",
  },
];

export const explorationCards: ExplorationCard[] = [
  {
    title: "RAG retrieval console",
    eyebrow: "AI pipeline",
    detail: "Upload, chunk, embed, search, answer.",
    variant: "pipeline",
  },
  {
    title: "Frontend motion system",
    eyebrow: "Interface craft",
    detail: "Dark UI, bento grids, hover states, smooth scroll.",
    variant: "code",
  },
  {
    title: "Flutter quiz loop",
    eyebrow: "Mobile state",
    detail: "Timer, hints, randomization, result states.",
    variant: "mobile",
  },
  {
    title: "Product analytics board",
    eyebrow: "Dashboards",
    detail: "Operational views for events, users, and activity.",
    variant: "dashboard",
  },
  {
    title: "NFTree identity flow",
    eyebrow: "Web3 product",
    detail: "Capture, upload, token-aware product actions.",
    variant: "web3",
  },
  {
    title: "Builder community ops",
    eyebrow: "Leadership",
    detail: "Hackathon and developer community systems.",
    variant: "community",
  },
];

