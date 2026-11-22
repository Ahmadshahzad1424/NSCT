'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Clock, 
  ArrowRight, 
  BookOpen, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  TrendingDown, 
  Target, 
  RefreshCw, 
  ChevronRight,
  Terminal,
  Activity,
  Layers
} from 'lucide-react';
import { SUBJECT_METAS } from '@/lib/data-loader';
import { useProgressStore } from '@/lib/store/useProgressStore';

const SUBJECT_QUESTION_COUNTS: Record<string, number> = {
  'problem-solving': 313,
  'programming': 237,
  'dsa': 231,
  'databases': 224,
  'software-engineering': 206,
  'web-development': 237,
  'computer-networks': 187,
  'ai-ml': 221,
  'operating-systems': 133,
  'cyber-security': 155,
};

// Official 2026 Examination Cohort Benchmarks (N = 33,038)
const STATS_2026: Record<string, { avg: number; level: 'critical' | 'warning' | 'passing'; note: string }> = {
  'operating-systems': { avg: 33.8, level: 'critical', note: 'Lowest national score in 2026' },
  'computer-networks': { avg: 39.6, level: 'critical', note: '#2 lowest core domain' },
  'dsa': { avg: 40.2, level: 'critical', note: 'Top candidate discriminator' },
  'databases': { avg: 42.3, level: 'critical', note: 'Isolation levels & locks caused 58% errors' },
  'cyber-security': { avg: 47.2, level: 'warning', note: 'Crypto primitives & auth protocols tripped 52%' },
  'programming': { avg: 47.8, level: 'warning', note: 'Pointer arithmetic & scope caused failures' },
  'problem-solving': { avg: 49.1, level: 'critical', note: 'Carries 20% of total exam weight' },
  'software-engineering': { avg: 50.1, level: 'passing', note: 'Design patterns vs architectural styles' },
  'ai-ml': { avg: 50.8, level: 'passing', note: 'Precision vs recall trade-offs' },
  'web-development': { avg: 54.1, level: 'passing', note: 'Highest cohort score in 2026' },
};

