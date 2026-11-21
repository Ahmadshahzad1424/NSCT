# 📋 Product Requirements Document (PRD)

**Product Name:** NSCT Prep Master (working title)  
**Target Audience:** Pakistani University Students (BSCS, BSSE, BSIT, BSAI, BSDS) preparing for the HEC National Skill Competency Test  
**Platform:** Responsive Web Application (PWA-enabled, Mobile-First)  

---

## 1. Product Vision & Objectives

### 1.1 Vision
To become Pakistan's most trusted, authoritative, and student-centric preparation portal for the HEC/Virtual University National Skill Competency Test (NSCT) by transforming static study materials into an interactive, high-retention practice platform.

### 1.2 Core Objectives
1. **Demystify the Exam:** Provide transparent syllabus expectations and eliminate reliance on misleading "past paper" scams.
2. **Train Exam Stamina:** Offer a high-fidelity 120-minute, 120-question CBT mock simulator enforcing exact HEC subject distributions.
3. **Bridge Knowledge Gaps:** Surface pedagogical explanations and "Trap Alerts" to explain *why* wrong answers fail.
4. **Ensure Zero Friction:** Instant access without mandatory registration or paywalls, supporting low-bandwidth connections.

---

## 2. Feature Specifications by Module

### Module 1: The 120-Question CBT Mock Simulator
*The flagship feature that mimics the official Virtual University Computer-Based Test environment.*

* **Exam Configuration:**
  * Total Questions: Exactly 120 questions.
  * Time Limit: 120 minutes (configurable for training: untimed or 1.0x / 1.5x speed).
  * Strict Subject Composition (per official weights):
    * Problem Solving: 24 questions (20%)
    * Programming (C++, Java, Python): 12 questions (10%)
    * Data Structures & Algorithms: 12 questions (10%)
    * Databases & SQL: 12 questions (10%)
    * Software Engineering: 12 questions (10%)
    * Web Development: 12 questions (10%)
    * Computer Networks & Cloud Computing: 12 questions (10%)
    * AI / ML & Data Analytics: 12 questions (10%)
    * Operating Systems: 6 questions (5%)
    * Cyber Security: 6 questions (5%)
* **VU-Style Exam Interface:**
  * **Header:** Running countdown timer with color change (<15 mins yellow, <5 mins red), current subject badge, candidate test ID.
  * **Question Canvas:** Clean question typography, formatted code blocks (monospaced syntax highlighting for C++/Java/Python/SQL code snippets).
  * **Navigation Controls:** `Previous`, `Next`, `Save & Next`, `Clear Selection`, `Mark for Review`.
  * **Question Palette (Sidebar / Bottom Sheet on mobile):**
    * Status Indicators:
      * ⚪ Not Visited
      * 🔴 Visited & Unanswered
      * 🟢 Answered
      * 🟣 Marked for Review
      * 🟡 Answered & Marked for Review
    * Quick jump to any question across the 10 subjects.
* **Resilience & State Recovery:**
  * Auto-saves student selections to `localStorage` every 5 seconds.
  * Accidental tab refresh or battery loss immediately resumes the session with the remaining time intact.
* **Submission & Comprehensive Scorecard:**
  * Confirmation modal displaying: Total Answered, Unanswered, Marked for Review.
  * Scorecard metrics:
    * Total Score (/120) and Overall Percentage.
    * Estimated Performance Tier: *Distinction (90%+)*, *Merit (75-89%)*, *Pass (50-74%)*, *Needs Improvement (<50%)*.
    * Subject-by-Subject Breakdown Table (Questions Attempted, Correct, Accuracy %).
    * Time spent per subject and average time per question.
    * Interactive Review Screen: Filter by "All", "Incorrect", "Marked for Review", with complete step-by-step explanations and Common Traps.
    * "Add All Missed to Mistake Notebook" one-click action.

---

### Module 2: Subject & Subtopic Practice Engine
*Self-paced learning mode for mastering specific subjects or subtopics.*

* **Subject Explorer:**
  * Visual cards for each of the 10 subjects indicating weightage (20%, 10%, 5%), total questions available, and user completion percentage.
* **Subtopic Drill-Down:**
  * Students can filter by subtopic (e.g., in DSA: *Arrays & Strings, Stacks & Queues, Trees & Graphs, Big-O Analysis*).
* **Two Practice Modes:**
  1. **Tutor Mode (Immediate Feedback):** Instant reveal upon selecting an option. If incorrect, shows red highlight on chosen option, green on correct option, followed by an explanation and a "Common Trap Alert".
  2. **Quiz Mode (Batch Assessment):** Select 10, 20, or 30 questions with a mini-timer; feedback shown only at the end.
