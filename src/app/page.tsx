'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Clock, 
  ArrowRight, 
  BookOpen, 
  CheckCircle2, 
  AlertTriangle,
  FileText
} from 'lucide-react';
import { SUBJECT_METAS } from '@/lib/data-loader';

export default function HomePage() {
  return (
    <div className="space-y-24 py-12 sm:py-16">
      
      {/* 1. Hero Section (Intentional, Calm, High-Impact) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
          HEC & Virtual University National Skill Competency Test
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
          Pass the NSCT with real exam simulation.
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          2,144 verified MCQs across all 10 official computing domains. Practice with the authentic 100-question CBT timer, instant explanation reveals, and common trap alerts.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/mock-test"
            className="w-full sm:w-auto px-6 py-3 rounded-lg text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-xs flex items-center justify-center gap-2"
          >
            <span>Start 100-Q CBT Exam</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/practice"
            className="w-full sm:w-auto px-6 py-3 rounded-lg text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition-colors"
          >
            Browse 10 Subjects
          </Link>
        </div>

        {/* Real Cohort Grounding Fact */}
        <p className="text-xs text-slate-500 font-medium pt-2">
          Grounded in the 2026 test reality: 33,038 candidates tested • 46.28 national average • 50% passing threshold.
        </p>
      </section>

      {/* 2. Three Focused Pillars (How It Works) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="craft-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-slate-900">
              1:1 CBT Exam Simulator
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Experience the authentic 120-minute Virtual University interface with 100 weighted questions, real-time palette, and instant diagnostic feedback.
            </p>
          </div>

          <div className="craft-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-slate-900">
              Common Distractor Traps
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every question breaks down why the tricky distractor choices fail, targeting the specific misconceptions that caused the 61.4% failure rate in 2026.
            </p>
          </div>

          <div className="craft-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-800 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-slate-900">
              Auto Mistake Notebook
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Any question you miss during practice or full mock exams is automatically preserved in your notebook until you re-test and master it.
            </p>
          </div>
        </div>
      </section>

      {/* 3. The 10 Official Subjects Grid */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Official HEC Curriculum Subjects
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              The 10 tested computing domains and their exact examination weights.
            </p>
          </div>
          <Link
            href="/practice"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
          >
            <span>View All Topics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SUBJECT_METAS.map((m) => (
            <Link
              key={m.id}
              href={`/practice/${m.id}`}
              className="craft-card p-5 block group hover:border-emerald-600 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500">
                  Domain {m.number}
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {m.weight}% of exam
                </span>
              </div>
              <h3 className="font-bold text-base text-slate-900 group-hover:text-emerald-800 transition-colors">
                {m.name}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {m.questionsCount} MCQs • {m.official_topics_count} subtopics • Practice →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Simple Call to Action */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-8 sm:p-12 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Ready to test your readiness?
          </h2>
          <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Take a full 100-question practice exam under timed conditions. Free, instant scorecard, and zero login required.
          </p>
          <div className="pt-2">
            <Link
              href="/mock-test"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-xs"
            >
              <span>Launch CBT Simulator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
