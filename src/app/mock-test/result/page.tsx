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
  BarChart3,
  TrendingUp,
  Brain,
  Code2,
  Binary,
  Database,
  GitBranch,
  Globe,
  Network,
  Sparkles,
  Cpu,
  ShieldCheck,
  BookOpen,
  FileText
} from 'lucide-react';
import { useExamStore } from '@/lib/store/useExamStore';
import { useProgressStore } from '@/lib/store/useProgressStore';
import { SUBJECT_METAS } from '@/lib/data-loader';
import { cleanText } from '@/lib/utils';

function DomainIcon({ iconName, className = "w-4 h-4" }: { iconName: string; className?: string }) {
  switch (iconName) {
    case 'Brain': return <Brain className={className} />;
    case 'Code': return <Code2 className={className} />;
    case 'Binary': return <Binary className={className} />;
    case 'Database': return <Database className={className} />;
    case 'GitBranch': return <GitBranch className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'Network': return <Network className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    default: return <BookOpen className={className} />;
  }
}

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
        <h2 className="text-xl font-bold text-[#0b132b]">No Completed Exam Found</h2>
        <p className="text-sm text-slate-600">Please start a mock exam first to generate your scorecard.</p>
        <Link href="/mock-test" className="inline-block px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-semibold text-sm hover:bg-emerald-800 transition-colors">
          Go to Mock Test
        </Link>
      </div>
    );
  }

  const score = session.score || 0;
  const total = session.questions.length;
  const percentage = session.percentage || 0;
  const incorrectQuestions = session.questions.filter((q) => {
    const chosen = session.userAnswers[q.id];
    return chosen && chosen !== q.correctAnswer;
  });

  let tier = 'Needs Remediation';
  let tierBadge = 'bg-rose-50 text-rose-800 border-rose-200';
  let tierAdvice = 'Your score is below the 50% passing threshold. Focus on Problem Solving and Core Subjects to secure university credit.';
  let isPass = percentage >= 50;

  if (percentage >= 85) {
    tier = 'Distinction (Top 5% National Tier)';
    tierBadge = 'bg-emerald-50 text-emerald-800 border-emerald-200';
    tierAdvice = 'Outstanding performance! You are in prime territory for direct PSEB National Talent Pool placement.';
  } else if (percentage >= 70) {
    tier = 'Merit (Top 20% Talent Pool)';
    tierBadge = 'bg-blue-50 text-blue-800 border-blue-200';
    tierAdvice = 'Strong competency shown across computing domains. Target your lowest scoring domains to reach Distinction.';
  } else if (percentage >= 50) {
    tier = 'Passing Competency (Qualifying)';
    tierBadge = 'bg-amber-50 text-amber-800 border-amber-200';
    tierAdvice = 'You cleared the national 50% passing benchmark. Drill your missed questions to secure high merit standing.';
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
      icon: m.icon,
      weight: m.weight,
      total: qs.length,
      correct,
      percentage: pct,
    };
  }).filter((s) => s.total > 0);

  const delta = (percentage - 46.28).toFixed(1);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      
      {/* 1. Header & Actions Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2">
            <Award className="w-3.5 h-3.5 text-emerald-700" />
            <span>Official Examination Scorecard</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#0b132b] tracking-tight">
            CBT Evaluation & Diagnostics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {total} Questions Evaluated • Official National Benchmark: 50%
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              resetExam();
              router.push('/mock-test');
            }}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-all duration-150 shadow-2xs hover:-translate-y-0.5"
          >
            <RotateCcw className="w-4 h-4 text-slate-500" />
            <span>Retake Exam</span>
          </button>
          <Link
            href="/mistakes"
            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-all duration-150 shadow-xs hover:shadow hover:-translate-y-0.5"
          >
            <span>Open Mistakes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 2. Showpiece Hero Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Card 1: Your Score */}
        <div className="craft-card-static p-6 sm:p-7 space-y-4 border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Your Exam Score
            </span>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
              isPass ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}>
              {isPass ? 'PASSED (≥50%)' : 'BELOW PASSING'}
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black text-[#0b132b] tracking-tight">{score}</span>
            <span className="text-xl font-bold text-slate-400">/ {total}</span>
          </div>

          {/* Progress fill */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-emerald-700">{percentage}% Accuracy</span>
              <span className="text-slate-400">Passing: 50%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  percentage >= 70 ? 'bg-emerald-600' : percentage >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                }`}
                style={{ width: `${Math.min(percentage, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Card 2: 2026 National Cohort Comparison */}
        <div className="craft-card-static p-6 sm:p-7 space-y-4 border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              2026 National Cohort
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              33,038 Students
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black text-[#0b132b] tracking-tight">46.28</span>
            <span className="text-sm font-bold text-slate-400 uppercase">National Avg</span>
          </div>

          <div className="space-y-2">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${
              percentage >= 46.3 
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}>
              <TrendingUp className="w-3.5 h-3.5" />
              <span>
                {percentage >= 46.3 ? `+${delta}% vs National Average` : `${delta}% vs National Average`}
              </span>
            </span>
            <p className="text-[11px] text-slate-500 leading-tight">
              61.4% of candidate test-takers scored under 50% in the baseline examination.
            </p>
          </div>
        </div>

        {/* Card 3: Standing Tier */}
        <div className="craft-card-static p-6 sm:p-7 space-y-4 border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Talent Pool Tier
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${tierBadge}`}>
                {tier.split(' ')[0]}
              </span>
            </div>
            <div className="text-base font-black text-[#0b132b]">
              {tier}
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {tierAdvice}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>PSEB IT Talent Placement</span>
            <span className="font-semibold text-emerald-700">Verified Scale</span>
          </div>
        </div>

      </div>

      {/* 3. Domain-by-Domain Competency Breakdown (Showpiece Diagnostic Section) */}
      <div className="craft-card-static p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-black text-base text-[#0b132b]">
                Domain-by-Domain Competency Breakdown
              </h3>
              <p className="text-xs text-slate-500">
                Performance across all 10 tested computing subjects against the 50% benchmark
              </p>
            </div>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
            10 Official Domains
          </span>
        </div>

        {/* 10 Subject Competency Bars */}
        <div className="space-y-4">
          {subjectScores.map((s) => (
            <div key={s.id} className="p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50/40 space-y-2 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-white border border-slate-200 text-slate-600 flex items-center justify-center">
                    <DomainIcon iconName={s.icon} className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-bold text-slate-800 text-sm">{s.name}</span>
                  <span className="text-slate-400 font-medium">({s.weight}% Weight)</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-slate-800">
                    {s.correct} / {s.total} Marks
                  </span>
                  <span className={`px-2 py-0.5 rounded-md font-bold text-xs ${
                    s.percentage >= 70 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : s.percentage >= 50 
                      ? 'bg-amber-100 text-amber-800' 
                      : 'bg-rose-100 text-rose-800'
                  }`}>
                    {s.percentage}%
                  </span>
                </div>
              </div>

              {/* Progress bar with 50% benchmark notch */}
              <div className="relative w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    s.percentage >= 70 
                      ? 'bg-emerald-600' 
                      : s.percentage >= 50 
                      ? 'bg-amber-500' 
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${s.percentage}%` }}
                ></div>
                {/* 50% Marker */}
                <div 
                  className="absolute top-0 bottom-0 w-0.5 bg-slate-400 z-10 opacity-70"
                  style={{ left: '50%' }}
                  title="50% National Passing Mark"
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. One-Click Remediation Trigger Banner */}
      {incorrectQuestions.length > 0 && (
        <div className="p-5 sm:p-6 rounded-2xl bg-rose-50/60 border border-rose-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-bold text-sm sm:text-base text-rose-950 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Targeted Remediation for {incorrectQuestions.length} Missed Questions</span>
            </h4>
            <p className="text-xs text-rose-800/90 leading-relaxed">
              Preserve all missed exam questions into your Mistake Notebook to drill them until 100% mastered.
            </p>
          </div>

          <button
            onClick={handleAddAllMissed}
            disabled={addedAllMistakes}
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-150 ${
              addedAllMistakes 
                ? 'bg-emerald-700 text-white cursor-default' 
                : 'bg-rose-700 hover:bg-rose-800 text-white shadow-xs hover:shadow'
            }`}
          >
            {addedAllMistakes ? '✓ Preserved in Notebook' : `Save ${incorrectQuestions.length} Missed to Notebook`}
          </button>
        </div>
      )}

      {/* 5. Detailed Question Review & Distractor Traps */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-lg font-black text-[#0b132b]">
              Detailed Question Review & Explanations
            </h3>
            <p className="text-xs text-slate-500">
              Inspect your answer choices, official explanations, and Common Distractor Traps.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-semibold">
            <button
              onClick={() => setFilterMode('ALL')}
              className={`px-3 py-1.5 rounded-lg transition-all duration-150 ${
                filterMode === 'ALL' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({session.questions.length})
            </button>
            <button
              onClick={() => setFilterMode('INCORRECT')}
              className={`px-3 py-1.5 rounded-lg transition-all duration-150 ${
                filterMode === 'INCORRECT' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Incorrect ({incorrectQuestions.length})
            </button>
            <button
              onClick={() => setFilterMode('CORRECT')}
              className={`px-3 py-1.5 rounded-lg transition-all duration-150 ${
                filterMode === 'CORRECT' ? 'bg-white text-emerald-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Correct ({score})
            </button>
            <button
              onClick={() => setFilterMode('FLAGGED')}
              className={`px-3 py-1.5 rounded-lg transition-all duration-150 ${
                filterMode === 'FLAGGED' ? 'bg-white text-amber-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Flagged ({session.flaggedIds.length})
            </button>
          </div>
        </div>

        {/* Questions Loop */}
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const chosen = session.userAnswers[q.id];
            const isCorrect = chosen === q.correctAnswer;
            const isFlagged = session.flaggedIds.includes(q.id);

            return (
              <div 
                key={q.id}
                className={`craft-card p-6 space-y-4 border ${
                  chosen && !isCorrect ? 'border-rose-200' : 'border-slate-200'
                }`}
              >
                {/* Meta Bar */}
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-700">Q{idx + 1}.</span>
                    <span className="font-medium text-slate-500">{q.subjectName}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500">{q.subtopic}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {isFlagged && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 font-semibold border border-amber-200 text-[11px]">
                        Flagged
                      </span>
                    )}
                    {chosen ? (
                      isCorrect ? (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 flex items-center gap-1 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Correct (+1)</span>
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-800 font-bold border border-rose-200 flex items-center gap-1 text-[11px]">
                          <XCircle className="w-3.5 h-3.5 text-rose-700" />
                          <span>Incorrect (0)</span>
                        </span>
                      )
                    ) : (
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium text-[11px]">
                        Unanswered
                      </span>
                    )}
                  </div>
                </div>

                {/* Question Text */}
                <p className="font-bold text-sm sm:text-base text-[#0b132b] leading-relaxed">
                  {cleanText(q.question)}
                </p>

                {/* 4 Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                    const isUserChoice = chosen === opt;
                    const isRightAnswer = q.correctAnswer === opt;

                    let optStyle = 'border-slate-200 bg-white text-slate-700';
                    if (isRightAnswer) {
                      optStyle = 'border-emerald-600 bg-emerald-50/60 text-slate-900 font-semibold shadow-2xs';
                    } else if (isUserChoice && !isCorrect) {
                      optStyle = 'border-rose-500 bg-rose-50/60 text-rose-950 font-semibold';
                    }

                    return (
                      <div 
                        key={opt}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${optStyle}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-5 h-5 rounded-md text-[11px] font-bold flex items-center justify-center ${
                            isRightAnswer 
                              ? 'bg-emerald-700 text-white' 
                              : isUserChoice 
                              ? 'bg-rose-700 text-white' 
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {opt}
                          </span>
                          <span>{cleanText(q.options[opt])}</span>
                        </div>

                        {isRightAnswer && (
                          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">
                            Correct
                          </span>
                        )}
                        {isUserChoice && !isCorrect && (
                          <span className="text-[10px] font-bold text-rose-800 bg-rose-100 px-1.5 py-0.5 rounded">
                            Your Choice
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Explanation */}
                {q.explanation && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                    <span className="font-bold text-slate-900 block uppercase tracking-wide text-[10px]">
                      Official Explanation:
                    </span>
                    <p className="leading-relaxed text-slate-700">
                      {cleanText(q.explanation)}
                    </p>
                  </div>
                )}

                {/* Common Distractor Trap */}
                {q.trapAlert && (
                  <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-amber-900 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-amber-800 text-[11px]">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      <span>COMMON DISTRACTOR TRAP:</span>
                    </div>
                    <p className="leading-relaxed text-amber-900/90">
                      {cleanText(q.trapAlert)}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
