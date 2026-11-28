'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Layers
} from 'lucide-react';
import { getQuestionsBySubject, SUBJECT_METAS } from '@/lib/data-loader';
import { useProgressStore } from '@/lib/store/useProgressStore';
import { cleanText } from '@/lib/utils';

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

  const subtopics = useMemo(() => {
    return Array.from(new Set(allSubjectQuestions.map((q) => q.subtopic))).filter(Boolean);
  }, [allSubjectQuestions]);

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
        <h2 className="text-xl font-bold text-slate-900">No Questions Found</h2>
        <Link href="/practice" className="px-4 py-2 rounded-lg bg-emerald-700 text-white font-semibold text-sm">
          Return to Subjects
        </Link>
      </div>
    );
  }

  const isCorrect = selectedOption === currentQ.correctAnswer;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <Link 
            href="/practice" 
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide block">
              {meta.weight}% Exam Weight • Practice Mode
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {meta.name}
            </h1>
          </div>
        </div>

        {/* Subtopic Filter Dropdown */}
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-slate-400" />
          <select
            value={selectedSubtopic}
            onChange={(e) => {
              setSelectedSubtopic(e.target.value);
              setCurrentIndex(0);
              setSelectedOption(null);
              setIsSubmitted(false);
            }}
            className="text-xs font-semibold p-2 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-emerald-600 max-w-xs"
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
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
          <span>Question {currentIndex + 1} of {filteredQuestions.length}</span>
          <span>{Math.round(((currentIndex + 1) / filteredQuestions.length) * 100)}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
          <div 
            className="h-full bg-emerald-700 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / filteredQuestions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="craft-card p-6 sm:p-8 space-y-6">
        {/* Subtopic & Type Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-600">
              {currentQ.type || 'Conceptual'}
            </span>
            <span className="text-xs font-medium text-slate-500 truncate max-w-xs">
              {currentQ.subtopic}
            </span>
          </div>

          <button
            onClick={() => toggleBookmark(currentQ.id)}
            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-400 hover:text-amber-500 transition-colors"
            title="Bookmark Question"
          >
            <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`} />
          </button>
        </div>

        {/* Question Text */}
        <div className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
          {cleanText(currentQ.question)}
        </div>

        {/* Options List */}
        <div className="space-y-3 pt-1">
          {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
            const optText = cleanText(currentQ.options[optKey]);
            const isChosen = selectedOption === optKey;
            const isRight = currentQ.correctAnswer === optKey;

            let cardStyle = 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50 text-slate-800';
            let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

            if (isSubmitted) {
              if (isRight) {
                cardStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                badgeStyle = 'bg-emerald-700 text-white font-bold';
              } else if (isChosen && !isRight) {
                cardStyle = 'border-rose-400 bg-rose-50 text-rose-950 ring-1 ring-rose-300';
                badgeStyle = 'bg-rose-600 text-white font-bold';
              } else {
                cardStyle = 'opacity-50 border-slate-200 bg-white text-slate-500';
                badgeStyle = 'bg-slate-100 text-slate-400 border-slate-200';
              }
            }

            return (
              <button
                key={optKey}
                type="button"
                onClick={() => handleSelectOption(optKey)}
                disabled={isSubmitted}
                className={`w-full p-4 rounded-xl border text-left transition-colors flex items-start gap-3.5 ${cardStyle}`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${badgeStyle}`}>
                  {optKey}
                </div>
                <span className="text-sm font-medium leading-relaxed flex-1">
                  {optText}
                </span>
                {isSubmitted && isRight && (
                  <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-100 text-emerald-800 shrink-0">
                    ✓ Correct
                  </span>
                )}
                {isSubmitted && isChosen && !isRight && (
                  <span className="px-2 py-0.5 rounded text-xs font-semibold bg-rose-100 text-rose-800 shrink-0">
                    ✗ Your Choice
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Feedback & Explanation */}
        {isSubmitted && (
          <div className="mt-6 pt-5 border-t border-slate-100 space-y-4 animate-in fade-in duration-200">
            {/* Feedback Alert */}
            <div className={`p-3.5 rounded-lg border flex items-center gap-2.5 text-xs font-semibold ${
              isCorrect 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900' 
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}>
              {isCorrect ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <div>
                <span>{isCorrect ? 'Correct! (+1 mark)' : 'Incorrect.'}</span>
                <span className="ml-1 text-slate-600 font-normal">• The right answer is Option ({currentQ.correctAnswer}).</span>
              </div>
            </div>

            {/* Explanation Box */}
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1 text-xs">
              <span className="font-bold text-slate-800 uppercase tracking-wide block">
                Official Explanation:
              </span>
              <p className="text-slate-700 leading-relaxed">
                {cleanText(currentQ.explanation)}
              </p>
            </div>

            {/* Distractor Trap Alert */}
            {currentQ.trapAlert && (
              <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-900 block mb-0.5 font-bold uppercase tracking-wide text-[11px]">
                    Common Distractor Trap:
                  </strong>
                  <span className="leading-relaxed">{cleanText(currentQ.trapAlert)}</span>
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
          className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs sm:text-sm transition-colors flex items-center gap-1.5 disabled:opacity-40"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex === filteredQuestions.length - 1}
          className="px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5 disabled:opacity-40 shadow-xs"
        >
          <span>Next Question</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
