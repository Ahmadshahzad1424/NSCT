# 🎨 UI/UX Design System & Wireframes

## 1. Design System & Aesthetics

The design must feel **academic, distraction-free, modern, and high-performance**. It should balance the clean focus of LeetCode/Claude with the rigor of standardized examination software.

### 1.1 Color Palette
* **Brand Primary:** `#059669` (Emerald 600) / `#10B981` (Emerald 500 in dark mode) — subtle homage to national identity, communicates precision and growth.
* **Background Dark:** `#0A0F1D` (Deep Navy-Black) | **Card Dark:** `#111827` (Gray 900)
* **Background Light:** `#F8FAFC` (Slate 50) | **Card Light:** `#FFFFFF` (Pure White)
* **Feedback Accents:**
  * Success / Correct: `#10B981` (Emerald 500)
  * Error / Trap: `#EF4444` (Rose 500)
  * Marked for Review: `#8B5CF6` (Purple 500)
  * Timer Warning: `#F59E0B` (Amber 500)

### 1.2 Typography
* **Prose & Headings:** `Inter` or `Plus Jakarta Sans` — crisp readability on low-resolution laptop and mobile screens.
* **Code & Logic:** `JetBrains Mono` or `Fira Code` with monospaced ligatures for C++, Java, Python, and SQL snippets.

---

## 2. Core Screen Wireframes

