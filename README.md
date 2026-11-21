# NSCT 2027 Preparation Platform & Knowledge Graph

[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Vercel Ready](https://img.shields.io/badge/Deploy-Vercel-black?style=flat&logo=vercel)](https://vercel.com/)

> **An enterprise-grade, client-first test preparation platform and in-memory Knowledge Graph for the Pakistan HEC / Virtual University National Skill Competency Test (NSCT 2027). Built with Next.js 14, TypeScript, and Tailwind CSS.**

---

## 2026 Exam Failure Reality & Why This Platform Exists

In the official 2026 National Skill Competency Test (NSCT) conducted by the Virtual University (VU) on behalf of HEC, MoITT, and PSEB:

- **Format:** 100 MCQs in 120 Minutes (1 mark per question = 100% total).
- **National Average:** **46.28 / 100**
- **Failure Rate:** **61.4% failed** to achieve the 50% passing threshold.
- **Critical Weak Areas:**
  - **Operating Systems:** 33.8% avg
  - **Computer Networks & Cloud:** 39.6% avg
  - **Data Structures & Algorithms:** 40.2% avg
  - **Databases & SQL:** 42.3% avg
  - **Problem Solving & Analytical Skills:** 49.1% avg (highest weight at 20%)

Generic MCQ dumps fail because real exams test **scenario comprehension, code tracing, and distractor traps**. This platform bridges that gap by grounding 2,144 vetted questions and an AI generation engine in a structured **Knowledge Graph of 149 official HEC subtopics**.

---

## Key Features

### 1. 1:1 Virtual University CBT Exam Simulator (`/mock-test`)
- Authentic 100 MCQs in 120 Minutes (or 120-Q extended mode) matching the exact HEC weightage.
- Real-time countdown timer, Question Palette (Answered, Flagged, Unvisited), and instant submission confirmation.
- Comprehensive scorecard featuring percentile estimation, passing tier assessment (Pass/Merit/High Distinction), and domain-by-domain diagnostic breakdown.

### 2. Knowledge Graph-Grounded AI Question Lab (`/ai-generator`)
- Generates high-yield, scenario-based MCQs dynamically grounded in official prerequisite chains and known distractor traps.
- Configurable question types: Conceptual, Code-Tracing, Debugging, Calculation, and Scenario-Based.

### 3. Smart Practice with Distractor Trap Alerts (`/practice`)
- Practice by subject with instant feedback.
- **Trap Alert System:** Highlights the subtle difference between the correct concept and common distractors that fool 60%+ of test takers.

### 4. Interactive Knowledge Map (`/knowledge-map`)
- Visual exploration of 10 competency areas, 136 core domains, and 415 common traps.
- Prerequisite hierarchy inspection and subtopic dependency navigation.

### 5. Automated Mistake Bank (`/mistakes`)
- Persistent error logging in browser local storage.
- One-click **"Clear Mistakes Quiz"** targeting only questions previously answered incorrectly.

### 6. Readiness Index & Study ROI Analytics (`/analytics`)
- Dynamic 0–100 Readiness Score based on practice completion, accuracy, and test simulations.
- Study ROI optimizer recommending which subjects yield the highest score increase per hour invested.

---

## Clean Repository Structure

```
NSCT/
├── docs/                        # Complete project documentation & assets
│   ├── planning/                # 10 comprehensive architectural planning specs
│   │   ├── 01_RESEARCH_AND_COMPETITIVE_ANALYSIS.md
│   │   ├── 02_PRODUCT_REQUIREMENTS_DOCUMENT.md
│   │   ├── 03_SYSTEM_ARCHITECTURE_AND_TECH_STACK.md
│   │   ├── 04_DATA_SCHEMA_AND_EXTRACTION_PIPELINE.md
│   │   ├── 05_UI_UX_DESIGN_AND_WIREFRAMES.md
│   │   ├── 06_IMPLEMENTATION_ROADMAP_AND_MILESTONES.md
│   │   ├── 07_KNOWLEDGE_GRAPH_AND_AI_MCQ_ENGINE.md
│   │   ├── 08_DEEP_VALUE_AND_ANTI_USELESS_FRAMEWORK.md
│   │   ├── 09_HEC_OFFICIAL_149_TOPICS_AND_2026_BENCHMARKS.md
│   │   └── README.md
│   ├── research/                # Official test research & 2026 data
│   │   └── NSCT 2027.html       # Ground-truth syllabus and test metrics
│   └── sources/                 # Original reference documents
│       └── NSCT_File_00_Master-Resources.pdf ... NSCT_File_10_Cyber-Security.pdf
├── data/                        # Processed, verified datasets
│   ├── questions/               # 2,144 categorized MCQs (10 subjects + all_questions.json)
│   ├── study_notes/             # 3,580 quick notes & 2,149 trap definitions
│   ├── knowledge_graph/         # 561 nodes & 677 edges (nodes.json, edges.json, graph.json)
│   ├── master_resources.json    # Verified YouTube playlists & practice links
│   ├── stats_and_benchmarks.json# 2026 actual failure rates and national averages
│   └── DATA_PIPELINE_REPORT.md  # Comprehensive extraction audit report
├── scripts/                     # Production ETL and data verification scripts
│   ├── build_data_pipeline.py   # Extracts MCQs, notes, traps & compiles Knowledge Graph
│   ├── extract_master_resources.py # Extracts curated YouTube/practice links
│   └── verify_data_integrity.py # 5-point data integrity & schema validation audit
├── src/                         # Next.js 14 Application Source Code
│   ├── app/                     # App router (13 optimized routes)
│   │   ├── ai-generator/        # AI MCQ Question Lab
│   │   ├── analytics/           # Readiness Index & Score Predictor
│   │   ├── api/generate-mcq/    # KG-grounded AI MCQ API endpoint
│   │   ├── knowledge-map/       # Interactive Knowledge Graph explorer
│   │   ├── mistakes/            # Automated Error Bank & Clear Mistakes Quiz
│   │   ├── mock-test/           # Virtual University CBT Exam Simulator
│   │   │   ├── live/            # Active 120-minute exam room
│   │   │   └── result/          # Scorecard, percentiles & question review
│   │   ├── notes/               # Study notes, cheat sheets & trap cards
│   │   ├── practice/            # Subject practice with instant Trap Alerts
│   │   ├── resources/           # Master YouTube playlists & practice platforms
│   │   ├── globals.css          # Tailwind CSS styling
│   │   ├── layout.tsx           # Global root layout & navigation
│   │   └── page.tsx             # Homepage with 2026 alert & subject cards
│   ├── components/              # Shared UI components (Navbar, Footer, etc.)
│   ├── lib/                     # Stores (Zustand), utils, and data loaders
│   └── types/                   # TypeScript schemas and data interfaces
├── public/                      # Static assets & icons
├── .gitignore                   # Production git ignore configuration
├── next.config.mjs              # Next.js configuration
├── package.json                 # Project dependencies & scripts
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript strict configuration
└── LICENSE                      # MIT License
```

---

## Dataset & Knowledge Graph Statistics

| Metric | Value | Details |
|---|---|---|
| **Total MCQs** | **2,144** | 100% complete with 4 options (A-D) & verified answer keys |
| **Subjects Covered** | **10** | All 10 official HEC CS/IT competency areas |
| **Official Subtopics** | **136** | Mapped from official HEC curriculum standards |
| **Study Note Points** | **3,580** | High-yield conceptual bullet points |
| **Distractor Traps** | **2,149** | Explicit trap definitions and misconception warnings |
| **Knowledge Graph Nodes** | **561** | 10 Subjects, 136 Domains, 415 Trap nodes |
| **Knowledge Graph Edges** | **677** | CONTAINS, PREREQUISITE_OF, and HAS_TRAP relations |

---

## Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **pnpm**
- **Python**: 3.10+ (standard library only; used for data pipeline scripts)

### Installation

```bash
# Clone the repository
git clone https://github.com/Ahmadshahzad1424/NSCT.git
cd NSCT

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to explore the platform.

### Running the Data Pipeline (Optional)

The processed data is pre-compiled in `data/`. If you want to re-run the extraction pipeline from the source documents:

```bash
# Extract MCQs, notes, traps & compile Knowledge Graph
python scripts/build_data_pipeline.py

# Extract curated external learning resources
python scripts/extract_master_resources.py

# Verify 100% data integrity and graph connectivity
python scripts/verify_data_integrity.py
```

---

## Deployment on Vercel

The application is engineered as a **zero-friction Jamstack deployment**:
- **Zero Database Costs:** All 2,144 questions and the 561-node Knowledge Graph are bundled in memory for sub-millisecond edge lookups.
- **Zero Authentication Requirement:** Student progress, test attempts, bookmarks, and mistake tracking persist locally in `localStorage` via Zustand with hydration safety.
- **Edge-Ready API:** AI question generation route (`/api/generate-mcq`) runs seamlessly on Vercel Edge/Serverless functions.

```bash
npm run build
```

---

## Official Syllabus Weightage

| # | Subject Area | Weight | Questions in Bank |
|---|---|---|---|
| 01 | Problem Solving & Analytical Skills | **20%** | 313 |
| 02 | Programming (C++ / Java / Python) | **10%** | 237 |
| 03 | Data Structures & Algorithms | **10%** | 231 |
| 04 | Databases & SQL | **10%** | 224 |
| 05 | Software Engineering | **10%** | 206 |
| 06 | Web Development | **10%** | 237 |
| 07 | Computer Networks & Cloud Computing | **10%** | 187 |
| 08 | AI / Machine Learning & Data Analytics | **10%** | 221 |
| 09 | Operating Systems | **5%** | 133 |
| 10 | Cyber Security | **5%** | 155 |
| **Total** | **All 10 Subjects** | **100%** | **2,144** |

---

## License

This project is licensed under the [MIT License](LICENSE).
