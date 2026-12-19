// ════════════════════════════════════════════════════════════════════
//  SITE CONTENT
//  Real data sourced from Utkarsh's resume and GitHub. Edit this file
//  to update anything the portfolio displays.
// ════════════════════════════════════════════════════════════════════

export const profile = {
  name: "Utkarsh Singh",
  first: "Utkarsh",
  last: "Singh",
  /**
   * The nav wordmark beside the US badge. Deliberately not `first`: that
   * feeds `givenName` in the Person schema (lib/schema.ts) and the PWA
   * short name (app/manifest.ts), both of which must stay the real given
   * name. This is the brand handle, and it matches the domain.
   */
  handle: "singhcodes",
  role: "AI Engineer",
  location: "United States",
  availability: "Open to new opportunities",
  email: "hello@singhcodes.dev",
  intro:
    "I'm an AI engineer with 11 years building production systems in financial services — now designing GenAI and agentic systems end to end, from RAG and eval harnesses to the CI that ships them.",
};


export const socials = [
  { label: "GitHub", url: "https://github.com/vib795" },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/connectwithutkarshsingh/",
  },
  { label: "Medium", url: "https://connectwithutkarshsingh.medium.com/" },
];

// Root-relative so these resolve from /blog and /blog/<slug> as well as the
// homepage, where the browser still treats them as same-page anchors.
export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Play", href: "/#play" },
  { label: "Writing", href: "/blog" },
];

export const marquee = [
  "Python",
  "FastAPI",
  "RAG",
  "Agentic AI",
  "Evals",
  "LangGraph",
  "LiteLLM",
  "Qdrant",
  "Neo4j",
  "OpenSearch",
  "AWS",
  "Kubernetes",
  "Kafka",
  "MCP",
];

export const about = {
  heading: { lead: "11 years of backend.", tail: "Now building agents." },
  paragraphs: [
    "I'm an AI engineer with 11 years building production systems in financial services, five of those years embedded at Fidelity Investments as an EY consultant: event-driven microservices, an institutional managed-accounts platform holding ~$1B in assets, and a high-traffic retail investing platform.",
    "Now I build GenAI and agentic systems end to end: an agentic onboarding system that took application provisioning from a sprint's worth of work to hours, GitHub Copilot enablement for 100+ developers, BSAs and QAs, Copilot skills adopted across a 300+ person client vertical, and Code-Analyzer, a code-intelligence platform for auditing large codebases.",
    "I own the whole path, from RAG architecture and the eval harness that gates every change, through Python services and AWS event-driven infrastructure, to the CI that ships it.",
  ],
  stack: [
    { label: "Languages", items: ["Python", "Go", "Java", "TypeScript", "Swift", "SQL"] },
    {
      label: "GenAI & Agents",
      items: [
        "RAG",
        "Hybrid retrieval",
        "Reranking",
        "Tool-calling agents",
        "MCP",
        "GitHub Copilot",
        "LangGraph",
        "LiteLLM",
        "On-device LLMs",
        "Pydantic",
      ],
    },
    {
      label: "Evaluation",
      items: [
        "Golden datasets",
        "Retrieval metrics",
        "Regression gates",
        "Guardrails",
        "Human-in-the-loop",
        "PII-aware handling",
      ],
    },
    {
      label: "Backend",
      items: ["FastAPI", "asyncio", "Spring Boot", "Microservices", "SSE streaming"],
    },
    {
      label: "Infra & Data",
      items: [
        "AWS",
        "EKS",
        "Terraform",
        "Kubernetes",
        "Kafka",
        "PostgreSQL",
        "Qdrant",
        "Neo4j",
        "OpenSearch",
      ],
    },
    {
      label: "Delivery",
      items: ["GitHub Actions", "Jenkins", "Datadog", "Splunk", "Sigstore provenance"],
    },
  ],
};

