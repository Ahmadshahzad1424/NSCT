# 📚 NSCT Preparation Platform — Strategic Planning Hub

Welcome to the comprehensive strategic planning suite for building the **National Skill Competency Test (NSCT) Preparation Platform**.

This documentation outlines the market research, technical architecture, data pipeline, user experience wireframes, and execution roadmap for creating the definitive digital preparation ecosystem for Pakistani CS/IT graduates.

---

## 📑 Planning Document Index

| Document | Description |
| :--- | :--- |
| **[01. Research & Competitive Analysis](file:///C:/Users/Ahmad/OneDrive/Desktop/NSCT/planning/01_RESEARCH_AND_COMPETITIVE_ANALYSIS.md)** | Exam background, HEC/VU mechanics, past paper analysis, competitor breakdown (TestPoint vs nsctprep.dev), user personas, and strategic differentiation. |
| **[02. Product Requirements Document (PRD)](file:///C:/Users/Ahmad/OneDrive/Desktop/NSCT/planning/02_PRODUCT_REQUIREMENTS_DOCUMENT.md)** | Detailed functional specifications for the 120-Q CBT Simulator, Subject Practice Engine, Revision Hub, Mistake Notebook, and Analytics. |
| **[03. System Architecture & Tech Stack](file:///C:/Users/Ahmad/OneDrive/Desktop/NSCT/planning/03_SYSTEM_ARCHITECTURE_AND_TECH_STACK.md)** | Jamstack architecture, Next.js + Tailwind + shadcn/ui stack, Zustand state management, routing hierarchy, and offline PWA resilience. |
| **[04. Data Schema & Extraction Pipeline](file:///C:/Users/Ahmad/OneDrive/Desktop/NSCT/planning/04_DATA_SCHEMA_AND_EXTRACTION_PIPELINE.md)** | JSON schemas for 2,170+ MCQs and notes, reverse-engineered PDF glyph decoding (`code + 29`), parser state machine, and data QA. |
| **[05. UI/UX Design System & Wireframes](file:///C:/Users/Ahmad/OneDrive/Desktop/NSCT/planning/05_UI_UX_DESIGN_AND_WIREFRAMES.md)** | Academic aesthetic, color palette, typography, ASCII wireframes for Homepage, CBT Simulator, Practice Mode, and Mock Scorecard. |
| **[06. Implementation Roadmap & Milestones](file:///C:/Users/Ahmad/OneDrive/Desktop/NSCT/planning/06_IMPLEMENTATION_ROADMAP_AND_MILESTONES.md)** | Phased execution plan from data extraction to MVP, CBT simulator, study hub, analytics, and community launch. |
| **[07. Knowledge Graph & AI MCQ Engine](file:///C:/Users/Ahmad/OneDrive/Desktop/NSCT/planning/07_KNOWLEDGE_GRAPH_AND_AI_MCQ_ENGINE.md)** | Pure JavaScript/TypeScript in-memory Knowledge Graph for Vercel, KG-grounded dynamic AI MCQ generation, and interactive visual mastery maps. |
| **[08. Deep-Value & Anti-Useless Strategy](file:///C:/Users/Ahmad/OneDrive/Desktop/NSCT/planning/08_DEEP_VALUE_AND_ANTI_USELESS_FRAMEWORK.md)** | The blueprint to ensure the platform is indispensable: 3-way Cognitive Autopsy, Bloom's Taxonomy psychometrics, Active Graph Root-Cause repair, Study ROI optimizer, and 24h Emergency Mode. |
| **[09. HEC Official 149 Topics & 2026 Benchmarks](file:///C:/Users/Ahmad/OneDrive/Desktop/NSCT/planning/09_HEC_OFFICIAL_149_TOPICS_AND_2026_BENCHMARKS.md)** | Full extraction of the 149 official subtopics across all 10 subjects from the HEC document, along with real 2026 test statistics (100 MCQs in 120 mins, 46.28 national average, 61.4% failure rate, and subject-wise averages). |

---

## 🎯 Key Architectural Highlights

1. **Exact 120-Q CBT Mock Simulator:** Replicates the Virtual University test room with 120 questions, 120 minutes, exact subject weights (24 Problem Solving, 12 core subjects, 6 OS/Cyber), question palette, and instant diagnostic scorecards.
2. **Pedagogical "Trap Alerts":** Goes beyond standard answer keys by exposing *Common Traps & Confusions* for each question type.
3. **Automated Mistake Notebook:** Auto-captures wrong answers and provides deliberate re-practice until mastery is achieved.
4. **Offline & Low-Bandwidth Resilience:** 100% client-side quiz execution with local persistence and PWA caching.
