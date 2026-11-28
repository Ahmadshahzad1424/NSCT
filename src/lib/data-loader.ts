import allQuestionsData from '../../data/questions/all_questions.json';
import masterResourcesData from '../../data/master_resources.json';
import statsBenchmarksData from '../../data/stats_and_benchmarks.json';
import kgNodesData from '../../data/knowledge_graph/nodes.json';
import kgEdgesData from '../../data/knowledge_graph/edges.json';
import { Question, SubjectMeta, KGNode, KGEdge } from '@/types';

export const SUBJECT_METAS: SubjectMeta[] = [
  {
    file: "NSCT_File_01_Problem_Solving.pdf",
    id: "problem-solving",
    number: "01",
    name: "Problem Solving & Analytical Skills",
    weight: 20,
    official_topics_count: 16,
    questionsCount: 313,
    icon: "Brain",
    color: "#ef4444"
  },
  {
    file: "NSCT_File_02_Programming.pdf",
    id: "programming",
    number: "02",
    name: "Programming (C++ / Java / Python)",
    weight: 10,
    official_topics_count: 16,
    questionsCount: 237,
    icon: "Code",
    color: "#f97316"
  },
  {
    file: "NSCT_File_03_DSA.pdf",
    id: "dsa",
    number: "03",
    name: "Data Structures & Algorithms",
    weight: 10,
    official_topics_count: 12,
    questionsCount: 231,
    icon: "Binary",
    color: "#f59e0b"
  },
  {
    file: "NSCT_File_04_Databases.pdf",
    id: "databases",
    number: "04",
    name: "Databases & SQL",
    weight: 10,
    official_topics_count: 17,
    questionsCount: 224,
    icon: "Database",
    color: "#10b981"
  },
  {
    file: "NSCT_File_05_Software-Engineering.pdf",
    id: "software-engineering",
    number: "05",
    name: "Software Engineering",
    weight: 10,
    official_topics_count: 16,
    questionsCount: 206,
    icon: "GitBranch",
    color: "#06b6d4"
  },
  {
    file: "NSCT_File_06_Web-Development.pdf",
    id: "web-development",
    number: "06",
    name: "Web Development",
    weight: 10,
    official_topics_count: 17,
    questionsCount: 237,
    icon: "Globe",
    color: "#3b82f6"
  },
  {
    file: "NSCT_File_07_Computer-Networks_&_Cloud-Computing.pdf",
    id: "computer-networks",
    number: "07",
    name: "Computer Networks & Cloud Computing",
    weight: 10,
    official_topics_count: 10,
    questionsCount: 187,
    icon: "Network",
    color: "#6366f1"
  },
  {
    file: "NSCT_File_08_Ai-Ml-Learning_&_Data-Analytics.pdf",
    id: "ai-ml",
    number: "08",
    name: "AI / Machine Learning & Data Analytics",
    weight: 10,
    official_topics_count: 17,
    questionsCount: 221,
    icon: "Sparkles",
    color: "#8b5cf6"
  },
  {
    file: "NSCT_File_09_Operating-Systems.pdf",
    id: "operating-systems",
    number: "09",
    name: "Operating Systems",
    weight: 5,
    official_topics_count: 12,
    questionsCount: 133,
    icon: "Cpu",
    color: "#ec4899"
  },
  {
    file: "NSCT_File_10_Cyber-Security.pdf",
    id: "cyber-security",
    number: "10",
    name: "Cyber Security",
    weight: 5,
    official_topics_count: 16,
    questionsCount: 155,
    icon: "ShieldCheck",
    color: "#14b8a6"
  }
];

export function getAllQuestions(): Question[] {
  return (allQuestionsData.questions as Question[]) || [];
}

export function getQuestionsBySubject(subjectId: string): Question[] {
  const all = getAllQuestions();
  return all.filter((q) => q.subjectId === subjectId);
}

export function generateMockExam(mode: 'OFFICIAL_100' | 'ENDURANCE_120' = 'OFFICIAL_100'): Question[] {
  const all = getAllQuestions();
  const bySubject: Record<string, Question[]> = {};

  for (const q of all) {
    if (!bySubject[q.subjectId]) bySubject[q.subjectId] = [];
    bySubject[q.subjectId].push(q);
  }

  // Shuffle array helper
  const shuffle = <T>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Quotas based on mode
  const quotas: Record<string, number> = mode === 'OFFICIAL_100'
    ? {
        'problem-solving': 20,
        'programming': 10,
        'dsa': 10,
        'databases': 10,
        'software-engineering': 10,
        'web-development': 10,
        'computer-networks': 10,
        'ai-ml': 10,
        'operating-systems': 5,
        'cyber-security': 5,
      }
    : {
        'problem-solving': 24,
        'programming': 12,
        'dsa': 12,
        'databases': 12,
        'software-engineering': 12,
        'web-development': 12,
        'computer-networks': 12,
        'ai-ml': 12,
        'operating-systems': 6,
        'cyber-security': 6,
      };

  const selectedQuestions: Question[] = [];

  for (const sMeta of SUBJECT_METAS) {
    const sId = sMeta.id;
    const pool = bySubject[sId] || [];
    const count = quotas[sId] || 10;
    const shuffledPool = shuffle(pool);
    selectedQuestions.push(...shuffledPool.slice(0, count));
  }

  return selectedQuestions;
}

export function getKnowledgeGraph(): { nodes: Record<string, KGNode>; edges: KGEdge[] } {
  return {
    nodes: kgNodesData as Record<string, KGNode>,
    edges: kgEdgesData as KGEdge[],
  };
}

export function getMasterResources() {
  return masterResourcesData;
}

export function getExamBenchmarks() {
  return statsBenchmarksData;
}

export function getSubjectNotes(subjectId: string) {
  const meta = SUBJECT_METAS.find((m) => m.id === subjectId);
  if (!meta) return null;

  try {
    // Dynamic require/import from data/study_notes/
    const notesData = require(`../../data/study_notes/${meta.number}_${meta.id}_notes.json`);
    return notesData;
  } catch (e) {
    return null;
  }
}
