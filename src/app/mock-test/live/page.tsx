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
  RotateCcw, 
  AlertTriangle,
  Menu,
  X,
  Send,
  HelpCircle,
  Zap
} from 'lucide-react';
import { useExamStore } from '@/lib/store/useExamStore';
import { useProgressStore } from '@/lib/store/useProgressStore';
import { formatTime, formatFullTime } from '@/lib/utils';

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
          <Clock className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
          <p className="text-sm text-[var(--muted)]">Loading exam session...</p>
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

  // Color logic for timer
  const isLowTime = session.timeRemainingSeconds < 15 * 60; // < 15 mins
  const isCriticalTime = session.timeRemainingSeconds < 5 * 60; // < 5 mins

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      {/* Top VU Exam Bar */}
      <div className="sticky top-16 z-40 w-full border-b border-[var(--border)] bg-[var(--card)] px-4 sm:px-6 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Test info */}
          <div className="flex items-center gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] block">
                {session.mode === 'OFFICIAL_100' ? 'Official 100-Q CBT' : '120-Q Endurance'}
              </span>
              <span className="text-sm font-black text-[var(--foreground)] truncate max-w-[200px] sm:max-w-xs block">
                {currentQ?.subjectName}
              </span>
            </div>
          </div>

          {/* Center: Countdown Timer */}
          <div className={`px-4 py-1.5 rounded-xl border flex items-center gap-2 font-mono font-black text-base shadow-inner ${
            isCriticalTime
              ? 'bg-rose-500 text-white border-rose-600 animate-pulse'
              : isLowTime
              ? 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-200'
              : 'bg-[var(--accent)] text-[var(--foreground)] border-[var(--border)]'
          }`}>
            <Clock className="w-4 h-4" />
            <span>{formatFullTime(session.timeRemainingSeconds)}</span>
          </div>

          {/* Right: Submit Button & Mobile Palette Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setInstantFeedback(!instantFeedback)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all flex items-center gap-1.5 ${
                instantFeedback
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 shadow-sm'
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
              title="Show correct answer immediately on click vs silent exam simulation"
            >
              <Zap className={`w-3.5 h-3.5 ${instantFeedback ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`} />
              <span className="hidden sm:inline">Instant Reveal:</span>
              <span>{instantFeedback ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => setMobilePaletteOpen(!mobilePaletteOpen)}
              className="lg:hidden p-2 rounded-lg border border-[var(--border)] text-[var(--muted)]"
              aria-label="Toggle Palette"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              onClick={() => setShowSubmitModal(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Exam</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Examination Canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Active Question (8 cols) */}
        <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-sm">
            {/* Question Top Bar */}
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  Question {session.currentIndex + 1} of {totalQuestions}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-[var(--accent)] text-[var(--muted)]">
                  {currentQ?.type || 'Conceptual'}
                </span>
              </div>

              <button
                onClick={() => toggleFlag(currentQ.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  isFlagged
                    ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-300 dark:border-purple-800'
                    : 'text-[var(--muted)] hover:bg-[var(--accent)] border border-transparent'
                }`}
              >
                <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-purple-600' : ''}`} />
                <span>{isFlagged ? 'Flagged for Review' : 'Mark for Review'}</span>
              </button>
            </div>

            {/* Subtopic */}
            <p className="text-xs text-[var(--muted)] font-medium">
              Topic: {currentQ?.subtopic}
            </p>

            {/* Question Prompt */}
            <div className="text-base sm:text-lg font-bold text-[var(--foreground)] leading-relaxed">
              {currentQ?.question}
            </div>

            {/* Options List */}
            <div className="space-y-3 pt-2">
              {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                const optText = currentQ?.options[optKey];
                const isSelected = selectedAnswer === optKey;
                const isCorrect = currentQ?.correctAnswer === optKey;

                let btnStyle = 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/80 text-slate-200';
                let indicatorStyle = 'bg-slate-800 text-slate-300 border border-slate-700';

                if (instantFeedback && selectedAnswer) {
                  if (isCorrect) {
                    btnStyle = 'border-emerald-500 bg-emerald-500/15 text-emerald-200 ring-2 ring-emerald-500/50 shadow-md shadow-emerald-500/15';
                    indicatorStyle = 'bg-emerald-500 text-slate-950 font-black';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'border-rose-500 bg-rose-500/15 text-rose-200 ring-2 ring-rose-500/50 shadow-md shadow-rose-500/15';
                    indicatorStyle = 'bg-rose-500 text-white font-black';
                  } else {
                    btnStyle = 'opacity-40 border-slate-800 bg-slate-900/40 text-slate-500';
                    indicatorStyle = 'bg-slate-800/60 text-slate-600 border border-slate-800';
                  }
                } else if (isSelected) {
                  btnStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500';
                  indicatorStyle = 'bg-emerald-500 text-slate-950 font-black';
                }

                return (
                  <button
                    key={optKey}
                    type="button"
                    onClick={() => selectAnswer(currentQ.id, optKey)}
                    className={`w-full p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${btnStyle}`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 transition-colors ${indicatorStyle}`}>
                      {optKey}
                    </div>
                    <span className="text-sm font-medium leading-snug flex-1">
                      {optText}
                    </span>
                    {instantFeedback && selectedAnswer && isCorrect && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shrink-0">
                        ✓ Correct Answer
                      </span>
                    )}
                    {instantFeedback && selectedAnswer && isSelected && !isCorrect && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/20 text-rose-400 border border-rose-500/40 shrink-0">
                        ✗ Your Choice (Wrong)
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Answer Reveal & Trap Deconstruction Box */}
            {instantFeedback && selectedAnswer && (
              <div className="mt-4 p-4 sm:p-5 rounded-2xl border border-slate-800 bg-slate-950/85 backdrop-blur-xl space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div className="flex items-center gap-2">
                    {selectedAnswer === currentQ.correctAnswer ? (
                      <span className="flex items-center gap-1.5 text-xs font-black text-emerald-400 uppercase tracking-wider">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Correct! (+1 Mark)</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs font-black text-rose-400 uppercase tracking-wider">
                        <XCircle className="w-4 h-4 shrink-0" />
                        <span>Incorrect — Option {currentQ.correctAnswer} is the Right Answer</span>
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase">
                    Live Question Diagnostic
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
                    Official Explanation:
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {currentQ.explanation}
                  </p>
                </div>

                {currentQ.trapAlert && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-rose-200 block mb-0.5 font-bold uppercase tracking-wide text-[10px] font-mono">
                        Common Distractor Trap:
                      </strong>
                      <span>{currentQ.trapAlert}</span>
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
              className="px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--accent)] text-[var(--foreground)] font-bold text-sm transition-colors flex items-center gap-1.5 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={() => clearAnswer(currentQ.id)}
              disabled={!selectedAnswer}
              className="px-3 py-2 text-xs font-semibold text-[var(--muted)] hover:text-rose-500 transition-colors disabled:opacity-30"
            >
              Clear Selection
            </button>

            <button
              onClick={nextQuestion}
              disabled={session.currentIndex === totalQuestions - 1}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors flex items-center gap-1.5 disabled:opacity-40"
            >
              <span>Save & Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Question Palette (4 cols) */}
        <div className={`lg:col-span-4 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 space-y-4 shadow-sm flex flex-col ${
          mobilePaletteOpen ? 'fixed inset-x-4 top-24 bottom-6 z-50 bg-[var(--card)] overflow-y-auto block' : 'hidden lg:flex'
        }`}>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <div>
              <h3 className="font-extrabold text-sm text-[var(--foreground)]">Question Palette</h3>
              <p className="text-[11px] text-[var(--muted)]">{answeredCount} of {totalQuestions} answered</p>
            </div>
            {mobilePaletteOpen && (
              <button onClick={() => setMobilePaletteOpen(false)} className="lg:hidden p-1 text-[var(--muted)]">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Palette Legend */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-[var(--muted)]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span>Unanswered ({unansweredCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-purple-500"></span>
              <span>Flagged ({flaggedCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full border border-slate-400 bg-[var(--accent)]"></span>
              <span>Not Visited</span>
            </div>
          </div>

          {/* Filter by subject */}
          <div>
            <select
              value={paletteFilter}
              onChange={(e) => setPaletteFilter(e.target.value)}
              className="w-full text-xs font-semibold p-2 rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
            >
              <option value="ALL">All Subjects</option>
              {Array.from(new Set(session.questions.map((q) => q.subjectId))).map((sId) => {
                const sName = session.questions.find((q) => q.subjectId === sId)?.subjectName;
                return (
                  <option key={sId} value={sId}>{sName}</option>
                );
              })}
            </select>
          </div>

          {/* Grid of numbers */}
          <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 overflow-y-auto max-h-[380px] p-1">
            {session.questions.map((q, idx) => {
              if (paletteFilter !== 'ALL' && q.subjectId !== paletteFilter) {
                return null;
              }

              const isCurrent = idx === session.currentIndex;
              const isAns = Boolean(session.userAnswers[q.id]);
              const isFlag = session.flaggedIds.includes(q.id);
              const isVis = session.visitedIds.includes(q.id);

              let badgeStyle = 'bg-[var(--accent)] text-[var(--muted)] border-[var(--border)]';
              if (isFlag) {
                badgeStyle = 'bg-purple-600 text-white font-black border-purple-700';
              } else if (isAns) {
                badgeStyle = 'bg-emerald-600 text-white font-black border-emerald-700';
              } else if (isVis) {
                badgeStyle = 'bg-rose-500 text-white font-bold border-rose-600';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    goToQuestion(idx);
                    if (mobilePaletteOpen) setMobilePaletteOpen(false);
                  }}
                  className={`h-9 rounded-lg border text-xs font-bold transition-all relative flex items-center justify-center ${badgeStyle} ${
                    isCurrent ? 'ring-2 ring-emerald-400 scale-105 z-10' : 'hover:opacity-80'
                  }`}
                >
                  <span>{idx + 1}</span>
                  {isFlag && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="space-y-2 text-center">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center mx-auto">
                <HelpCircle className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-black text-[var(--foreground)]">Submit Examination?</h3>
              <p className="text-xs text-[var(--muted)]">
                Are you ready to submit your exam? Once submitted, your answers will be evaluated and your detailed scorecard will be generated.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-[var(--accent)]/50 p-3 rounded-xl border border-[var(--border)] text-center">
              <div>
                <span className="text-xs text-[var(--muted)] font-medium">Answered</span>
                <span className="text-lg font-black text-emerald-600 block">{answeredCount}</span>
              </div>
              <div>
                <span className="text-xs text-[var(--muted)] font-medium">Unanswered</span>
                <span className="text-lg font-black text-rose-500 block">{unansweredCount}</span>
              </div>
              <div>
                <span className="text-xs text-[var(--muted)] font-medium">Flagged</span>
                <span className="text-lg font-black text-purple-600 block">{flaggedCount}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="py-2.5 px-4 rounded-xl border border-[var(--border)] font-bold text-sm text-[var(--foreground)] hover:bg-[var(--accent)]"
              >
                Return to Exam
              </button>
              <button
                onClick={handleConfirmSubmit}
                className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-sm text-white shadow-sm"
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
