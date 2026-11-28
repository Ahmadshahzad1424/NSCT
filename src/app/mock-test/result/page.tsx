'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  RotateCcw, 
  BookOpen, 
  ArrowRight,
  TrendingUp,
  Download,
  Filter,
  Check,
  Star
} from 'lucide-react';
import { useExamStore } from '@/lib/store/useExamStore';
import { useProgressStore } from '@/lib/store/useProgressStore';
import { SUBJECT_METAS } from '@/lib/data-loader';

export default function MockResultPage() {
  const router = useRouter();
  const session = useExamStore((state) => state.currentSession);
  const resetExam = useExamStore((state) => state.resetExam);
  const recordAnswer = useProgressStore((state) => state.recordAnswer);
  const toggleBookmark = useProgressStore((state) => state.toggleBookmark);
  const bookmarks = useProgressStore((state) => state.bookmarks);

  const [filterMode, setFilterMode] = useState<'ALL' | 'INCORRECT' | 'CORRECT' | 'FLAGGED'>('ALL');
  const [addedAllMistakes, setAddedAllMistakes] = useState(false);

  if (!session || !session.isSubmitted) {
    return (
      <div className="max-w-md mx-auto py-24 text-center space-y-4">
        <h2 className="text-xl font-bold">No Completed Exam Found</h2>
        <p className="text-sm text-[var(--muted)]">Please start a mock exam first.</p>
        <Link href="/mock-test" className="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm">
          Go to Mock Test
        </Link>
      </div>
    );
  }

  const score = session.score || 0;
  const total = session.questions.length;
  const percentage = session.percentage || 0;

  // Performance tier
  let tier = 'Needs Remediation';
  let tierBadge = 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
  let tierAdvice = 'Your score is below the 50% passing threshold. Focus on Problem Solving and Core Subjects.';

  if (percentage >= 85) {
    tier = 'Distinction (Top 5% National Tier)';
    tierBadge = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
    tierAdvice = 'Outstanding performance! You are in prime territory for direct PSEB National Talent Pool placement.';
  } else if (percentage >= 70) {
    tier = 'Merit (Top 20% Talent Pool)';
    tierBadge = 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300';
    tierAdvice = 'Strong competency shown across computing domains. Target your weakest subject to reach Distinction.';
  } else if (percentage >= 50) {
    tier = 'Passing Competency (Qualifying)';
    tierBadge = 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
    tierAdvice = 'You cleared the national 50% benchmark, but review your missed questions to secure university credit.';
  }

  const handleAddAllMissed = () => {
    for (const q of session.questions) {
      const chosen = session.userAnswers[q.id];
      if (chosen && chosen !== q.correctAnswer) {
        recordAnswer(q, chosen);
      }
    }
    setAddedAllMistakes(true);
  };

  const filteredQuestions = session.questions.filter((q) => {
    const chosen = session.userAnswers[q.id];
    const isCorrect = chosen === q.correctAnswer;
    const isFlagged = session.flaggedIds.includes(q.id);

    if (filterMode === 'INCORRECT') return chosen && !isCorrect;
    if (filterMode === 'CORRECT') return chosen && isCorrect;
    if (filterMode === 'FLAGGED') return isFlagged;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Scorecard Hero Banner */}
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-10 shadow-sm relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-3">
            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider inline-block ${tierBadge}`}>
              {tier}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)] tracking-tight">
              Mock Examination Scorecard
            </h1>
            <p className="text-sm text-[var(--muted)] max-w-lg">
              {tierAdvice}
            </p>
          </div>

          {/* Big Score Display */}
          <div className="p-6 rounded-2xl bg-[var(--accent)]/50 border border-[var(--border)] text-center min-w-[200px]">
            <span className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider block">Total Marks</span>
            <div className="text-5xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
              {score} <span className="text-xl font-bold text-[var(--muted)]">/ {total}</span>
            </div>
            <span className="text-sm font-extrabold text-[var(--foreground)] mt-1 block">
              {percentage}% Accuracy
            </span>
          </div>
        </div>

        {/* Quick Actions Bar */}
        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleAddAllMissed}
            disabled={addedAllMistakes}
            className="px-4 py-2.5 rounded-xl border border-rose-300 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 font-bold text-xs sm:text-sm hover:bg-rose-100 transition-colors flex items-center gap-2 disabled:opacity-60"
          >
            {addedAllMistakes ? <Check className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4" />}
            <span>{addedAllMistakes ? 'All Missed Questions Saved to Mistake Bank!' : 'Save All Missed to Mistake Notebook'}</span>
          </button>

          <div className="flex items-center gap-2">
            <Link
              href="/mock-test"
              onClick={() => resetExam()}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake New Mock</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Subject-by-Subject Breakdown */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-base text-[var(--foreground)] flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-600" />
          <span>Subject-by-Subject Performance Breakdown</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)] text-xs uppercase tracking-wider text-[var(--muted)]">
                <th className="py-3 px-3">Subject Domain</th>
                <th className="py-3 px-3 text-center">Weight</th>
                <th className="py-3 px-3 text-center">Attempted</th>
                <th className="py-3 px-3 text-center">Score</th>
                <th className="py-3 px-3 text-right">Accuracy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {SUBJECT_METAS.map((m) => {
                const b = session.subjectBreakdown?.[m.id] || { total: 0, attempted: 0, correct: 0, accuracy: 0 };
                if (b.total === 0) return null;

                const isWeak = b.accuracy < 50;

                return (
                  <tr key={m.id} className="hover:bg-[var(--accent)]/30 transition-colors">
                    <td className="py-3 px-3 font-semibold text-[var(--foreground)] flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: m.color }}></span>
                      <span>{m.name}</span>
                    </td>
                    <td className="py-3 px-3 text-center text-[var(--muted)] font-medium">{m.weight}%</td>
                    <td className="py-3 px-3 text-center text-[var(--muted)] font-medium">{b.attempted} / {b.total}</td>
                    <td className="py-3 px-3 text-center font-bold text-[var(--foreground)]">{b.correct} / {b.total}</td>
                    <td className="py-3 px-3 text-right font-black">
                      <span className={`px-2 py-0.5 rounded-md text-xs ${
                        isWeak ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' : 'text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {b.accuracy}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Question Review Section */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h3 className="text-xl font-black text-[var(--foreground)]">Comprehensive Question Review</h3>
            <p className="text-xs text-[var(--muted)]">Review answers, detailed step-by-step logic, and Common Trap alerts.</p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[var(--accent)] border border-[var(--border)] text-xs font-bold">
            <button
              onClick={() => setFilterMode('ALL')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${filterMode === 'ALL' ? 'bg-[var(--card)] text-[var(--foreground)] shadow-xs' : 'text-[var(--muted)]'}`}
            >
              All ({total})
            </button>
            <button
              onClick={() => setFilterMode('INCORRECT')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${filterMode === 'INCORRECT' ? 'bg-rose-500 text-white shadow-xs' : 'text-[var(--muted)]'}`}
            >
              Incorrect ({total - score})
            </button>
            <button
              onClick={() => setFilterMode('CORRECT')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${filterMode === 'CORRECT' ? 'bg-emerald-600 text-white shadow-xs' : 'text-[var(--muted)]'}`}
            >
              Correct ({score})
            </button>
            <button
              onClick={() => setFilterMode('FLAGGED')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${filterMode === 'FLAGGED' ? 'bg-purple-600 text-white shadow-xs' : 'text-[var(--muted)]'}`}
            >
              Flagged ({session.flaggedIds.length})
            </button>
          </div>
        </div>

        {/* List of reviewed questions */}
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const chosen = session.userAnswers[q.id];
            const isCorrect = chosen === q.correctAnswer;
            const isBookmarked = bookmarks.includes(q.id);

            return (
              <div 
                key={q.id}
                className={`rounded-2xl border p-6 space-y-4 bg-[var(--card)] shadow-xs ${
                  isCorrect ? 'border-emerald-300 dark:border-emerald-900/40' : 'border-rose-300 dark:border-rose-900/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[var(--muted)]">Q{q.originalNumber}</span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-[var(--accent)] text-[var(--muted)]">
                      {q.subjectName}
                    </span>
                    <span className="text-xs font-medium text-[var(--muted)]">
                      {q.subtopic}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-md">
                        <XCircle className="w-3.5 h-3.5" /> Incorrect
                      </span>
                    )}

                    <button
                      onClick={() => toggleBookmark(q.id)}
                      className="p-1 text-[var(--muted)] hover:text-amber-500"
                    >
                      <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`} />
                    </button>
                  </div>
                </div>

                <div className="text-base font-bold text-[var(--foreground)]">
                  {q.question}
                </div>

                {/* Options display with correct/incorrect highlighting */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                    const isRightAnswer = optKey === q.correctAnswer;
                    const isUserChoice = optKey === chosen;

                    let optStyle = 'border-[var(--border)] bg-[var(--background)] text-[var(--muted)]';
                    if (isRightAnswer) {
                      optStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 font-bold';
                    } else if (isUserChoice && !isRightAnswer) {
                      optStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 font-bold line-through';
                    }

                    return (
                      <div key={optKey} className={`p-3 rounded-xl border flex items-start gap-2 ${optStyle}`}>
                        <span className="font-bold">{optKey})</span>
                        <span>{q.options[optKey]}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Step-by-step solution box */}
                <div className="p-4 rounded-xl bg-[var(--accent)]/40 border border-[var(--border)] space-y-2 text-xs">
                  <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Explanation & Core Concept:</span>
                  </div>
                  <p className="text-[var(--foreground)] leading-relaxed">{q.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
