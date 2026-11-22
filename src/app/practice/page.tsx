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
  Cpu, 
  ShieldCheck, 
  FileText,
  Layers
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
  Cpu,
  ShieldCheck,
};

export default function PracticeHubPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pb-8 border-b border-white/[0.08]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300">
          <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
          <span>Curriculum Mastery Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-zinc-100 tracking-tight">
          10 Official Computing Domains
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Master each syllabus area individually with 2,144 verified MCQs, subtopic filtering, instant explanations, and distractor trap diagnostics.
        </p>
      </div>

      {/* Grid of 10 Subjects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SUBJECT_METAS.map((m) => {
          const Icon = ICONS_MAP[m.icon] || BookOpen;

          return (
            <div 
              key={m.id}
              className="saas-card rounded-xl p-5 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-300">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono font-medium text-zinc-400">
                      Domain {m.number}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800">
                    {m.weight}% Weight
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    {m.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 font-mono">
                    {m.official_topics_count} Subtopics • 200+ Practice MCQs
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06] grid grid-cols-2 gap-2">
                <Link
                  href={`/practice/${m.id}`}
                  className="py-2 px-3 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Practice MCQs</span>
                </Link>
                <Link
                  href={`/notes/${m.id}`}
                  className="py-2 px-3 rounded-lg border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-zinc-400" />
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
