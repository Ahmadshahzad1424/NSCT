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
  ArrowRight,
  Check,
  Star,
  BarChart3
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
        <h2 className="text-xl font-bold text-slate-900">No Completed Exam Found</h2>
        <p className="text-sm text-slate-600">Please start a mock exam first to generate your scorecard.</p>
        <Link href="/mock-test" className="inline-block px-5 py-2.5 rounded-lg bg-emerald-700 text-white font-semibold text-sm">
          Go to Mock Test
        </Link>
      </div>
    );
  }

  const score = session.score || 0;
  const total = session.questions.length;
  const percentage = session.percentage || 0;

  let tier = 'Needs Remediation';
  let tierBadge = 'bg-rose-100 text-rose-800';
  let tierAdvice = 'Your score is below the 50% passing threshold. Focus on Problem Solving and Core Subjects.';

  if (percentage >= 85) {
    tier = 'Distinction (Top 5% National Tier)';
    tierBadge = 'bg-emerald-100 text-emerald-800';
    tierAdvice = 'Outstanding performance! You are in prime territory for direct PSEB National Talent Pool placement.';
  } else if (percentage >= 70) {
    tier = 'Merit (Top 20% Talent Pool)';
    tierBadge = 'bg-blue-100 text-blue-800';
    tierAdvice = 'Strong competency shown across computing domains. Target your weakest subject to reach Distinction.';
  } else if (percentage >= 50) {
    tier = 'Passing Competency (Qualifying)';
    tierBadge = 'bg-amber-100 text-amber-800';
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

  const subjectScores = SUBJECT_METAS.map((m) => {
    const qs = session.questions.filter((q) => q.subjectId === m.id);
    const correct = qs.filter((q) => session.userAnswers[q.id] === q.correctAnswer).length;
    const pct = qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0;
    return {
      id: m.id,
      name: m.name,
      total: qs.length,
      correct,
      percentage: pct,
    };
  }).filter((s) => s.total > 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2">
            <Award className="w-3.5 h-3.5" />
            <span>Examination Scorecard</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            CBT Evaluation & Diagnostics
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            {total} Questions Evaluated • National Passing Benchmark: 50%
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              resetExam();
              router.push('/mock-test');
            }}
            className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Exam</span>
          </button>
          <Link
            href="/mistakes"
            className="px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <span>Open Mistakes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Primary Metrics Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="craft-card p-6 space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            Your Score
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-slate-900">{score}</span>
            <span className="text-sm font-semibold text-slate-500">/ {total}</span>
          </div>
          <p className="text-xs font-semibold text-emerald-700">
            {percentage}% Overall Accuracy
          </p>
        </div>

        <div className="craft-card p-6 space-y-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            2026 National Cohort
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-slate-900">46.28</span>
            <span className="text-sm font-semibold text-slate-500">avg</span>
          </div>
          <p className="text-xs text-slate-600">
            {percentage >= 46.3 
              ? `+${(percentage - 46.28).toFixed(1)}% vs national average` 
              : `${(percentage - 46.28).toFixed(1)}% vs national average`}
          </p>
        </div>

        <div className="craft-card p-6 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Standing Tier
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${tierBadge}`}>
              {tier.split(' ')[0]}
            </span>
          </div>
          <div className="text-sm font-bold text-slate-900">
            {tier}
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {tierAdvice}
          </p>
        </div>
      </div>

      {/* Domain Breakdown */}
      <div className="craft-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-700" />
            <h3 className="font-bold text-sm text-slate-900">
              Domain-by-Domain Competency
            </h3>
          </div>
          <span className="text-xs text-slate-500">10 Official Subjects</span>
        </div>

        <div className="space-y-3">
          {subjectScores.map((s) => (
            <div key={s.id} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">{s.name}</span>
                <span className="font-medium text-slate-500">
                  {s.correct} / {s.total} ({s.percentage}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    s.percentage >= 70 ? 'bg-emerald-600' : s.percentage >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${s.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Question Review Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Question Review & Explanations
            </h3>
            <p className="text-xs text-slate-500">
              Review every answer choice, official explanation, and common distractor trap.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 text-xs font-semibold">
              <button
                onClick={() => setFilterMode('ALL')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  filterMode === 'ALL' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({session.questions.length})
              </button>
              <button
                onClick={() => setFilterMode('INCORRECT')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  filterMode === 'INCORRECT' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Incorrect ({session.questions.filter((q) => session.userAnswers[q.id] && session.userAnswers[q.id] !== q.correctAnswer).length})
              </button>
              <button
                onClick={() => setFilterMode('CORRECT')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  filterMode === 'CORRECT' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Correct ({score})
              </button>
            </div>

            <button
              onClick={handleAddAllMissed}
              disabled={addedAllMistakes}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <Check className="w-3.5 h-3.5 text-emerald-700" />
              <span>{addedAllMistakes ? 'Saved to Mistakes' : 'Log Missed Qs'}</span>
            </button>
          </div>
        </div>

        {/* Questions Cards */}
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const chosen = session.userAnswers[q.id];
            const isCorrect = chosen === q.correctAnswer;
            const isBookmarked = bookmarks.includes(q.id);

            return (
              <div 
                key={q.id} 
                className={`craft-card p-6 space-y-4 ${
                  !chosen ? 'border-slate-200' : isCorrect ? 'border-emerald-200 bg-emerald-50/20' : 'border-rose-200 bg-rose-50/20'
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500">
                      Q{idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-700">
                      {q.subjectName}
                    </span>
                    <span className="text-xs text-slate-400">
                      • {q.subtopic}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {chosen ? (
                      isCorrect ? (
                        <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-100 text-emerald-800">
                          ✓ Correct (+1)
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-xs font-semibold bg-rose-100 text-rose-800">
                          ✗ Incorrect
                        </span>
                      )
                    ) : (
                      <span className="px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-600">
                        Unanswered
                      </span>
                    )}

                    <button
                      onClick={() => toggleBookmark(q.id)}
                      className="p-1 rounded text-slate-400 hover:text-amber-500"
                      title="Bookmark Question"
                    >
                      <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Prompt */}
                <div className="text-sm font-semibold text-slate-900 leading-relaxed">
                  {q.question}
                </div>

                {/* Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                    const optText = q.options[optKey];
                    const isUserChoice = chosen === optKey;
                    const isActualAnswer = q.correctAnswer === optKey;

                    let optStyle = 'border-slate-200 bg-white text-slate-600';
                    if (isActualAnswer) {
                      optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (isUserChoice && !isActualAnswer) {
                      optStyle = 'border-rose-400 bg-rose-50 text-rose-950 font-semibold';
                    }

                    return (
                      <div 
                        key={optKey}
                        className={`p-3 rounded-lg border flex items-start gap-2.5 ${optStyle}`}
                      >
                        <span className="font-bold shrink-0">{optKey}.</span>
                        <span className="leading-relaxed">{optText}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Explanation & Trap */}
                <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                  <div className="text-slate-700 leading-relaxed">
                    <span className="font-bold text-slate-900 block mb-0.5">
                      Official Explanation:
                    </span>
                    {q.explanation}
                  </div>

                  {q.trapAlert && (
                    <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-amber-900 block">
                          Common Distractor Trap:
                        </strong>
                        <span>{q.trapAlert}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
