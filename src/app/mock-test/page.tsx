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
  Terminal,
  Play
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
      {/* Title & Eyebrow */}
      <div className="text-center space-y-3 pb-8 border-b border-white/[0.08]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Computer-Based Test (CBT) Simulator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
          HEC / VU Official Format Mock Exam
        </h1>
        <p className="text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
          Authentic examination conditions matching the Virtual University CBT testing system. 
          Real-time countdown timer, question navigation palette, instant diagnostic reveals, and weighted domain quotas.
        </p>
      </div>

      {/* Active Session Recovery Banner */}
      {currentSession && !currentSession.isSubmitted && currentSession.timeRemainingSeconds > 0 && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-zinc-100">Active Exam Session Detected</h4>
              <p className="text-xs text-zinc-400 font-mono mt-0.5">
                Session in progress with {Math.floor(currentSession.timeRemainingSeconds / 60)} minutes remaining.
              </p>
            </div>
          </div>
          <button
            onClick={handleResume}
            className="w-full sm:w-auto px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs tracking-wide transition-all shadow-sm"
          >
            Resume Live Session
          </button>
        </div>
      )}

      {/* Mode Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setSelectedMode('OFFICIAL_100')}
          className={`p-6 rounded-xl border text-left transition-all ${
            selectedMode === 'OFFICIAL_100'
              ? 'border-emerald-500/60 bg-zinc-900/90 ring-1 ring-emerald-500/40 shadow-sm'
              : 'border-white/[0.08] bg-[#111114] hover:border-zinc-700'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold text-sm text-zinc-100">Official Format</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              STANDARD
            </span>
          </div>
          <div className="text-2xl font-semibold font-mono tracking-tight text-zinc-100 mb-1">
            100 MCQs • 120 Mins
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            The exact format administered by Virtual University in April 2026. 1 mark per question (100 marks total) matching national quotas.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setSelectedMode('ENDURANCE_120')}
          className={`p-6 rounded-xl border text-left transition-all ${
            selectedMode === 'ENDURANCE_120'
              ? 'border-emerald-500/60 bg-zinc-900/90 ring-1 ring-emerald-500/40 shadow-sm'
              : 'border-white/[0.08] bg-[#111114] hover:border-zinc-700'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold text-sm text-zinc-100">High-Speed Endurance</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
              INTENSIVE
            </span>
          </div>
          <div className="text-2xl font-semibold font-mono tracking-tight text-zinc-100 mb-1">
            120 MCQs • 120 Mins
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Paces you at exactly 1 minute per question across all 10 weighted domains. Ideal for building high-speed exam stamina.
          </p>
        </button>
      </div>

      {/* Subject Distribution Breakdown */}
      <div className="saas-card rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-zinc-400" />
            <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-zinc-200">
              Official Weight Quota Distribution (100 Questions)
            </h3>
          </div>
          <span className="text-xs font-mono text-zinc-500">10 Domains</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {SUBJECT_METAS.map((m) => {
            const count = Math.round(m.weight);
            return (
              <div 
                key={m.id} 
                className="p-3 rounded-lg border border-white/[0.06] bg-zinc-900/50 space-y-1.5"
              >
                <div className="text-[11px] font-medium text-zinc-300 truncate" title={m.name}>
                  {m.number}. {m.name}
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold font-mono tabular-nums text-zinc-100">
                    {count} Qs
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    {m.weight}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Test Engine Features / Guarantees */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-zinc-400">
        <div className="p-4 rounded-xl border border-white/[0.06] bg-zinc-900/30 space-y-1">
          <div className="font-semibold text-zinc-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Instant Reveal & Post-Review</span>
          </div>
          <p className="text-zinc-500 leading-relaxed">
            Toggle instant diagnostic reveal during the test, plus complete review of all 100 questions upon submission.
          </p>
        </div>

        <div className="p-4 rounded-xl border border-white/[0.06] bg-zinc-900/30 space-y-1">
          <div className="font-semibold text-zinc-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Common Trap Alerts</span>
          </div>
          <p className="text-zinc-500 leading-relaxed">
            Every question features distractor misconception breakdown highlighting exact trap choices from the HEC syllabus.
          </p>
        </div>

        <div className="p-4 rounded-xl border border-white/[0.06] bg-zinc-900/30 space-y-1">
          <div className="font-semibold text-zinc-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Error Bank Auto-Sync</span>
          </div>
          <p className="text-zinc-500 leading-relaxed">
            Missed questions are automatically logged to your persistent Mistake Notebook for targeted remediation.
          </p>
        </div>
      </div>

      {/* Launch Action */}
      <div className="pt-2 text-center">
        <button
          onClick={handleStart}
          disabled={isStarting}
          className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-sm transition-all shadow-sm disabled:opacity-50"
        >
          <Play className="w-4 h-4 fill-zinc-950" />
          <span>Launch Official CBT Exam</span>
        </button>
        <p className="text-[11px] font-mono text-zinc-500 mt-2">
          Timer starts immediately upon launch • Fullscreen recommended
        </p>
      </div>
    </div>
  );
}
