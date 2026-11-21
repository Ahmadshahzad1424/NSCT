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
  HelpCircle,
  Lightbulb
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
        <h2 className="text-xl font-bold">No Questions Found</h2>
        <Link href="/practice" className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-sm">
          Return to Subjects
        </Link>
      </div>
    );
  }

  const isCorrect = selectedOption === currentQ.correctAnswer;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-3">
          <Link href="/practice" className="p-2 rounded-xl border border-[var(--border)] hover:bg-[var(--accent)] text-[var(--muted)]">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
              {meta.weight}% Exam Weight • Practice Mode
            </span>
            <h1 className="text-2xl font-black text-[var(--foreground)]">
              {meta.name}
            </h1>
          </div>
        </div>

        {/* Subtopic Filter Dropdown */}
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[var(--muted)]" />
          <select
            value={selectedSubtopic}
            onChange={(e) => {
              setSelectedSubtopic(e.target.value);
              setCurrentIndex(0);
              setSelectedOption(null);
              setIsSubmitted(false);
            }}
            className="text-xs font-bold p-2 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] max-w-xs"
          >
            <option value="ALL">All Subtopics ({allSubjectQuestions.length} MCQs)</option>
            {subtopics.map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Progress Bar & Counter */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-[var(--muted)]">
          <span>Question {currentIndex + 1} of {filteredQuestions.length}</span>
          <span>{Math.round(((currentIndex + 1) / filteredQuestions.length) * 100)}% Complete</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[var(--accent)] overflow-hidden">
          <div 
            className="h-full bg-emerald-600 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / filteredQuestions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-sm">
        {/* Subtopic & Type Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-[var(--accent)] text-[var(--muted)]">
              {currentQ.type || 'Conceptual'}
            </span>
            <span className="text-xs font-medium text-[var(--muted)] truncate max-w-xs">
              {currentQ.subtopic}
            </span>
          </div>

          <button
            onClick={() => toggleBookmark(currentQ.id)}
            className="p-1.5 rounded-lg border border-[var(--border)] hover:bg-[var(--accent)] text-[var(--muted)]"
            title="Bookmark Question"
          >
            <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`} />
          </button>
        </div>

        {/* Question Text */}
        <div className="text-lg font-bold text-[var(--foreground)] leading-relaxed">
          {currentQ.question}
        </div>

        {/* Options */}
        <div className="space-y-3 pt-2">
          {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
            const optText = currentQ.options[optKey];
            const isChosen = selectedOption === optKey;
            const isRight = currentQ.correctAnswer === optKey;

            let cardStyle = 'border-[var(--border)] bg-[var(--card)] hover:border-slate-400 hover:bg-[var(--accent)]/40';

            if (isSubmitted) {
              if (isRight) {
                cardStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 ring-1 ring-emerald-500';
              } else if (isChosen && !isRight) {
                cardStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100';
              } else {
                cardStyle = 'border-[var(--border)] bg-[var(--card)] opacity-60';
              }
            }

            return (
              <button
                key={optKey}
                type="button"
                onClick={() => handleSelectOption(optKey)}
                disabled={isSubmitted}
                className={`w-full p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${cardStyle}`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                  isSubmitted && isRight
                    ? 'bg-emerald-600 text-white'
                    : isSubmitted && isChosen && !isRight
                    ? 'bg-rose-500 text-white'
                    : 'bg-[var(--accent)] text-[var(--foreground)] border border-[var(--border)]'
                }`}>
                  {optKey}
                </div>
                <span className="text-sm font-medium leading-snug">
                  {optText}
                </span>
              </button>
            );
          })}
        </div>

        {/* Instant Feedback & Explanation (revealed upon selection in Tutor Mode) */}
        {isSubmitted && (
          <div className="mt-6 pt-6 border-t border-[var(--border)] space-y-4 animate-in fade-in">
            {/* Feedback Alert */}
            <div className={`p-4 rounded-xl border flex items-center gap-3 ${
              isCorrect 
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200' 
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
            }`}>
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
              )}
              <div className="text-sm">
                <span className="font-extrabold">{isCorrect ? 'Correct!' : 'Incorrect.'}</span>
                <span className="ml-1 font-medium">Option ({currentQ.correctAnswer}) is the right answer.</span>
              </div>
            </div>

            {/* Explanation Box */}
            <div className="p-5 rounded-xl bg-[var(--accent)]/50 border border-[var(--border)] space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                <Lightbulb className="w-4 h-4" />
                <span>Explanation & Core Concept</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--accent)] text-[var(--foreground)] font-bold text-sm transition-colors flex items-center gap-1.5 disabled:opacity-40"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Question</span>
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex === filteredQuestions.length - 1}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors flex items-center gap-1.5 disabled:opacity-40"
        >
          <span>Next Question</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
