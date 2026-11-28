import { Building2, Briefcase, Users, GraduationCap, Mic, ShieldCheck, Zap, Server, BrainCircuit, Trophy, Award, Gamepad2, Globe2, Bot, LineChart } from "lucide-react";

export const aboutSummary = "Microsoft-certified Azure AI Engineer and Gen AI Developer at Cognizant with 2+ years of experience building enterprise document-search and AI features. Works across Azure AI Search, Azure OpenAI, .NET, and Python, with hands-on delivery in testing, release management, and cloud deployment. Creator of independent low-latency financial systems and autonomous desktop AI tools.";

export const experience = [
  {
    company: "Cognizant Technology Solutions",
    role: "Gen AI Developer · .NET Developer",
    period: "Oct 2024 – Present",
    location: "Chennai",
    current: true,
    icon: Building2,
    points: [
      "Contributed to three production Generative AI capabilities on Azure OpenAI — contract search, a RAG chatbot, and a PDF-compare workflow — for a healthcare platform serving CVS Health.",
      "Engineered a hybrid (BM25 + vector) RAG pipeline on Azure AI Search that indexes 10L+ enterprise contracts and returns cited answers in seconds.",
      "Embedded LLM-powered features — semantic search, document understanding, automated contract comparison — into a production .NET MVC app with zero disruption to existing architecture.",
      "Contributed across Azure App Service + Cosmos DB delivery, including NUnit test coverage, Snyk vulnerability remediation, and releases via TeamCity, Octopus Deploy, and GitHub Actions.",
    ],
  },
  {
    company: "NEC Corporation India",
    role: "Automation Quality Analyst — Apprentice",
    period: "Apr 2024 – Oct 2024",
    location: "Chennai",
    current: false,
    icon: Briefcase,
    points: [
      "Fast-tracked from QA apprentice to developer in 3 months, shipping .NET Web API endpoints and JavaScript features for the Bausch & Lomb account.",
      "Built Power BI dashboards that gave business stakeholders real-time visibility into product quality metrics.",
      "Automated regression testing with Python scripts, cutting manual effort across QA cycles.",
    ],
  },
];

// Verified Duolingo Profile Stats (Live Profile parthi07)
export const duolingoStats = {
  streak: "447+ Day Continuous Streak 🔥",
  league: "Obsidian League",
  gems: "7,970+ 💎",
  totalXp: "63,600+ XP",
  disciplines: [
    { name: "Chess", xp: "33,913 XP", icon: "♟️" },
    { name: "Japanese", xp: "14,324 XP", icon: "🇯🇵" },
    { name: "Hindi", xp: "10,812 XP", icon: "🇮🇳" },
    { name: "German", xp: "4,064 XP", icon: "🇩🇪" },
    { name: "Music", xp: "500 XP", icon: "🎵" },
  ],
};

export const hackerRankStats = {
  sql: "5-Star Gold Badge ★★★★★",
  sqlCert: "Verified SQL Skill Certificate",
  problemSolving: "Problem Solving Intermediate",
  python: "Python Verified Competency",
};

// Modern 5-Domain Engineering Systems Matrix
export const stackMatrix = [
  {
    domain: "01. Generative AI & Retrieval (RAG)",
    description: "Production hybrid search, citation grounding, prompt pipelines, and agentic workflows.",
    skills: ["Azure OpenAI (GPT-4o)", "Azure AI Search (Hybrid BM25 + Vector)", "Claude 3.5 Sonnet", "Google Gemini 3.6 Flash", "Local LLMs (Ollama)", "RAG Architectures", "text-embedding-3", "Prompt Engineering"],
  },
  {
    domain: "02. High-Frequency Quant & Trading",
    description: "Ultra-low-latency market streaming, options pricing, and mathematical signal models.",
    skills: ["Alice Blue WebSockets (<10ms)", "Black-Scholes & Greeks Engine", "6 Intraday Breakout Models", "44 Multi-Index Strategy Models", "Footprint Delta Absorption", "Central Pivot Range (CPR)", "TradingView HTML5 Canvas", "Telegram Bot API"],
  },
  {
    domain: "03. Backend & Distributed Systems",
    description: "Robust asynchronous microservices, REST APIs, and event-driven backends.",
    skills: ["Python (FastAPI · Flask RESTX)", ".NET Core (C# · MVC · Web API)", "Azure App Service", "Azure Service Bus", "Cosmos DB", "Neon PostgreSQL", "Supabase", "SQLAlchemy", "JWT Auth"],
  },
  {
    domain: "04. Client Engineering & Edge AI",
    description: "High-performance reactive interfaces, desktop companions, and on-device models.",
    skills: ["React (Vite · TypeScript)", "PyQt6 Desktop Architecture", "MediaPipe WebAssembly (Client 60 FPS)", "Web Audio API & Soundscapes", "Leaflet.js & OSRM Engine", "TailwindCSS"],
  },
  {
    domain: "05. DevOps, Quality & Automation",
    description: "Continuous testing, vulnerability remediation, and production release pipelines.",
    skills: ["Playwright End-to-End Testing", "PyTest Automation", "NUnit Coverage", "GitHub Actions CI/CD", "TeamCity", "Octopus Deploy", "Snyk Security Remediation"],
  },
];

