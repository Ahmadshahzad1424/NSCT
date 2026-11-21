# 🏗️ System Architecture & Technology Stack

## 1. Architectural Philosophy

The **NSCT Preparation Platform** must be built on three core technical tenets:
1. **Client-First & Offline-Resilient:** Once loaded, quizzes and mock exams must function with zero network dependencies. In Pakistan, students often face intermittent connectivity and slow mobile data; a lost internet connection must never disrupt an ongoing 120-question mock exam.
2. **Blazing Fast (<500ms interactions):** Instantaneous question transitions, zero latency on option clicks, and immediate explanation reveals.
3. **Privacy-Preserving (No Forced Auth):** Students can immediately use the complete app. State is saved locally using browser persistence, with an optional cloud backup mechanism.

---

## 2. High-Level System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                             BROWSER CLIENT (PWA)                            │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────┐  ┌───────────────────────┐  ┌─────────────────┐  │
│  │     Next.js Pages     │  │   UI Components       │  │  Data Engine    │  │
│  │   (Static + Client)   │  │   (Tailwind+shadcn)   │  │  (Static JSON)  │  │
│  │  • Home & Dashboard   │  │  • Question Card      │  │  • 10 Subjects  │  │
│  │  • 120-Q Mock Sim     │  │  • VU Exam Palette    │  │  • 2,170+ MCQs  │  │
│  │  • Subject Practice   │  │  • Timer Widget       │  │  • Quick Notes  │  │
│  │  • Mistake Notebook   │  │  • Trap Alert Banner  │  │  • Cheat Sheets │  │
│  │  • Study Hub & Notes  │  │  • Radar & Bar Charts │  │  • Resources    │  │
│  └───────────┬───────────┘  └───────────┬───────────┘  └────────┬────────┘  │
│              │                          │                       │           │
│              └──────────────────────────┼───────────────────────┘           │
│                                         │                                   │
│                     ┌───────────────────▼───────────────────┐               │
│                     │       Zustand State Stores            │               │
│                     │  • ExamSessionStore (Timer, Answers)  │               │
│                     │  • ProgressStore (Mistakes, Bookmarks)│               │
│                     │  • SettingsStore (Theme, Sound, CBT)  │               │
│                     └───────────────────┬───────────────────┘               │
│                                         │                                   │
│                     ┌───────────────────▼───────────────────┐               │
│                     │    Local Persistence Layer (Storage)  │               │
│                     │    • LocalStorage (Session, Settings) │               │
│                     │    • IndexedDB (Attempt History, Logs)│               │
│                     │    • Service Worker (Offline Cache)   │               │
│                     └───────────────────────────────────────┘               │
└─────────────────────────────────────────────────────────────────────────────┘
                                         ▲
                                         │ (Static Build & Deploy)
┌────────────────────────────────────────┴────────────────────────────────────┐
│                       HOSTING & ASSET PIPELINE (CI/CD)                      │
│   • Vercel / Cloudflare Pages / GitHub Pages (Edge CDN)                     │
│   • Pre-compiled static JSON question banks & markdown files                │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Technology Stack Selection & Evaluation

| Layer | Chosen Technology | Rationale & Trade-Offs |
| :--- | :--- | :--- |
| **Framework** | **Next.js 14/15 (App Router)** | Provides Static Site Generation (SSG) for notes and cheat sheets (superior SEO and instant loading) combined with highly dynamic React client components for the quiz/mock engine. |
| **Styling** | **Tailwind CSS + Tailwind Animate** | Utility-first, zero runtime CSS overhead, full responsive design control, native dark mode support. |
| **UI Component Library** | **shadcn/ui (Radix UI primitives)** | Accessible, unstyled, composable primitives (Dialogs, Accordions, Tabs, Tooltips, Progress, Dropdowns) that can be fully customized without external bloat. |
| **Icons** | **Lucide React** | Lightweight, clean, modern stroke icons matching the technical aesthetic. |
| **State Management** | **Zustand with `persist` middleware** | Zero-boilerplate, tiny bundle size (~1.5KB), avoids React Context re-render traps, seamless integration with LocalStorage / IndexedDB. |
| **Charts & Analytics** | **Recharts** | Lightweight SVG-based charting for Subject Radar Charts, Accuracy Bar Charts, and Score Progress trendlines. |
| **Math & Code Rendering** | **KaTeX + Prism.js (or highlight.js)** | High-speed LaTeX rendering for mathematical formulas and clean monospaced syntax highlighting for C++, Java, Python, and SQL questions. |
| **Offline & PWA** | **next-pwa (or Workbox)** | Caches application shells and static JSON question assets to enable 100% offline access. |
| **Hosting & CDN** | **Vercel or Cloudflare Pages** | Free tier covers high traffic with global Edge caching, automated GitHub deployments, and zero DevOps maintenance. |

