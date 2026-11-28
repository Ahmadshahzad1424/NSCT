export type QuestionType = 
  | 'Conceptual'
  | 'Scenario-Based'
  | 'Comparison'
  | 'Code-Tracing'
  | 'Calculation'
  | 'Code/Logic'
  | 'Debugging';

export interface Question {
  id: string;
  originalNumber: number;
  subjectId: string;
  subjectName: string;
  subtopic: string;
  type: QuestionType | string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  trapAlert?: string;
}

export interface SubjectMeta {
  file: string;
  id: string;
  number: string;
  name: string;
  weight: number;
  official_topics_count: number;
  icon: string;
  color: string;
  questionsCount?: number;
}

export interface ExamSession {
  id: string;
  mode: 'OFFICIAL_100' | 'ENDURANCE_120' | 'DRILL';
  startTime: number;
  endTime?: number;
  totalTimeSeconds: number;
  timeRemainingSeconds: number;
  questions: Question[];
  currentIndex: number;
  userAnswers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  flaggedIds: string[];
  visitedIds: string[];
  isSubmitted: boolean;
  score?: number;
  percentage?: number;
  subjectBreakdown?: Record<string, {
    total: number;
    attempted: number;
    correct: number;
    accuracy: number;
  }>;
}

export interface MistakeItem {
  questionId: string;
  question: Question;
  selectedAnswer: 'A' | 'B' | 'C' | 'D';
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  failedAt: number;
  correctStreak: number;
}

export interface KGNode {
  id: string;
  label: string;
  type: 'SUBJECT' | 'DOMAIN' | 'TRAP' | 'CONCEPT';
  subjectId: string;
  subjectName?: string;
  weight?: number;
  icon?: string;
  color?: string;
  explanation?: string;
  description?: string;
}

export interface KGEdge {
  id: string;
  source: string;
  target: string;
  relation: 'CONTAINS' | 'PREREQUISITE_OF' | 'HAS_TRAP';
}
