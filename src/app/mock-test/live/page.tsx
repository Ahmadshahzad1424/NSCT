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
  HelpCircle,
  Eye,
  Check
} from 'lucide-react';
import { useExamStore } from '@/lib/store/useExamStore';
import { useProgressStore } from '@/lib/store/useProgressStore';
import { formatFullTime } from '@/lib/utils';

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
          <Clock className="w-7 h-7 text-zinc-400 animate-spin mx-auto" />
          <p className="text-xs font-mono text-zinc-500">Initializing CBT examination session...</p>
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
    <div className="min-h-screen flex flex-col bg-[#09090b] text-zinc-100">
      {/* Top VU Exam Cockpit Bar */}
      <div className="sticky top-16 z-40 w-full border-b border-white/[0.08] bg-[#09090b]/95 backdrop-blur-md px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Test Metadata */}
          <div className="flex items-center gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                {session.mode === 'OFFICIAL_100' ? 'Official 100-Q CBT' : '120-Q Endurance Drill'}
              </span>
              <span className="text-sm font-semibold text-zinc-100 truncate max-w-[200px] sm:max-w-xs block">
                {currentQ?.subjectName}
              </span>
            </div>
          </div>

          {/* Center: Monospace Countdown Timer */}
          <div className={`px-3 py-1 rounded-md border flex items-center gap-2 font-mono tabular-nums text-sm font-medium ${
            isCriticalTime
              ? 'bg-rose-500/10 text-rose-300 border-rose-500/30 animate-pulse'
              : isLowTime
              ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
              : 'bg-zinc-900 text-zinc-200 border-zinc-800'
          }`}>
            <Clock className="w-3.5 h-3.5 text-zinc-400" />
            <span>{formatFullTime(session.timeRemainingSeconds)}</span>
          </div>

          {/* Right: Instant Reveal Toggle & Submit Button */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setInstantFeedback(!instantFeedback)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-mono border transition-all flex items-center gap-1.5 ${
                instantFeedback
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-500'
              }`}
              title="Instant Reveal: Show correct answer and explanation immediately upon selection"
            >
              <Zap className={`w-3 h-3 ${instantFeedback ? 'text-emerald-400' : 'text-zinc-500'}`} />
              <span className="hidden sm:inline">Instant Reveal:</span>
              <span className="font-semibold">{instantFeedback ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => setMobilePaletteOpen(!mobilePaletteOpen)}
              className="lg:hidden p-1.5 rounded-md border border-zinc-800 text-zinc-400 hover:text-zinc-200"
              aria-label="Toggle Palette"
            >
              <Menu className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowSubmitModal(true)}
              className="px-3.5 py-1.5 rounded-md bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Send className="w-3 h-3" />
              <span>Submit Exam</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Examination Canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Active Question (8 cols) */}
        <div className="lg:col-span-8 space-y-6 flex flex-col justify-between">
          <div className="saas-card rounded-xl p-6 sm:p-7 space-y-5">
            
            {/* Question Top Bar */}
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[11px] font-mono font-medium bg-zinc-900 text-zinc-300 border border-zinc-800">
                  Question {session.currentIndex + 1} of {totalQuestions}
                </span>
                <span className="text-[11px] font-mono text-zinc-500 px-2 py-0.5 rounded bg-zinc-900/50">
                  {currentQ?.type || 'Conceptual'}
                </span>
              </div>

              <button
                onClick={() => toggleFlag(currentQ.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                  isFlagged
                    ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent'
                }`}
              >
                <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-400 text-amber-400' : ''}`} />
                <span>{isFlagged ? 'Flagged' : 'Flag for Review'}</span>
              </button>
            </div>

            {/* Subtopic */}
            <div className="text-[11px] font-mono text-zinc-400">
              Topic: <span className="text-zinc-300 font-sans font-medium">{currentQ?.subtopic}</span>
            </div>

            {/* Question Prompt */}
            <div className="text-base sm:text-lg font-medium text-zinc-100 leading-relaxed">
              {currentQ?.question}
            </div>

            {/* Options List */}
            <div className="space-y-2.5 pt-1">
              {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
                const optText = currentQ?.options[optKey];
                const isSelected = selectedAnswer === optKey;
                const isCorrect = currentQ?.correctAnswer === optKey;

                let btnStyle = 'border-white/[0.08] bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/80 text-zinc-200';
                let indicatorStyle = 'bg-zinc-800 text-zinc-400 border border-zinc-700';

                if (instantFeedback && selectedAnswer) {
                  if (isCorrect) {
                    btnStyle = 'border-emerald-500/80 bg-emerald-500/10 text-emerald-100 ring-1 ring-emerald-500/40 shadow-sm';
                    indicatorStyle = 'bg-emerald-500 text-zinc-950 font-bold';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'border-rose-500/80 bg-rose-500/10 text-rose-100 ring-1 ring-rose-500/40 shadow-sm';
                    indicatorStyle = 'bg-rose-500 text-white font-bold';
                  } else {
                    btnStyle = 'opacity-40 border-white/[0.04] bg-zinc-950/40 text-zinc-500';
                    indicatorStyle = 'bg-zinc-900 text-zinc-600 border border-zinc-800';
                  }
                } else if (isSelected) {
                  btnStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-200 ring-1 ring-emerald-500/40';
                  indicatorStyle = 'bg-emerald-500 text-zinc-950 font-bold';
                }

                return (
                  <button
                    key={optKey}
                    type="button"
                    onClick={() => selectAnswer(currentQ.id, optKey)}
                    className={`w-full p-3.5 rounded-lg border text-left transition-all flex items-start gap-3 ${btnStyle}`}
                  >
                    <div className={`w-5 h-5 rounded flex items-center justify-center text-xs font-mono shrink-0 transition-colors ${indicatorStyle}`}>
                      {optKey}
                    </div>
                    <span className="text-sm font-normal leading-relaxed flex-1">
                      {optText}
                    </span>
                    {instantFeedback && selectedAnswer && isCorrect && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shrink-0">
                        ✓ Correct Answer
                      </span>
                    )}
                    {instantFeedback && selectedAnswer && isSelected && !isCorrect && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-rose-500/15 text-rose-400 border border-rose-500/30 shrink-0">
                        ✗ Your Choice
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Answer Reveal & Trap Deconstruction Box */}
            {instantFeedback && selectedAnswer && (
              <div className="mt-4 p-4 rounded-lg border border-white/[0.08] bg-zinc-950/80 space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                  <div className="flex items-center gap-2">
                    {selectedAnswer === currentQ.correctAnswer ? (
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Correct (+1 Mark)</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-rose-400 font-mono">
                        <XCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Incorrect • Option {currentQ.correctAnswer} is correct</span>
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    Diagnostic Reveal
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block">
                    Explanation
                  </span>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                    {currentQ.explanation}
                  </p>
                </div>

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

          {/* Bottom Navigation Buttons */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              onClick={prevQuestion}
              disabled={session.currentIndex === 0}
              className="px-3.5 py-2 rounded-lg border border-white/[0.08] bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium text-xs transition-colors flex items-center gap-1.5 disabled:opacity-30"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <button
              onClick={() => clearAnswer(currentQ.id)}
              disabled={!selectedAnswer}
              className="px-3 py-1.5 text-xs font-mono text-zinc-500 hover:text-rose-400 transition-colors disabled:opacity-20"
            >
              Clear Choice
            </button>

            <button
              onClick={nextQuestion}
              disabled={session.currentIndex === totalQuestions - 1}
              className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-medium text-xs transition-colors flex items-center gap-1.5 disabled:opacity-30"
            >
              <span>Save & Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right Column: Question Navigation Palette (4 cols) */}
        <div className={`lg:col-span-4 saas-card rounded-xl p-5 space-y-4 flex flex-col ${
          mobilePaletteOpen ? 'fixed inset-x-4 top-24 bottom-6 z-50 bg-[#09090b] overflow-y-auto block' : 'hidden lg:flex'
        }`}>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <div>
              <h3 className="font-semibold text-xs font-mono uppercase tracking-wider text-zinc-200">
                Question Palette
              </h3>
              <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                {answeredCount} of {totalQuestions} answered ({unansweredCount} remaining)
              </p>
            </div>
            {mobilePaletteOpen && (
              <button onClick={() => setMobilePaletteOpen(false)} className="lg:hidden p-1 text-zinc-400">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Palette Legend */}
          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-zinc-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500"></span>
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-zinc-800 border border-zinc-700"></span>
              <span>Unanswered ({unansweredCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500"></span>
              <span>Flagged ({flaggedCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm ring-1 ring-zinc-500 bg-zinc-900"></span>
              <span>Current</span>
            </div>
          </div>

          {/* Filter by subject */}
          <div>
            <select
              value={paletteFilter}
              onChange={(e) => setPaletteFilter(e.target.value)}
              className="w-full text-xs font-mono p-2 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 focus:outline-none focus:border-zinc-700"
            >
              <option value="ALL">All Subjects (100 Qs)</option>
              {Array.from(new Set(session.questions.map((q) => q.subjectId))).map((sId) => {
                const sName = session.questions.find((q) => q.subjectId === sId)?.subjectName;
                return (
                  <option key={sId} value={sId}>{sName}</option>
                );
              })}
            </select>
          </div>

          {/* Grid of question buttons */}
          <div className="grid grid-cols-5 sm:grid-cols-6 gap-1.5 overflow-y-auto max-h-[380px] p-0.5">
            {session.questions.map((q, idx) => {
              if (paletteFilter !== 'ALL' && q.subjectId !== paletteFilter) {
                return null;
              }

              const isCurrent = idx === session.currentIndex;
              const isAns = Boolean(session.userAnswers[q.id]);
              const isFlag = session.flaggedIds.includes(q.id);

              let badgeStyle = 'bg-zinc-900/80 text-zinc-400 border-white/[0.06] hover:bg-zinc-800 hover:text-zinc-200';
              if (isFlag) {
                badgeStyle = 'bg-amber-500/20 text-amber-300 border-amber-500/40';
              } else if (isAns) {
                badgeStyle = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-medium';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    goToQuestion(idx);
                    if (mobilePaletteOpen) setMobilePaletteOpen(false);
                  }}
                  className={`h-8 rounded border text-xs font-mono transition-all relative flex items-center justify-center ${badgeStyle} ${
                    isCurrent ? 'ring-1 ring-zinc-200 text-white font-bold bg-zinc-800' : ''
                  }`}
                >
                  <span>{idx + 1}</span>
                  {isFlag && (
                    <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="saas-card border border-white/[0.12] rounded-xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="space-y-2 text-center">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center justify-center mx-auto">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-100">Submit Examination?</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Evaluates all 100 questions against official answer keys and generates your comprehensive diagnostic scorecard.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-zinc-900/60 p-3 rounded-lg border border-white/[0.06] text-center font-mono">
              <div>
                <span className="text-[10px] uppercase text-zinc-500 block">Answered</span>
                <span className="text-base font-semibold text-emerald-400">{answeredCount}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-zinc-500 block">Unanswered</span>
                <span className="text-base font-semibold text-rose-400">{unansweredCount}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-zinc-500 block">Flagged</span>
                <span className="text-base font-semibold text-amber-400">{flaggedCount}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="py-2.5 px-4 rounded-lg border border-white/[0.08] font-medium text-xs text-zinc-300 hover:bg-zinc-800 transition-colors"
              >
                Return to Exam
              </button>
              <button
                onClick={handleConfirmSubmit}
                className="py-2.5 px-4 rounded-lg bg-white hover:bg-zinc-200 font-medium text-xs text-zinc-950 transition-colors shadow-sm"
              >
                Confirm Submission
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
