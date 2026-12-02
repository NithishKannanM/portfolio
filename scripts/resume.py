"""Build public/Nithish_Kannan_M_Resume.pdf.

The résumé used to be a one-off PDF with no source. This rebuilds the same
one-page layout (A4, Carlito, 46 pt margins) from the text below, so an edit
is a change here and a re-run.

    python scripts/resume.py --fonts /path/to/carlito [--out public/Nithish_Kannan_M_Resume.pdf]

Needs `reportlab`, and Carlito-Regular/Bold/Italic.ttf (OFL, from
github.com/google/fonts/tree/main/ofl/carlito). The fonts aren't committed.

Keep it in step with lib/resume.ts and the site's rules: no em dashes, no
hackathon mentions, every figure sourced.
"""

import argparse
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

LINK = "#1a4f8b"
MARGIN = 46
BODY = 10.75
LEADING = 13.1

# ----------------------------------------------------------------- content

NAME = "NITHISH KANNAN M"
TAGLINE = "B.Tech CSE, VIT Chennai | AI/ML and Backend Engineering"
CONTACT = [
    ("+91 78451 36609", None),
    ("nithishkannanm1@gmail.com", "mailto:nithishkannanm1@gmail.com"),
    ("Chennai, Tamil Nadu", None),
    ("GitHub", "https://github.com/NithishKannanM"),
    ("LinkedIn", "https://linkedin.com/in/nithish-kannan-m"),
    ("nithishkannanm.com", "https://nithishkannanm.com"),
]

EDUCATION = {
    "school": "Vellore Institute of Technology (VIT), Chennai",
    "period": "2024 – 2028",
    "line": "B.Tech, Computer Science and Engineering | CGPA: 8.34/10",
}

SKILLS = [
    ("Languages", "Python, SQL, Java, C, C++"),
    (
        "Backend & Databases",
        "FastAPI, REST and GraphQL APIs, PostgreSQL, pgvector, Alembic, SQLite, Supabase, Authentication",
    ),
    (
        "AI / ML",
        "PyTorch, TensorFlow, LangChain, LangGraph, RAG, embeddings (BGE-M3), vector search (FAISS), "
        "BM25, LLM integration (Ollama, Anthropic, Gemini)",
    ),
    ("Cloud & Tools", "AWS (ECS, RDS), Docker, Linux, Git/GitHub, Firebase, Vercel"),
]

EXPERIENCE = [
    (
        "SDE (Backend) Intern – Mad Monkey AI, Chennai",
        "Oct 2026 – Present",
        [
            "Built JWT authentication with rotating refresh tokens and logout, plus WhatsApp OTP and "
            "Google sign-in, using FastAPI and PostgreSQL.",
            "Added OTP rate limits per phone number and IP address, and capped wrong guesses across "
            "repeated code requests to limit abuse.",
            "Built the backend for profile completion, including phone verification for Google sign-ups.",
            "Containerised the backend with Docker and tested a staging environment on AWS (ECS, RDS).",
        ],
    ),
    (
        "Freelance Web/Infra Consultant – Viha Online",
        "June 2026 – Present",
        [
            "Built a Search Console, Merchant Center and Shopify GraphQL pipeline to diagnose search and "
            "checkout issues; store sessions rose 35% in 3 months.",
            "Traced a store-wide average-order-value drop to a single underperforming SKU using automated "
            "ShopifyQL queries.",
        ],
    ),
    (
        "AI/ML Engineer – AWS Cloud Club, VIT Chennai",
        "Feb 2026 – Present",
        [
            "Develop ML and cloud-integrated projects on AWS infrastructure within the AWS Student Builder "
            "community.",
        ],
    ),
    (
        "Deep Learning Engineer – AI Club, VIT Chennai",
        "Jan 2026 – Present",
        ["Built and reviewed deep learning prototypes on the core AI team; ran an AI-coding workshop on Cursor."],
    ),
]

PROJECTS = [
    (
        "Modular Memory Unit (MMU) – Hybrid Retrieval RAG",
        "https://github.com/NithishKannanM/MMU-hybrid-retrieval-RAG",
        "May – Oct 2026",
        "Legal-document QA (BGE-M3, FAISS, BM25): sending 3 reranked, per-document-balanced chunks instead "
        "of 8 cut end-to-end p50 latency 33% (61.8s → 41.2s; local 7B on CPU, 30 questions), with lower "
        "recall (0.47 → 0.40) and cross-document scores.",
    ),
    (
        "Engram – Local-First Memory Service for LLM Agents",
        "https://github.com/NithishKannanM/engram",
        "Jul 2026",
        "Long-term memory for LLM agents that updates facts without deleting history; FastAPI on "
        "SQLite/FAISS or Postgres/pgvector, plus document RAG.",
    ),
    (
        "Plateau – Semantic Circuit Breaker for AI Agents",
        "https://github.com/NithishKannanM/plateau-breaker",
        "Jul 2026 – Present",
        # Figures: plateau-breaker README, TRAIL, windowed stall rule.
        "Built the 148-trace TRAIL evaluation and LangGraph example for a team-built stalled-agent detector, "
        "now on PyPI as plateau-breaker: recall 0.67 vs 0.58 for exact-args; healthy-run false trips 38% vs 23%.",
    ),
    (
        "Ring Zero – Predictive Memory Orchestrator",
        "https://github.com/NithishKannanM/ring_zero",
        "Apr – May 2026",
        "Co-built a system that preloads the apps likely to open next (SASRec, 93.6% Hit@3); in a "
        "1,000-event simulation at 200 MB, warm launches rose to 60% vs 50% for LRU.",
    ),
]


