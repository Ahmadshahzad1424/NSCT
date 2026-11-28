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
  XCircle,
  BookOpen, 
  FileText,
  TrendingDown,
  Award,
  Zap,
  Target,
  RefreshCw,
  Layers,
  ChevronRight,
  Flame,
  HelpCircle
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

// Real 2026 Benchmark Statistics
const STATS_2026: Record<string, { avg: number; level: 'critical' | 'warning' | 'passing'; note: string }> = {
  'operating-systems': { avg: 33.8, level: 'critical', note: 'Lowest national score in 2026' },
  'computer-networks': { avg: 39.6, level: 'critical', note: '#2 lowest core subject' },
  'dsa': { avg: 40.2, level: 'critical', note: 'Top candidate discriminator' },
  'databases': { avg: 42.3, level: 'critical', note: 'Normalization & locks caused 58% errors' },
  'cyber-security': { avg: 47.2, level: 'warning', note: 'Crypto & auth protocols tripped 52%' },
  'programming': { avg: 47.8, level: 'warning', note: 'Scope & pointers caused failures' },
  'problem-solving': { avg: 49.1, level: 'critical', note: '20% of whole exam weight!' },
  'software-engineering': { avg: 50.1, level: 'passing', note: 'Agile vs Waterfall definitions' },
  'ai-ml': { avg: 50.8, level: 'passing', note: 'Confusion in Precision vs Recall' },
  'web-development': { avg: 54.1, level: 'passing', note: 'Highest average in 2026' },
};

