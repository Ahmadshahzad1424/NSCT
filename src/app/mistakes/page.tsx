'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Trash2, 
  Play, 
  BookOpen, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useProgressStore } from '@/lib/store/useProgressStore';
import { useExamStore } from '@/lib/store/useExamStore';
import { useRouter } from 'next/navigation';

export default function MistakesPage() {
  const router = useRouter();
  const mistakes = useProgressStore((state) => state.mistakes);
  const resolveMistake = useProgressStore((state) => state.resolveMistake);
  const startExam = useExamStore((state) => state.startExam);

  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');

  const mistakeList = Object.values(mistakes);

  const filteredMistakes = selectedSubject === 'ALL'
    ? mistakeList
    : mistakeList.filter((m) => m.question.subjectId === selectedSubject);

  const handleStartMistakesQuiz = () => {
    if (filteredMistakes.length === 0) return;
    const questions = filteredMistakes.map((m) => m.question);
    startExam('OFFICIAL_100', questions);
    router.push('/mock-test/live');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 mb-2">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Deliberate Practice Engine</span>
          </div>
          <h1 className="text-3xl font-black text-[var(--foreground)] tracking-tight">
            Mistake Notebook (Error Bank)
          </h1>
          <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
            Every question you miss during Practice or Mocks is auto-captured here until you master it.
          </p>
        </div>

        {filteredMistakes.length > 0 && (
          <button
            onClick={handleStartMistakesQuiz}
            className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-sm shadow-sm transition-all flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Clear Mistakes Quiz ({filteredMistakes.length})</span>
          </button>
        )}
      </div>

      {mistakeList.length === 0 ? (
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-[var(--foreground)]">Your Error Bank is Clean!</h3>
          <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
            You haven't recorded any missed questions yet. Start a Practice session or a Full Mock Exam to diagnose your knowledge gaps.
          </p>
          <div className="pt-2">
            <Link
              href="/mock-test"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
            >
              <span>Take a Mock Test</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--muted)]">
              Showing {filteredMistakes.length} unresolved errors
            </span>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="text-xs font-bold p-2 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
            >
              <option value="ALL">All Subjects ({mistakeList.length})</option>
              {Array.from(new Set(mistakeList.map((m) => m.question.subjectId))).map((sId) => (
                <option key={sId} value={sId}>
                  {mistakeList.find((m) => m.question.subjectId === sId)?.question.subjectName}
                </option>
              ))}
            </select>
          </div>

          {/* List of Mistakes */}
          <div className="space-y-4">
            {filteredMistakes.map((m) => {
              const q = m.question;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-rose-200 dark:border-rose-900/40 bg-[var(--card)] p-6 space-y-4 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-black bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                        {q.subjectName}
                      </span>
                      <span className="text-xs font-medium text-[var(--muted)] truncate max-w-xs">
                        {q.subtopic}
                      </span>
                    </div>

                    <button
                      onClick={() => resolveMistake(q.id)}
                      className="text-xs font-semibold text-[var(--muted)] hover:text-emerald-600 transition-colors flex items-center gap-1"
                      title="Mark as Mastered"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Dismiss</span>
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-[var(--foreground)] leading-relaxed">
                    {q.question}
                  </h3>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                      const isCorrect = optKey === q.correctAnswer;
                      const wasChosen = optKey === m.selectedAnswer;

                      let style = 'border-[var(--border)] bg-[var(--background)] text-[var(--muted)]';
                      if (isCorrect) {
                        style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-bold';
                      } else if (wasChosen) {
                        style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 font-bold line-through';
                      }

                      return (
                        <div key={optKey} className={`p-3 rounded-xl border flex items-start gap-2 ${style}`}>
                          <span className="font-black">{optKey})</span>
                          <span>{q.options[optKey]}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation */}
                  <div className="p-4 rounded-xl bg-[var(--accent)]/50 border border-[var(--border)] space-y-1.5 text-xs">
                    <span className="font-bold text-emerald-700 dark:text-emerald-300 block">Why this matters:</span>
                    <p className="text-[var(--foreground)] leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