// Interactive Diagnostic Probes
const DIAGNOSTIC_PROBES = [
  {
    id: 'probe-os',
    subject: 'Operating Systems',
    domain: 'Process & Thread Management',
    topicCode: 'HEC-OS-04',
    title: 'Context Switch Overhead & Memory Subsystem',
    question: 'Why is thread context switching fundamentally faster with strictly lower latency than process context switching on modern x86/ARM processors?',
    options: [
      { key: 'A', text: 'Threads execute exclusively in user-mode, avoiding kernel privilege boundaries.', isTrap: true, trapNote: 'Misconception: Standard OS threads (POSIX pthreads, Win32 threads) execute in user-mode but require kernel transitions for scheduling.' },
      { key: 'B', text: 'Threads share the same virtual address space, eliminating TLB invalidation and page table base register reloading.', isCorrect: true, explanation: 'Threads in the same process share page directory tables. When switching threads, the CPU preserves Translation Lookaside Buffer (TLB) cache mappings, avoiding memory lookup penalties.' },
      { key: 'C', text: 'Threads do not maintain their own CPU register context or program counter.', isTrap: true, trapNote: 'Misconception: Every thread must maintain its own independent register state, Program Counter, and stack to run concurrently.' },
      { key: 'D', text: 'Thread scheduling is dispatched directly by CPU hardware microcode rather than the OS kernel.', isTrap: true, trapNote: 'Misconception: General-purpose CPUs do not schedule threads autonomously; the OS kernel scheduler manages priority queues and CPU allocation.' },
    ],
    graphRef: 'Operating Systems → Concurrency → Memory Subsystem [KG-OS-04]',
    failureRate: '64.2% of 2026 candidates failed this item'
  },
  {
    id: 'probe-dsa',
    subject: 'Data Structures & Algorithms',
    domain: 'Graph Traversal & Shortest Path',
    topicCode: 'HEC-DSA-09',
    title: 'Shortest Path Selection under Negative Weights',
    question: 'A distributed routing algorithm encounters a directed graph with negative-weight edges but no negative cycles. Which shortest-path algorithm must be selected, and why?',
    options: [
      { key: 'A', text: 'Dijkstra with a priority queue, because negative weights merely shift total path values uniformly downward.', isTrap: true, trapNote: 'Misconception: Dijkstra relies on greedy monotonicity (subpath costs always increase). Negative edges break this assumption and yield incorrect shortest paths.' },
      { key: 'B', text: 'Bellman-Ford algorithm with O(V·E) complexity, because it relaxes all edges |V| - 1 times globally.', isCorrect: true, explanation: 'Bellman-Ford guarantees the true shortest path under negative edge weights because it relaxes every edge globally |V|-1 times without greedy monotonicity assumptions.' },
      { key: 'C', text: 'Floyd-Warshall algorithm with early termination, as it has faster single-source complexity.', isTrap: true, trapNote: 'Misconception: Floyd-Warshall is an all-pairs O(V³) algorithm and is strictly slower for single-source queries.' },
      { key: 'D', text: 'Breadth-First Search (BFS) after adding a scalar constant C to all edge weights to make them positive.', isTrap: true, trapNote: 'Misconception: Adding a scalar C penalizes paths with more edges disproportionately, fundamentally altering the optimal shortest path.' },
    ],
    graphRef: 'DSA → Graph Theory → Negative Weights [KG-DSA-09]',
    failureRate: '59.8% of 2026 candidates failed this item'
  },
  {
    id: 'probe-db',
    subject: 'Databases & SQL',
    domain: 'Concurrency Control & Transactions',
    topicCode: 'HEC-DB-14',
    title: 'SQL-92 Isolation Levels & Concurrency Anomalies',
    question: 'Under the standard SQL REPEATABLE READ transaction isolation level, which concurrency anomaly can still occur?',
    options: [
      { key: 'A', text: 'Dirty Read (reading uncommitted data modified by another concurrent transaction).', isTrap: true, trapNote: 'Misconception: Dirty Reads are prevented at READ COMMITTED and higher. REPEATABLE READ completely eliminates them.' },
      { key: 'B', text: 'Non-Repeatable Read (re-reading an existing row produces modified column values).', isTrap: true, trapNote: 'Misconception: Preventing non-repeatable reads is the literal definition of the REPEATABLE READ level.' },
      { key: 'C', text: 'Phantom Read (a range query re-executed in the same transaction returns newly inserted matching rows).', isCorrect: true, explanation: 'Under SQL-92, REPEATABLE READ locks existing rows but does not acquire predicate range locks. Concurrent transactions can insert new matching rows (phantoms) unless SERIALIZABLE is enforced.' },
      { key: 'D', text: 'Lost Update (two concurrent transactions overwrite each other without serial validation).', isTrap: true, trapNote: 'Misconception: REPEATABLE READ acquires row-level write locks preventing simultaneous update overwrites.' },
    ],
    graphRef: 'Databases → Concurrency → Isolation Levels [KG-DB-14]',
    failureRate: '68.1% of test-takers confused Phantom Read with Non-Repeatable Read'
  }
];

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [activeProbeIdx, setActiveProbeIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Live Exam Countdown
  const [timeLeft, setTimeLeft] = useState({ days: 62, hours: 14, mins: 38, secs: 45 });

  const completedCount = useProgressStore((state) => state.completedQuestionsCount);
  const mistakes = useProgressStore((state) => state.mistakes);
  const mockHistory = useProgressStore((state) => state.mockExamHistory);
  const mistakeCount = Object.keys(mistakes).length;

  useEffect(() => {
    setMounted(true);

    const examDate = new Date('2027-01-23T09:00:00Z').getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = Math.max(0, examDate - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, mins, secs });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const probe = DIAGNOSTIC_PROBES[activeProbeIdx];

  const handleSelectOption = (key: string) => {
    setSelectedOption(key);
    setShowFeedback(true);
  };

  const handleNextProbe = () => {
    setSelectedOption(null);
    setShowFeedback(false);
    setActiveProbeIdx((prev) => (prev + 1) % DIAGNOSTIC_PROBES.length);
  };

  const selectedOptObj = probe.options.find((o) => o.key === selectedOption);

  return (
    <div className="space-y-16 pb-24">
      
      {/* Top Benchmark Strip */}
      <div className="border-b border-white/[0.06] bg-[#0c0c0f] py-2 px-4 text-xs font-mono text-center flex items-center justify-center gap-3">
        <span className="flex items-center gap-1.5 text-zinc-400 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          2026 National Cohort Performance (N = 33,038):
        </span>
        <span className="text-zinc-300 font-semibold">
          National Average: 46.28/100 • Failure Rate: 61.4%
        </span>
        <Link href="/analytics" className="text-emerald-400 hover:text-emerald-300 transition-colors ml-1 inline-flex items-center gap-1">
          <span>Inspect Analytical Report</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative pt-6 pb-12 md:pt-10 md:pb-20 saas-grid-bg border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Platform Scope & Value */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Status Chip */}
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono uppercase bg-zinc-900 border border-white/[0.1] text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>HEC / Virtual University NSCT 2027</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
                National Skill Competency Test Preparation System
              </h1>

              {/* Precise Subtitle */}
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl">
                A standardized test preparation terminal for Pakistani CS & IT graduates. 
                Grounded in <strong>2,144 syllabus-verified questions</strong>, a 1:1 <strong>Computer-Based Test (CBT) simulator</strong>, 
                and rigorous <strong>misconception analysis across 149 official subtopics</strong>.
              </p>

              {/* Real-time Countdown Bar */}
              <div className="p-4 rounded-xl saas-card border border-white/[0.08] max-w-lg">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
                  <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    TARGET EXAMINATION DATE: JANUARY 23, 2027
                  </span>
                  <span className="text-zinc-500 text-[10px]">Tentative</span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center font-mono">
                  <div className="bg-zinc-900/90 p-2 rounded-lg border border-white/[0.06]">
                    <span className="text-xl font-semibold text-white tabular-nums">{timeLeft.days}</span>
                    <span className="text-[10px] text-zinc-400 block uppercase">Days</span>
                  </div>
                  <div className="bg-zinc-900/90 p-2 rounded-lg border border-white/[0.06]">
                    <span className="text-xl font-semibold text-white tabular-nums">{String(timeLeft.hours).padStart(2, '0')}</span>
                    <span className="text-[10px] text-zinc-400 block uppercase">Hours</span>
                  </div>
                  <div className="bg-zinc-900/90 p-2 rounded-lg border border-white/[0.06]">
                    <span className="text-xl font-semibold text-emerald-400 tabular-nums">{String(timeLeft.mins).padStart(2, '0')}</span>
                    <span className="text-[10px] text-zinc-400 block uppercase">Mins</span>
                  </div>
                  <div className="bg-zinc-900/90 p-2 rounded-lg border border-white/[0.06]">
                    <span className="text-xl font-semibold text-emerald-400 tabular-nums">{String(timeLeft.secs).padStart(2, '0')}</span>
                    <span className="text-[10px] text-zinc-400 block uppercase">Secs</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/mock-test/live"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  <span>Launch 1:1 CBT Simulator (100 Qs)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href="/practice"
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800/80 text-zinc-300 font-medium text-xs sm:text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-zinc-400" />
                  <span>Browse 2,144 Questions</span>
                </Link>

                <Link
                  href="/knowledge-map"
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-zinc-800 bg-zinc-900 hover:bg-zinc-800/80 text-zinc-300 font-medium text-xs sm:text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Layers className="w-4 h-4 text-zinc-400" />
                  <span>149 Topics Graph</span>
                </Link>
              </div>

              {/* 4 Clean Metric Cells */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-left font-mono">
                <div className="p-3 rounded-lg border border-white/[0.06] bg-zinc-900/40">
                  <span className="text-[10px] text-zinc-400 block uppercase">Question Bank</span>
                  <span className="text-base font-semibold text-white tabular-nums">2,144 MCQs</span>
                </div>
                <div className="p-3 rounded-lg border border-white/[0.06] bg-zinc-900/40">
                  <span className="text-[10px] text-zinc-400 block uppercase">Official CBT Format</span>
                  <span className="text-base font-semibold text-white tabular-nums">100 Q / 120m</span>
                </div>
                <div className="p-3 rounded-lg border border-white/[0.06] bg-zinc-900/40">
                  <span className="text-[10px] text-zinc-400 block uppercase">Official Syllabus</span>
                  <span className="text-base font-semibold text-white tabular-nums">149 Topics</span>
                </div>
                <div className="p-3 rounded-lg border border-white/[0.06] bg-zinc-900/40">
                  <span className="text-[10px] text-zinc-400 block uppercase">2026 Baseline</span>
                  <span className="text-base font-semibold text-white tabular-nums">46.28 Avg</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Diagnostic Probe */}
            <div className="lg:col-span-5">
              <div className="saas-card rounded-xl p-5 border border-white/[0.1] shadow-xl relative">
                
                {/* Terminal Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                    <span className="text-xs font-mono text-zinc-300 font-medium">
                      diagnostic_probe_0{activeProbeIdx + 1}.ts
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-zinc-400">
                      {probe.topicCode}
                    </span>
                    <button
                      onClick={handleNextProbe}
                      className="px-2 py-1 rounded border border-zinc-800 hover:border-zinc-700 bg-zinc-900 text-zinc-400 hover:text-white transition-colors flex items-center gap-1 text-[11px] font-mono"
                      title="Load next diagnostic challenge"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Rotate</span>
                    </button>
                  </div>
                </div>

                {/* Question Metadata */}
                <div className="py-3 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-emerald-400 font-medium">
                      {probe.subject} • {probe.domain}
                    </span>
                    <span className="text-zinc-400">
                      {probe.failureRate}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-zinc-200 leading-snug">
                    {probe.question}
                  </p>
                </div>

                {/* Options List */}
                <div className="space-y-2 pt-1">
                  {probe.options.map((opt) => {
                    const isPicked = selectedOption === opt.key;
                    let optionStyle = 'border-white/[0.06] bg-zinc-900/60 hover:bg-zinc-850 hover:border-white/[0.12] text-zinc-300';
                    let indicatorStyle = 'bg-zinc-800 text-zinc-400 border border-zinc-700';

                    if (showFeedback) {
                      if (opt.isCorrect) {
                        optionStyle = 'border-emerald-500/60 bg-emerald-950/20 text-emerald-200 ring-1 ring-emerald-500/30';
                        indicatorStyle = 'bg-emerald-500 text-zinc-950 font-bold';
                      } else if (isPicked && opt.isTrap) {
                        optionStyle = 'border-rose-500/60 bg-rose-950/20 text-rose-200 ring-1 ring-rose-500/30';
                        indicatorStyle = 'bg-rose-500 text-white font-bold';
                      } else {
                        optionStyle = 'opacity-40 border-white/[0.04] bg-zinc-900/20 text-zinc-500';
                        indicatorStyle = 'bg-zinc-800/40 text-zinc-600 border border-zinc-800';
                      }
                    }

                    return (
                      <button
                        key={opt.key}
                        onClick={() => !showFeedback && handleSelectOption(opt.key)}
                        disabled={showFeedback}
                        className={`w-full text-left p-3 rounded-lg border text-xs leading-relaxed transition-all flex items-start gap-3 ${optionStyle}`}
                      >
                        <span className={`w-5 h-5 rounded flex items-center justify-center text-xs font-mono font-semibold shrink-0 mt-0.5 ${indicatorStyle}`}>
                          {opt.key}
                        </span>
                        <span className="flex-1">{opt.text}</span>
                        {showFeedback && opt.isCorrect && (
                          <span className="px-1.5 py-0.2 rounded text-[10px] font-mono text-emerald-400 border border-emerald-500/30 shrink-0">
                            Verified Key
                          </span>
                        )}
                        {showFeedback && isPicked && opt.isTrap && (
                          <span className="px-1.5 py-0.2 rounded text-[10px] font-mono text-rose-400 border border-rose-500/30 shrink-0">
                            Distractor
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Analysis Card */}
                {showFeedback && selectedOptObj && (
                  <div className="mt-4 p-3.5 rounded-lg text-xs space-y-2 border border-white/[0.08] bg-zinc-900/95 animate-in fade-in duration-150">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                      <div className="flex items-center gap-1.5 font-medium">
                        {selectedOptObj.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="text-emerald-400 font-mono">Status: Optimal Answer Confirmed</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                            <span className="text-rose-400 font-mono">Status: Common Distractor Triggered</span>
                          </>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500">
                        {probe.topicCode}
                      </span>
                    </div>

                    <p className="text-zinc-300 leading-relaxed text-xs">
                      {selectedOptObj.isCorrect ? selectedOptObj.explanation : selectedOptObj.trapNote}
                    </p>

                    <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between">
                      <span className="text-[10px] font-mono text-zinc-500">
                        Topology: {probe.graphRef}
                      </span>
                      <button
                        onClick={handleNextProbe}
                        className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono font-medium transition-colors"
                      >
                        Next Probe →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2026 Cohort Benchmark Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-white/[0.08] bg-[#0d0d10] p-6 md:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-white/[0.06]">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono uppercase bg-zinc-900 text-zinc-300 border border-white/[0.08]">
                <span>Official Assessment Report • Virtual University</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                2026 National Cohort Performance Analysis
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
                33,038 candidates appeared in April 2026. The cohort average was <strong>46.28 / 100</strong>, with <strong>61.4% failing</strong> to cross the 50% passing threshold. Performance decay occurred predominantly in early-semester foundational courses:
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link 
                href="/mock-test"
                className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-xs font-mono uppercase tracking-wider border border-white/[0.1] transition-colors flex items-center gap-1.5"
              >
                <span>Take Baseline Mock</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 4 Critical Subject Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono">
            <div className="bg-zinc-900/60 p-4 rounded-lg border border-white/[0.06]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">Operating Systems</span>
                <span className="text-[10px] text-rose-400 border border-rose-500/30 px-1 rounded">CRITICAL</span>
              </div>
              <span className="text-2xl font-semibold text-rose-400 block mt-2 tabular-nums">33.8%</span>
              <span className="text-[11px] text-zinc-500 block mt-1">Lowest score across all 10 subjects</span>
            </div>

            <div className="bg-zinc-900/60 p-4 rounded-lg border border-white/[0.06]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">Networks & Cloud</span>
                <span className="text-[10px] text-rose-400 border border-rose-500/30 px-1 rounded">CRITICAL</span>
              </div>
              <span className="text-2xl font-semibold text-rose-400 block mt-2 tabular-nums">39.6%</span>
              <span className="text-[11px] text-zinc-500 block mt-1">#2 lowest scoring competency</span>
            </div>

            <div className="bg-zinc-900/60 p-4 rounded-lg border border-white/[0.06]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">Data Structures</span>
                <span className="text-[10px] text-amber-400 border border-amber-500/30 px-1 rounded">CORE</span>
              </div>
              <span className="text-2xl font-semibold text-amber-400 block mt-2 tabular-nums">40.2%</span>
              <span className="text-[11px] text-zinc-500 block mt-1">Primary score discriminator</span>
            </div>

            <div className="bg-zinc-900/60 p-4 rounded-lg border border-white/[0.06]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-400">Problem Solving</span>
                <span className="text-[10px] text-emerald-400 border border-emerald-500/30 px-1 rounded">20% WEIGHT</span>
              </div>
              <span className="text-2xl font-semibold text-zinc-200 block mt-2 tabular-nums">49.1%</span>
              <span className="text-[11px] text-zinc-500 block mt-1">Carries highest individual weight</span>
            </div>
          </div>
        </div>
      </section>

      {/* User Progress Live Snapshot (if started) */}
      {mounted && (completedCount > 0 || mockHistory.length > 0) && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-white/[0.08] bg-zinc-900/50 p-5 space-y-3 font-mono">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase text-zinc-400 flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>Personal Session Progress</span>
              </span>
              <Link href="/analytics" className="text-xs text-emerald-400 hover:underline">
                Full Diagnostic View →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-zinc-900 p-3 rounded-lg border border-white/[0.06]">
                <span className="text-[10px] text-zinc-500 block">Questions Completed</span>
                <span className="text-lg font-semibold text-white block mt-0.5 tabular-nums">{completedCount} / 2,144</span>
              </div>
              <div className="bg-zinc-900 p-3 rounded-lg border border-white/[0.06]">
                <span className="text-[10px] text-zinc-500 block">Mistake Notebook</span>
                <span className="text-lg font-semibold text-rose-400 block mt-0.5 tabular-nums">{mistakeCount} unmastered</span>
              </div>
              <div className="bg-zinc-900 p-3 rounded-lg border border-white/[0.06]">
                <span className="text-[10px] text-zinc-500 block">Mocks Completed</span>
                <span className="text-lg font-semibold text-emerald-400 block mt-0.5 tabular-nums">{mockHistory.length} attempts</span>
              </div>
              <div className="bg-zinc-900 p-3 rounded-lg border border-white/[0.06]">
                <span className="text-[10px] text-zinc-500 block">Latest Mock Result</span>
                <span className="text-lg font-semibold text-white block mt-0.5 tabular-nums">
                  {mockHistory.length > 0 ? `${mockHistory[0].score}/100` : 'None yet'}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 10 Official Competency Areas Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-white/[0.06]">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              Curriculum Competency Domains
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Structured in accordance with official HEC curriculum standards and 2026 weight distribution.
            </p>
          </div>
          <Link href="/notes" className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1 transition-colors">
            <span>Browse High-Yield Notes</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SUBJECT_METAS.map((meta) => {
            const stat = STATS_2026[meta.id];

            return (
              <div
                key={meta.id}
                className="saas-card rounded-lg p-4 flex flex-col justify-between border border-white/[0.06] hover:border-white/[0.14] transition-all"
              >
                <div className="space-y-3">
                  
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 tracking-wider block">
                        COMPETENCY #{meta.number}
                      </span>
                      <h3 className="font-medium text-sm text-white mt-0.5">
                        {meta.name}
                      </h3>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-zinc-900 text-zinc-300 border border-zinc-800 shrink-0">
                      {meta.weight}% Weight
                    </span>
                  </div>

                  {/* Benchmark & Stat */}
                  {stat && (
                    <div className="flex items-center justify-between text-[11px] px-2.5 py-1.5 rounded bg-zinc-900/80 border border-white/[0.04] font-mono">
                      <span className="text-zinc-500">2026 Cohort Avg:</span>
                      <span className={`font-semibold ${
                        stat.level === 'critical' ? 'text-rose-400' : stat.level === 'warning' ? 'text-amber-400' : 'text-emerald-400'
                      }`}>
                        {stat.avg}% ({stat.level.toUpperCase()})
                      </span>
                    </div>
                  )}

                  {/* Metadata Indicators */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-zinc-400">
                    <div className="bg-zinc-900/40 p-2 rounded border border-white/[0.04]">
                      <span className="text-[9px] text-zinc-500 block uppercase">Question Bank</span>
                      <span className="font-medium text-zinc-200 tabular-nums">
                        {SUBJECT_QUESTION_COUNTS[meta.id] || 200} MCQs
                      </span>
                    </div>
                    <div className="bg-zinc-900/40 p-2 rounded border border-white/[0.04]">
                      <span className="text-[9px] text-zinc-500 block uppercase">Subtopics</span>
                      <span className="font-medium text-zinc-200 tabular-nums">
                        {meta.official_topics_count} Official
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 mt-3 border-t border-white/[0.06] grid grid-cols-3 gap-1.5 text-[11px] font-mono">
                  <Link
                    href={`/practice/${meta.id}`}
                    className="py-1.5 px-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-center transition-colors"
                  >
                    Practice
                  </Link>
                  <Link
                    href={`/notes/${meta.id}`}
                    className="py-1.5 px-2 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-center border border-zinc-800 transition-colors"
                  >
                    Notes
                  </Link>
                  <Link
                    href={`/ai-generator?subject=${meta.id}`}
                    className="py-1.5 px-2 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-center border border-zinc-800 transition-colors"
                  >
                    Drill
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Core Examination Modes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-white/[0.08] bg-[#0c0c0f] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.06]">
            <div>
              <span className="text-[10px] font-mono uppercase text-zinc-500">
                Examination Engine Configurations
              </span>
              <h2 className="text-lg font-semibold text-white tracking-tight mt-0.5">
                Available CBT Simulation Modes
              </h2>
            </div>
            <Link
              href="/mock-test"
              className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
            >
              <span>View Examination Protocol & Scoring Rules</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* 100 Qs Standard Official Mode */}
            <div className="p-4 rounded-lg border border-white/[0.1] bg-zinc-900/60 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-zinc-800 text-zinc-200 border border-zinc-700">
                  Official Standard
                </span>
                <Clock className="w-3.5 h-3.5 text-zinc-400" />
              </div>
              <h3 className="font-medium text-sm text-white">100 MCQs / 120 Minutes</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                The authentic examination environment: 100 questions proportioned strictly by official HEC subject weights with real-time navigation palette.
              </p>
              <Link
                href="/mock-test/live?mode=100"
                className="w-full py-2 rounded bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs text-center block transition-colors mt-2"
              >
                Start Official Mock →
              </Link>
            </div>

            {/* Targeted Weakness Drill */}
            <div className="p-4 rounded-lg border border-white/[0.06] bg-zinc-900/30 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-zinc-900 text-zinc-400 border border-zinc-800">
                  Targeted Drill
                </span>
                <Target className="w-3.5 h-3.5 text-zinc-500" />
              </div>
              <h3 className="font-medium text-sm text-white">50-Q Critical Core Drill</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Prioritizes the 4 lowest-scoring cohort areas (Operating Systems, Networks, Data Structures, and Relational Databases).
              </p>
              <Link
                href="/practice"
                className="w-full py-2 rounded border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs text-center block transition-colors mt-2"
              >
                Launch Drill →
              </Link>
            </div>

            {/* Adaptive Scenario Engine */}
            <div className="p-4 rounded-lg border border-white/[0.06] bg-zinc-900/30 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-zinc-900 text-zinc-400 border border-zinc-800">
                  Adaptive Engine
                </span>
                <Terminal className="w-3.5 h-3.5 text-zinc-500" />
              </div>
              <h3 className="font-medium text-sm text-white">Dynamic Scenario Generator</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Dynamically constructs scenario-based code tracing and architectural questions linked to official syllabus prerequisite chains.
              </p>
              <Link
                href="/ai-generator"
                className="w-full py-2 rounded border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs text-center block transition-colors mt-2"
              >
                Open Generator →
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