### 2.1 Screen 1: Homepage & Preparation Dashboard

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 📚 NSCT PREP PRO        [Practice]  [Mock Test]  [Notes]  [Analytics]   🌙 👤│
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   🎯 NATIONAL SKILL COMPETENCY TEST 2027 PREPARATION                        │
│   Complete HEC/VU Syllabus Coverage • 2,170+ Curated MCQs • 120-Q CBT Simulator│
│                                                                             │
│   ┌───────────────────────────────────────────────────────────────────────┐ │
│   │ ⏱️ Tentative Test Date: Jan 23, 2027  •  64 Days Remaining            │ │
│   │ [🚀 Launch Full 120-Q Timed Mock Exam]    [📖 Browse Quick Notes]     │ │
│   └───────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│   📊 YOUR PROGRESS SUMMARY                                                  │
│   ┌─────────────┬─────────────┬─────────────┬─────────────────────────────┐ │
│   │ Attempted   │ Accuracy    │ Mistakes    │ Predicted Score (Mock)      │ │
│   │ 412 / 2,170 │ 76.4%       │ 38 Unsolved │ 82 / 120 (Top 12% Tier)     │ │
│   └─────────────┴─────────────┴─────────────┴─────────────────────────────┘ │
│                                                                             │
│   📚 10 OFFICIAL SUBJECT DOMAINS                                            │
│   ┌────────────────────────┬────────────────────────┬─────────────────────┐ │
│   │ 01. Problem Solving    │ 02. Programming (C++/..)│ 03. Data Structures  │ │
│   │ Weight: 20% (320 MCQs) │ Weight: 10% (240 MCQs) │ Weight: 10% (243)   │ │
│   │ [██████░░░░] 60%       │ [████░░░░░░] 40%       │ [████████░░] 80%    │ │
│   ├────────────────────────┼────────────────────────┼─────────────────────┤ │
│   │ 04. Databases & SQL    │ 05. Software Engineer. │ 06. Web Development │ │
│   │ Weight: 10% (222 MCQs) │ Weight: 10% (206 MCQs) │ Weight: 10% (242)   │ │
│   │ [██░░░░░░░░] 20%       │ [░░░░░░░░░░] 0%        │ [███░░░░░░░] 30%    │ │
│   ├────────────────────────┼────────────────────────┼─────────────────────┤ │
│   │ 07. Networks & Cloud   │ 08. AI / ML & Analytics│ 09. Operating Sys.  │ │
│   │ Weight: 10% (190 MCQs) │ Weight: 10% (221 MCQs) │ Weight: 5% (133)    │ │
│   │ [████░░░░░░] 45%       │ [█░░░░░░░░░] 10%       │ [██████░░░░] 65%    │ │
│   ├────────────────────────┴────────────────────────┼─────────────────────┤ │
│   │ 10. Cyber Security                              │ 💡 Master Resources │ │
│   │ Weight: 5% (155 MCQs) • [████░░░░░░] 40%        │ YouTube & Practice  │ │
│   └─────────────────────────────────────────────────┴─────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 2.2 Screen 2: The 120-Q Computer-Based Test (CBT) Simulator
*Exact simulation of the examination room environment.*

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 🏛️ NSCT Official Mock Exam 2027      Subject: 03. DSA (Q 25-36)             │
│ ⏳ Time Remaining: 01:42:15        Candidate ID: NSCT-84920    [Submit Exam]│
├──────────────────────────────────────────────────────┬──────────────────────┤
│                                                      │ 📋 QUESTION PALETTE  │
│ Question 28 of 120              [⭐ Mark for Review] │ ──────────────────── │
│                                                      │ 01 02 03 04 05 06 07 │
│ Given the following C++ code snippet, what is the    │ 08 09 10 11 12 13 14 │
│ time complexity of the function?                     │ 15 16 17 18 19 20 21 │
│                                                      │ 22 23 24 [25] 26 27  │
│ ┌──────────────────────────────────────────────────┐ │ [28*] 29 30 31 32 33 │
│ │ int solve(int n) {                               │ │ ... up to 120        │
│ │     int count = 0;                               │ │                      │
│ │     for (int i = 1; i <= n; i *= 2)              │ │ ⚪ Not Visited (62)  │
│ │         for (int j = 0; j < i; j++)              │ │ 🔴 Unanswered (14)   │
│ │             count++;                             │ │ 🟢 Answered (40)     │
│ │     return count;                                │ │ 🟣 Flagged (4)       │
│ │ }                                                │ │                      │
│ └──────────────────────────────────────────────────┘ │ Filter by Subject:   │
│                                                      │ [All 10 Subjects  ▼] │
│ (A) O(n log n)                                       │                      │
│ (B) O(n)                                             │                      │
│ (C) O(log n)                                         │                      │
│ (D) O(n^2)                                           │                      │
│                                                      │                      │
│ ───────────────────────────────────────────────────  │                      │
│ [◀ Previous]   [Clear Selection]      [Save & Next ▶]│                      │
└──────────────────────────────────────────────────────┴──────────────────────┘
```

---

### 2.3 Screen 3: Practice Mode with Trap Alert & Explanation

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 📚 Practice: 09. Operating Systems  >  Process Scheduling         [Tutor Mode]│
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│ Question 14 / 35:                                                [⭐ Star]  │
│ Which of the following scheduling algorithms can cause starvation for       │
│ long-running processes?                                                     │
│                                                                             │
│   [ ] A) Round Robin (RR) with a small time quantum                         │
│   [x] B) Shortest Job First (SJF) non-preemptive                            │
│   [ ] C) First-Come, First-Served (FCFS)                                    │
│   [ ] D) Earliest Deadline First (EDF)                                      │
│                                                                             │
│   ┌───────────────────────────────────────────────────────────────────────┐ │
│   │ ✅ Correct! Option B is the right answer.                             │ │
│   │                                                                       │ │
│   │ 💡 EXPLANATION:                                                        │ │
│   │ In Shortest Job First (both preemptive and non-preemptive), if a      │ │
│   │ continuous stream of shorter processes arrives in the ready queue,     │ │
│   │ long-running processes will never get CPU time (Starvation).          │ │
│   │ Aging is the standard technique used to prevent this issue.          │ │
│   │                                                                       │ │
│   │ ⚠️ COMMON TRAP ALERT:                                                 │ │
│   │ Many candidates mistakenly choose FCFS. While FCFS causes the         │ │
│   │ "Convoy Effect" (slowing everyone down behind a long job), it         │ │
│   │ NEVER causes true starvation because every process eventually executes.│ │
│   └───────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│ [◀ Previous Question]                                     [Next Question ▶] │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 2.4 Screen 4: Comprehensive Mock Exam Scorecard

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ 🏆 NSCT FULL MOCK EXAM SCORECARD                             [Download PDF] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│   ┌───────────────────────────┬───────────────────────────────────────────┐ │
│   │ YOUR FINAL SCORE          │ ESTIMATED BENCHMARK                       │ │
│   │ 88 / 120 (73.3%)          │ Top 15% Percentile (Strong Merit)         │ │
│   │ Time Spent: 104 mins      │ Status: Qualified for Talent Pool Bench   │ │
│   └───────────────────────────┴───────────────────────────────────────────┘ │
│                                                                             │
│   📊 SUBJECT-BY-SUBJECT BREAKDOWN                                           │
│   ┌──────────────────────────────┬──────────┬───────────┬────────┬────────┐ │
│   │ Subject Domain               │ Weight   │ Attempted │ Score  │ Acc. % │ │
│   ├──────────────────────────────┼──────────┼───────────┼────────┼────────┤ │
│   │ 01. Problem Solving          │ 20% (24) │ 24 / 24   │ 19/24  │  79.1% │ │
│   │ 02. Programming (C++/Java/Py)│ 10% (12) │ 12 / 12   │ 10/12  │  83.3% │ │
│   │ 03. Data Structures & Algo   │ 10% (12) │ 12 / 12   │  9/12  │  75.0% │ │
│   │ 04. Databases & SQL          │ 10% (12) │ 11 / 12   │  8/12  │  66.7% │ │
│   │ 05. Software Engineering     │ 10% (12) │ 12 / 12   │ 10/12  │  83.3% │ │
│   │ 06. Web Development          │ 10% (12) │ 10 / 12   │  7/12  │  58.3% │ │
│   │ 07. Networks & Cloud         │ 10% (12) │ 12 / 12   │  8/12  │  66.7% │ │
│   │ 08. AI / ML & Analytics      │ 10% (12) │ 11 / 12   │  8/12  │  66.7% │ │
│   │ 09. Operating Systems        │  5% (6)  │  6 / 6    │  5/6   │  83.3% │ │
│   │ 10. Cyber Security           │  5% (6)  │  6 / 6    │  4/6   │  66.7% │ │
│   └──────────────────────────────┴──────────┴───────────┴────────┴────────┘ │
│                                                                             │
│   🎯 ACTIONABLE NEXT STEPS:                                                 │
│   • Weakest Area Detected: Web Development (58.3%) & Databases (66.7%).     │
│   • [📥 Add 32 Missed Questions to Mistake Notebook]                        │
│   • [🔍 Review Full Exam Answers with Explanations]                         │
│   • [🔄 Retake a New Random Mock]                                           │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Mobile Responsiveness & Bottom Bar Navigation

On mobile screens (<640px), the layout automatically optimizes:
* **Bottom Navigation Bar:** `Home`, `Mock Test`, `Practice`, `Mistakes`, `Analytics`.
* **CBT Question Palette:** Slips into a sliding drawer (Bottom Sheet) accessible via a persistent `[Grid (42/120)]` button.
* **Touch-Optimized Option Cards:** 56px minimum height with full-width tapping area to prevent accidental mis-taps.
