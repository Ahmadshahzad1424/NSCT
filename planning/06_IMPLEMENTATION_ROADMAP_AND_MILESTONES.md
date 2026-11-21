# 🚀 Implementation Roadmap & Execution Milestones

## 1. Project Phase Breakdown

```
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                NSCT PLATFORM ROADMAP                                    │
├─────────────────┬─────────────────┬─────────────────┬─────────────────┬─────────────────┤
│ PHASE 1         │ PHASE 2         │ PHASE 3         │ PHASE 4         │ PHASE 5 & 6     │
│ Content Pipeline│ Core Framework  │ Exam Engine &   │ JS Knowledge    │ AI MCQ Engine,  │
│ & Extraction    │ & UI Foundation │ 120-Q Simulator │ Graph (KG)      │ PWA & Launch    │
│                 │                 │                 │                 │                 │
│ • PDF stream    │ • Next.js setup │ • CBT Simulator │ • JS/TS Graph   │ • Vercel AI SDK │
│   decoding      │ • Tailwind & UI │ • Timer & Nav   │   Data Schema   │ • KG-Grounded   │
│ • JSON parser   │ • Routing &     │ • Weightage     │ • Concept/Trap  │   Generators    │
│ • Schema & QA   │   Store setup   │   Generator     │   Nodes & Edges │ • Visual Map UI │
│   validation    │ • Subject Cards │ • Scorecard     │ • Prerequisites │ • Launch        │
└─────────────────┴─────────────────┴─────────────────┴─────────────────┴─────────────────┘
```

---

## 2. Detailed Milestone Specifications

### Milestone 1: Content Extraction & Data Pipeline
* **Deliverable:** Fully automated extraction script and validated JSON databases for all 10 subjects.
* **Tasks:**
  1. Build Python stream decoder using the discovered `ord = code + 29` glyph offset.
  2. Implement state machine to parse:
     * Question text, Options A/B/C/D, Correct Answer, Explanation, Common Trap Alerts.
     * Quick Notes, Cheat Sheets, Deep Dives, and Master Resource URLs.
  3. Run validation suite: Verify 2,170+ total questions, check for missing options or malformed answers.
  4. Output clean JSON structure in `src/data/`.

### Milestone 2: Web App Scaffolding & Design Foundation
* **Deliverable:** Modern Next.js application shell with dark/light theme, typography, and state persistence.
* **Tasks:**
  1. Initialize Next.js project with App Router, TypeScript, and Tailwind CSS.
  2. Install and configure `shadcn/ui` components (Button, Card, Dialog, Tabs, Accordion, Progress, Badge, Drawer).
  3. Setup `Zustand` stores with `persist` middleware for LocalStorage integration.
  4. Implement Responsive Header, Footer, and Mobile Bottom Navigation Bar.
  5. Build Homepage dashboard showcasing exam countdown, overall progress, and 10 subject cards.

### Milestone 3: The Flagship 120-Question CBT Mock Simulator
* **Deliverable:** High-fidelity, timed Computer-Based Test simulator replicating the official Virtual University testing experience.
* **Tasks:**
  1. Build deterministic Mock Question Generator enforcing official weights (24 Problem Solving, 12 core subjects, 6 OS/Cyber).
  2. Create VU-style Exam Room (`/mock-test/live`):
     * Active 120-minute countdown timer with low-time visual warnings.
     * Question display card with monospaced code snippet support.
     * Question status palette (Visited, Unanswered, Answered, Marked for Review).
     * Navigation controls (`Previous`, `Next`, `Clear`, `Mark for Review`, `Save & Next`).
  3. Implement session persistence to withstand browser refreshes or device reboots.
  4. Develop Post-Exam Scorecard (`/mock-test/result/[id]`):
     * Total score, accuracy percentage, estimated performance tier.
     * Subject-by-subject performance breakdown table.
     * Filterable question review mode with step-by-step solutions and Common Traps.
     * "Export Missed Questions to Mistake Notebook" button.

