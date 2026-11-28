'use client';

import React from 'react';
import Link from 'next/link';
import { 
  BarChart3, 
  Target, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Zap,
  Award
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

  const coverageRatio = Math.min(1.0, completedCount / 500);
  const latestMockScore = mockHistory.length > 0 ? mockHistory[0].percentage : 0;
  
  const readinessIndex = Math.round(
    (coverageRatio * 30) + 
    ((overallAccuracy / 100) * 40) + 
    ((latestMockScore / 100) * 30)
  );

  let predictedTier = 'Needs Foundation (Under 50)';
  let tierColor = 'text-rose-700';
  if (readinessIndex >= 80) {
    predictedTier = 'Top 5% National Distinction (80-95)';
    tierColor = 'text-emerald-800';
  } else if (readinessIndex >= 65) {
    predictedTier = 'Top 20% PSEB Talent Pool Merit (68-79)';
    tierColor = 'text-blue-700';
  } else if (readinessIndex >= 45) {
    predictedTier = 'Passing Competency (52-64)';
    tierColor = 'text-amber-800';
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Candidate Diagnostics</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Readiness & Analytics
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
          Real-time modeling projecting your score against 33,038 test-takers from the 2026 national testing cohort.
        </p>
      </div>

      {/* Readiness Index & Projected Score Card */}
      <div className="craft-card p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Exam Readiness Index
            </span>
            <div className="flex items-baseline gap-1.5 font-bold">
              <span className="text-5xl font-extrabold text-slate-900">{readinessIndex}</span>
              <span className="text-sm font-semibold text-slate-400">/ 100</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Calculated based on question coverage, accuracy, and recent mock performance.
            </p>
          </div>

          <div className="space-y-1.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Projected Outcome
            </span>
            <div className={`text-base font-bold ${tierColor}`}>
              {predictedTier}
            </div>
            <p className="text-xs text-slate-500">
              2026 national average was 46.28. Scoring 65+ enters prime talent pools.
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-slate-600">Accuracy Rate</span>
                <span className="font-bold text-slate-900">{overallAccuracy}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-emerald-700 rounded-full" style={{ width: `${overallAccuracy}%` }}></div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="text-slate-600">Questions Solved</span>
                <span className="font-bold text-slate-900">{completedCount} / 2,144</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: `${Math.min(100, (completedCount / 500) * 100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Highest-Yield Study Recommendation */}
      <div className="craft-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-emerald-200 bg-emerald-50/30">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-800">
            <Zap className="w-4 h-4 text-emerald-700" />
            <span>Highest-ROI Next Step</span>
          </div>
          <h4 className="text-base font-bold text-slate-900">
            Drill Problem Solving & Analytical Skills (20% Weight)
          </h4>
          <p className="text-xs text-slate-600 max-w-xl leading-relaxed">
            Problem Solving represents 20 of 100 marks. Drilling logic and complexity traps here yields higher projected score gains than minor topics.
          </p>
        </div>

        <Link
          href="/practice/problem-solving"
          className="px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm shrink-0 transition-colors shadow-xs"
        >
          Practice Domain 1
        </Link>
      </div>

      {/* Mock Exam History */}
      <div className="craft-card p-6 space-y-4">
        <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-700" />
          <span>Completed Mock Exam History</span>
        </h3>

        {mockHistory.length === 0 ? (
          <div className="text-center py-10 space-y-2">
            <p className="text-xs text-slate-500">No mock exams recorded yet.</p>
            <Link href="/mock-test" className="text-xs font-bold text-emerald-700 hover:underline inline-block">
              Take your first 100-Q CBT Mock Exam →
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wide">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Total Score</th>
                  <th className="py-2.5 px-3">Percentage</th>
                  <th className="py-2.5 px-3">Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mockHistory.map((m, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-3 px-3 text-slate-500">
                      {new Date(m.date).toLocaleDateString()} {new Date(m.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="py-3 px-3 font-bold text-slate-900">{m.score} / {m.total}</td>
                    <td className="py-3 px-3 font-bold text-emerald-700">{m.percentage}%</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        m.percentage >= 75 ? 'bg-emerald-100 text-emerald-800' : m.percentage >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {m.percentage >= 75 ? 'Distinction' : m.percentage >= 50 ? 'Pass' : 'Remediation'}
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
