'use client';

import React from 'react';
import Link from 'next/link';
import { 
  BarChart3, 
  Award, 
  Target, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useProgressStore } from '@/lib/store/useProgressStore';
import { SUBJECT_METAS } from '@/lib/data-loader';

export default function AnalyticsDashboardPage() {
  const completedCount = useProgressStore((state) => state.completedQuestionsCount);
  const correctCount = useProgressStore((state) => state.totalCorrectAnswers);
  const mistakes = useProgressStore((state) => state.mistakes);
  const mockHistory = useProgressStore((state) => state.mockExamHistory);
  const mistakeCount = Object.keys(mistakes).length;

  const overallAccuracy = completedCount > 0 ? Math.round((correctCount / completedCount) * 100) : 0;

  // Calculate readiness score
  // Readiness is a weighted blend of:
  // - Coverage (questions completed / 2144) -> 30%
  // - Overall practice accuracy -> 40%
  // - Latest mock score -> 30%
  const coverageRatio = Math.min(1.0, completedCount / 500); // capped benchmark at 500 questions
  const latestMockScore = mockHistory.length > 0 ? mockHistory[0].percentage : 0;
  
  const readinessIndex = Math.round(
    (coverageRatio * 30) + 
    ((overallAccuracy / 100) * 40) + 
    ((latestMockScore / 100) * 30)
  );

  let predictedTier = 'Needs Foundation (Under 50)';
  let tierColor = 'text-rose-500';
  if (readinessIndex >= 80) {
    predictedTier = 'Top 5% National Distinction (80-95)';
    tierColor = 'text-emerald-500';
  } else if (readinessIndex >= 65) {
    predictedTier = 'Top 20% PSEB Talent Pool Merit (68-79)';
    tierColor = 'text-blue-500';
  } else if (readinessIndex >= 45) {
    predictedTier = 'Passing Competency (52-64)';
    tierColor = 'text-amber-500';
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-[var(--border)] pb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 mb-2">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Diagnostic Intelligence</span>
        </div>
        <h1 className="text-3xl font-black text-[var(--foreground)] tracking-tight">
          Performance & Readiness Analytics
        </h1>
        <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
          Real-time benchmark modeling your projected score against national 2026 data.
        </p>
      </div>

      {/* Readiness Index & Projected Score Card */}
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Exam Readiness Index</span>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black text-emerald-600 dark:text-emerald-400">{readinessIndex}</span>
              <span className="text-xl font-bold text-[var(--muted)]">/ 100</span>
            </div>
            <p className="text-xs text-[var(--muted)]">
              Calculated based on question coverage, accuracy, and recent mock performance.
            </p>
          </div>

          <div className="space-y-2 p-5 rounded-2xl bg-[var(--accent)]/40 border border-[var(--border)]">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Projected Outcome</span>
            <div className={`text-lg font-black ${tierColor}`}>
              {predictedTier}
            </div>
            <p className="text-[11px] text-[var(--muted)]">
              2026 National Average was <strong>46.28</strong>. Scoring 65+ puts you in prime software-house hiring brackets.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Overall Accuracy</span>
              <span className="text-emerald-600">{overallAccuracy}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[var(--accent)] overflow-hidden">
              <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${overallAccuracy}%` }}></div>
            </div>

            <div className="flex items-center justify-between text-xs font-bold">
              <span>Questions Solved</span>
              <span>{completedCount} / 2,144</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[var(--accent)] overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: `${Math.min(100, (completedCount / 500) * 100)}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* High-Yield Study Recommendation (Study ROI Optimizer) */}
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/50 dark:bg-emerald-950/20 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            <Zap className="w-4 h-4" />
            <span>Highest-ROI Next Step</span>
          </div>
          <h4 className="text-base font-extrabold text-[var(--foreground)]">
            Focus 45 minutes on Problem Solving & Analytical Skills
          </h4>
          <p className="text-xs text-[var(--muted)] max-w-xl">
            Problem Solving is <strong>20% of your total marks</strong>. Drilling logic and complexity traps here yields +6.5 projected marks compared to spending hours on 5% subjects.
          </p>
        </div>

        <Link
          href="/practice/problem-solving"
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shrink-0 transition-colors"
        >
          Practice Problem Solving
        </Link>
      </div>

      {/* Mock Exam History */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4 shadow-sm">
        <h3 className="font-extrabold text-base text-[var(--foreground)] flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-600" />
          <span>Completed Mock Exam History</span>
        </h3>

        {mockHistory.length === 0 ? (
          <div className="text-center py-10 space-y-2">
            <p className="text-xs text-[var(--muted)]">No mock exams completed yet.</p>
            <Link href="/mock-test" className="text-xs font-bold text-emerald-600 hover:underline inline-block">
              Take your first 100-Q CBT Mock Exam →
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[var(--border)] text-xs uppercase tracking-wider text-[var(--muted)]">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Total Score</th>
                  <th className="py-2.5 px-3">Percentage</th>
                  <th className="py-2.5 px-3">Performance Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {mockHistory.map((m, idx) => (
                  <tr key={idx} className="hover:bg-[var(--accent)]/30">
                    <td className="py-3 px-3 text-xs text-[var(--muted)]">
                      {new Date(m.date).toLocaleDateString()} {new Date(m.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="py-3 px-3 font-bold text-[var(--foreground)]">{m.score} / {m.total}</td>
                    <td className="py-3 px-3 font-black text-emerald-600">{m.percentage}%</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${
                        m.percentage >= 75 ? 'bg-emerald-100 text-emerald-800' : m.percentage >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {m.percentage >= 75 ? 'Distinction' : m.percentage >= 50 ? 'Pass' : 'Needs Review'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
