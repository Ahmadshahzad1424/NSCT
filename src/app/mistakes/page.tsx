'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Trash2, 
  Play, 
  BookOpen, 
  ArrowRight
} from 'lucide-react';
import { useProgressStore } from '@/lib/store/useProgressStore';
import { useExamStore } from '@/lib/store/useExamStore';
import { useRouter } from 'next/navigation';
import { cleanText } from '@/lib/utils';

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
    startExam('DRILL', questions);
    router.push('/mock-test/live');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-800 border border-rose-200 mb-2">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Targeted Remediation</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Mistake Notebook
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Questions missed during practice or mock exams are automatically preserved here until mastered.
          </p>
        </div>

        {filteredMistakes.length > 0 && (
          <button
            onClick={handleStartMistakesQuiz}
            className="px-5 py-2.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-semibold text-xs sm:text-sm transition-colors flex items-center gap-2 shadow-xs"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Drill Mistakes ({filteredMistakes.length})</span>
          </button>
        )}
      </div>

      {mistakeList.length === 0 ? (
        <div className="craft-card p-12 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900">Your Error Bank is Clean</h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto">
              You haven't recorded any missed questions yet. Launch a Practice drill or a Full Mock Exam to benchmark your preparation.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/mock-test"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm transition-colors shadow-xs"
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
            <span className="text-xs font-semibold text-slate-600">
              Showing {filteredMistakes.length} unresolved questions
            </span>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="text-xs font-semibold p-2 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-emerald-600"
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
                  className="craft-card p-6 space-y-4 border-rose-200/80 bg-rose-50/10"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-xs font-semibold bg-rose-100 text-rose-800">
                        {q.subjectName}
                      </span>
                      <span className="text-xs text-slate-500 truncate max-w-xs">
                        {q.subtopic}
                      </span>
                    </div>

                    <button
                      onClick={() => resolveMistake(q.id)}
                      className="text-xs font-semibold text-slate-400 hover:text-emerald-700 transition-colors flex items-center gap-1"
                      title="Mark as Mastered"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Dismiss</span>
                    </button>
                  </div>

                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                    {cleanText(q.question)}
                  </h3>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                      const isCorrect = optKey === q.correctAnswer;
                      const wasChosen = optKey === m.selectedAnswer;

                      let style = 'border-slate-200 bg-white text-slate-600';
                      if (isCorrect) {
                        style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                      } else if (wasChosen) {
                        style = 'border-rose-400 bg-rose-50 text-rose-950 line-through';
                      }

                      return (
                        <div key={optKey} className={`p-3 rounded-lg border flex items-start gap-2.5 ${style}`}>
                          <span className="font-bold">{optKey}.</span>
                          <span className="leading-relaxed">{cleanText(q.options[optKey])}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation */}
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1 text-xs">
                    <span className="font-bold text-slate-800 block">Core Concept & Explanation:</span>
                    <p className="text-slate-700 leading-relaxed">{cleanText(q.explanation)}</p>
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