// Interactive Hero Trap Diagnostic Questions
const HERO_TRAP_CHALLENGES = [
  {
    id: 'os-01',
    subject: 'Operating Systems',
    subjectId: 'operating-systems',
    topic: 'Thread vs Process Context Switching',
    question: 'Why is thread context switching fundamentally faster and lower-overhead than process context switching on modern x86/ARM processors?',
    options: [
      { key: 'A', text: 'Threads execute in user-mode only, completely bypassing OS kernel privilege transitions.', isTrap: true, trapNote: 'TRAP! Kernel-level threads (pthreads, Java threads) DO invoke kernel-mode transitions during scheduling.' },
      { key: 'B', text: 'Threads share the same virtual address space, eliminating TLB invalidation and MMU page directory reloading.', isCorrect: true, explanation: 'CORRECT! Because threads in the same process share page tables, the CPU does not need to flush the Translation Lookaside Buffer (TLB), preserving cache hits.' },
      { key: 'C', text: 'Threads do not maintain their own CPU registers or program counter (PC).', isTrap: true, trapNote: 'TRAP! Every thread MUST have its own independent Program Counter, registers, and stack to execute concurrently.' },
      { key: 'D', text: 'Thread scheduling is managed entirely by CPU microcode rather than OS schedulers.', isTrap: true, trapNote: 'TRAP! Hardware microcode does not schedule threads; the OS kernel scheduler allocates CPU time.' },
    ],
    graphRef: 'Operating Systems → Concurrency & Memory → Context Switch Latency [KG-OS-04]',
    failureStat: '64.2% of 2026 test-takers chose Option A or C'
  },
  {
    id: 'dsa-01',
    subject: 'Data Structures & Algorithms',
    subjectId: 'dsa',
    topic: 'Graph Shortest Paths & Negative Edges',
    question: 'A distributed routing algorithm encounters a graph with negative-weight edges but NO negative cycles. Which shortest path algorithm MUST be selected, and why?',
    options: [
      { key: 'A', text: 'Dijkstra with priority queue, because negative weights merely shift path totals downward uniformly.', isTrap: true, trapNote: 'TRAP! Dijkstra assumes greedy monotonicity (subpaths only grow longer). Negative edges break this assumption, giving incorrect results.' },
      { key: 'B', text: 'Bellman-Ford algorithm with O(V·E) complexity, because it relaxes all edges |V| - 1 times without greedy assumptions.', isCorrect: true, explanation: 'CORRECT! Bellman-Ford correctly handles negative edge weights because it relaxes every edge globally |V|-1 times, guaranteeing optimal distance without monotonicity.' },
      { key: 'C', text: 'Floyd-Warshall with early termination, since it is faster than O(V·E) for single sources.', isTrap: true, trapNote: 'TRAP! Floyd-Warshall is O(V³), which is for all-pairs, not single source, and is strictly slower.' },
      { key: 'D', text: 'Breadth-First Search (BFS) after adding a large constant C to all edge weights to make them positive.', isTrap: true, trapNote: 'TRAP! Classic fallacy: adding constant C penalizes paths with more edges more heavily than paths with fewer edges, changing the true shortest path!' },
    ],
    graphRef: 'DSA → Graph Algorithms → Negative Edge Traps [KG-DSA-09]',
    failureStat: '59.8% of 2026 candidates failed this question'
  },
  {
    id: 'db-01',
    subject: 'Databases & SQL',
    subjectId: 'databases',
    topic: 'ACID Transaction Isolation & Phantoms',
    question: 'Under SQL standard REPEATABLE READ isolation level, which concurrency anomaly is still possible in relational databases like MySQL/PostgreSQL?',
    options: [
      { key: 'A', text: 'Dirty Read (reading uncommitted modified data from another transaction).', isTrap: true, trapNote: 'TRAP! Dirty Reads are prevented at READ COMMITTED and above. REPEATABLE READ completely eliminates dirty reads.' },
      { key: 'B', text: 'Non-Repeatable Read (re-reading the same row returns different column values).', isTrap: true, trapNote: 'TRAP! Preventing non-repeatable reads is the literal definition of REPEATABLE READ level.' },
      { key: 'C', text: 'Phantom Read (a range query re-executed in the same transaction returns newly inserted matching rows).', isCorrect: true, explanation: 'CORRECT! Under standard SQL-92, REPEATABLE READ only row-locks existing records. New matching rows inserted by other transactions (phantoms) can still appear unless SERIALIZABLE is used.' },
      { key: 'D', text: 'Lost Update (two concurrent transactions overwrite the same field simultaneously).', isTrap: true, trapNote: 'TRAP! REPEATABLE READ enforces write-locks preventing simultaneous overwrite anomalies.' },
    ],
    graphRef: 'Databases → Concurrency & Transactions → Isolation Levels [KG-DB-14]',
    failureStat: '68.1% of test takers confused Phantom Read with Non-Repeatable Read'
  }
];

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [activeChallengeIdx, setActiveChallengeIdx] = useState(0);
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

    // Live countdown to Jan 23, 2027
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

  const challenge = HERO_TRAP_CHALLENGES[activeChallengeIdx];

  const handleSelectOption = (key: string) => {
    setSelectedOption(key);
    setShowFeedback(true);
  };

  const handleNextChallenge = () => {
    setSelectedOption(null);
    setShowFeedback(false);
    setActiveChallengeIdx((prev) => (prev + 1) % HERO_TRAP_CHALLENGES.length);
  };

  const selectedOptObj = challenge.options.find((o) => o.key === selectedOption);

  return (
    <div className="space-y-16 pb-24">
      
      {/* Top Ticker Alert */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-b border-emerald-500/20 py-2.5 px-4 text-xs font-mono text-center flex items-center justify-center gap-3">
        <span className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          Official CBT Reality:
        </span>
        <span className="text-slate-300 hidden sm:inline">
          61.4% failed the 2026 exam. National Average was 46.28/100.
        </span>
        <Link href="/analytics" className="text-emerald-400 hover:text-emerald-300 font-bold underline underline-offset-2 flex items-center gap-1">
          <span>Inspect 2026 Shock Report</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 bg-cyber-dots">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Vision & Primary Calls to Action */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <Flame className="w-3.5 h-3.5 text-emerald-400" />
                <span>NSCT 2027 Preparation Terminal</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.08]">
                Don’t Study Generic MCQs.<br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                  Master the Traps That Caused 61% to Fail.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                The official Virtual University CBT test evaluates <strong>149 granular subtopics</strong> across 10 CS domains. 
                Our platform provides <strong>2,144 vetted questions</strong>, an authentic <strong>100-Q CBT exam room</strong>, 
                and real-time <strong>Distractor Trap Deconstruction</strong>.
              </p>

              {/* Countdown Gauge */}
              <div className="p-4 rounded-2xl glass-card max-w-lg border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    EXAM COUNTDOWN (JANUARY 23, 2027)
                  </span>
                  <span className="text-slate-500">Tentative</span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center font-mono">
                  <div className="bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                    <span className="text-2xl font-black text-white">{timeLeft.days}</span>
                    <span className="text-[10px] text-slate-400 block uppercase">Days</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                    <span className="text-2xl font-black text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                    <span className="text-[10px] text-slate-400 block uppercase">Hours</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                    <span className="text-2xl font-black text-emerald-400">{String(timeLeft.mins).padStart(2, '0')}</span>
                    <span className="text-[10px] text-slate-400 block uppercase">Mins</span>
                  </div>
                  <div className="bg-slate-900/80 p-2 rounded-xl border border-slate-800">
                    <span className="text-2xl font-black text-emerald-400">{String(timeLeft.secs).padStart(2, '0')}</span>
                    <span className="text-[10px] text-slate-400 block uppercase">Secs</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/mock-test/live"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-sm shadow-lg shadow-emerald-500/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-950 animate-pulse"></span>
                  <span>Launch 1:1 VU CBT Simulator</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>

                <Link
                  href="/practice"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200 font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>Practice 2,144 MCQs</span>
                </Link>

                <Link
                  href="/ai-generator"
                  className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>AI Question Lab</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Live Interactive "Trap Diagnostic" Widget */}
            <div className="lg:col-span-5">
              <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-700 shadow-2xl relative">
                
                {/* Header of Challenge Widget */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white uppercase tracking-wider block">
                        60-Second Trap Diagnostic
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {challenge.subject} • {challenge.topic}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleNextChallenge}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1 text-[11px] font-mono"
                    title="Load another real trap challenge"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Shuffle ({activeChallengeIdx + 1}/3)</span>
                  </button>
                </div>

                {/* Question Prompt */}
                <div className="py-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      2026 High-Yield Trap
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {challenge.failureStat}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-100 leading-snug">
                    {challenge.question}
                  </p>
                </div>

                {/* Options List */}
                <div className="space-y-2">
                  {challenge.options.map((opt) => {
                    const isPicked = selectedOption === opt.key;
                    let optionStyle = 'border-slate-800 bg-slate-900/60 hover:bg-slate-800/80 hover:border-slate-700 text-slate-200';
                    
                    if (showFeedback) {
                      if (opt.isCorrect) {
                        optionStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-200';
                      } else if (isPicked && opt.isTrap) {
                        optionStyle = 'border-rose-500 bg-rose-500/20 text-rose-200 animate-shake';
                      } else {
                        optionStyle = 'opacity-50 border-slate-800 bg-slate-900/40 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={opt.key}
                        onClick={() => !showFeedback && handleSelectOption(opt.key)}
                        disabled={showFeedback}
                        className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-start gap-2.5 ${optionStyle}`}
                      >
                        <span className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                          showFeedback && opt.isCorrect
                            ? 'bg-emerald-500 text-slate-950'
                            : showFeedback && isPicked && opt.isTrap
                            ? 'bg-rose-500 text-white'
                            : 'bg-slate-800 text-slate-300'
                        }`}>
                          {opt.key}
                        </span>
                        <span className="leading-snug">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Instant Feedback Deconstruction Box */}
                {showFeedback && selectedOptObj && (
                  <div className="mt-4 p-3.5 rounded-xl text-xs space-y-2 animate-in fade-in duration-200 border bg-slate-950/90 border-slate-800">
                    <div className="flex items-center gap-1.5 font-bold">
                      {selectedOptObj.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="text-emerald-400">Excellent! You avoided the distractor.</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                          <span className="text-rose-400">You fell into the trap!</span>
                        </>
                      )}
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      {selectedOptObj.isCorrect ? selectedOptObj.explanation : selectedOptObj.trapNote}
                    </p>
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400">
                        {challenge.graphRef}
                      </span>
                      <button
                        onClick={handleNextChallenge}
                        className="px-2.5 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold font-mono transition-colors"
                      >
                        Try Next Trap →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2026 National Failure Reality Section (The "Why Prepare?" Shock Data) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-rose-500/30 bg-gradient-to-br from-rose-950/30 via-slate-900/60 to-slate-900/60 p-6 md:p-8 backdrop-blur-xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-rose-500/20">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/40">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                <span>2026 Official Test Statistics (Virtual University / HEC)</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Why 61.4% of Pakistani CS Graduates Failed the 2026 Exam
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                Out of 33,038 candidates who sat the April 2026 test, the national average was only <strong>46.28 / 100</strong>. 
                Failure was not evenly distributed—it collapsed specifically in early-semester core CS concepts:
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link 
                href="/mock-test"
                className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-rose-600/20 transition-all flex items-center gap-1.5"
              >
                <span>Take Diagnostic Mock</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 4 Critical Weak Subject Cards */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-slate-900/80 p-4 rounded-xl border border-rose-500/30 hover:border-rose-500/60 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">Operating Systems</span>
                <TrendingDown className="w-4 h-4 text-rose-400" />
              </div>
              <span className="text-3xl font-black text-rose-400 block mt-1">33.8%</span>
              <span className="text-[11px] text-slate-400 block mt-1">Lowest national score in 2026</span>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-xl border border-rose-500/30 hover:border-rose-500/60 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">Networks & Cloud</span>
                <TrendingDown className="w-4 h-4 text-rose-400" />
              </div>
              <span className="text-3xl font-black text-rose-400 block mt-1">39.6%</span>
              <span className="text-[11px] text-slate-400 block mt-1">#2 lowest scoring subject</span>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-xl border border-rose-500/30 hover:border-rose-500/60 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">Data Structures & Algo</span>
                <TrendingDown className="w-4 h-4 text-rose-400" />
              </div>
              <span className="text-3xl font-black text-rose-400 block mt-1">40.2%</span>
              <span className="text-[11px] text-slate-400 block mt-1">Top candidate discriminator</span>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-xl border border-rose-500/30 hover:border-rose-500/60 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">Problem Solving</span>
                <Target className="w-4 h-4 text-rose-400" />
              </div>
              <span className="text-3xl font-black text-rose-400 block mt-1">49.1%</span>
              <span className="text-[11px] text-slate-400 block mt-1">Carries 20% of whole test!</span>
            </div>
          </div>
        </div>
      </section>

      {/* User Progress Live Snapshot (if started) */}
      {mounted && (completedCount > 0 || mockHistory.length > 0) && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6 backdrop-blur-xl">
            <h3 className="text-base font-extrabold mb-3 flex items-center gap-2 text-white">
              <Zap className="w-5 h-5 text-emerald-400" />
              <span>Your Personal Preparation Command Snapshot</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 font-medium">Questions Attempted</span>
                <span className="text-2xl font-black text-white block mt-0.5">{completedCount} / 2,144</span>
              </div>
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 font-medium">Mistake Bank</span>
                <span className="text-2xl font-black text-rose-400 block mt-0.5">{mistakeCount} to clear</span>
              </div>
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <span className="text-xs text-slate-400 font-medium">Mocks Completed</span>
                <span className="text-2xl font-black text-emerald-400 block mt-0.5">{mockHistory.length} attempts</span>
              </div>
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 font-medium">Latest Mock Score</span>
                  <span className="text-2xl font-black text-white block mt-0.5">
                    {mockHistory.length > 0 ? `${mockHistory[0].score}/100` : 'None yet'}
                  </span>
                </div>
                <Link href="/analytics" className="text-xs font-bold text-emerald-400 hover:underline">
                  Full Stats →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All 10 Official Competency Areas Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono uppercase bg-slate-800 text-slate-300 mb-2">
              <span>HEC Official Weightage Distribution</span>
            </div>
            <h2 className="text-3xl font-black text-white tracking-tight">
              All 10 Official Subject Competency Areas
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Each domain contains complete question banks, pedagogical trap alerts, high-yield study notes, and curated YouTube video links.
            </p>
          </div>
          <Link href="/knowledge-map" className="text-sm font-bold text-emerald-400 hover:underline flex items-center gap-1">
            <span>Explore 149 Topics Graph</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUBJECT_METAS.map((meta) => {
            const Icon = ICONS_MAP[meta.icon] || BookOpen;
            const stat = STATS_2026[meta.id];

            return (
              <div
                key={meta.id}
                className="glass-card rounded-2xl p-5 flex flex-col justify-between group hover:border-emerald-500/40 transition-all"
              >
                <div className="space-y-4">
                  
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md"
                        style={{ backgroundColor: `${meta.color}20`, color: meta.color }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 tracking-wider">
                          SUBJECT #{meta.number}
                        </span>
                        <h3 className="font-extrabold text-base text-white group-hover:text-emerald-400 transition-colors">
                          {meta.name}
                        </h3>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-black bg-slate-800 text-slate-200 border border-slate-700 shrink-0">
                      {meta.weight}% WT
                    </span>
                  </div>

                  {/* Benchmark & Stat */}
                  {stat && (
                    <div className="flex items-center justify-between text-xs px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800">
                      <span className="text-slate-400 font-mono">2026 Nat'l Avg:</span>
                      <span className={`font-mono font-bold ${
                        stat.level === 'critical' ? 'text-rose-400' : stat.level === 'warning' ? 'text-amber-400' : 'text-emerald-400'
                      }`}>
                        {stat.avg}% ({stat.level.toUpperCase()})
                      </span>
                    </div>
                  )}

                  {/* Metadata Indicators */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-400">
                    <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-800/80">
                      <span className="text-[10px] text-slate-500 block">Questions</span>
                      <span className="font-bold text-slate-200">{SUBJECT_QUESTION_COUNTS[meta.id] || 200} MCQs</span>
                    </div>
                    <div className="bg-slate-900/50 p-2 rounded-lg border border-slate-800/80">
                      <span className="text-[10px] text-slate-500 block">Subtopics</span>
                      <span className="font-bold text-slate-200">{meta.official_topics_count} Official</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 mt-4 border-t border-slate-800/80 grid grid-cols-3 gap-1.5">
                  <Link
                    href={`/practice/${meta.id}`}
                    className="py-2 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-[11px] text-center transition-colors"
                  >
                    Practice
                  </Link>
                  <Link
                    href={`/notes/${meta.id}`}
                    className="py-2 px-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-[11px] text-center transition-colors"
                  >
                    Notes & Traps
                  </Link>
                  <Link
                    href={`/ai-generator?subject=${meta.id}`}
                    className="py-2 px-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-bold text-[11px] text-center transition-colors flex items-center justify-center gap-1"
                  >
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    <span>AI Quiz</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Core Exam Simulator Modes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 md:p-8 backdrop-blur-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase text-emerald-400">
                Full CBT Examination Engine
              </span>
              <h2 className="text-2xl font-black text-white tracking-tight mt-1">
                Select Your Exam Simulator Mode
              </h2>
            </div>
            <Link
              href="/mock-test"
              className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1 font-mono"
            >
              <span>View Examination Rules & Scoring Formula</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 100 Qs Standard Official Mode */}
            <div className="p-5 rounded-xl border border-emerald-500/40 bg-emerald-950/20 space-y-3 relative overflow-hidden group">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500 text-slate-950">
                  OFFICIAL HEC FORMAT
                </span>
                <Clock className="w-4 h-4 text-emerald-400" />
              </div>
              <h3 className="font-extrabold text-lg text-white">100 MCQs / 120 Minutes</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                The authentic Virtual University CBT experience: 100 questions proportioned strictly by official weightage with real-time palette and countdown.
              </p>
              <Link
                href="/mock-test/live?mode=100"
                className="w-full py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider text-center block transition-colors"
              >
                Start Official Mock →
              </Link>
            </div>

            {/* Weakness Focused Drill */}
            <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/80 space-y-3 group hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  ANTI-FAILURE DRILL
                </span>
                <Flame className="w-4 h-4 text-rose-400" />
              </div>
              <h3 className="font-extrabold text-lg text-white">50-Q Critical Core Drill</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Focuses 70% of questions on the 4 lowest-scoring subjects (OS 33.8%, Networks 39.6%, DSA 40.2%, Databases 42.3%).
              </p>
              <Link
                href="/practice"
                className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider text-center block transition-colors"
              >
                Launch Drill →
              </Link>
            </div>

            {/* AI Custom Lab */}
            <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/80 space-y-3 group hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  KNOWLEDGE GRAPH AI
                </span>
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>
              <h3 className="font-extrabold text-lg text-white">Dynamic AI Scenario Lab</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Generates unlimited code-tracing, debugging, and scenario questions grounded in official subtopics and common misconceptions.
              </p>
              <Link
                href="/ai-generator"
                className="w-full py-2.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 font-bold text-xs uppercase tracking-wider text-center block transition-colors"
              >
                Open Question Lab →
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
