'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Clock, 
  ArrowRight, 
  Brain, 
  Code, 
  Binary, 
  Database, 
  GitBranch, 
  Globe, 
  Network, 
  Sparkles, 
  Cpu, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  BookOpen, 
  FileText,
  TrendingDown,
  Award,
  Zap,
  Target
} from 'lucide-react';
import { SUBJECT_METAS } from '@/lib/data-loader';
import { useProgressStore } from '@/lib/store/useProgressStore';

const ICONS_MAP: Record<string, any> = {
  Brain,
  Code,
  Binary,
  Database,
  GitBranch,
  Globe,
  Network,
  Sparkles,
  Cpu,
  ShieldCheck,
};

// 2026 National averages from official report
const STATS_2026: Record<string, { avg: number; level: 'critical' | 'warning' | 'passing' }> = {
  'operating-systems': { avg: 33.8, level: 'critical' },
  'computer-networks': { avg: 39.6, level: 'critical' },
  'dsa': { avg: 40.2, level: 'critical' },
  'databases': { avg: 42.3, level: 'critical' },
  'cyber-security': { avg: 47.2, level: 'warning' },
  'programming': { avg: 47.8, level: 'warning' },
  'problem-solving': { avg: 49.1, level: 'critical' }, // Critical due to 20% weight!
  'software-engineering': { avg: 50.1, level: 'passing' },
  'ai-ml': { avg: 50.8, level: 'passing' },
  'web-development': { avg: 54.1, level: 'passing' },
};

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const completedCount = useProgressStore((state) => state.completedQuestionsCount);
  const mistakes = useProgressStore((state) => state.mistakes);
  const mockHistory = useProgressStore((state) => state.mockExamHistory);
  const mistakeCount = Object.keys(mistakes).length;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-24 border-b border-[var(--border)] bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Announcement badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Tentative Test Dates: 23–24 January 2027</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1]">
              Master the <span className="text-emerald-600 dark:text-emerald-400">NSCT Exam</span> with Grounded Precision.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              Pakistan's definitive preparation portal for the HEC/Virtual University National Skill Competency Test. 
              Built on <strong>2,144+ verified MCQs</strong>, 1:1 Computer-Based Test (CBT) simulator, 
              <strong> Common Trap Alerts</strong>, and an interactive 149-topic Knowledge Graph.
            </p>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/mock-test"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow-md hover:shadow-lg transition-all hover:scale-[1.02]"
              >
                <Clock className="w-5 h-5" />
                <span>Launch 100-Q CBT Mock Simulator</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>

              <Link
                href="/practice"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--accent)] text-[var(--foreground)] font-bold text-base transition-all"
              >
                <BookOpen className="w-5 h-5 text-emerald-600" />
                <span>Browse Practice Questions</span>
              </Link>
            </div>

            {/* Key Fact Strip */}
            <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-3 text-left">
              <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--card)]">
                <span className="text-xs text-[var(--muted)] block font-medium">Question Bank</span>
                <span className="text-xl font-extrabold text-[var(--foreground)]">2,144 MCQs</span>
              </div>
              <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--card)]">
                <span className="text-xs text-[var(--muted)] block font-medium">Official Exam Format</span>
                <span className="text-xl font-extrabold text-[var(--foreground)]">100 MCQs / 120m</span>
              </div>
              <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--card)]">
                <span className="text-xs text-[var(--muted)] block font-medium">Official Subtopics</span>
                <span className="text-xl font-extrabold text-[var(--foreground)]">149 Topics</span>
              </div>
              <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--card)]">
                <span className="text-xs text-[var(--muted)] block font-medium">Pedagogical Traps</span>
                <span className="text-xl font-extrabold text-[var(--foreground)]">2,149 Alerts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2026 National Failure Alert (The "Why Prepare?" Reality Check) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 p-6 md:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>2026 Examination Shock Data (Official Report)</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Why 61.4% of Pakistani CS Graduates Failed the 2026 Exam
              </h2>
              <p className="text-sm text-[var(--muted)] max-w-2xl">
                In April 2026, 33,038 students appeared. The national score average was only <strong>46.28 / 100</strong>. 
                Failure rates were caused by severe decay in early-semester core subjects:
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link 
                href="/practice" 
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-sm transition-colors flex items-center gap-1.5"
              >
                <span>Drill Weak Subjects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[var(--card)] p-3.5 rounded-xl border border-rose-200 dark:border-rose-900/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--muted)]">Operating Systems</span>
                <TrendingDown className="w-4 h-4 text-rose-500" />
              </div>
              <span className="text-2xl font-black text-rose-600 dark:text-rose-400">33.8%</span>
              <span className="text-[11px] text-[var(--muted)] block">Lowest national avg</span>
            </div>

            <div className="bg-[var(--card)] p-3.5 rounded-xl border border-rose-200 dark:border-rose-900/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--muted)]">Networks & Cloud</span>
                <TrendingDown className="w-4 h-4 text-rose-500" />
              </div>
              <span className="text-2xl font-black text-rose-600 dark:text-rose-400">39.6%</span>
              <span className="text-[11px] text-[var(--muted)] block">#2 lowest subject</span>
            </div>

            <div className="bg-[var(--card)] p-3.5 rounded-xl border border-rose-200 dark:border-rose-900/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--muted)]">Data Structures</span>
                <TrendingDown className="w-4 h-4 text-rose-500" />
              </div>
              <span className="text-2xl font-black text-rose-600 dark:text-rose-400">40.2%</span>
              <span className="text-[11px] text-[var(--muted)] block">Key differentiator</span>
            </div>

            <div className="bg-[var(--card)] p-3.5 rounded-xl border border-rose-200 dark:border-rose-900/40">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--muted)]">Problem Solving</span>
                <Target className="w-4 h-4 text-rose-500" />
              </div>
              <span className="text-2xl font-black text-rose-600 dark:text-rose-400">49.1%</span>
              <span className="text-[11px] text-[var(--muted)] block">20% of whole test!</span>
            </div>
          </div>
        </div>
      </section>

      {/* User Progress Live Banner (if started) */}
      {mounted && (completedCount > 0 || mockHistory.length > 0) && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/40 dark:bg-emerald-950/20 p-6">
            <h3 className="text-base font-extrabold mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-600" />
              <span>Your Personal Preparation Snapshot</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[var(--card)] p-4 rounded-xl border border-[var(--border)]">
                <span className="text-xs text-[var(--muted)] font-medium">Questions Attempted</span>
                <span className="text-2xl font-black text-[var(--foreground)] block mt-0.5">{completedCount} / 2,144</span>
              </div>
              <div className="bg-[var(--card)] p-4 rounded-xl border border-[var(--border)]">
                <span className="text-xs text-[var(--muted)] font-medium">Mistake Bank</span>
                <span className="text-2xl font-black text-rose-500 block mt-0.5">{mistakeCount} to clear</span>
              </div>
              <div className="bg-[var(--card)] p-4 rounded-xl border border-[var(--border)]">
                <span className="text-xs text-[var(--muted)] font-medium">Mocks Completed</span>
                <span className="text-2xl font-black text-emerald-600 block mt-0.5">{mockHistory.length} attempts</span>
              </div>
              <div className="bg-[var(--card)] p-4 rounded-xl border border-[var(--border)] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[var(--muted)] font-medium">Latest Mock Score</span>
                  <span className="text-2xl font-black text-[var(--foreground)] block mt-0.5">
                    {mockHistory.length > 0 ? `${mockHistory[0].score}/100` : 'None yet'}
                  </span>
                </div>
                <Link href="/analytics" className="text-xs font-bold text-emerald-600 hover:underline">
                  Analytics →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 10 Official Subject Domains Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-[var(--foreground)]">
              All 10 Official Subject Domains
            </h2>
            <p className="text-sm text-[var(--muted)] mt-1">
              Organized strictly according to HEC’s official syllabus and 2026 weightage distributions.
            </p>
          </div>
          <Link href="/notes" className="text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1">
            <span>Browse All Cheat Sheets</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUBJECT_METAS.map((meta) => {
            const Icon = ICONS_MAP[meta.icon] || BookOpen;
            const stats = STATS_2026[meta.id];

            return (
              <div
                key={meta.id}
                className="group relative rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm hover:shadow-md transition-all hover:border-emerald-500/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: meta.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-[var(--accent)] text-[var(--foreground)] border border-[var(--border)]">
                        {meta.weight}% Weight
                      </span>
                      {stats && stats.level === 'critical' && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                          2026 Avg: {stats.avg}%
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[var(--foreground)] group-hover:text-emerald-600 transition-colors">
                    {meta.number}. {meta.name}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-[var(--muted)] mt-2 font-medium">
                    <span>{meta.official_topics_count} Official Subtopics</span>
                    <span>•</span>
                    <span>Verified MCQ Bank</span>
                  </div>
                </div>

                <div className="pt-6 mt-4 border-t border-[var(--border)] grid grid-cols-2 gap-2">
                  <Link
                    href={`/practice/${meta.id}`}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Practice</span>
                  </Link>
                  <Link
                    href={`/notes/${meta.id}`}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold border border-[var(--border)] hover:bg-[var(--accent)] text-[var(--foreground)] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-[var(--muted)]" />
                    <span>Notes</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4 Differentiating Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--card)] to-[var(--accent)]/30 p-8 md:p-12">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-extrabold tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
              The Anti-Useless Architecture
            </span>
            <h2 className="text-3xl font-black tracking-tight text-[var(--foreground)] mt-2">
              Engineered to Actually Increase Your Score
            </h2>
            <p className="text-sm text-[var(--muted)] mt-2">
              We eliminated shallow trivia and static diagrams. Here is why NSCT Prep Master produces real test breakthroughs:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5 text-emerald-600" />
              </div>
              <h4 className="font-bold text-base">Exact 1:1 CBT Simulator</h4>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Strict 100-question, 120-minute countdown with Virtual University question palette and time warnings.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 flex items-center justify-center font-bold">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
              </div>
              <h4 className="font-bold text-base">Common Trap Alerts</h4>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Every wrong option is analyzed. The system reveals why examiners crafted that trap and why you fell for it.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 flex items-center justify-center font-bold">
                <Target className="w-5 h-5 text-amber-600" />
              </div>
              <h4 className="font-bold text-base">Automated Mistake Bank</h4>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Failed questions are automatically logged. You must solve them correctly twice in a row to graduate them.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 flex items-center justify-center font-bold">
                <Network className="w-5 h-5 text-indigo-600" />
              </div>
              <h4 className="font-bold text-base">Active Knowledge Graph</h4>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                149 interconnected curriculum nodes trace your prerequisite gaps so you fix the root cause, not the symptom.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