---

## 4. Application Routing & Page Structure

```
/
├── / (Home: Hero, Exam Countdown, Quick Mock Launcher, Subject Cards, Recent Progress)
│
├── /mock-test
│   ├── /page.tsx (Test Overview, HEC Weightage Rules, Instructions, "Start 120-Q Exam")
│   ├── /live/page.tsx (Active CBT Exam: Timer, VU Question Grid, Review Palette)
│   └── /result/[sessionId]/page.tsx (Scorecard, Subject Breakdown, Review Answers, Retake)
│
├── /practice
│   ├── /page.tsx (Subject Selection Grid with Weightage Badges & Completion %)
│   └── /[subjectSlug]
│       └── /page.tsx (Practice Engine: Subtopic filter, Mode toggle [Tutor vs. Quiz])
│
├── /notes
│   ├── /page.tsx (Subject Directory for Study Notes)
│   └── /[subjectSlug]
│       └── /page.tsx (Interactive Study Hub: Quick Notes, Traps, Cheat Sheets, Deep Dives)
│
├── /mistakes
│   └── /page.tsx (Error Bank: All missed questions, filter by subject, "Clear Mistakes" quiz)
│
├── /bookmarks
│   └── /page.tsx (Saved questions for quick reference)
│
├── /analytics
│   └── /page.tsx (Detailed readiness score, radar chart, accuracy by subject, time analysis)
│
└── /resources
    └── /page.tsx (Curated YouTube playlists in Urdu/English, visualizers, practice sites)
```

---

## 5. State Management Architecture

### 5.1 `useMockExamStore` (The CBT Simulation Store)
Manages the live state of a timed mock exam:
```typescript
interface MockExamState {
  sessionId: string;
  isStarted: boolean;
  isSubmitted: boolean;
  timeRemainingSeconds: number; // 120 * 60 = 7200 seconds
  questions: ExamQuestion[];    // 120 questions matching exact weight distribution
  currentIndex: number;         // 0 to 119
  userAnswers: Record<string, string>; // questionId -> selectedOptionKey ('A' | 'B' | 'C' | 'D')
  flaggedForReview: string[];   // questionIds marked for review
  visitedQuestions: string[];   // questionIds opened by candidate
  
  // Actions
  startExam: (questions: ExamQuestion[]) => void;
  selectAnswer: (questionId: string, optionKey: string) => void;
  clearAnswer: (questionId: string) => void;
  toggleFlag: (questionId: string) => void;
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  tickTimer: () => void;
  submitExam: () => void;
  resetExam: () => void;
}
```

### 5.2 `useProgressStore` (User Mastery & Mistakes Store)
Persists the student's historical attempts and error logs:
```typescript
interface ProgressState {
  mistakeQuestionIds: string[];         // Questions answered incorrectly
  masteredQuestionIds: string[];        // Previously mistaken, now answered right twice
  bookmarkedQuestionIds: string[];      // Starred questions
  attemptsCount: Record<string, number>;// questionId -> times attempted
  mockHistory: CompletedMockSummary[];  // Past mock test scores and dates
  subjectCoverage: Record<string, number>; // subjectId -> questions completed
  
  // Actions
  recordAttempt: (questionId: string, isCorrect: boolean, subjectId: string) => void;
  toggleBookmark: (questionId: string) => void;
  removeMistake: (questionId: string) => void;
  clearAllProgress: () => void;
}
```

---

## 6. Offline Strategy & Local Data Handling

1. **Static Pre-Compilation:**
   * All 2,170+ MCQs, quick notes, and cheat sheets are converted into static, optimized JSON chunks split by subject (e.g., `data/subjects/01_problem_solving.json`, `.../09_operating_systems.json`).
   * When a student enters a subject, only that subject's ~200KB JSON payload is loaded and cached in browser memory.
2. **Mock Test Assembler (Deterministic & Seedable):**
   * The mock exam generator runs entirely on the client:
     * Pulls 24 questions from Problem Solving.
     * Pulls 12 questions each from Programming, DSA, DB, SE, Web, Networks, AI/ML.
     * Pulls 6 questions each from OS and Cyber Security.
   * Shuffles questions and options deterministically, assigning sequential question numbers 1 through 120.
3. **Session Auto-Save:**
   * Every keystroke or option selection automatically serializes the `MockExamState` to `localStorage`.
   * If a student's laptop battery dies or the browser crashes, re-opening `/mock-test/live` displays a prompt: *"Unfinished mock session found (42m remaining). Resume now?"*