export const engineeringTenets = [
  {
    icon: ShieldCheck,
    title: "Zero Client Credential Leakage",
    desc: "Broker secrets, TOTP seeds, and LLM API keys live exclusively behind server-side proxies. The client receives only sanitized state deltas.",
  },
  {
    icon: Zap,
    title: "Sub-10ms Deterministic Compute",
    desc: "Critical quantitative math and range evaluations execute in-memory before reaching network layers, guaranteeing lightning reactions.",
  },
  {
    icon: BrainCircuit,
    title: "Grounded LLM Reasoning",
    desc: "Enforces strict context window bounds, hybrid BM25 + vector retrieval, and page-level citations to eliminate hallucinations.",
  },
  {
    icon: Server,
    title: "Asynchronous Resilience",
    desc: "Heavy loads, contract diffs, and order logs queue through Azure Service Bus and WebSockets to maintain uninterrupted 60 FPS rendering.",
  },
];

export const certifications = [
  {
    code: "Claude Architect",
    label: "Claude Certified Architect — Foundations",
    issuer: "Anthropic",
    highlight: true,
    url: "https://www.credly.com/badges/60cdf07a-6f52-468e-8621-3463dd0921eb/public_url",
  },
  {
    code: "AI-102",
    label: "Azure AI Engineer Associate",
    issuer: "Microsoft",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/PARTHIBAKANNANS-2282/E41D379143EEA14C?sharingId=F58BA09119E4B72E",
  },
  {
    code: "AI-900",
    label: "Azure AI Fundamentals",
    issuer: "Microsoft",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/PARTHIBAKANNANS-2282/41B9415EA58CF240?sharingId=F58BA09119E4B72E",
  },
  {
    code: "AZ-900",
    label: "Azure Fundamentals",
    issuer: "Microsoft",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/PARTHIBAKANNANS-2282/9394338E42F3F76E?sharingId=F58BA09119E4B72E",
  },
  {
    code: "HackerRank SQL",
    label: "5-Star Gold Badge & Verified SQL Skill",
    issuer: "HackerRank",
    url: "https://www.hackerrank.com/profile/parthisivaram45",
  },
];

export const education = [
  { title: "Diploma in Programming", org: "IIT MADRAS", accent: "amber" },
  { title: "B.Tech, Computer Science", org: "DR. M.G.R. ERI", accent: "aurora" },
];

export const awards = [
  {
    title: "Global ADM Star Award",
    category: "GenC Star",
    org: "Cognizant — Application Development & Management",
    presenter: "Hari Parmeswaran, Global Delivery Head – ADM",
    year: "2025",
    blurb: "Recognized globally within Cognizant's ADM organization for standout impact as an early-career engineer — honored in the prestigious \"GenC Star\" category for Generative AI contributions.",
  },
];

export const leadership = [
  {
    title: "Agentic AI & RAG Engineering Sessions",
    role: "Lead Speaker & Instructor",
    stat: "100+ Attendees",
    org: "Cognizant Technology Solutions",
    desc: "Designed and conducted technical workshops on autonomous agentic architectures, tool-use protocols, and hybrid retrieval-augmented generation (RAG) for associates, senior associates, and directors.",
  },
  {
    title: "SQL Query Architecture & Optimization",
    role: "Workshop Director",
    stat: "300+ Students",
    org: "Collegiate Engineering Initiative",
    desc: "Curated a hands-on SQL program covering relational database normalization, query execution plans, indexing strategies, and performance tuning from fundamentals to production scale.",
  },
  {
    title: "Collegiate Engineering Events & Summits",
    role: "Head Student Organizer",
    stat: "Multi-Track Summits",
    org: "University Technical Council",
    desc: "Steered end-to-end logistics, keynote scheduling, and coding hackathon tracks, coordinating across faculty, industry mentors, and hundreds of participating developers.",
  },
];
