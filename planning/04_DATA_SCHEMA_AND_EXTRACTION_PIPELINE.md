# 📊 Data Schema & Content Extraction Pipeline

## 1. Overview

The repository `C0de-N1nja/NSCT-Preparation` contains 10 high-value PDF files covering all official subjects, containing **2,170+ MCQs**, pedagogical explanations, common trap alerts, quick revision notes, and deep dives.

To serve this content seamlessly in a high-speed web application without PDF rendering lag, we must convert these documents into structured, validated JSON files.

During technical inspection, we discovered that the text glyphs inside the PDF streams follow a consistent encoding pattern:
* Hex strings in `[<...>] TJ` stream blocks decompress via `zlib`.
* Glyph codes map directly to ASCII characters via an exact constant offset (`ord = hex_code + 29`).
* Example: `0031 0036 0026 0037` (+29) = `N S C T`.

This enables 100% automated, lossless text and MCQ extraction using Python standard libraries without requiring third-party PDF OCR or external parsers.

---

## 2. Core JSON Data Schemas

### 2.1 Question Schema (`QuestionItem`)
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "NSCT Question Item",
  "type": "object",
  "required": ["id", "subjectId", "subtopicId", "questionText", "options", "correctAnswer", "explanation"],
  "properties": {
    "id": {
      "type": "string",
      "description": "Unique identifier, e.g., 'sub09-q014'"
    },
    "subjectId": {
      "type": "string",
      "enum": [
        "problem-solving",
        "programming",
        "dsa",
        "databases",
        "software-engineering",
        "web-development",
        "computer-networks",
        "ai-ml",
        "operating-systems",
        "cyber-security"
      ]
    },
    "subtopicId": {
      "type": "string",
      "description": "Subtopic slug, e.g., 'process-scheduling'"
    },
    "subtopicTitle": {
      "type": "string",
      "description": "Human-readable subtopic, e.g., 'Process Scheduling & Deadlocks'"
    },
    "questionNumber": {
      "type": "integer"
    },
    "questionType": {
      "type": "string",
      "enum": ["Conceptual", "Scenario-Based", "Code/Logic", "Code-Tracing", "Comparison"]
    },
    "difficulty": {
      "type": "string",
      "enum": ["Easy", "Medium", "Hard"]
    },
    "questionText": {
      "type": "string",
      "description": "Markdown-supported question prompt, including code blocks"
    },
    "codeSnippet": {
      "type": "string",
      "description": "Optional code block snippet in C++, Java, Python, or SQL"
    },
    "options": {
      "type": "object",
      "required": ["A", "B", "C", "D"],
      "properties": {
        "A": { "type": "string" },
        "B": { "type": "string" },
        "C": { "type": "string" },
        "D": { "type": "string" }
      }
    },
    "correctAnswer": {
      "type": "string",
      "enum": ["A", "B", "C", "D"]
    },
    "explanation": {
      "type": "string",
      "description": "Detailed explanation of why the correct option is right"
    },
    "trapAlert": {
      "type": "string",
      "description": "Why common distractor options (traps) deceive students"
    }
  }
}
```

### 2.2 Subject Metadata & Study Notes Schema (`SubjectData`)
```json
{
  "subjectId": "operating-systems",
  "subjectNumber": "09",
  "title": "Operating Systems",
  "officialWeight": 5,
  "questionCount": 133,
  "icon": "Cpu",
  "description": "Processes, threads, CPU scheduling, synchronization, memory management, and file systems.",
  "subtopics": [
    {
      "id": "intro-os",
      "title": "Introduction to Operating Systems & System Calls",
      "mcqTarget": 15,
      "quickNotes": [
        {
          "heading": "Dual-Mode Operation",
          "content": "Modern OS operates in User Mode (Mode bit = 1) and Kernel Mode (Mode bit = 0) to protect hardware..."
        }
      ],
      "commonTraps": [
        {
          "trap": "Confusing System Calls with Library Calls",
          "explanation": "printf() is a C library function; it invokes the write() system call internally to transition to kernel mode."
        }
      ],
      "deepDives": [
        {
          "title": "Context Switching Overhead",
          "content": "Context switching requires saving CPU registers, program counter, and refreshing the TLB..."
        }
      ],
      "cheatSheet": [
        "User Mode = bit 1; Kernel Mode = bit 0",
        "Timer interrupt prevents processes from monopolizing the CPU indefinitely"
      ]
    }
  ]
}
```

---

## 3. The Extraction Pipeline Architecture

The extraction pipeline is structured as an automated, deterministic Python script:

```
┌─────────────────────────────────┐
│     Raw Subject PDF Files       │
│  (NSCT_File_01 to NSCT_File_10) │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│  Stream Decompressor (`zlib`)   │
│  Extracts `stream ... endstream`│
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│ Hex Parser & Glyph Decoder      │
│ Decode: char = hex_val + 29     │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│ Lexer & Section State Machine   │
│ Detects:                        │
│ • Subtopic Dividers             │
│ • Quick Notes Blocks            │
│ • Common Traps                  │
│ • Questions (Q1 to Qn)          │
│ • Options (A, B, C, D)          │
│ • Answers & Explanations        │
│ • Deep Dives & Cheat Sheets     │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│ Data Normalizer & Cleaner       │
│ • Strips artifacts              │
│ • Formats monospaced code blocks│
│ • Validates 4 options per MCQ   │
└────────────────┬────────────────┘
                 │
                 ▼
