'use client';

import React from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  FileText, 
  ArrowRight,
  Brain,
  Code2,
  Binary,
  Database,
  GitBranch,
  Globe,
  Network,
  Sparkles,
  Cpu,
  ShieldCheck 
} from 'lucide-react';
import { SUBJECT_METAS } from '@/lib/data-loader';

function DomainIcon({ iconName, className = "w-4 h-4" }: { iconName: string; className?: string }) {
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

export default function PracticeHubPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pb-8 border-b border-slate-200">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Self-Paced Subject Mastery</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-[#0b132b] tracking-tight">
          10 Official Computing Domains
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Master each syllabus area individually with 2,144 verified MCQs, subtopic filtering, instant explanations, and official Common Distractor Traps.
        </p>
      </div>

      {/* Grid of 10 Subjects with Weight Bars & Real Hierarchy */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SUBJECT_METAS.map((m) => (
          <div 
            key={m.id}
            className="craft-card p-6 flex flex-col justify-between space-y-5 hover:border-emerald-600 transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="space-y-4">
              {/* Header: Domain Number + Weight Badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Domain {m.number}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                  {m.weight}% Weight ({m.weight} Qs)
                </span>
              </div>

              {/* Weight Visual Bar */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${m.weight * 4}%` }}
                ></div>
              </div>

              {/* Title with Icon */}
              <div className="flex items-start gap-3 pt-1">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <DomainIcon iconName={m.icon} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0b132b] leading-snug">
                    {m.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60 text-xs">
                      {m.questionsCount} MCQs
                    </span>
                    <span className="text-slate-500 font-medium text-xs">
                      {m.official_topics_count} subtopics
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
              <Link
                href={`/practice/${m.id}`}
                className="py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-all duration-150 shadow-xs hover:shadow"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Practice MCQs</span>
              </Link>
              <Link
                href={`/notes/${m.id}`}
                className="py-2.5 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                <span>Notes & Traps</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
