'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Clock, 
  ArrowRight, 
  BookOpen, 
  CheckCircle2, 
  AlertTriangle,
  FileText,
  Brain,
  Code2,
  Binary,
  Database,
  GitBranch,
  Globe,
  Network,
  Sparkles,
  Cpu,
  ShieldCheck,
  Check,
  Flag,
  Flame,
  Award
} from 'lucide-react';
import { SUBJECT_METAS } from '@/lib/data-loader';

// Domain Icon Resolver
function DomainIcon({ iconName, className = "w-5 h-5" }: { iconName: string; className?: string }) {
  switch (iconName) {
    case 'Brain': return <Brain className={className} />;
    case 'Code': return <Code2 className={className} />;
    case 'Binary': return <Binary className={className} />;
    case 'Database': return <Database className={className} />;
    case 'GitBranch': return <GitBranch className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'Network': return <Network className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    default: return <BookOpen className={className} />;
  }
}

export default function HomePage() {
  return (
    <div className="space-y-24 sm:space-y-32 py-10 sm:py-16">
      
      {/* 1. Hero Section (Two-Column on Desktop: Headline + Live Exam Screen) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headline, Value Proposition, Action Triggers */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/80">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              <span>HEC & Virtual University National Skill Competency Test</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#0b132b] leading-[1.08]">
              Pass the NSCT.<br />
              <span className="text-emerald-700">Land the PSEB Job.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              2,144 syllabus-verified MCQs across all 10 computing domains. Practice with the authentic 100-question CBT timer, real-time question palette, and official Common Distractor Trap reveals.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/mock-test"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Start 100-Q CBT Exam</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/practice"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-slate-500" />
                <span>Browse 10 Domains</span>
              </Link>
            </div>

            {/* National Benchmark Reality Bar */}
            <div className="pt-2 flex items-center gap-3 text-xs text-slate-500 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
              <span>33,038 Candidates Tested</span>
              <span className="text-slate-300">•</span>
              <span>46.28 National Average</span>
              <span className="text-slate-300">•</span>
              <span className="text-emerald-700 font-semibold">50% Passing Mark</span>
            </div>
          </div>

          {/* Right Column: Live-Looking Exam Screen Mockup */}
          <div className="lg:col-span-5">
            <div className="craft-card-static rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-lg shadow-slate-200/50">
              
              {/* CBT Mock Header */}
              <div className="bg-[#0b132b] text-white px-4 py-3 flex items-center justify-between border-b border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                  </div>
                  <span className="font-semibold text-slate-200 pl-1 text-[11px] sm:text-xs">
                    HEC / VU CBT SIMULATOR
                  </span>
                </div>

                {/* Live Timer Pill */}
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/90 text-emerald-400 font-mono font-bold text-xs border border-slate-700">
                  <Clock className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>01:59:48</span>
                </div>
              </div>

              {/* Exam Content Body */}
              <div className="p-5 space-y-4 text-left">
                
                {/* Meta Strip */}
                <div className="flex items-center justify-between text-xs pb-1 border-b border-slate-100">
                  <span className="font-bold text-slate-700">Question 1 of 100</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-semibold text-[11px] border border-emerald-200/60">
                    Instant Reveal: ON
                  </span>
                </div>

                {/* Subtopic */}
                <p className="text-[11px] text-slate-500 font-medium">
                  Domain 01: Problem Solving & Analytical Skills • Computational Thinking
                </p>

                {/* Question */}
                <p className="font-bold text-sm text-[#0b132b] leading-snug">
                  Which of the following is NOT typically considered a core pillar of Computational Thinking?
                </p>

                {/* Options */}
                <div className="space-y-2">
                  <div className="p-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-600 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-600 font-bold text-[11px] flex items-center justify-center">A</span>
                      <span>Algorithm Design</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-600 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-600 font-bold text-[11px] flex items-center justify-center">B</span>
                      <span>Decomposition</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-600 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-600 font-bold text-[11px] flex items-center justify-center">C</span>
                      <span>Pattern Recognition</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg border-2 border-emerald-600 bg-emerald-50/50 text-xs text-slate-900 font-semibold flex items-center justify-between shadow-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-emerald-700 text-white font-bold text-[11px] flex items-center justify-center">D</span>
                      <span>Syntax Memorization</span>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      <span>Correct Answer</span>
                    </span>
                  </div>
                </div>

                {/* Common Distractor Trap Card */}
                <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200/70 text-[11px] text-amber-900 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-amber-800 text-[11px]">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    <span>COMMON DISTRACTOR TRAP</span>
                  </div>
                  <p className="text-amber-800/90 leading-tight">
                    Syntax memorization is language-specific; computational thinking focuses on logical decomposition and algorithmic problem solving.
                  </p>
                </div>

                {/* Mini Palette Strip */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">Exam Palette (100 Qs):</span>
                  <div className="flex items-center gap-1">
                    <span className="w-5 h-5 rounded bg-emerald-600 text-white font-bold text-[10px] flex items-center justify-center">1</span>
                    <span className="w-5 h-5 rounded bg-amber-500 text-white font-bold text-[10px] flex items-center justify-center">2</span>
                    <span className="w-5 h-5 rounded border border-emerald-700 text-emerald-800 font-bold text-[10px] flex items-center justify-center">3</span>
                    <span className="w-5 h-5 rounded bg-slate-100 text-slate-400 font-medium text-[10px] flex items-center justify-center">4</span>
                    <span className="w-5 h-5 rounded bg-slate-100 text-slate-400 font-medium text-[10px] flex items-center justify-center">5</span>
                    <span className="text-[10px] text-slate-400 px-1 font-semibold">... 100</span>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2. Three Focused Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="craft-card p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#0b132b]">
              1:1 CBT Exam Simulator
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Experience the authentic 120-minute Virtual University test format with 100 weighted questions, real-time palette, and instant diagnostic feedback.
            </p>
          </div>

          <div className="craft-card p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#0b132b]">
              Common Distractor Traps
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every question breaks down why the tricky distractor choices fail, targeting the specific misconceptions that caused the 61.4% failure rate in 2026.
            </p>
          </div>

          <div className="craft-card p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-800 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#0b132b]">
              Auto Mistake Notebook
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Any question you miss during practice or full mock exams is automatically preserved in your notebook until you re-test and master it.
            </p>
          </div>
        </div>
      </section>

      {/* 3. The 10 Official Subjects Grid with Weight Bars & Real Hierarchy */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0b132b] tracking-tight">
              Official HEC Curriculum Subjects
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              All 10 tested computing domains, their official weights, and exact question quotas.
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUBJECT_METAS.map((m) => (
            <Link
              key={m.id}
              href={`/practice/${m.id}`}
              className="craft-card p-6 block group hover:border-emerald-600 transition-all duration-200 hover:-translate-y-0.5 space-y-4"
            >
              {/* Header: Domain Number + Weight Badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">
                  Domain {m.number}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                  {m.weight}% Weight ({m.weight} Qs)
                </span>
              </div>

              {/* Visual Weight Bar: Real Exam Proportion */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${m.weight * 4}%` }} // Scales: 20% -> 80% bar, 10% -> 40%, 5% -> 20%
                ></div>
              </div>

              {/* Domain Title with Clean Icon */}
              <div className="flex items-start gap-3 pt-1">
                <div className="w-9 h-9 rounded-lg bg-slate-100 group-hover:bg-emerald-50 text-slate-700 group-hover:text-emerald-700 flex items-center justify-center shrink-0 transition-colors">
                  <DomainIcon iconName={m.icon} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#0b132b] group-hover:text-emerald-700 transition-colors leading-snug">
                    {m.name}
                  </h3>
                </div>
              </div>

              {/* Hierarchy Badges: MCQs Count + Subtopics Count */}
              <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                    {m.questionsCount} MCQs
                  </span>
                  <span className="text-slate-500 font-medium">
                    {m.official_topics_count} subtopics
                  </span>
                </div>
                <span className="font-semibold text-slate-400 group-hover:text-emerald-700 transition-colors flex items-center gap-0.5 text-[11px]">
                  <span>Practice</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Visual Scorecard Showcase */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/60 mb-2">
              <Award className="w-3.5 h-3.5 text-emerald-700" />
              <span>Diagnostic Scorecard Preview</span>
            </div>
            <h2 className="text-2xl font-bold text-[#0b132b] tracking-tight">
              Instant CBT Evaluation & Diagnostics
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Every completed mock exam generates immediate domain-by-domain diagnostic bars, national cohort percentiles, and standing tier analytics.
            </p>
          </div>
          <Link
            href="/mock-test"
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
          >
            <span>Take Test to Generate Scorecard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Visual Scorecard Preview Window */}
        <div className="craft-card-static p-6 sm:p-8 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-6">
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Sample CBT Scorecard • 100 Questions Evaluated
              </span>
              <h3 className="text-xl font-black text-[#0b132b]">
                Candidate Evaluation: 82 / 100 Marks
              </h3>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 w-fit">
              QUALIFIED: TOP 5% NATIONAL TALENT TIER
            </span>
          </div>

          {/* 3 Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Candidate Score</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-[#0b132b]">82</span>
                <span className="text-xs font-bold text-slate-400">/ 100</span>
              </div>
              <span className="text-xs font-bold text-emerald-700">82% Overall Accuracy (Passed)</span>
            </div>

            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">2026 National Cohort</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-[#0b132b]">46.28</span>
                <span className="text-xs font-bold text-slate-400">National Avg</span>
              </div>
              <span className="text-xs font-bold text-emerald-700">+35.7% vs National Average</span>
            </div>

            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Standing Tier</span>
              <div className="text-base font-black text-[#0b132b]">Distinction Tier</div>
              <span className="text-xs text-slate-500">Direct PSEB National IT Talent Pool Candidate</span>
            </div>
          </div>

          {/* 3 Domain Competency Bars Preview */}
          <div className="pt-2 space-y-3">
            <span className="text-xs font-bold text-slate-600 block uppercase tracking-wide">
              Domain Competency Diagnostics:
            </span>

            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">Problem Solving & Analytical Skills (20% Weight)</span>
                <span className="font-bold text-emerald-800">18 / 20 Marks (90%)</span>
              </div>
              <div className="relative w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full bg-emerald-600 w-[90%]"></div>
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">Programming (C++ / Java / Python) (10% Weight)</span>
                <span className="font-bold text-emerald-800">8 / 10 Marks (80%)</span>
              </div>
              <div className="relative w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full bg-emerald-600 w-[80%]"></div>
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700">Data Structures & Algorithms (10% Weight)</span>
                <span className="font-bold text-emerald-800">9 / 10 Marks (90%)</span>
              </div>
              <div className="relative w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full bg-emerald-600 w-[90%]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Simple Call to Action */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-8 sm:p-12 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b132b] tracking-tight">
            Ready to test your readiness?
          </h2>
          <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Take a full 100-question practice exam under timed conditions. Free, instant scorecard, and zero login required.
          </p>
          <div className="pt-2">
            <Link
              href="/mock-test"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5"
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