┌─────────────────────────────────┐
│ Validated JSON Storage          │
│ • `src/data/questions/` (JSON)  │
│ • `src/data/notes/` (JSON/MDX)  │
└─────────────────────────────────┘
```

---

## 4. Parser State Machine Rules

The state machine processes the decoded text stream sequentially through distinct phases:

1. **State: `SUBTOPIC_HEADER`**
   * Trigger: `Subtopic \d+: [Title] (Target: \d+ MCQs)`
   * Action: Creates a new subtopic record and initializes empty sections.

2. **State: `QUICK_NOTES`**
   * Trigger: Header `Quick Notes`
   * Captures definitions, conceptual bullets, and tables until next header.

3. **State: `COMMON_TRAPS`**
   * Trigger: Header `Common Traps & Confusions`
   * Parses trap title and detailed explanation.

4. **State: `MCQ_BLOCK`**
   * Trigger: Regex `^Q(\d+)\.\s*(.*)` or `^Q(\d+):\s*(.*)`
   * Captures Question Text (and any indented code blocks).
   * Captures Option tokens: `A)\s*(.*)`, `B)\s*(.*)`, `C)\s*(.*)`, `D)\s*(.*)`.
   * Captures Answer token: `^Answer:\s*([A-D])` or `^Correct Answer:\s*([A-D])`.
   * Captures Explanation token: `^Explanation:\s*(.*)`.
   * Captures Question Type: `Conceptual`, `Scenario-Based`, `Code-Tracing`, etc.

5. **State: `DEEP_DIVE`**
   * Trigger: Header `Deep Dive:`
   * Captures advanced theoretical breakdown.

6. **State: `CHEAT_SHEET`**
   * Trigger: Header `Quick Revision Cheat Sheet`
   * Captures bulleted key takeaways.

---

## 5. Automated Data Quality Assurance (QA)

Before any JSON dataset is committed into the web build, an automated validation script verifies:
1. **Total Count Audit:** Validates that the sum of questions matches or exceeds the 2,170 target.
2. **Option Completeness:** Every question MUST have all four options (`A`, `B`, `C`, `D`) populated with non-whitespace strings.
3. **Valid Key Verification:** `correctAnswer` must strictly be one of `['A', 'B', 'C', 'D']`.
4. **Explanation Quality:** Checks that `explanation` is at least 20 characters long.
5. **Deduplication Check:** Uses Levenshtein similarity / hash matching on question texts to ensure no duplicate items exist within the same subject.