* **Question Type Filters:**
  * Filter questions by style: `All`, `Conceptual`, `Scenario-Based`, `Code-Tracing`, `Comparison`.

---

### Module 3: Revision Hub (Quick Notes, Traps & Cheat Sheets)
*A dedicated reading environment built from the repository's structured educational content.*

* **Key Sections per Subject:**
  * **Master Table of Contents:** Clear breakdown of all subtopics.
  * **Quick Notes:** High-yield summaries of essential definitions and mechanics.
  * **Common Traps & Confusions:** Highlighted danger zones (e.g., `==` vs `.equals()`, Primary Key vs Unique Key, Process vs Thread memory boundaries).
  * **Deep Dives:** Conceptual breakdowns of advanced topics.
  * **Quick Revision Cheat Sheets:** Bullet-pointed flashcards for last-minute revision 24 hours before the exam.
* **Reader Experience:**
  * Clean typography with high contrast, search-within-page, collapsible sections, copy code snippet button, and print-to-PDF option.

---

### Module 4: Mistake Notebook ("Error Bank")
*Targeted deliberate practice focusing solely on the user's weaknesses.*

* **Automated Error Logging:**
  * Every question answered incorrectly during Practice or Mock Exams is automatically tagged and stored in the user's local "Mistake Notebook".
* **Manual Bookmarking:**
  * Students can star ⭐ any question at any time to save for later review.
* **Smart Retry Mechanism:**
  * Dedicated "Clear My Mistakes" quiz: serves only missed questions.
  * Once a student correctly answers a missed question twice in a row, it moves to "Mastered".
* **Filter by Subject:**
  * Filter mistakes to target specific weak areas (e.g., "Review my 14 Operating Systems mistakes").

---

### Module 5: Analytics & Readiness Dashboard
*Quantifiable feedback on exam readiness.*

* **Key Performance Indicators (KPIs):**
  * Overall Exam Readiness Score (computed based on coverage, accuracy, and mock test scores).
  * Total Questions Attempted / Mastered (out of 2,170+).
* **Visual Data Representations:**
  * **Subject Radar Chart:** Visualizes student strengths across all 10 subjects (reveals immediately if the student is neglecting lower-weight subjects like OS or Cyber Security).
  * **Accuracy by Domain:** Bar chart comparing accuracy across Problem Solving, Core CS, and Applied topics.
  * **Mock Exam History:** Trendline graph tracking score progression across multiple mock attempts.
  * **Recommended Next Action:** Dynamic prompt (e.g., *"Your accuracy in Computer Networks is 42%. Review Quick Notes for File 07"*).

---

### Module 6: Master Resources Directory
*Centralized repository of validated external learning resources.*

* **YouTube Playlist Aggregator:**
  * Curated playlists in **English** and **Urdu/Hindi** for each of the 10 subjects.
* **Interactive Tool Links:**
  * Visual algorithms (VisuAlgo), SQL sandboxes (SQLZoo), Hands-on Cyber labs (TryHackMe), DSA practice (LeetCode / HackerRank).
* **Official Downloads & Notices:**
  * Direct links to official HEC portal announcements (`nsct.hec.gov.pk`), syllabus guidelines, and test day instructions.

---

## 3. Non-Functional Requirements (NFRs)

### 3.1 Performance & Accessibility
* **Fast Initial Load:** First Contentful Paint (FCP) < 1.0s on standard 4G connections.
* **Zero Backend Latency for Quizzes:** Quizzes and mock tests must run 100% on the client side without network roundtrips per question click.
* **Lightweight Footprint:** Assets minified, images optimized (WebP/SVG), no bloated third-party trackers or ad scripts.

### 3.2 Offline Capability & Mobile-First Design
* **Progressive Web App (PWA):** Service worker caching of quiz questions, notes, and local database so students can study offline on Android phones.
* **Responsive Layout:** 100% optimized for mobile screens (360px width upwards) with sticky bottom navigation and touch-friendly tap targets (minimum 48x48px).

### 3.3 Privacy & Data Persistence
* **No Mandatory Login:** All progress, mock exam history, and mistake banks persist in browser `IndexedDB` / `localStorage` without requiring personal data or email signups.
* **Optional Cloud Backup (Future Phase):** Simple export/import JSON file or Google OAuth for students switching devices.

---

## 4. Success Metrics & KPIs

1. **Mock Exam Completion Rate:** >70% of started mock exams finished to completion.
2. **Mistake Resolution Rate:** >50% of questions in the Mistake Notebook successfully re-attempted and cleared.
3. **User Engagement:** Average session duration > 15 minutes.
4. **Community Trust:** Zero complaints regarding misleading "leaked" questions; positive sentiment across Pakistani student developer communities (LinkedIn, Facebook VU groups, WhatsApp study groups, DEV.to).
