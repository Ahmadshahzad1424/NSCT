'use client';

import React from 'react';
import Link from 'next/link';
import { 
  FileText, 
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
  BookOpen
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

export default function NotesIndexPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pb-8 border-b border-white/[0.08]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300">
          <FileText className="w-3.5 h-3.5 text-emerald-400" />
          <span>Curriculum Cheat Sheets</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-zinc-100 tracking-tight">
          Curated Study Notes & Pitfall Guides
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Structured definitions, Common Traps & Confusions, and Quick Revision Cheat Sheets extracted directly from official syllabus documents.
        </p>
      </div>

      {/* Grid of 10 Subjects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SUBJECT_METAS.map((m) => {
          const Icon = ICONS_MAP[m.icon] || FileText;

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
                    <span className="text-[11px] font-mono text-zinc-400">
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
                    Key Definitions • Trap Matrix • Revision Bullets
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <Link
                  href={`/notes/${m.id}`}
                  className="w-full py-2 px-3 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Read Study Notes & Traps</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
