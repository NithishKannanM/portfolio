/**
 * Structured résumé data, taken from public/Nithish_Kannan_M_Resume.pdf
 * (Nithish's final revision, Resume-7, Dec 2026); nothing inferred or
 * embellished. Update this file when the résumé changes. Drives the About
 * page and the homepage skills tile.
 *
 * Deliberate departures from the PDF, each for a stated reason:
 *   · Mad Monkey AI: kept general here (database, APIs, AWS); the full
 *     account, in Nithish's words, is /now.
 *   · Viha Online — only the figure the résumé itself publishes (35%).
 *   · GlucoSentry and "No standing arrears" — on the site but not on the
 *     one-page résumé, which has no room for them.
 */

export const experience = [
  {
    role: "SDE (Backend) Intern",
    org: "Mad Monkey AI, Chennai",
    period: "Oct 2026 – Present",
    // Kept short here; the full account, in Nithish's words, is /now.
    points: [
      "Work on the database, APIs and AWS.",
      "Containerised the backend with Docker and tested a staging environment on AWS (ECS, RDS).",
    ],
  },
  {
    role: "Freelance Web/Infra Consultant",
    org: "Viha Online",
    period: "Jun 2026 – Nov 2026",
    // Matches the résumé: the 35% sessions figure is the one the résumé
    // publishes. The earlier checkout-abandonment and search-position figures,
    // and the unapproved automation proposal, stay off the site.
    points: [
      "Built a Search Console, Merchant Center and Shopify GraphQL pipeline to diagnose search and checkout issues; store sessions rose 35% in 3 months.",
      "Traced a store-wide drop in average order value to a single underperforming SKU using automated ShopifyQL queries.",
    ],
  },
  {
    role: "AI/ML Engineer",
    org: "AWS Cloud Club, VIT Chennai",
    period: "Feb 2026 – Present",
    points: [
      "Core team member working on production AI infrastructure on AWS.",
      "Built Nimbus, a scheduler that places jobs by live CPU and memory telemetry, deployed to AWS with Terraform (EC2, SQS, DynamoDB, S3); 68% lower median makespan than FIFO under CPU pressure in local tests.",
    ],
  },
  {
    role: "Deep Learning Engineer",
    org: "AI Club, VIT Chennai",
    period: "Jan 2026 – Nov 2026",
    points: [
      "Ran an AI-coding workshop on Cursor; reviewed deep learning prototypes on the core AI team.",
    ],
  },
] as const;

export const education = {
  school: "Vellore Institute of Technology (VIT), Chennai",
  degree: "B.Tech, Computer Science and Engineering",
  period: "2024 – 2028",
  cgpa: "8.34 / 10",
  note: "No standing arrears",
} as const;

export const skillGroups = [
  { label: "Languages", items: ["Python", "Java", "C", "C++", "SQL"] },
  {
    label: "Backend",
    items: ["FastAPI", "REST", "GraphQL", "PostgreSQL", "SQLAlchemy", "Alembic", "SQLite", "pytest"],
  },
  {
    label: "AI / ML",
    items: [
      "PyTorch",
      "TensorFlow",
      "LangChain",
      "LangGraph",
      "RAG",
      "Ollama",
      "Anthropic and Gemini APIs",
    ],
  },
  { label: "Retrieval", items: ["BGE-M3", "FAISS", "BM25", "pgvector"] },
  {
    label: "Infrastructure",
    items: [
      "AWS (ECS, RDS, EC2, SQS, DynamoDB, S3)",
      "Terraform",
      "Docker",
      "GitHub Actions",
      "Linux",
      "Git",
    ],
  },
] as const;

/** The one-line pick for the homepage's Skills tile; every item is from
 *  skillGroups above (About shows the full list). */
export const topSkills = [
  "Python",
  "FastAPI",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Terraform",
  "PyTorch",
  "LangGraph",
  "RAG",
] as const;

export const certifications = [
  {
    title: "Machine Learning Specialization",
    issuer: "Stanford / DeepLearning.AI · Oct 2025",
    detail:
      "Supervised ML: Regression & Classification, Advanced Learning Algorithms, Unsupervised Learning, Recommenders & Reinforcement Learning.",
  },
  {
    title: "Generative AI, 4 courses",
    issuer: "IBM · May 2026",
    detail:
      "LLM Architecture & Data Preparation, NLP Foundational Models, Language Modeling with Transformers, Fine-Tuning Transformers.",
  },
] as const;

export const achievements = [
  {
    title: "GlucoSentry: patent application under review (VIT IPR Cell)",
    detail:
      "An ESP32 wearable design with signal-quality-gated ECG acquisition, CNN+BiLSTM hypoglycemia risk inference, and an adaptive sampling/alert controller.",
  },
] as const;
