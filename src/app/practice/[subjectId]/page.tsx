'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  ArrowLeft, 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Layers, 
  Lightbulb,
  FileText
} from 'lucide-react';
import { getQuestionsBySubject, SUBJECT_METAS } from '@/lib/data-loader';
import { useProgressStore } from '@/lib/store/useProgressStore';

export default function SubjectPracticePage() {
  const params = useParams();
  const subjectId = params.subjectId as string;
  const meta = SUBJECT_METAS.find((m) => m.id === subjectId) || SUBJECT_METAS[0];

  const allSubjectQuestions = useMemo(() => getQuestionsBySubject(subjectId), [subjectId]);
  const [selectedSubtopic, setSelectedSubtopic] = useState<string>('ALL');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const recordAnswer = useProgressStore((state) => state.recordAnswer);
  const toggleBookmark = useProgressStore((state) => state.toggleBookmark);
  const bookmarks = useProgressStore((state) => state.bookmarks);

  // Subtopics list
  const subtopics = useMemo(() => {
    return Array.from(new Set(allSubjectQuestions.map((q) => q.subtopic))).filter(Boolean);
  }, [allSubjectQuestions]);

  // Filtered questions
  const filteredQuestions = useMemo(() => {
    if (selectedSubtopic === 'ALL') return allSubjectQuestions;
    return allSubjectQuestions.filter((q) => q.subtopic === selectedSubtopic);
  }, [allSubjectQuestions, selectedSubtopic]);

  const currentQ = filteredQuestions[currentIndex] || filteredQuestions[0];
  const isBookmarked = currentQ ? bookmarks.includes(currentQ.id) : false;

  const handleSelectOption = (opt: 'A' | 'B' | 'C' | 'D') => {
    if (isSubmitted) return;
    setSelectedOption(opt);
    setIsSubmitted(true);
    if (currentQ) {
      recordAnswer(currentQ, opt);
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    }
  };

  if (!currentQ) {
    return (
      <div className="max-w-md mx-auto py-24 text-center space-y-4">
        <h2 className="text-base font-semibold text-zinc-100">No Questions Found</h2>
        <Link href="/practice" className="px-4 py-2 rounded-lg bg-white text-zinc-950 font-medium text-xs">
          Return to Subjects
        </Link>
      </div>
    );
  }

  const isCorrect = selectedOption === currentQ.correctAnswer;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-3">
          <Link 
            href="/practice" 
            className="p-2 rounded-lg border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
              {meta.weight}% Exam Weight • Practice Mode
            </span>
            <h1 className="text-xl sm:text-2xl font-semibold text-zinc-100">
              {meta.name}
            </h1>
          </div>
        </div>

        {/* Subtopic Filter Dropdown */}
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-zinc-500" />
          <select
            value={selectedSubtopic}
            onChange={(e) => {
              setSelectedSubtopic(e.target.value);
              setCurrentIndex(0);
              setSelectedOption(null);
              setIsSubmitted(false);
            }}
            className="text-xs font-mono p-2 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 focus:outline-none focus:border-zinc-700 max-w-xs"
          >
            <option value="ALL">All Subtopics ({allSubjectQuestions.length} MCQs)</option>
            {subtopics.map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Progress Bar & Counter */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>Question {currentIndex + 1} of {filteredQuestions.length}</span>
          <span className="tabular-nums">{Math.round(((currentIndex + 1) / filteredQuestions.length) * 100)}%</span>
        </div>
        <div className="w-full h-1 rounded-full bg-zinc-800 overflow-hidden">
          <div 
            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / filteredQuestions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="saas-card rounded-xl p-6 sm:p-7 space-y-5">
        {/* Subtopic & Type Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-900 text-zinc-400 border border-zinc-800">
              {currentQ.type || 'Conceptual'}
            </span>
            <span className="text-xs text-zinc-400 font-mono truncate max-w-xs">
              {currentQ.subtopic}
            </span>
          </div>

          <button
            onClick={() => toggleBookmark(currentQ.id)}
            className="p-1.5 rounded-lg border border-white/[0.08] hover:bg-zinc-800 text-zinc-400 hover:text-amber-400 transition-colors"
            title="Bookmark Question"
          >
            <Star className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
          </button>
        </div>

        {/* Question Text */}
        <div className="text-base sm:text-lg font-medium text-zinc-100 leading-relaxed">
          {currentQ.question}
        </div>

        {/* Options List */}
        <div className="space-y-2.5 pt-1">
          {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
            const optText = currentQ.options[optKey];
            const isChosen = selectedOption === optKey;
            const isRight = currentQ.correctAnswer === optKey;

            let cardStyle = 'border-white/[0.08] bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/80 text-zinc-300';
            let badgeStyle = 'bg-zinc-800 text-zinc-400 border border-zinc-700';

            if (isSubmitted) {
              if (isRight) {
                cardStyle = 'border-emerald-500/80 bg-emerald-500/10 text-emerald-100 ring-1 ring-emerald-500/40';
                badgeStyle = 'bg-emerald-500 text-zinc-950 font-bold';
              } else if (isChosen && !isRight) {
                cardStyle = 'border-rose-500/80 bg-rose-500/10 text-rose-100 ring-1 ring-rose-500/40';
                badgeStyle = 'bg-rose-500 text-white font-bold';
              } else {
                cardStyle = 'border-white/[0.04] bg-zinc-950/40 opacity-40 text-zinc-500';
                badgeStyle = 'bg-zinc-900 text-zinc-600 border border-zinc-800';
              }
            }

            return (
              <button
                key={optKey}
                type="button"
                onClick={() => handleSelectOption(optKey)}
                disabled={isSubmitted}
                className={`w-full p-3.5 rounded-lg border text-left transition-all flex items-start gap-3 ${cardStyle}`}
              >
                <div className={`w-5 h-5 rounded flex items-center justify-center text-xs font-mono shrink-0 ${badgeStyle}`}>
                  {optKey}
                </div>
                <span className="text-sm font-normal leading-relaxed flex-1">
                  {optText}
                </span>
                {isSubmitted && isRight && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shrink-0">
                    ✓ Correct
                  </span>
                )}
                {isSubmitted && isChosen && !isRight && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-rose-500/15 text-rose-400 border border-rose-500/30 shrink-0">
                    ✗ Your Choice
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback & Explanation */}
        {isSubmitted && (
          <div className="mt-4 pt-4 border-t border-white/[0.08] space-y-3 animate-in fade-in duration-200">
            {/* Feedback Alert */}
            <div className={`p-3 rounded-lg border flex items-center gap-2.5 font-mono text-xs ${
              isCorrect 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
            }`}>
              {isCorrect ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
              <div>
                <span className="font-semibold">{isCorrect ? 'Correct Answer (+1)' : 'Incorrect Choice'}</span>
                <span className="ml-1 text-zinc-400">• Correct is Option ({currentQ.correctAnswer})</span>
              </div>
            </div>

            {/* Explanation Box */}
            <div className="p-4 rounded-lg bg-zinc-950/80 border border-white/[0.06] space-y-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block">
                Official Syllabus Explanation
              </span>
              <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                {currentQ.explanation}
              </p>
            </div>

            {/* Common Distractor Trap Alert */}
            {currentQ.trapAlert && (
              <div className="p-3 rounded-md bg-amber-500/5 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-300 block mb-0.5 font-mono text-[10px] uppercase tracking-wider">
                    Common Distractor Trap:
                  </strong>
                  <span className="text-zinc-300 font-sans">{currentQ.trapAlert}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Navigation Controls */}
      <div className="flex items-center justify-between pt-1">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="px-3.5 py-2 rounded-lg border border-white/[0.08] bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium text-xs transition-colors flex items-center gap-1.5 disabled:opacity-30"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Previous Question</span>
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex === filteredQuestions.length - 1}
          className="px-4 py-2 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs transition-colors flex items-center gap-1.5 disabled:opacity-30 shadow-sm"
        >
          <span>Next Question</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
