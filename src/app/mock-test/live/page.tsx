'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Clock, 
  Flag, 
  CheckCircle2, 
  XCircle,
  ChevronLeft, 
  ChevronRight, 
  AlertTriangle,
  Menu,
  X,
  Send,
  Zap,
  HelpCircle
} from 'lucide-react';
import { useExamStore } from '@/lib/store/useExamStore';
import { useProgressStore } from '@/lib/store/useProgressStore';
import { formatFullTime, cleanText } from '@/lib/utils';

export default function LiveExamPage() {
  const router = useRouter();
  const session = useExamStore((state) => state.currentSession);
  const selectAnswer = useExamStore((state) => state.selectAnswer);
  const clearAnswer = useExamStore((state) => state.clearAnswer);
  const toggleFlag = useExamStore((state) => state.toggleFlag);
  const goToQuestion = useExamStore((state) => state.goToQuestion);
  const nextQuestion = useExamStore((state) => state.nextQuestion);
  const prevQuestion = useExamStore((state) => state.prevQuestion);
  const tickTimer = useExamStore((state) => state.tickTimer);
  const submitExam = useExamStore((state) => state.submitExam);
  const saveMockResult = useProgressStore((state) => state.saveMockResult);
  const recordAnswer = useProgressStore((state) => state.recordAnswer);

  const [paletteFilter, setPaletteFilter] = useState<string>('ALL');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);
  const [instantFeedback, setInstantFeedback] = useState<boolean>(true);

  // Timer interval
  useEffect(() => {
    if (!session || session.isSubmitted) return;

    const interval = setInterval(() => {
      tickTimer();
    }, 1000);

    return () => clearInterval(interval);
  }, [session, tickTimer]);

  // Redirect if no active session
  useEffect(() => {
    if (!session) {
      router.push('/mock-test');
    } else if (session.isSubmitted) {
      router.push('/mock-test/result');
    }
  }, [session, router]);

  if (!session || !session.questions || session.questions.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <Clock className="w-8 h-8 text-emerald-700 animate-spin mx-auto" />
          <p className="text-sm text-slate-500">Loading exam session...</p>
        </div>
      </div>
    );
  }

  const currentQ = session.questions[session.currentIndex];
  const selectedAnswer = session.userAnswers[currentQ?.id];
  const isFlagged = session.flaggedIds.includes(currentQ?.id);

  // Stats for modal
  const totalQuestions = session.questions.length;
  const answeredCount = Object.keys(session.userAnswers).length;
  const unansweredCount = totalQuestions - answeredCount;
  const flaggedCount = session.flaggedIds.length;

  const handleConfirmSubmit = () => {
    submitExam();

    // Record mistakes into user progress
    for (const q of session.questions) {
      const chosen = session.userAnswers[q.id];
      if (chosen) {
        recordAnswer(q, chosen);
      }
    }

    // Save summary in mock history
    let score = 0;
    for (const q of session.questions) {
      if (session.userAnswers[q.id] === q.correctAnswer) {
        score += 1;
      }
    }
    const pct = Math.round((score / totalQuestions) * 100);
    saveMockResult({
      id: session.id,
      score,
      total: totalQuestions,
      percentage: pct,
    });

    router.push('/mock-test/result');
  };

  const isLowTime = session.timeRemainingSeconds < 15 * 60;
  const isCriticalTime = session.timeRemainingSeconds < 5 * 60;

  return (
    <div className="min-h-screen flex flex-col bg-[#fafbfc]">
      {/* Top VU Exam Bar */}
      <div className="sticky top-16 z-40 w-full border-b border-slate-200 bg-white px-4 sm:px-6 py-3 shadow-xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          
          {/* Left: Test Info */}
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide block">
              {session.mode === 'DRILL'
                ? (session.questions.length === 1 ? 'Targeted 1-Question Drill' : `Targeted ${session.questions.length}-Question Drill`)
                : session.mode === 'ENDURANCE_120'
                ? '120-Q Endurance Exam'
                : 'Official 100-Q CBT'}
            </span>
            <span className="text-sm font-bold text-slate-900 truncate max-w-[200px] sm:max-w-xs block">
              {currentQ?.subjectName}
            </span>
          </div>

          {/* Center: Countdown Timer */}
          <div className={`px-4 py-1.5 rounded-lg border flex items-center gap-2 font-mono font-bold text-base ${
            isCriticalTime
              ? 'bg-rose-50 text-rose-700 border-rose-300 animate-pulse'
              : isLowTime
              ? 'bg-amber-50 text-amber-800 border-amber-300'
              : 'bg-slate-50 text-slate-800 border-slate-200'
          }`}>
            <Clock className="w-4 h-4 text-slate-500" />
            <span>{formatFullTime(session.timeRemainingSeconds)}</span>
          </div>

          {/* Right: Instant Reveal Toggle & Submit Button */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setInstantFeedback(!instantFeedback)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                instantFeedback
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
              title="Instant Reveal: Show correct answer and explanation right when you click"
            >
              <Zap className={`w-3.5 h-3.5 ${instantFeedback ? 'text-emerald-700' : 'text-slate-400'}`} />
              <span className="hidden sm:inline">Instant Reveal:</span>
              <span className="font-bold">{instantFeedback ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => setMobilePaletteOpen(!mobilePaletteOpen)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-600"
              aria-label="Toggle Palette"
            >
              <Menu className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowSubmitModal(true)}
              className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Exam</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Examination Canvas */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Active Question (8 cols) */}
        <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
          <div className="craft-card p-6 sm:p-8 space-y-6">
            
            {/* Question Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-700">
                  Question {session.currentIndex + 1} of {totalQuestions}
                </span>
                <span className="text-xs text-slate-500">
                  {currentQ?.type || 'Conceptual'}
                </span>
              </div>

              <button
                onClick={() => toggleFlag(currentQ.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  isFlagged
                    ? 'bg-amber-50 text-amber-800 border border-amber-300'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-600 text-amber-600' : ''}`} />
                <span>{isFlagged ? 'Flagged for Review' : 'Mark for Review'}</span>
              </button>
            </div>

            {/* Subtopic */}
            <p className="text-xs text-slate-500">
              Topic: <strong className="text-slate-700 font-semibold">{currentQ?.subtopic}</strong>
            </p>

            {/* Question Prompt */}
            <div className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
              {cleanText(currentQ?.question)}
            </div>

            {/* Options List */}
            <div className="space-y-3 pt-2">
              {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                const optText = cleanText(currentQ?.options[optKey]);
                const isSelected = selectedAnswer === optKey;
                const isCorrect = currentQ?.correctAnswer === optKey;

                let cardStyle = 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50 text-slate-800';
                let indicatorStyle = 'bg-slate-100 text-slate-700 border-slate-200';

                if (instantFeedback && selectedAnswer) {
                  if (isCorrect) {
                    cardStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                    indicatorStyle = 'bg-emerald-700 text-white font-bold';
                  } else if (isSelected && !isCorrect) {
                    cardStyle = 'border-rose-500 bg-rose-50 text-rose-950 ring-1 ring-rose-400';
                    indicatorStyle = 'bg-rose-600 text-white font-bold';
                  } else {
                    cardStyle = 'opacity-50 border-slate-200 bg-white text-slate-500';
                    indicatorStyle = 'bg-slate-100 text-slate-400 border-slate-200';
                  }
                } else if (isSelected) {
                  cardStyle = 'border-emerald-600 bg-emerald-50/60 text-emerald-950 ring-1 ring-emerald-500';
                  indicatorStyle = 'bg-emerald-700 text-white font-bold';
                }

                return (
                  <button
                    key={optKey}
                    type="button"
                    onClick={() => selectAnswer(currentQ.id, optKey)}
                    className={`w-full p-4 rounded-xl border text-left transition-colors flex items-start gap-3.5 ${cardStyle}`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${indicatorStyle}`}>
                      {optKey}
                    </div>
                    <span className="text-sm font-medium leading-relaxed flex-1">
                      {optText}
                    </span>
                    {instantFeedback && selectedAnswer && isCorrect && (
                      <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300 shrink-0">
                        ✓ Correct Answer
                      </span>
                    )}
                    {instantFeedback && selectedAnswer && isSelected && !isCorrect && (
                      <span className="px-2 py-0.5 rounded text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-300 shrink-0">
                        ✗ Your Choice (Wrong)
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Answer Reveal & Trap Box */}
            {instantFeedback && selectedAnswer && (
              <div className="mt-6 p-5 rounded-xl border border-slate-200 bg-slate-50/80 space-y-4 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    {selectedAnswer === currentQ.correctAnswer ? (
                      <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wide">
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
                        <span>Correct (+1 Mark)</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs font-bold text-rose-800 uppercase tracking-wide">
                        <XCircle className="w-4 h-4 shrink-0 text-rose-600" />
                        <span>Incorrect • Option {currentQ.correctAnswer} is the Right Answer</span>
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500 font-medium">
                    Diagnostic Reveal
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Official Explanation:
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {cleanText(currentQ.explanation)}
                  </p>
                </div>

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

          {/* Bottom Navigation Buttons */}
          <div className="flex items-center justify-between gap-2 pt-2">
            <button
              onClick={prevQuestion}
              disabled={session.currentIndex === 0}
              className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs sm:text-sm transition-colors flex items-center gap-1.5 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={() => clearAnswer(currentQ.id)}
              disabled={!selectedAnswer}
              className="px-3 py-2 text-xs font-medium text-slate-500 hover:text-rose-600 transition-colors disabled:opacity-30"
            >
              Clear Selection
            </button>

            <button
              onClick={nextQuestion}
              disabled={session.currentIndex === totalQuestions - 1}
              className="px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5 disabled:opacity-40 shadow-xs"
            >
              <span>Save & Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Question Palette (4 cols) */}
        <div className={`lg:col-span-4 craft-card p-5 space-y-4 flex flex-col ${
          mobilePaletteOpen ? 'fixed inset-x-4 top-24 bottom-6 z-50 bg-white overflow-y-auto block shadow-2xl' : 'hidden lg:flex'
        }`}>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Question Palette</h3>
              <p className="text-xs text-slate-500">{answeredCount} of {totalQuestions} answered</p>
            </div>
            {mobilePaletteOpen && (
              <button onClick={() => setMobilePaletteOpen(false)} className="lg:hidden p-1 text-slate-500">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-700"></span>
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
              <span>Unanswered ({unansweredCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              <span>Flagged ({flaggedCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full ring-2 ring-emerald-700 bg-white"></span>
              <span>Current</span>
            </div>
          </div>

          {/* Filter by subject */}
          <div>
            <select
              value={paletteFilter}
              onChange={(e) => setPaletteFilter(e.target.value)}
              className="w-full text-xs font-medium p-2 rounded-lg border border-slate-200 bg-white text-slate-700"
            >
              <option value="ALL">All Subjects ({session.questions.length} Qs)</option>
              {Array.from(new Set(session.questions.map((q) => q.subjectId))).map((sId) => {
                const sName = session.questions.find((q) => q.subjectId === sId)?.subjectName;
                return (
                  <option key={sId} value={sId}>{sName}</option>
                );
              })}
            </select>
          </div>

          {/* Grid of numbers */}
          <div className="grid grid-cols-5 sm:grid-cols-6 gap-1.5 overflow-y-auto max-h-[420px] p-0.5">
            {session.questions.map((q, idx) => {
              if (paletteFilter !== 'ALL' && q.subjectId !== paletteFilter) {
                return null;
              }

              const isCurrent = idx === session.currentIndex;
              const isAns = Boolean(session.userAnswers[q.id]);
              const isFlag = session.flaggedIds.includes(q.id);

              let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200';
              if (isFlag) {
                badgeStyle = 'bg-amber-100 text-amber-900 border-amber-300 font-bold';
              } else if (isAns) {
                const chosen = session.userAnswers[q.id];
                const isRight = chosen === q.correctAnswer;
                if (instantFeedback) {
                  badgeStyle = isRight
                    ? 'bg-emerald-600 text-white font-bold border-emerald-700 shadow-2xs'
                    : 'bg-rose-600 text-white font-bold border-rose-700 shadow-2xs';
                } else {
                  badgeStyle = 'bg-emerald-700 text-white font-bold border-emerald-800';
                }
              }

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    goToQuestion(idx);
                    if (mobilePaletteOpen) setMobilePaletteOpen(false);
                  }}
                  className={`h-8 rounded-lg border text-xs font-medium transition-all duration-200 ease-out active:scale-95 relative flex items-center justify-center ${badgeStyle} ${
                    isCurrent ? 'ring-2 ring-emerald-700 ring-offset-1 z-10' : ''
                  }`}
                >
                  <span>{idx + 1}</span>
                  {isFlag && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-500"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="space-y-2 text-center">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Submit Examination?</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Are you ready to submit your exam? Once submitted, your answers will be evaluated and your detailed scorecard will be generated.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
              <div>
                <span className="text-xs text-slate-500 block">Answered</span>
                <span className="text-lg font-bold text-emerald-700">{answeredCount}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Unanswered</span>
                <span className="text-lg font-bold text-slate-700">{unansweredCount}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Flagged</span>
                <span className="text-lg font-bold text-amber-700">{flaggedCount}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="py-2.5 px-4 rounded-xl border border-slate-200 font-semibold text-xs sm:text-sm text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Return to Exam
              </button>
              <button
                onClick={handleConfirmSubmit}
                className="py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 font-semibold text-xs sm:text-sm text-white shadow-xs transition-colors"
              >
                Yes, Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
