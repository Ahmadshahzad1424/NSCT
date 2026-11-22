'use client';

import React from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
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
  CheckCircle2,
  FileText
} from 'lucide-react';
import { SUBJECT_METAS } from '@/lib/data-loader';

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

export default function PracticeHubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-3 pb-8 border-b border-slate-800/80">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Self-Paced Mastery</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)] tracking-tight">
          Subject & Topic Practice Hub
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Master each domain individually with instant explanations, subtopic filtering, and Common Trap alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SUBJECT_METAS.map((m) => {
          const Icon = ICONS_MAP[m.icon] || BookOpen;

          return (
            <div 
              key={m.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 flex flex-col justify-between space-y-6 shadow-xs hover:shadow-md transition-all hover:border-emerald-500/50"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm"
                    style={{ backgroundColor: m.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-black px-2.5 py-1 rounded-full bg-[var(--accent)] text-[var(--foreground)] border border-[var(--border)]">
                    {m.weight}% Exam Weight
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[var(--foreground)]">
                    {m.number}. {m.name}
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-1 font-medium">
                    {m.official_topics_count} Official Subtopics • 200+ Practice MCQs
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border)] grid grid-cols-2 gap-2">
                <Link
                  href={`/practice/${m.id}`}
                  className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Practice MCQs</span>
                </Link>
                <Link
                  href={`/notes/${m.id}`}
                  className="py-2.5 px-3 rounded-xl border border-[var(--border)] hover:bg-[var(--accent)] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <FileText className="w-4 h-4 text-[var(--muted)]" />
                  <span>Study Notes</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
