/**
 * Structured résumé data, taken from public/Nithish_Kannan_M_Resume.pdf (the
 * one-page revision) — nothing inferred or embellished. Update this file when
 * the résumé changes. Drives the About page.
 *
 * Deliberate departures from the PDF, each for a stated reason:
 *   · Mad Monkey AI — kept general: no security mechanisms or internal
 *     feature names on the public site.
 *   · Viha Online — no client figures, which aren't ours to publish.
 *   · GlucoSentry and "No standing arrears" — on the site but not on the
 *     one-page résumé, which has no room for them.
 */

export const experience = [
  {
    role: "Backend SDE Intern",
    org: "Mad Monkey AI, Chennai",
    period: "Oct 2026 — Present",
    // Deliberately general: no security mechanisms or internal feature names
    // on the public site, whatever the résumé carries.
    points: [
      "Build the sign-in and profile backend in FastAPI and PostgreSQL.",
      "Containerised the backend with Docker and tested a staging environment on AWS.",
    ],
  },
  {
    role: "Freelance Web/Infra Consultant",
    org: "Viha Online",
    period: "Jun 2026 — Present",
    // Describes the work, not the client's numbers. The store's checkout,
    // search-position, and traffic figures, and the unapproved automation
    // proposal, stay off the site unless the client approves publishing them.
    points: [
      "Built a diagnostic pipeline across the Google Search Console, Merchant Center, and Shopify Admin GraphQL APIs to cross-reference the store's checkout, traffic, and search-ranking data.",
      "Traced a store-wide drop in average order value to a single underperforming SKU using automated ShopifyQL queries.",
    ],
  },
  {
    role: "AI/ML Engineer",
    org: "AWS Cloud Club, VIT Chennai",
    period: "Feb 2026 — Present",
    points: [
      "Develop ML and cloud-integrated engineering projects on AWS infrastructure within the AWS Student Builder community.",
    ],
  },
  {
    role: "Deep Learning Engineer",
    org: "AI Club, VIT Chennai",
    period: "Jan 2026 — Present",
    points: [
      "Built and reviewed deep learning prototypes on the core AI team; ran an AI-coding workshop on Cursor.",
    ],
  },
] as const;

export const education = {
  school: "Vellore Institute of Technology (VIT), Chennai",
  degree: "B.Tech, Computer Science and Engineering",
  period: "2024 — 2028",
  cgpa: "8.34 / 10",
  note: "No standing arrears",
} as const;

export const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "SQL", "Java", "C", "C++", "JavaScript"],
  },
  {
    label: "Backend & Databases",
    items: [
      "FastAPI",
      "REST and GraphQL APIs",
      "PostgreSQL",
      "pgvector",
      "Alembic",
      "SQLite",
      "Supabase",
      "JWT and OTP authentication",
    ],
  },
  {
    label: "AI / ML",
    items: [
      "PyTorch",
      "TensorFlow",
      "LangChain",
      "LangGraph",
      "RAG",
      "Embeddings (BGE-M3)",
      "Vector search (FAISS)",
      "BM25",
      "LLM integration (Ollama, Anthropic, Gemini)",
    ],
  },
  {
    label: "Cloud & Tools",
    items: ["AWS (ECS, RDS)", "Docker", "Linux", "Git/GitHub", "Firebase", "Vercel"],
  },
  {
    label: "Frontend",
    items: ["React", "HTML", "CSS"],
  },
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
    title: "GlucoSentry — patent application under review (VIT IPR Cell)",
    detail:
      "An ESP32 wearable design with signal-quality-gated ECG acquisition, CNN+BiLSTM hypoglycemia risk inference, and an adaptive sampling/alert controller.",
  },
] as const;