### Milestone 4: Subject Practice & Interactive Study Hub
* **Deliverable:** Flexible learning environment for targeted practice and last-minute revision.
* **Tasks:**
  1. Practice Mode interface (`/practice/[subjectSlug]`):
     * **Tutor Mode:** Instant answer validation, explanation reveal, and Common Trap warning.
     * **Quiz Mode:** Timed mini-quizzes (10/20/30 questions) with summary results.
     * Subtopic filter tabs and question difficulty badges.
  2. Study Hub (`/notes/[subjectSlug]`):
     * Clean readable view of Quick Notes, Common Traps & Confusions, Deep Dives, and Cheat Sheets.
     * Copy code button and printable revision format.
  3. Master Resources Directory (`/resources`):
     * Curated YouTube playlists (Urdu/Hindi & English) and interactive tool links.

### Milestone 5: Mistake Notebook & Performance Analytics
* **Deliverable:** Deliberate practice engine and visual exam readiness dashboard.
* **Tasks:**
  1. Mistake Notebook (`/mistakes`):
     * Automated recording of every wrong answer across practice and mock exams.
     * Starred/bookmarked questions tracker.
     * "Clear My Mistakes" quiz mode (questions graduate upon 2 consecutive correct answers).
  2. Analytics Dashboard (`/analytics`):
     * Recharts SVG Radar chart mapping strengths across all 10 subjects.
     * Subject accuracy bar chart and time spent per question analysis.
     * Exam Readiness Score algorithm.

### Milestone 4: JavaScript Knowledge Graph (KG) Engine
* **Deliverable:** In-memory TypeScript/JavaScript Knowledge Graph mapping the entire 10-subject syllabus with concept nodes, prerequisite links, and common trap nodes.
* **Tasks:**
  1. Build typed graph structures (`nodes.json`, `edges.json`) covering subjects, domains, concepts, formulas, and traps.
  2. Implement sub-millisecond in-memory graph traversal algorithms (prerequisite chains, nearest-neighbor concepts, weakness tracing).
  3. Create student knowledge tracing engine (calculating mastery percentages for each node based on mock/practice answers).
  4. Develop visual interactive constellation map (`/knowledge-map`) using `react-flow` to let students visualize mastery in green/yellow/red.

### Milestone 5: AI-Powered KG-Grounded MCQ Generator
* **Deliverable:** Dynamic question synthesis engine using Vercel AI SDK and structured LLM outputs.
* **Tasks:**
  1. Set up Vercel AI SDK serverless route (`/api/generate-mcq`) with Zod-enforced JSON validation.
  2. Build KG prompt conditioning: Inject target concept, related formulas, and specific graph trap nodes into generation prompts.
  3. Ensure 3 wrong options are derived from realistic Common Trap nodes rather than random guesses.
  4. Implement "Adaptive Weak-Node Practice": Clicking a red node generates an instant 5-question targeted diagnostic quiz.

### Milestone 6: PWA, Optimization & Launch
* **Deliverable:** 100% offline-capable, ultra-fast production release deployed to Vercel/Cloudflare.
* **Tasks:**
  1. Configure Progressive Web App (PWA) manifest and Service Worker caching for complete offline functionality.
  2. Perform cross-device testing (Android Chrome, iOS Safari, Windows/Mac desktop).
  3. Add OpenGraph social preview cards for student sharing across WhatsApp and LinkedIn.
  4. Community launch announcement on DEV.to, LinkedIn, and university CS student groups.

---

## 3. Risk Assessment & Mitigations

| Risk | Impact | Likelihood | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| **Parsing discrepancies in PDFs** | High | Low | We have already decoded the exact Caesar glyph cipher (`ord = code + 29`). Automated schema validation will catch any malformed questions before ingestion. |
| **Browser crashes during mock exam** | High | Medium | Continuous LocalStorage state synchronization ensures students resume their mock exam with time intact upon refresh. |
| **Syllabus changes by HEC** | Medium | Low | Dynamic subject weight configuration allows instant recalculation of mock test quotas without altering core code. |
| **High mobile traffic / slow internet** | Medium | High | Zero-backend client architecture ensures that once the static app loads, all quizzes run locally with zero buffering. |
