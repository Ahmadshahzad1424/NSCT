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
  Filter,
  Check,
  Star,
  Layers,
  ChevronDown,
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
        <h2 className="text-lg font-semibold text-zinc-100">No Completed Exam Found</h2>
        <p className="text-xs text-zinc-400">Launch a 100-Q CBT session to generate a diagnostic scorecard.</p>
        <Link href="/mock-test" className="inline-block px-4 py-2 rounded-lg bg-white text-zinc-950 font-medium text-xs">
          Go to Mock Test Simulator
        </Link>
      </div>
    );
  }

  const score = session.score || 0;
  const total = session.questions.length;
  const percentage = session.percentage || 0;

  // National benchmarking
  let tier = 'Needs Remediation';
  let tierBadge = 'bg-rose-500/10 text-rose-300 border-rose-500/30';
  let tierAdvice = 'Score is below the 50% passing threshold. Primary gaps lie in core foundational domains.';

  if (percentage >= 85) {
    tier = 'Distinction (Top 5% National Tier)';
    tierBadge = 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
    tierAdvice = 'Candidate is in prime territory for direct PSEB National Talent Pool merit placement.';
  } else if (percentage >= 70) {
    tier = 'Merit (Top 20% Talent Pool)';
    tierBadge = 'bg-blue-500/10 text-blue-300 border-blue-500/30';
    tierAdvice = 'Strong competency shown across computing domains. Target lowest-scoring subjects to reach Distinction.';
  } else if (percentage >= 50) {
    tier = 'Passing Competency (Qualifying)';
    tierBadge = 'bg-amber-500/10 text-amber-300 border-amber-500/30';
    tierAdvice = 'Cleared the national 50% benchmark, but review missed distractor traps to secure university credit.';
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

  // Calculate subject-by-subject score breakdown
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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300 mb-2">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span>Official Examination Evaluation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
            CBT Diagnostic Scorecard
          </h1>
          <p className="text-xs text-zinc-400 font-mono mt-1">
            Session ID: {session.id.slice(0, 16)} • {total} Questions Evaluated
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              resetExam();
              router.push('/mock-test');
            }}
            className="px-3.5 py-2 rounded-lg border border-white/[0.08] bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium text-xs flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retake Exam</span>
          </button>

          <Link
            href="/mistakes"
            className="px-3.5 py-2 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <span>Open Mistake Bank</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Primary Metric Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Score */}
        <div className="saas-card rounded-xl p-5 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Total Score</span>
          <div className="flex items-baseline gap-1.5 font-mono">
            <span className="text-3xl font-semibold text-zinc-100 tabular-nums">{score}</span>
            <span className="text-xs text-zinc-500">/ {total}</span>
          </div>
          <div className="text-[11px] font-mono text-emerald-400">
            {percentage}% Overall Accuracy
          </div>
        </div>

        {/* National Comparison */}
        <div className="saas-card rounded-xl p-5 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">National Benchmark</span>
          <div className="flex items-baseline gap-1.5 font-mono">
            <span className="text-3xl font-semibold text-zinc-100 tabular-nums">46.28</span>
            <span className="text-xs text-zinc-500">avg</span>
          </div>
          <div className="text-[11px] font-mono text-zinc-400">
            {score >= 47 ? `+${(score - 46.28).toFixed(1)} vs National Cohort` : `${(score - 46.28).toFixed(1)} vs National Cohort`}
          </div>
        </div>

        {/* Candidate Standing */}
        <div className="saas-card rounded-xl p-5 space-y-2 md:col-span-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">Projected Performance Tier</span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium border ${tierBadge}`}>
              {tier}
            </span>
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed pt-1">
            {tierAdvice}
          </p>
        </div>
      </div>

      {/* Subject-Wise Competency Breakdown */}
      <div className="saas-card rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-zinc-400" />
            <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-zinc-200">
              Domain Competency Breakdown
            </h3>
          </div>
          <span className="text-xs font-mono text-zinc-500">10 Official Subjects</span>
        </div>

        <div className="space-y-3">
          {subjectScores.map((s) => (
            <div key={s.id} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-zinc-200">{s.name}</span>
                <span className="font-mono text-zinc-400 tabular-nums">
                  {s.correct} / {s.total} ({s.percentage}%)
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    s.percentage >= 70 ? 'bg-emerald-500' : s.percentage >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${s.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Post-Test Question Review Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              Complete Question Review & Trap Analysis
            </h3>
            <p className="text-xs text-zinc-500 font-mono">
              Review every answer, syllabus explanation, and distractor misconception
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Filter Buttons */}
            <div className="inline-flex rounded-lg border border-white/[0.08] bg-zinc-900/60 p-0.5 text-xs font-mono">
              <button
                onClick={() => setFilterMode('ALL')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filterMode === 'ALL' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                All ({session.questions.length})
              </button>
              <button
                onClick={() => setFilterMode('INCORRECT')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filterMode === 'INCORRECT' ? 'bg-zinc-800 text-rose-300' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Incorrect ({session.questions.filter((q) => session.userAnswers[q.id] && session.userAnswers[q.id] !== q.correctAnswer).length})
              </button>
              <button
                onClick={() => setFilterMode('CORRECT')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filterMode === 'CORRECT' ? 'bg-zinc-800 text-emerald-300' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Correct ({score})
              </button>
            </div>

            <button
              onClick={handleAddAllMissed}
              disabled={addedAllMistakes}
              className="px-3 py-1.5 rounded-lg border border-white/[0.08] bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium text-xs transition-colors flex items-center gap-1.5 disabled:opacity-40"
            >
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>{addedAllMistakes ? 'Saved to Mistakes' : 'Log Missed Qs'}</span>
            </button>
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const chosen = session.userAnswers[q.id];
            const isCorrect = chosen === q.correctAnswer;
            const isFlagged = session.flaggedIds.includes(q.id);
            const isBookmarked = bookmarks.includes(q.id);

            return (
              <div 
                key={q.id} 
                className={`saas-card rounded-xl p-5 space-y-4 ${
                  !chosen ? 'border-zinc-800' : isCorrect ? 'border-emerald-500/20' : 'border-rose-500/20'
                }`}
              >
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-zinc-400">
                      Q{idx + 1}
                    </span>
                    <span className="text-xs font-medium text-zinc-300">
                      {q.subjectName}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">
                      • {q.subtopic}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {chosen ? (
                      isCorrect ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          ✓ Correct (+1)
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
                          ✗ Incorrect
                        </span>
                      )
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                        Unanswered
                      </span>
                    )}

                    <button
                      onClick={() => toggleBookmark(q.id)}
                      className="p-1 rounded text-zinc-500 hover:text-amber-400"
                      title="Bookmark Question"
                    >
                      <Star className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Prompt */}
                <div className="text-sm font-medium text-zinc-100">
                  {q.question}
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                    const optText = q.options[optKey];
                    const isUserChoice = chosen === optKey;
                    const isActualAnswer = q.correctAnswer === optKey;

                    let optStyle = 'border-white/[0.06] bg-zinc-900/30 text-zinc-400';
                    if (isActualAnswer) {
                      optStyle = 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200 font-medium';
                    } else if (isUserChoice && !isActualAnswer) {
                      optStyle = 'border-rose-500/50 bg-rose-500/10 text-rose-200';
                    }

                    return (
                      <div 
                        key={optKey}
                        className={`p-2.5 rounded-lg border flex items-start gap-2.5 ${optStyle}`}
                      >
                        <span className="font-mono font-semibold shrink-0">{optKey}.</span>
                        <span className="leading-snug">{optText}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Explanation & Trap Alert */}
                <div className="pt-2 space-y-2 text-xs border-t border-white/[0.06]">
                  <div className="text-zinc-300 leading-relaxed">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-0.5">
                      Official Syllabus Explanation:
                    </span>
                    {q.explanation}
                  </div>

                  {q.trapAlert && (
                    <div className="p-2.5 rounded-md bg-amber-500/5 border border-amber-500/20 text-xs text-amber-200/90 flex items-start gap-2">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-amber-300 block font-mono text-[10px] uppercase">
                          Distractor Trap Analysis:
                        </strong>
                        <span className="text-zinc-300">{q.trapAlert}</span>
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
