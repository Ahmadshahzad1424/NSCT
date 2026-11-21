# 🧠 Knowledge Graph (KG) & AI-Powered MCQ Generation Engine

## 1. Strategic Evaluation: Why This is a Game-Changer

Building an **in-memory JavaScript Knowledge Graph (KG)** coupled with **AI-driven MCQ generation** transforms the platform from a static quiz app into a **next-generation intelligent tutoring system**.

### 1.1 The Fundamental Flaw of Raw AI Question Generation
When prompts are sent to raw LLMs without grounding (e.g., *"Generate 5 MCQs on Operating Systems for NSCT"*), they produce:
* Generic, shallow textbook definitions (e.g., *"What is an OS?"*).
* Plausible-sounding but hallucinated or incorrect answer keys.
* Uncalibrated distractors (wrong options are obvious, unrealistic, or nonsensical).

### 1.2 The Knowledge Graph Solution: KG-Grounded Generation (Neuro-Symbolic EdTech)
By grounding the AI in a formal JavaScript Knowledge Graph:
1. **Targeted Concept Injection:** Every generated question targets a specific **Entity Node** (e.g., `Virtual Memory > Page Replacement > LRU vs FIFO`).
2. **Realistic Distractor Traps:** Distractors (Options B, C, D) are explicitly formulated from connected **Trap Nodes** and **Misconception Edges** in the graph (e.g., `Belady's Anomaly applies to FIFO, not LRU`).
3. **Adaptive Difficulty:** If a student fails a question on `Binary Search Trees`, the graph traverses backward along `PREREQUISITE_OF` edges to test `Binary Tree Traversal` or `Pointer Manipulation`.
4. **Infinite Practice Bank:** Generates limitless, fresh questions calibrated to the exact cognitive depth of the NSCT exam.

---

## 2. JavaScript / TypeScript Knowledge Graph Architecture (Vercel-Ready)

Because the platform will be deployed on **Vercel**, the entire Knowledge Graph engine can be written in **TypeScript / JavaScript** using an in-memory graph representation (e.g., using `graphology` or custom typed adjacency lists). This requires **zero external graph database hosting (no Neo4j server costs)**, runs with sub-millisecond traversal speeds on Vercel Serverless / Edge functions, and can even run directly in the browser!

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          NSCT KNOWLEDGE GRAPH (KG)                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                  [Subject Node: 03. Data Structures]                        │
│                                │                                            │
│            ┌───────────────────┴───────────────────┐                        │
│            ▼                                       ▼                        │
│   [Domain: Tree Structures]              [Domain: Graph Algorithms]         │
│            │                                       │                        │
│            ▼                                       ▼                        │
│   [Concept: Binary Search Tree]          [Concept: Dijkstra Algorithm]      │
│     │               ▲                              │                        │
│     │ IS_PREREQ_OF  │ HAS_TRAP                     │ RELIES_ON              │
│     ▼               ▼                              ▼                        │
│   [Concept: AVL Tree Balancing]          [Concept: Min-Heap / PriorityQueue]│
│     │                                                                       │
│     ▼                                                                       │
│   [Trap Node: Confusing Single vs Double Rotations in LL/LR Imbalance]      │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Knowledge Graph Data Schema (TypeScript)

### 3.1 Node Types
```typescript
export type NodeType = 
  | 'SUBJECT'        // e.g., 'DSA', 'Operating Systems'
  | 'DOMAIN'         // e.g., 'Memory Management', 'Deadlocks'
  | 'CONCEPT'        // e.g., 'Paging', 'TLB', 'Banker Algorithm'
  | 'COMPETENCY'     // e.g., 'Calculate Effective Memory Access Time'
  | 'TRAP'           // e.g., 'Confusing Page Fault with Segmentation Fault'
  | 'CODE_PATTERN';  // e.g., 'Pointer Dereferencing in C++'

export interface GraphNode {
  id: string;               // e.g., 'concept-tlb-hit-ratio'
  label: string;            // 'TLB Hit Ratio & Effective Access Time'
  type: NodeType;
  subjectId: string;        // 'operating-systems'
  weightPercentage: number; // Inherited official weightage (e.g., 5%)
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  keyFormulas?: string[];   // e.g., ['EAT = (h * (t_tlb + t_mem)) + ((1 - h) * (t_tlb + 2 * t_mem))']
  commonMisconceptions: string[];
}
```

### 3.2 Edge (Relationship) Types
```typescript
export type EdgeRelation = 
  | 'CONTAINS'            // Subject -> Domain -> Concept
  | 'PREREQUISITE_OF'     // Paging -> Virtual Memory
  | 'HAS_TRAP'            // Concept -> Trap
  | 'RELATED_TO'          // Cache Memory <-> TLB
  | 'COMMONLY_TESTED_WITH';

export interface GraphEdge {
  id: string;
  source: string;         // node ID
  target: string;         // node ID
  relation: EdgeRelation;
  strength?: number;      // 0.1 to 1.0
}

export interface NSCTKnowledgeGraph {
  nodes: Record<string, GraphNode>;
  edges: GraphEdge[];
}
```

---

## 4. AI MCQ Generation Pipeline (Vercel AI SDK + LLM)

