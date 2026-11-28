'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight,
  Layers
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Title */}
      <div className="text-center space-y-3 pb-8 border-b border-slate-200">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Computer-Based Test (CBT) Simulator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          HEC / VU Official Format Mock Exam
        </h1>
        <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
          Authentic examination conditions. Full 120-minute timer, question navigation palette, instant explanation reveals, and exact weighted subject quotas.
        </p>
      </div>

      {/* Active Session Recovery Banner */}
      {currentSession && !currentSession.isSubmitted && currentSession.timeRemainingSeconds > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center font-bold shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-amber-900">Active Exam Session Found</h4>
              <p className="text-xs text-amber-800 mt-0.5">
                You have an unfinished session with {Math.floor(currentSession.timeRemainingSeconds / 60)} minutes remaining.
              </p>
            </div>
          </div>
          <button
            onClick={handleResume}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors"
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
          className={`p-6 rounded-xl border text-left transition-colors ${
            selectedMode === 'OFFICIAL_100'
              ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-500'
              : 'border-slate-200 bg-white hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-base text-slate-900">Official Format</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
              Standard
            </span>
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 mb-1">
            100 MCQs • 120 Mins
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            The exact format administered by Virtual University. 1 mark per question (100 marks total) with official subject quotas.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setSelectedMode('ENDURANCE_120')}
          className={`p-6 rounded-xl border text-left transition-colors ${
            selectedMode === 'ENDURANCE_120'
              ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-500'
              : 'border-slate-200 bg-white hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-base text-slate-900">High-Speed Endurance</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
              Paced
            </span>
          </div>
          <div className="text-2xl font-extrabold text-slate-800 mb-1">
            120 MCQs • 120 Mins
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Paces you at exactly 1 minute per question across all 10 weighted domains. Ideal for building exam speed and stamina.
          </p>
        </button>
      </div>

      {/* Official Weight Breakdown */}
      <div className="craft-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-700" />
            <h3 className="font-bold text-sm text-slate-900">
              Official 100-Question Weight Quota
            </h3>
          </div>
          <span className="text-xs text-slate-500">10 Domains</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {SUBJECT_METAS.map((m) => {
            const count = Math.round(m.weight);
            return (
              <div 
                key={m.id} 
                className="p-3 rounded-lg bg-slate-50 border border-slate-100 space-y-1"
              >
                <div className="text-xs font-medium text-slate-700 truncate" title={m.name}>
                  {m.number}. {m.name}
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    {count} Qs
                  </span>
                  <span className="text-xs text-slate-500">
                    {m.weight}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Launch Action */}
      <div className="text-center pt-2">
        <button
          onClick={handleStart}
          disabled={isStarting}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition-colors shadow-xs disabled:opacity-50"
        >
          <span>Launch 100-Q CBT Exam</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-xs text-slate-500 mt-2">
          Timer starts immediately upon launch • Fullscreen recommended
        </p>
      </div>
    </div>
  );
}