/** The four facets the work grid filters on. "All" is a UI-only value. */
/* Featured leads and is the default view — a first-time reader should
   meet the four projects that actually carry the claim on the tin,
   not an undifferentiated wall of fourteen. "All" sits last, as the
   escape hatch it is.

   Featured is orthogonal to the rest: a project has exactly one facet
   and may separately be featured, so Agent Memory can be an AI system
   and a headline at the same time. */
export const workFacets = [
  "Featured",
  "AI Systems",
  "Open Source",
  "Apps",
  "All",
] as const;
export type WorkFacet = (typeof workFacets)[number];

/** One cell of a project card's 2x2 stat block. */
export type Stat = { value: string; label: string };

export type Project = {
  name: string;
  year: string;
  category: string;
  /** Which filter pill this project answers to. */
  /** The one bucket this project belongs to. */
  facet: Exclude<WorkFacet, "All" | "Featured">;
  /** Shown under the Featured tab, whatever its facet. */
  featured?: boolean;
  /** Exactly four, rendered as the card's 2x2 stat grid. */
  stats: Stat[];
  blurb: string;
  stack: string[];
  link?: string; // public URL — omitted for internal / private work
};

export const projects: Project[] = [
  {
    name: "Keepsake",
    year: "2026",
    category: "iOS App · Public beta",
    featured: true,
    facet: "Apps",
    stats: [
      { value: "On-device", label: "LLM recaps" },
      { value: "5", label: "Model routes" },
      { value: "TestFlight", label: "Public beta" },
      { value: "LLM-judged", label: "Retention + spoiler eval" },
    ],
    blurb:
      "An on-device LLM reading app for iPhone and iPad that recaps the chapters you've read so far, without spoilers. Recaps run on Apple's on-device model: hierarchical summarization chunked to its small context window, guided generation for typed output, and grounding checks that retry or drop names not in the source. Work routes across on-device, Claude, OpenAI, Gemini, and Sarvam (Indian languages) by language, connectivity, and privacy setting, and an LLM-judged eval on a name-swapped classic exposes answers that come from model memory.",
    stack: ["SwiftUI", "Foundation Models", "Multi-LLM", "Evals"],
    link: "https://testflight.apple.com/join/DWCk9t2J",
  },
  {
    name: "Agent Memory",
    year: "2026",
    category: "npm Package",
    featured: true,
    facet: "AI Systems",
    stats: [
      { value: "10,800+", label: "npm downloads" },
      { value: "0", label: "Runtime deps" },
      { value: "113", label: "Tests" },
      { value: "Sigstore", label: "Provenance" },
    ],
    blurb:
      "Durable cross-repo memory for Claude Code, GitHub Copilot, and Codex. Each client engagement is a separate store rather than a filtered view, so one engagement's notes are unreachable from another even by exact id. Knowledge exports at global scope by default — what you learned travels between machines, the client's architecture does not. Zero runtime and zero dev dependencies, asserted in CI and published to npm with Sigstore provenance attestation.",
    stack: ["Node.js", "node:sqlite", "Agent Skills"],
    link: "https://www.npmjs.com/package/@vib795/agent-memory",
  },
  {
    name: "Code Analyzer",
    year: "2025",
    category: "RAG Platform · PoC",
    featured: true,
    facet: "AI Systems",
    stats: [
      { value: "73%", label: "Keyword recall" },
      { value: "516ms", label: "Latency" },
      { value: "15", label: "Repos in eval" },
      { value: "3", label: "Retrieval stores" },
    ],
    blurb:
      "A proof-of-concept code-intelligence platform, inspired by a software audit, that makes large unfamiliar codebases auditable on a consulting timeline. Tree-sitter and SCIP parsing chunk on AST boundaries; a tri-store backbone pairs Qdrant for dense semantic search, Neo4j for call graphs and symbol references, and OpenSearch BM25 for the rare identifier tokens embeddings handle worst, fused with Reciprocal Rank Fusion and cross-encoder reranking. An eval harness of 30 hand-curated questions across 15 public repositories gates every retrieval, chunking, and model change.",
    stack: ["Python", "Qdrant", "Neo4j", "OpenSearch", "LiteLLM"],
  },
  {
    name: "Resume Screener",
    year: "2025",
    category: "AI System",
    facet: "AI Systems",
    stats: [
      { value: "3", label: "Signal layers" },
      { value: "LSH", label: "Near-duplicate" },
      { value: "PII", label: "Aware ingest" },
      { value: "FastAPI", label: "Runtime" },
    ],
    blurb:
      "An AI resume-evaluation system on FastAPI that flags exact duplicates, near-duplicates, and semantic plagiarism through a multi-signal pipeline of hashing, lexical overlap, and embeddings — with PII-aware ingestion and human-reviewable evidence reports.",
    stack: ["FastAPI", "Embeddings", "MinHash / LSH"],
  },
  {
    name: "Costco Price Match",
    year: "2026",
    category: "AI Agent",
    facet: "AI Systems",
    stats: [
      { value: "Nova", label: "Receipt parsing" },
      { value: "Weekly", label: "Run cadence" },
      { value: "AgentCore", label: "Runtime" },
      { value: "App Store", label: "Companion" },
    ],
    blurb:
      "An AI agent that scans Costco receipts, cross-references each line item against active deals and temporary price drops, and emails a weekly price-adjustment report. Receipt parsing runs on Amazon Nova; the weekly run is an AgentCore Runtime triggered by EventBridge. Ships with a native SwiftUI companion app — CostScanner — on the App Store.",
    stack: ["AWS Lambda", "Amazon Nova", "AgentCore", "SwiftUI"],
    link: "https://github.com/vib795/costco-price-match",
  },
  {
    name: "Yantra: Second Brain",
    year: "2026",
    category: "iOS App",
    featured: true,
    facet: "Apps",
    stats: [
      { value: "3", label: "Languages" },
      { value: "100%", label: "On-device NLP" },
      { value: "iOS 26", label: "Foundation Models" },
      { value: "0", label: "Bytes retained" },
    ],
    blurb:
      "A native iOS app for capturing voice memos, notes, journals, meeting recordings, photos, and saved URLs — then chatting with them. Transcription, embeddings, and summarization all run on-device via Apple Speech, NLEmbedding, and iOS 26 Foundation Models; only the retrieved snippets and the question leave, sent under the user's own Anthropic key through a stateless proxy that persists nothing. Captures English, Hindi, and Hinglish with translation.",
    stack: ["SwiftUI", "Apple Speech", "Foundation Models", "Anthropic"],
    link: "https://apps.apple.com/us/app/yantra-second-brain/id6775635658",
  },
  {
    name: "Passport Tool iOS",
    year: "2026",
    category: "iOS App",
    facet: "Apps",
    stats: [
      { value: "100%", label: "On-device" },
      { value: "0", label: "Backend" },
      { value: "Vision", label: "Face detection" },
      { value: "App Store", label: "Shipped" },
    ],
    blurb:
      "A fully on-device iOS app for preparing VFS Global / Passport Seva compliant Indian passport photos. Apple's Vision framework handles face detection, real-human verification, and background segmentation, with Core Image for cropping and tone — a SwiftUI port of the Python/OpenCV web original with zero backend.",
    stack: ["SwiftUI", "Vision", "Core Image"],
    link: "https://apps.apple.com/us/app/india-passport-photo-seva/id6776499863",
  },
  {
    name: "Meeting AI",
    year: "2024",
    category: "AI Platform",
    facet: "AI Systems",
    stats: [
      { value: "6", label: "Model providers" },
      { value: "RAG", label: "Timestamped" },
      { value: "pgvector", label: "Vector store" },
      { value: "Q&A", label: "Conversational" },
    ],
    blurb:
      "A meeting-intelligence platform that transcribes audio and generates structured minutes, summaries, and conversational Q&A using RAG over timestamped transcript segments, backed by PostgreSQL-native vector search. Inference sits behind a model-agnostic layer spanning OpenAI, Claude, Gemini, DeepSeek, Hugging Face, and Ollama, so quality can be benchmarked against cost and latency on noisy long-form audio.",
    stack: ["Python", "RAG", "pgvector", "Multi-LLM"],
  },
  {
    name: "Pull Vids",
    year: "2026",
    category: "CLI Tool",
    facet: "Open Source",
    stats: [
      { value: "1000+", label: "Sites" },
      { value: "4K", label: "Max quality" },
      { value: "3", label: "Go CLIs" },
      { value: "Homebrew", label: "Tap" },
    ],
    blurb:
      "A universal video and audio downloader CLI built in Go — 1000+ sites, 360p to 4K, playlists and channels, progress bars, and cookie-auth bypass. One of three Go CLIs, alongside convert-vid and epub2pdf, installable in one line from a shared Homebrew tap.",
    stack: ["Go", "FFmpeg", "Homebrew"],
    link: "https://github.com/vib795/pull-vids",
  },
  {
    name: "Flaunt GitHub",
    year: "2026",
    category: "VS Code Extension",
    facet: "Open Source",
    stats: [
      { value: "VS Code", label: "Marketplace" },
      { value: "Per-save", label: "Capture" },
      { value: "TypeScript", label: "Built in" },
      { value: "Chart", label: "Contribution" },
    ],
    blurb:
      "A VS Code extension that turns every file save into a digital milestone — capturing your coding journey as a living, GitHub-style contribution chart.",
    stack: ["TypeScript", "VS Code API"],
    link: "https://marketplace.visualstudio.com/items?itemName=UtkarshSingh.flaunt-github",
  },
  {
    name: "Always Decimal",
    year: "2025",
    category: "Python Package",
    facet: "Open Source",
    stats: [
      { value: "PyPI", label: "Published" },
      { value: "Decimal", label: "Safe casts" },
      { value: "Postgres", label: "Float parity" },
      { value: "Python", label: "Package" },
    ],
    blurb:
      "An open-source Python package on PyPI for safe conversion of floats, strings, and numbers into Decimal objects — resolving the numeric-comparison pitfalls between PostgreSQL values and Python floats.",
    stack: ["Python", "PyPI"],
    link: "https://pypi.org/project/always-decimal/",
  },
  {
    name: "Salt (SaltStack)",
    year: "2026",
    category: "Upstream Contribution",
    facet: "Open Source",
    stats: [
      { value: "10×", label: "Inflation fixed" },
      { value: "K–Y", label: "SI units corrected" },
      { value: "Merged", label: "Upstream" },
      { value: "pytest", label: "Parametrized tests" },
    ],
    blurb:
      "A merged upstream fix to Salt: AIX disk.iostat readings were inflated 10× (1.0K parsed as 10,000). Fixed every SI-unit multiplier, K through Y, in the disk module's shared number parser (10E3 → 1E3), with parametrized unit tests added after maintainer review.",
    stack: ["Python", "Salt", "pytest"],
    link: "https://github.com/saltstack/salt/pull/65543",
  },
  {
    name: "Everyday Developer Tools",
    year: "2024",
    category: "Web App",
    facet: "Apps",
    stats: [
      { value: "16+", label: "Tools" },
      { value: "1", label: "Docker image" },
      { value: "FastAPI", label: "Backend" },
      { value: "Live", label: "wrench.tools" },
    ],
    blurb:
      "A web app bundling 16+ everyday developer tools — JSON validators and schema generators, regex helpers, string and time utilities, encoding and fake-data tools, and Markdown ⇄ PDF conversion. A FastAPI backend exposes each tool as a typed JSON endpoint; a Vite + React frontend ships alongside it in a single Docker image.",
    stack: ["FastAPI", "React", "Docker"],
    link: "https://wrench.tools",
  },
  {
    name: "Feast Factor",
    year: "2024",
    category: "Web App",
    facet: "Apps",
    stats: [
      { value: "4", label: "Macro targets" },
      { value: "Next.js", label: "Stack" },
      { value: "Vercel", label: "Deployed" },
      { value: "Responsive", label: "Layout" },
    ],
    blurb:
      "A macro calculator for weight-loss and fitness goals — it turns age, weight, height, and activity level into daily protein, carb, fat, and calorie targets to plan meals against. A responsive Next.js app deployed on Vercel.",
    stack: ["Next.js", "React", "Vercel"],
    link: "https://feastfactor.xyz",
  },
  {
    name: "Copilot Anatomy",
    year: "2026",
    category: "Dev Tooling",
    facet: "Open Source",
    stats: [
      { value: "84", label: "Skills" },
      { value: "59", label: "Agent files" },
      { value: "8", label: "CI governance checks" },
      { value: "Plugin", label: "Agent packaging" },
    ],
    blurb:
      "An open-source reference for governed GitHub Copilot at team scale, covering every customisation primitive in one place: 84 skills, 59 agent files, path-scoped instructions, hooks, MCP configuration, and Agent Plugin packaging. Eight CI governance checks keep it honest, and a model-compatibility file tracks model retirements. Copilot How To is the companion 16-module tutorial.",
    stack: ["Shell", "GitHub Copilot", "HTML"],
    link: "https://vib795.github.io/copilot-anatomy/",
  },
  {
    name: "Copilot How To",
    year: "2026",
    category: "Learning Guide",
    facet: "Open Source",
    stats: [
      { value: "16", label: "Modules" },
      { value: "Mermaid", label: "Diagrams" },
      { value: "Templates", label: "Copy-paste" },
      { value: "Beginner+", label: "Progressive path" },
    ],
    blurb:
      "A structured, visual, example-driven guide to mastering GitHub Copilot — 16 tutorial modules spanning every feature, from slash commands and custom instructions to skills, agents, MCP, and governance. Each module pairs Mermaid diagrams that explain how a feature works under the hood with copy-paste templates and a progressive beginner-to-advanced path.",
    stack: ["GitHub Copilot", "Mermaid", "Markdown"],
    link: "https://github.com/vib795/copilot-howto",
  },
];

