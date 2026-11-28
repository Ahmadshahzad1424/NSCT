'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Clock, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight,
  Layers,
  Zap
} from 'lucide-react';
import { SUBJECT_METAS, generateMockExam } from '@/lib/data-loader';
import { useExamStore } from '@/lib/store/useExamStore';

export default function MockTestSetupPage() {
  const router = useRouter();
  const [selectedMode, setSelectedMode] = useState<'OFFICIAL_100' | 'ENDURANCE_120'>('OFFICIAL_100');
  const [isStarting, setIsStarting] = useState(false);
  const startExam = useExamStore((state) => state.startExam);
  const currentSession = useExamStore((state) => state.currentSession);

  const is120 = selectedMode === 'ENDURANCE_120';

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
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          <span>Computer-Based Test (CBT) Simulator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0b132b]">
          HEC / VU Official Format Mock Exam
        </h1>
        <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
          Authentic examination conditions. Full 120-minute timer, question navigation palette, instant explanation reveals, and exact weighted subject quotas.
        </p>
      </div>

      {/* Active Session Recovery Banner */}
      {currentSession && !currentSession.isSubmitted && currentSession.timeRemainingSeconds > 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold shrink-0">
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
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors"
          >
            Resume Live Exam
          </button>
        </div>
      )}

      {/* Mode Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 100 MCQs Mode */}
        <button
          type="button"
          onClick={() => setSelectedMode('OFFICIAL_100')}
          className={`p-6 rounded-2xl border text-left transition-all duration-200 ${
            !is120
              ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-600/20 shadow-sm'
              : 'border-slate-200 bg-white hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-base text-[#0b132b]">Official Format</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
              !is120 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
            }`}>
              Standard
            </span>
          </div>
          <div className={`text-2xl font-black mb-1 ${!is120 ? 'text-emerald-700' : 'text-slate-800'}`}>
            100 MCQs • 120 Mins
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            The exact format administered by Virtual University. 1 mark per question (100 marks total) with official subject quotas.
          </p>
        </button>

        {/* 120 MCQs Mode */}
        <button
          type="button"
          onClick={() => setSelectedMode('ENDURANCE_120')}
          className={`p-6 rounded-2xl border text-left transition-all duration-200 ${
            is120
              ? 'border-emerald-600 bg-emerald-50/50 ring-2 ring-emerald-600/20 shadow-sm'
              : 'border-slate-200 bg-white hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-base text-[#0b132b]">High-Speed Endurance</span>
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
            </div>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
              is120 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
            }`}>
              Paced
            </span>
          </div>
          <div className={`text-2xl font-black mb-1 ${is120 ? 'text-emerald-700' : 'text-slate-800'}`}>
            120 MCQs • 120 Mins
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Paces you at exactly 1 minute per question across all 10 weighted domains. Ideal for building exam speed and stamina.
          </p>
        </button>
      </div>

      {/* Dynamic Weight & Quota Breakdown */}
      <div className="craft-card-static p-6 sm:p-7 rounded-2xl border border-slate-200 bg-white space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-700" />
            <h3 className="font-black text-sm text-[#0b132b]">
              {is120 
                ? 'High-Speed Endurance 120-Question Quota' 
                : 'Official 100-Question Weight Quota'}
            </h3>
          </div>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/60">
            {is120 ? '120 Questions Total' : '100 Questions Total'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {SUBJECT_METAS.map((m) => {
            const count = is120 ? Math.round((m.weight / 100) * 120) : Math.round(m.weight);
            return (
              <div 
                key={m.id} 
                className={`p-3 rounded-xl border space-y-1 transition-all duration-200 ${
                  is120 ? 'bg-emerald-50/40 border-emerald-200/80 shadow-2xs' : 'bg-slate-50 border-slate-100'
                }`}
              >
                <div className="text-xs font-semibold text-slate-700 truncate" title={m.name}>
                  {m.number}. {m.name}
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-black text-[#0b132b]">
                    {count} Qs
                  </span>
                  <span className="text-xs font-bold text-emerald-700">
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
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 disabled:opacity-50"
        >
          <span>
            {is120 ? 'Launch 120-Q Endurance Exam' : 'Launch 100-Q CBT Exam'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-xs text-slate-500 mt-2 font-medium">
          Timer starts immediately upon launch • 120 Minutes • Fullscreen recommended
        </p>
      </div>
    </div>
  );
}
