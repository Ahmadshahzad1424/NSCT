'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight,
  Info,
  Layers,
  Sparkles
} from 'lucide-react';
import { SUBJECT_METAS, generateMockExam } from '@/lib/data-loader';
import { useExamStore } from '@/lib/store/useExamStore';

export default function MockTestSetupPage() {
  const router = useRouter();
  const [selectedMode, setSelectedMode] = useState<'OFFICIAL_100' | 'ENDURANCE_120'>('OFFICIAL_100');
  const [isStarting, setIsStarting] = useState(false);
  const startExam = useExamStore((state) => state.startExam);
  const currentSession = useExamStore((state) => state.currentSession);

  const handleStart = () => {
    setIsStarting(true);
    const questions = generateMockExam(selectedMode);
    startExam(selectedMode, questions);
    router.push('/mock-test/live');
  };

  const handleResume = () => {
    router.push('/mock-test/live');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="text-center space-y-3 pb-8 border-b border-slate-800/80">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Computer-Based Test (CBT) Simulator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[var(--foreground)]">
          HEC / VU Official Format Mock Exam
        </h1>
        <p className="text-sm text-[var(--muted)] max-w-xl mx-auto">
          Experience the authentic examination conditions. Time countdown, question navigation palette, and exact weighted subject quotas.
        </p>
      </div>

      {/* Active Session Recovery Banner */}
      {currentSession && !currentSession.isSubmitted && currentSession.timeRemainingSeconds > 0 && (
        <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-200 dark:bg-amber-900 text-amber-800 dark:text-amber-200 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-amber-900 dark:text-amber-200">Unfinished Exam Session in Progress</h4>
              <p className="text-xs text-amber-700 dark:text-amber-400">
                You have an active session with {Math.floor(currentSession.timeRemainingSeconds / 60)} minutes remaining.
              </p>
            </div>
          </div>
          <button
            onClick={handleResume}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-sm transition-all"
          >
            Resume Live Exam
          </button>
        </div>
      )}

      {/* Mode Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setSelectedMode('OFFICIAL_100')}
          className={`p-6 rounded-2xl border text-left transition-all ${
            selectedMode === 'OFFICIAL_100'
              ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20 ring-2 ring-emerald-500/20'
              : 'border-[var(--border)] bg-[var(--card)] hover:border-slate-400'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-base text-[var(--foreground)]">Official 2026 Format</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">
              RECOMMENDED
            </span>
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mb-1">
            100 MCQs • 120 Mins
          </div>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            The exact format administered by Virtual University in April 2026. 1 mark per question (100 marks total).
          </p>
        </button>

        <button
          type="button"
          onClick={() => setSelectedMode('ENDURANCE_120')}
          className={`p-6 rounded-2xl border text-left transition-all ${
            selectedMode === 'ENDURANCE_120'
              ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/20 ring-2 ring-emerald-500/20'
              : 'border-[var(--border)] bg-[var(--card)] hover:border-slate-400'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-base text-[var(--foreground)]">High-Speed Endurance</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[var(--accent)] text-[var(--foreground)]">
              INTENSIVE
            </span>
          </div>
          <div className="text-2xl font-black text-slate-700 dark:text-slate-300 mb-1">
            120 MCQs • 120 Mins
          </div>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            Paces you at exactly 1 minute per question across all 10 weighted domains. Ideal for building exam speed.
          </p>
        </button>
      </div>

      {/* Subject Distribution Table */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4">
        <h3 className="font-extrabold text-base flex items-center gap-2">
          <Layers className="w-4 h-4 text-emerald-600" />
          <span>Subject Distribution in this Mock</span>
        </h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {SUBJECT_METAS.map((m) => {
            const count = selectedMode === 'OFFICIAL_100' ? Math.round(m.weight) : Math.round((m.weight * 120) / 100);
            return (
              <div key={m.id} className="p-3 rounded-xl border border-[var(--border)] bg-[var(--accent)]/30">
                <span className="text-[11px] text-[var(--muted)] font-bold block truncate">{m.name}</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-lg font-black text-[var(--foreground)]">{count} Qs</span>
                  <span className="text-xs text-[var(--muted)] font-medium">{m.weight}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Examination Rules & Instructions */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-3">
        <h3 className="font-extrabold text-base flex items-center gap-2">
          <Info className="w-4 h-4 text-emerald-600" />
          <span>Important Examination Rules (VU Testing Guidelines)</span>
        </h3>
        <ul className="text-xs text-[var(--muted)] space-y-2 list-disc pl-5 leading-relaxed">
          <li><strong>Continuous Countdown:</strong> The 120-minute timer runs continuously. Do not close or minimize your exam tab.</li>
          <li><strong>Question Palette:</strong> You can jump to any question at any time using the right-hand Question Palette.</li>
          <li><strong>Mark for Review:</strong> If you are unsure of an answer, select an option and click "Mark for Review" to flag it for final checks.</li>
          <li><strong>Negative Marking:</strong> No negative marking was officially implemented in the 2026 exam; attempting every question is recommended.</li>
          <li><strong>Auto-Save:</strong> Your answers are saved locally in real-time. Accidental page refreshes will immediately resume your progress.</li>
        </ul>
      </div>

      {/* Start Button */}
      <div className="pt-2 text-center">
        <button
          onClick={handleStart}
          disabled={isStarting}
          className="w-full sm:w-auto px-10 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-lg shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
        >
          <Clock className="w-5 h-5" />
          <span>{isStarting ? 'Generating Exam...' : `Start ${selectedMode === 'OFFICIAL_100' ? '100-Question' : '120-Question'} Mock Exam`}</span>
          <ArrowRight className="w-5 h-5 ml-1" />
        </button>
        <p className="text-xs text-[var(--muted)] mt-3">Timer starts immediately when you click start.</p>
      </div>
    </div>
  );
}
