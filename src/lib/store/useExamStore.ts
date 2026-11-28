import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Question, ExamSession } from '@/types';

interface ExamStoreState {
  currentSession: ExamSession | null;
  startExam: (mode: 'OFFICIAL_100' | 'ENDURANCE_120' | 'DRILL', questions: Question[]) => void;
  selectAnswer: (questionId: string, answer: 'A' | 'B' | 'C' | 'D') => void;
  clearAnswer: (questionId: string) => void;
  toggleFlag: (questionId: string) => void;
  goToQuestion: (index: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  tickTimer: () => void;
  submitExam: () => void;
  resetExam: () => void;
}

export const useExamStore = create<ExamStoreState>()(
  persist(
    (set, get) => ({
      currentSession: null,

      startExam: (mode, questions) => {
        let totalTime = 120 * 60;
        if (mode === 'DRILL') {
          // Allocate 2 minutes (120s) per drill question (e.g. 1 question = 00:02:00)
          totalTime = Math.max(questions.length * 120, 120);
        } else {
          totalTime = 120 * 60; // 120 minutes standard CBT
        }

        const newSession: ExamSession = {
          id: `exam-${Date.now()}`,
          mode,
          startTime: Date.now(),
          totalTimeSeconds: totalTime,
          timeRemainingSeconds: totalTime,
          questions,
          currentIndex: 0,
          userAnswers: {},
          flaggedIds: [],
          visitedIds: [questions[0]?.id || ''],
          isSubmitted: false,
        };
        set({ currentSession: newSession });
      },

      selectAnswer: (questionId, answer) => {
        const session = get().currentSession;
        if (!session || session.isSubmitted) return;

        set({
          currentSession: {
            ...session,
            userAnswers: {
              ...session.userAnswers,
              [questionId]: answer,
            },
          },
        });
      },

      clearAnswer: (questionId) => {
        const session = get().currentSession;
        if (!session || session.isSubmitted) return;

        const updatedAnswers = { ...session.userAnswers };
        delete updatedAnswers[questionId];

        set({
          currentSession: {
            ...session,
            userAnswers: updatedAnswers,
          },
        });
      },

      toggleFlag: (questionId) => {
        const session = get().currentSession;
        if (!session || session.isSubmitted) return;

        const isFlagged = session.flaggedIds.includes(questionId);
        const updatedFlags = isFlagged
          ? session.flaggedIds.filter((id) => id !== questionId)
          : [...session.flaggedIds, questionId];

        set({
          currentSession: {
            ...session,
            flaggedIds: updatedFlags,
          },
        });
      },

      goToQuestion: (index) => {
        const session = get().currentSession;
        if (!session || index < 0 || index >= session.questions.length) return;

        const targetQId = session.questions[index].id;
        const updatedVisited = session.visitedIds.includes(targetQId)
          ? session.visitedIds
          : [...session.visitedIds, targetQId];

        set({
          currentSession: {
            ...session,
            currentIndex: index,
            visitedIds: updatedVisited,
          },
        });
      },

      nextQuestion: () => {
        const session = get().currentSession;
        if (!session) return;
        if (session.currentIndex < session.questions.length - 1) {
          get().goToQuestion(session.currentIndex + 1);
        }
      },

      prevQuestion: () => {
        const session = get().currentSession;
        if (!session) return;
        if (session.currentIndex > 0) {
          get().goToQuestion(session.currentIndex - 1);
        }
      },

      tickTimer: () => {
        const session = get().currentSession;
        if (!session || session.isSubmitted) return;

        if (session.timeRemainingSeconds <= 1) {
          set({
            currentSession: {
              ...session,
              timeRemainingSeconds: 0,
            },
          });
          get().submitExam();
        } else {
          set({
            currentSession: {
              ...session,
              timeRemainingSeconds: session.timeRemainingSeconds - 1,
            },
          });
        }
      },

      submitExam: () => {
        const session = get().currentSession;
        if (!session || session.isSubmitted) return;

        let totalCorrect = 0;
        const breakdown: Record<string, { total: number; attempted: number; correct: number; accuracy: number }> = {};

        for (const q of session.questions) {
          const sId = q.subjectId;
          if (!breakdown[sId]) {
            breakdown[sId] = { total: 0, attempted: 0, correct: 0, accuracy: 0 };
          }
          breakdown[sId].total += 1;

          const chosen = session.userAnswers[q.id];
          if (chosen) {
            breakdown[sId].attempted += 1;
            if (chosen === q.correctAnswer) {
              totalCorrect += 1;
              breakdown[sId].correct += 1;
            }
          }
        }

        for (const sId in breakdown) {
          const b = breakdown[sId];
          b.accuracy = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
        }

        const percentage = Math.round((totalCorrect / session.questions.length) * 100);

        set({
          currentSession: {
            ...session,
            endTime: Date.now(),
            isSubmitted: true,
            score: totalCorrect,
            percentage,
            subjectBreakdown: breakdown,
          },
        });
      },

      resetExam: () => {
        set({ currentSession: null });
      },
    }),
    {
      name: 'nsct-exam-session-v1',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