def course(name, code):
    return f'<link href="https://coursera.org/verify/{code}" color="{LINK}">{name}</link>'


CERTIFICATIONS = [
    f'<b><link href="https://coursera.org/verify/specialization/NR4NCNA0F7XD" color="{LINK}">'
    "Machine Learning Specialization</link></b>, Stanford / DeepLearning.AI (Oct 2025): "
    + ", ".join(
        [
            course("Supervised ML: Regression &amp; Classification", "YHXN9GPCCI9L"),
            course("Advanced Learning Algorithms", "KNAWBIA4EZ88"),
            course("Unsupervised Learning, Recommenders &amp; Reinforcement Learning", "VE7FKNJ35EXS"),
        ]
    )
    + ".",
    "<b>IBM Generative AI, 4 courses</b> (May 2026): "
    + ", ".join(
        [
            course("LLM Architecture &amp; Data Preparation", "EL0O8CF8GXOB"),
            course("NLP Foundational Models", "MG557XRGYSAO"),
            course("Language Modeling with Transformers", "IWDW8ZTPJZPL"),
            course("Fine-Tuning Transformers", "ZQG9HR0OKHM7"),
        ]
    )
    + ".",
]

# ----------------------------------------------------------------- layout


def esc(text):
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def build(fonts: Path, out: Path):
    for style, file in [("", "Regular"), ("-Bold", "Bold"), ("-Italic", "Italic")]:
        pdfmetrics.registerFont(TTFont(f"Carlito{style}", str(fonts / f"Carlito-{file}.ttf")))
    pdfmetrics.registerFontFamily(
        "Carlito", normal="Carlito", bold="Carlito-Bold", italic="Carlito-Italic", boldItalic="Carlito-Bold"
    )

    body = ParagraphStyle("body", fontName="Carlito", fontSize=BODY, leading=LEADING)
    bold = ParagraphStyle("bold", parent=body, fontName="Carlito-Bold")
    right = ParagraphStyle("right", parent=body, fontName="Carlito-Italic", alignment=2)
    bullet = ParagraphStyle(
        "bullet",
        parent=body,
        leftIndent=11,
        bulletIndent=2,
        bulletFontName="Helvetica",
        bulletFontSize=10,
        spaceBefore=0.3,
    )
    name = ParagraphStyle("name", fontName="Carlito-Bold", fontSize=19, leading=22, alignment=TA_CENTER)
    tagline = ParagraphStyle("tagline", parent=bold, alignment=TA_CENTER, leading=13)
    contact = ParagraphStyle("contact", parent=body, fontSize=10, leading=12.5, alignment=TA_CENTER)
    heading = ParagraphStyle("heading", fontName="Carlito-Bold", fontSize=11.55, leading=13, spaceBefore=7)

    width = A4[0] - 2 * MARGIN

    def section(title):
        return [
            Paragraph(title, heading),
            HRFlowable(width="100%", thickness=0.6, color=colors.black, spaceBefore=1, spaceAfter=3),
        ]

    def row(left_html, right_text):
        t = Table(
            [[Paragraph(left_html, bold), Paragraph(esc(right_text), right)]],
            colWidths=[width * 0.72, width * 0.28],
        )
        t.setStyle(
            TableStyle(
                [
                    ("LEFTPADDING", (0, 0), (-1, -1), 0),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                    ("TOPPADDING", (0, 0), (-1, -1), 0),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 0.5),
                    ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
                ]
            )
        )
        return t

    def bullets(items, html=False):
        return [Paragraph(i if html else esc(i), bullet, bulletText="•") for i in items]

    story = [
        Paragraph(NAME, name),
        Paragraph(TAGLINE, tagline),
        Paragraph(
            " | ".join(
                f'<link href="{url}" color="{LINK}">{esc(text)}</link>' if url else esc(text)
                for text, url in CONTACT
            ),
            contact,
        ),
    ]

    story += section("EDUCATION")
    story += [row(esc(EDUCATION["school"]), EDUCATION["period"]), Paragraph(esc(EDUCATION["line"]), body)]

    story += section("TECHNICAL SKILLS")
    story += [Paragraph(f"<b>{esc(label)}:</b> {esc(items)}", body) for label, items in SKILLS]

    story += section("EXPERIENCE")
    for i, (title, period, points) in enumerate(EXPERIENCE):
        story.append(
            KeepTogether([Spacer(0, 2 if i else 0), row(esc(title), period), *bullets(points)])
        )

    story += section("PROJECTS")
    for i, (title, url, period, point) in enumerate(PROJECTS):
        left = f'{esc(title)} <font name="Carlito">| <link href="{url}" color="{LINK}">GitHub</link></font>'
        story.append(KeepTogether([Spacer(0, 2 if i else 0), row(left, period), *bullets([point])]))

    story += section("CERTIFICATIONS")
    story += bullets(CERTIFICATIONS, html=True)

    # SimpleDocTemplate's frame pads 6 pt on every side, so the margins are set
    # 6 pt short to land the text at exactly MARGIN.
    doc = SimpleDocTemplate(
        str(out),
        pagesize=A4,
        leftMargin=MARGIN - 6,
        rightMargin=MARGIN - 6,
        topMargin=28,
        bottomMargin=22,
        title="Nithish Kannan M – Résumé",
        author="Nithish Kannan M",
    )
    doc.build(story)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--fonts", type=Path, required=True, help="folder holding Carlito-*.ttf")
    ap.add_argument("--out", type=Path, default=Path("public/Nithish_Kannan_M_Resume.pdf"))
    a = ap.parse_args()
    build(a.fonts, a.out)
    print(f"wrote {a.out}")