/* Mirrors the resume's layout: an employer, then the roles held there.
   Bullets keep the resume's bold lead-in as `lead`. */
export type Bullet = { lead: string; text: string };

export type Position = {
  title: string;
  /** The client or program, for consulting roles. */
  detail?: string;
  period?: string;
  points: Bullet[];
};

export type Employer = {
  company: string;
  meta: string;
  /** Titles held, when they run alongside the roles instead of matching them. */
  titles?: string[];
  period?: string;
  positions: Position[];
};

export const experience: Employer[] = [
  {
    company: "EY",
    meta: "Technology Consulting · Austin, TX",
    titles: [
      "Manager, Technology Consulting (Aug 2024 – Present)",
      "Senior, Technology Consulting (Mar 2021 – Aug 2024)",
    ],
    period: "Mar 2021 – Present",
    positions: [
      {
        title: "Software Engineering Manager, AI & Platform",
        detail: "Client: Fidelity Investments",
        period: "Aug 2025 – Present",
        points: [
          {
            lead: "Agentic onboarding",
            text: "Cut application onboarding from a sprint's worth of work to hours by designing TerraCore Onboarding Agent, a GitHub Copilot reusable prompt whose Python-backed skills raise each request through the owning teams' APIs in a fixed order of operations, with calls that are safe to repeat and a stop for a person wherever credentials are involved; shared across teams through MCP.",
          },
          {
            lead: "Client-wide Copilot tooling",
            text: "Brought Copilot tooling to the client's 300+ person FI vertical by shipping the onboarding agent, Jira and Confluence skills that let BSAs create stories in bulk, and report-generation automation for QA.",
          },
          {
            lead: "AI enablement",
            text: "Enabled 100+ developers, BSAs and QAs on Copilot via shared instructions, custom agents and skills, multi-model routing (reasoning models for architecture, Claude for security review, long-context for large codebases), hands-on labs, and office hours.",
          },
          {
            lead: "EKS & AWS pipelines",
            text: "Built Jenkins CI/CD pipelines that deploy EKS applications and provision native AWS services (IAM, KMS, S3) through Terraform, with IRSA giving each workload a scoped IAM role instead of shared credentials.",
          },
          {
            lead: "Zero-touch rehydration",
            text: "Automated container rehydration across environments on a cron schedule, with no manual steps.",
          },
          {
            lead: "Code-Analyzer (proof of concept)",
            text: "Built Code-Analyzer, a code-intelligence platform inspired by a software audit, that makes large unfamiliar codebases auditable on a consulting timeline. Treats retrieval over code as a distinct problem from retrieval over prose: tree-sitter and SCIP parsing chunk on AST boundaries rather than token windows, behind a per-client tunable chunking registry, isolated per client.",
          },
          {
            lead: "Tri-store hybrid retrieval",
            text: "Architected a tri-store backbone because no single index answers code questions well: Qdrant for dense semantic search, Neo4j for call graphs, imports, and symbol references, and OpenSearch BM25 for the rare identifier tokens embeddings handle worst. Fused them with Reciprocal Rank Fusion and cross-encoder reranking; LLM synthesis runs through LiteLLM across OpenAI, Claude, Gemini, and open models.",
          },
          {
            lead: "Eval harness",
            text: "Built the evaluation harness that gates promotion, with metrics written for code rather than borrowed from prose QA: 30 hand-curated questions across 15 public repositories scored on keyword recall, file-pattern hit rate, cross-module recall, and citation rate against a versioned baseline, so every retrieval, chunking, and model change is measured before it ships. Hybrid retrieval holds 73% keyword recall at 516 ms, with every answer citing its sources in a 15-question synthesis run.",
          },
        ],
      },
      {
        title: "Cohort Lead (Development)",
        detail: "EY AI Activation Program: Agentic UMA Sleeve Routing",
        period: "Oct 2026 – Present",
        points: [
          {
            lead: "Scoping & leadership",
            text: "Leading a cross-functional cohort scoping an AI agent that sets up and funds Unified Managed Accounts across manager sleeves for wealth-management clients; cut a 7-agent design to an MVP: client context, eligibility, sleeve routing.",
          },
          {
            lead: "Agent architecture",
            text: "Designed a single tool-using LLM agent over deterministic rule tools, with structured outputs, a policy gate, and human approval checkpoints; chose it over a pure rules engine, which handles routine splits but not funding shortfalls or ambiguous classifications, and over RAG, since the inputs are structured records looked up by ID.",
          },
          {
            lead: "Eval-first scoping",
            text: "Turned the domain expert's routing rules, policy clauses, and labelled examples into a tool inventory and an eval plan scored against the expert's answer key; raised gaps (manager minimums, conflicting classifications, tax limits) as decisions that set MVP scope.",
          },
        ],
      },
      {
        title: "Lead Engineer",
        detail: "Client: Fidelity Investments",
        period: "Jan 2023 – Aug 2025",
        points: [
          {
            lead: "Mainframe retirement analysis",
            text: "Cut mainframe retirement-impact analysis for Fidelity's PI business from months to minutes across thousands of modules (COBOL, JCL, PL/I, CICS, IMS, DLI) by leading design and delivery of a cloud-native Mainframe Analysis Tool in Go that maps dependencies as a PostgreSQL graph, replacing analysts' manual lookups; later added Gemini to explain modules.",
          },
          {
            lead: "Institutional SMA platform",
            text: "Launched Fidelity Institutional's Custom Separately Managed Accounts platform with 200–500 high-value institutional accounts (~$1B AUM) by leading design and development of event-driven microservices for advisor-driven onboarding, portfolio updates, compliance holds, terminations, and rebalancing.",
          },
          {
            lead: "Event-driven workflows",
            text: "Hardened trade allocations, securities servicing, and cash movements against malformed payloads by architecting AWS Lambda workflows on EventBridge and SQS, provisioned with Terraform and guarded by JSON schema validation.",
          },
        ],
      },
      {
        title: "Senior Software Engineer",
        detail: "Client: Fidelity Investments",
        period: "Oct 2021 – Jan 2023",
        points: [
          {
            lead: "Retail investing platform",
            text: "Let consumers invest from external bank accounts into mutual funds, ETFs, and equities on weekly, bi-weekly, and monthly schedules by modernizing Fidelity's high-traffic platform across the Periodic Investment Plan, baskets, and 52-Week Challenge.",
          },
          {
            lead: "Workflow orchestration",
            text: "Made high-volume periodic cash transfers, securities purchases, and fund allocations observable end to end by building multi-step orchestration on AWS Step Functions, with Terraform, CI/CD, and Datadog logging, tracing, metrics, and alerting.",
          },
        ],
      },
      {
        title: "Full Stack Developer",
        detail: "Client: Capital Group",
        period: "Mar 2021 – Sep 2021",
        points: [
          {
            lead: "Securities master",
            text: "Became Capital Group's source of truth for managing securities and ticker symbols across enterprise platforms by building a securities management platform from scratch, migrating SharePoint to PostgreSQL, containerizing services, and shipping AWS CI/CD.",
          },
        ],
      },
    ],
  },
  {
    company: "Healthcare Triangle Inc.",
    meta: "Austin, TX",
    positions: [
      {
        title: "Cloud DevOps Engineer",
        period: "Nov 2020 – Mar 2021",
        points: [
          {
            lead: "Regulated cloud migration",
            text: "Planned compliant moves of enterprise healthcare workloads to AWS managed services for regulated health data by designing migration strategies with client stakeholders.",
          },
        ],
      },
      {
        title: "Information Technology Intern",
        period: "Jun 2020 – Aug 2020",
        points: [
          {
            lead: "AWS migrations",
            text: "Supported client workload and application migrations to AWS.",
          },
        ],
      },
    ],
  },
  {
    company: "HCL Technologies Ltd.",
    meta: "India & Mexico",
    period: "Jun 2014 – Nov 2018",
    positions: [
      {
        title: "Software Engineer",
        points: [
          {
            lead: "Production ownership",
            text: "Kept a Texas Department of Insurance-regulated financial exchange's banking and insurance applications running through 24x7 operations by owning critical production incidents and batch processing.",
          },
          {
            lead: "Incident automation",
            text: "Saved $35,000 a year in manual effort and cut incident response time by automating incident handling and alerting in Python and Shell, feeding an Angular monitoring dashboard; built reconciliation jobs to keep member-data utilities accurate.",
          },
          {
            lead: "Team leadership",
            text: "Achieved the organization's lowest “pain minutes per team” incident metric by leading offshore teams in Manila and Chennai across COBOL, PL/I, JCL, Java, Python, and Datastage, including IMS to UDB migration pipelines.",
          },
        ],
      },
    ],
  },
];

export type Credential = {
  title: string;
  org: string;
  period: string;
};

export const education: Credential[] = [
  {
    title: "M.S., Computer Science",
    org: "University of Texas at San Antonio",
    period: "2019 — 2020",
  },
  {
    title: "B.E., Computer Science and Engineering",
    org: "Visvesvaraya Technological University",
    period: "2009 — 2013",
  },
];

export const certifications = [
  "Databricks Accredited Generative AI Fundamentals",
  "Developing Serverless Solutions on AWS",
];

export const book = {
  title: "The Permission Stack",
  subtitle: "Engineering Production AI Inside Regulated Enterprises",
  status:
    "A complete 300-page, 12-chapter draft. Publisher proposals are underway.",
};

export const contact = {
  heading: { lead: "Let's build", tail: "something good." },
  body: "Have a project, a role, or an idea worth chasing? My inbox is open — I read everything and reply to most.",
  calendly: "https://calendly.com/connect-with-utkarsh-singh/30min",
};