### 4.1 System Flow
```
┌─────────────────────────────────┐
│     User Mastery / Weak Area    │
│  (e.g., Struggling with TLB)    │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│  KG Traversal Engine (JS/TS)    │
│  • Fetches Target Concept Node  │
│  • Traverses connected Traps    │
│  • Gathers related Formulas     │
│  • Identifies Prerequisites     │
└────────────────┬────────────────┘
                 │ (Context Bundle)
                 ▼
┌─────────────────────────────────┐
│   Vercel AI SDK / LLM Engine    │
│   (Gemini 2.5 Flash / GPT-4o)   │
│   • Uses Structured Outputs     │
│     enforced by Zod Schema      │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│  Automated Verification Layer   │
│  • Mathematical check           │
│  • Verify 1 unique right answer │
│  • Verify 3 graph-linked traps  │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│ Deliver Dynamic MCQ to Student  │
│ • Question + Code/Scenario      │
│ • Options A, B, C, D            │
│ • Step-by-Step Logic            │
│ • "Why Trap Options Fail"       │
└─────────────────────────────────┘
```

### 4.2 Structured Output Schema (Zod Definition)
Using the **Vercel AI SDK** (`ai` npm package with `generateObject`), we enforce strict JSON structure:

```typescript
import { z } from 'zod';

export const GeneratedMCQSchema = z.object({
  conceptId: z.string().describe("ID of the primary node from the KG"),
  questionType: z.enum(["Scenario-Based", "Code-Tracing", "Conceptual", "Calculation"]),
  difficulty: z.enum(["Easy", "Medium", "Hard"]),
  questionPrompt: z.string().describe("Clear, unambiguous question text in Markdown"),
  codeSnippet: z.string().optional().describe("Monospaced code snippet if questionType is Code-Tracing"),
  options: z.object({
    A: z.string(),
    B: z.string(),
    C: z.string(),
    D: z.string(),
  }),
  correctOption: z.enum(["A", "B", "C", "D"]),
  explanation: z.string().describe("Detailed mathematical or conceptual proof of the correct answer"),
  trapAnalysis: z.object({
    optionExplanation: z.record(z.string()).describe("Explains why each wrong option is a trap matching the KG trap node"),
  }),
});
```

### 4.3 The KG-Conditioned Prompt Template
```
You are the Chief Examination Psychometrician for Pakistan's HEC National Skill Competency Test (NSCT).
Your task is to generate a rigorous, scenario-based multiple-choice question strictly grounded in the provided Knowledge Graph context.

KNOWLEDGE GRAPH CONTEXT:
- Target Concept: {target_node.label}
- Description: {target_node.description}
- Relevant Formulas: {target_node.keyFormulas}
- Known Common Traps/Misconceptions: {target_node.commonMisconceptions}
- Prerequisite Concept: {prereq_node.label}

EXAM GUIDELINES:
1. Do NOT write simple trivia or memory-recall questions.
2. Formulate a real-world engineering scenario or code-tracing dilemma.
3. One option MUST be unequivocally correct.
4. The remaining 3 distractor options MUST directly reflect the Common Traps identified in the Knowledge Graph context.
5. In the explanation, explicitly teach why the trap distractors fail.
```

---

## 5. Visual Interactive Knowledge Graph UI (Frontend)

In addition to driving AI question generation, the Knowledge Graph can be exposed to students as an **Interactive Visual Mastery Map**:

* **Library:** `react-flow` or `@visx/network` (100% React/Next.js compatible).
* **Gamified Mastery Visualization:**
  * 🟢 **Green Nodes:** Mastered topics (accuracy > 80% on mock/practice tests).
  * 🟡 **Yellow Nodes:** Partially practiced topics (50% - 80%).
  * 🔴 **Red Nodes:** Critical weak areas / unpracticed nodes.
* **One-Click Targeted Quiz:**
  * A student clicks on any red node (e.g., `Cyber Security > Asymmetric Encryption > RSA Key Exchange`) and taps **"Generate AI Diagnostic Quiz on this Node"**.
  * The system immediately generates 5 tailored questions testing that node and its adjacent trap concepts!

---

## 6. Implementation Architecture on Vercel

```
/
├── /src
│   ├── /data
│   │   └── /knowledge-graph/
│   │       ├── nodes.json      (All concepts, domains, and trap nodes)
│   │       └── edges.json      (Prerequisites, containment, trap links)
│   ├── /lib
│   │   ├── /kg
│   │   │   ├── graph-engine.ts (In-memory graph search: BFS, prerequisite trees)
│   │   │   └── student-tracker.ts (Calculates node mastery from user answers)
│   │   └── /ai
│   │       ├── generator.ts    (Vercel AI SDK generateObject wrapper)
│   │       └── prompts.ts      (KG-conditioned prompt templates)
│   └── /app
│       ├── /api
│       │   └── /generate-mcq
│       │       └── route.ts    (Edge / Serverless API route with rate-limiting)
│       └── /knowledge-map
│           └── page.tsx        (Interactive React-Flow visual constellation)
```

### Key Vercel & Performance Advantages:
1. **Edge-Compatible:** Pure TypeScript with zero native binary bindings; runs globally within 50ms at edge points.
2. **Deterministic Fallback:** If the user has no internet or AI API quotas are exceeded, the system automatically falls back to the curated 2,170+ static question bank extracted from the repo.
3. **No Database Hosting Costs:** The entire graph (~500 nodes and ~1,200 edges) takes <350 KB in memory, fitting effortlessly into serverless functions and browser memory.
