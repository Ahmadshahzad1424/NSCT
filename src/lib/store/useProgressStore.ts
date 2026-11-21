import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Question, MistakeItem } from '@/types';

interface ProgressStoreState {
  mistakes: Record<string, MistakeItem>;
  bookmarks: string[];
  completedQuestionsCount: number;
  totalCorrectAnswers: number;
  mockExamHistory: {
    id: string;
    date: number;
    score: number;
    total: number;
    percentage: number;
  }[];

  // Actions
  recordAnswer: (question: Question, selectedAnswer: 'A' | 'B' | 'C' | 'D') => void;
  resolveMistake: (questionId: string) => void;
  toggleBookmark: (questionId: string) => void;
  saveMockResult: (result: { id: string; score: number; total: number; percentage: number }) => void;
  clearAllProgress: () => void;
}

export const useProgressStore = create<ProgressStoreState>()(
  persist(
    (set, get) => ({
      mistakes: {},
      bookmarks: [],
      completedQuestionsCount: 0,
      totalCorrectAnswers: 0,
      mockExamHistory: [],

      recordAnswer: (question, selectedAnswer) => {
        const isCorrect = selectedAnswer === question.correctAnswer;
        const currentMistakes = { ...get().mistakes };

        if (!isCorrect) {
          currentMistakes[question.id] = {
            questionId: question.id,
            question,
            selectedAnswer,
            correctAnswer: question.correctAnswer,
            failedAt: Date.now(),
            correctStreak: 0,
          };
        } else if (currentMistakes[question.id]) {
          // If answered correctly in retry, increment streak
          const item = currentMistakes[question.id];
          if (item.correctStreak >= 1) {
            // Graduate/resolve mistake on 2 correct answers
            delete currentMistakes[question.id];
          } else {
            currentMistakes[question.id] = {
              ...item,
              correctStreak: item.correctStreak + 1,
            };
          }
        }

        set({
          mistakes: currentMistakes,
          completedQuestionsCount: get().completedQuestionsCount + 1,
          totalCorrectAnswers: isCorrect ? get().totalCorrectAnswers + 1 : get().totalCorrectAnswers,
        });
      },

      resolveMistake: (questionId) => {
        const currentMistakes = { ...get().mistakes };
        delete currentMistakes[questionId];
        set({ mistakes: currentMistakes });
      },

      toggleBookmark: (questionId) => {
        const currentBookmarks = get().bookmarks;
        const exists = currentBookmarks.includes(questionId);
        const updated = exists
          ? currentBookmarks.filter((id) => id !== questionId)
          : [...currentBookmarks, questionId];
        set({ bookmarks: updated });
      },

      saveMockResult: (result) => {
        set({
          mockExamHistory: [
            {
              ...result,
              date: Date.now(),
            },
            ...get().mockExamHistory,
          ],
        });
      },

      clearAllProgress: () => {
        set({
          mistakes: {},
          bookmarks: [],
          completedQuestionsCount: 0,
          totalCorrectAnswers: 0,
          mockExamHistory: [],
        });
      },
    }),
    {
      name: 'nsct-user-progress-v1',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
