'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Trash2, 
  Play, 
  BookOpen, 
  ArrowRight,
  Filter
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300 mb-2">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>Targeted Remediation Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-100 tracking-tight">
            Error Notebook & Weakness Bank
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
            Every question missed during Practice drills or Mock exams is automatically tracked here until mastered.
          </p>
        </div>

        {filteredMistakes.length > 0 && (
          <button
            onClick={handleStartMistakesQuiz}
            className="px-4 py-2.5 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs transition-colors flex items-center gap-2 shadow-sm"
          >
            <Play className="w-3.5 h-3.5 fill-zinc-950" />
            <span>Drill Errors ({filteredMistakes.length} Qs)</span>
          </button>
        )}
      </div>

      {mistakeList.length === 0 ? (
        <div className="saas-card rounded-xl p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-zinc-100">Your Error Bank is Empty</h3>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
              You haven't recorded any missed questions yet. Launch a Practice drill or a Full Mock Exam to benchmark your knowledge.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/mock-test"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs transition-colors shadow-sm"
            >
              <span>Take a Mock Test</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400">
              Showing {filteredMistakes.length} unresolved questions
            </span>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="text-xs font-mono p-2 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 focus:outline-none focus:border-zinc-700"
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
                  className="saas-card rounded-xl p-5 space-y-4 border-amber-500/20"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-900 text-amber-300 border border-zinc-800">
                        {q.subjectName}
                      </span>
                      <span className="text-xs font-mono text-zinc-500 truncate max-w-xs">
                        {q.subtopic}
                      </span>
                    </div>

                    <button
                      onClick={() => resolveMistake(q.id)}
                      className="text-xs font-mono text-zinc-400 hover:text-emerald-400 transition-colors flex items-center gap-1"
                      title="Mark as Mastered"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Dismiss</span>
                    </button>
                  </div>

                  <h3 className="text-sm font-medium text-zinc-100 leading-relaxed">
                    {q.question}
                  </h3>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                      const isCorrect = optKey === q.correctAnswer;
                      const wasChosen = optKey === m.selectedAnswer;

                      let style = 'border-white/[0.06] bg-zinc-900/30 text-zinc-400';
                      if (isCorrect) {
                        style = 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200 font-medium';
                      } else if (wasChosen) {
                        style = 'border-rose-500/50 bg-rose-500/10 text-rose-200 line-through';
                      }

                      return (
                        <div key={optKey} className={`p-2.5 rounded-lg border flex items-start gap-2 ${style}`}>
                          <span className="font-mono font-semibold">{optKey}.</span>
                          <span className="leading-snug">{q.options[optKey]}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation */}
                  <div className="p-3 rounded-lg bg-zinc-950/80 border border-white/[0.06] space-y-1 text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block">
                      Why this matters & Syllabus Concept:
                    </span>
                    <p className="text-zinc-300 leading-relaxed font-sans">{q.explanation}</p>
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
