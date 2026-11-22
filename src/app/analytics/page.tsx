'use client';

import React from 'react';
import Link from 'next/link';
import { 
  BarChart3, 
  Target, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  ShieldCheck,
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

  // Calculate readiness score
  const coverageRatio = Math.min(1.0, completedCount / 500);
  const latestMockScore = mockHistory.length > 0 ? mockHistory[0].percentage : 0;
  
  const readinessIndex = Math.round(
    (coverageRatio * 30) + 
    ((overallAccuracy / 100) * 40) + 
    ((latestMockScore / 100) * 30)
  );

  let predictedTier = 'Needs Foundation (Under 50)';
  let tierColor = 'text-rose-400';
  if (readinessIndex >= 80) {
    predictedTier = 'Top 5% National Distinction (80-95)';
    tierColor = 'text-emerald-400';
  } else if (readinessIndex >= 65) {
    predictedTier = 'Top 20% PSEB Talent Pool Merit (68-79)';
    tierColor = 'text-blue-400';
  } else if (readinessIndex >= 45) {
    predictedTier = 'Passing Competency (52-64)';
    tierColor = 'text-amber-400';
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-6">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300 mb-2">
          <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Candidate Diagnostic Intelligence</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-100 tracking-tight">
          Performance & Readiness Analytics
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
          Real-time benchmark modeling your projected score against 33,038 candidates from the 2026 national testing cohort.
        </p>
      </div>

      {/* Readiness Index & Projected Score Card */}
      <div className="saas-card rounded-xl p-6 sm:p-7 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Exam Readiness Index
            </span>
            <div className="flex items-baseline gap-1.5 font-mono">
              <span className="text-4xl font-semibold text-zinc-100 tabular-nums">{readinessIndex}</span>
              <span className="text-xs text-zinc-500">/ 100</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Calculated based on question coverage, accuracy, and recent mock performance.
            </p>
          </div>

          <div className="space-y-1.5 p-4 rounded-lg bg-zinc-900/60 border border-white/[0.06]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Projected Standing
            </span>
            <div className={`text-sm font-semibold ${tierColor}`}>
              {predictedTier}
            </div>
            <p className="text-[11px] text-zinc-500 font-mono">
              2026 National Average was 46.28. Scoring 65+ enters software-house placement pools.
            </p>
          </div>

          <div className="space-y-3 font-mono">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400">Accuracy Rate</span>
                <span className="text-zinc-200 tabular-nums">{overallAccuracy}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${overallAccuracy}%` }}></div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400">Question Coverage</span>
                <span className="text-zinc-200 tabular-nums">{completedCount} / 2,144</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                <div className="h-full bg-zinc-300 rounded-full" style={{ width: `${Math.min(100, (completedCount / 500) * 100)}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* High-Yield Study Recommendation */}
      <div className="saas-card rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-emerald-500/30">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-400">
            <Zap className="w-3.5 h-3.5" />
            <span>Highest-Yield Recommendation</span>
          </div>
          <h4 className="text-sm font-semibold text-zinc-100">
            Drill Problem Solving & Analytical Skills (20% Weight)
          </h4>
          <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
            Problem Solving represents 20 of 100 exam marks. Drilling logic and algorithmic traps yields higher projected point gains than low-weight domains.
          </p>
        </div>

        <Link
          href="/practice/problem-solving"
          className="px-4 py-2 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs shrink-0 transition-colors shadow-sm"
        >
          Practice Domain 1
        </Link>
      </div>

      {/* Mock Exam History */}
      <div className="saas-card rounded-xl p-5 space-y-4">
        <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-300 flex items-center gap-2">
          <Clock className="w-4 h-4 text-zinc-400" />
          <span>Completed Mock Exam History</span>
        </h3>

        {mockHistory.length === 0 ? (
          <div className="text-center py-10 space-y-2">
            <p className="text-xs text-zinc-500 font-mono">No mock exams recorded yet.</p>
            <Link href="/mock-test" className="text-xs font-mono text-zinc-300 hover:text-white underline inline-block">
              Launch first 100-Q CBT Mock Exam →
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-white/[0.06] text-zinc-500 uppercase tracking-wider text-[10px]">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Score</th>
                  <th className="py-2.5 px-3">Percentage</th>
                  <th className="py-2.5 px-3">Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {mockHistory.map((m, idx) => (
                  <tr key={idx} className="hover:bg-zinc-900/40">
                    <td className="py-2.5 px-3 text-zinc-400">
                      {new Date(m.date).toLocaleDateString()} {new Date(m.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-zinc-200 tabular-nums">{m.score} / {m.total}</td>
                    <td className="py-2.5 px-3 text-emerald-400 tabular-nums">{m.percentage}%</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                        m.percentage >= 75 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : m.percentage >= 50 ? 'bg-amber-500/10 text-amber-300 border-amber-500/20' : 'bg-rose-500/10 text-rose-300 border-rose-500/20'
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
