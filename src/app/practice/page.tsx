'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, FileText, ArrowRight } from 'lucide-react';
import { SUBJECT_METAS } from '@/lib/data-loader';

export default function PracticeHubPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 pb-8 border-b border-slate-200">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Self-Paced Subject Mastery</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          10 Official Computing Domains
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Master each syllabus area individually with 2,144 verified MCQs, subtopic filtering, instant explanations, and Common Trap alerts.
        </p>
      </div>

      {/* Grid of 10 Subjects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SUBJECT_METAS.map((m) => (
          <div 
            key={m.id}
            className="craft-card p-6 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Domain {m.number}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {m.weight}% Weight
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {m.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {m.questionsCount} Practice MCQs • {m.official_topics_count} Subtopics
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
              <Link
                href={`/practice/${m.id}`}
                className="py-2 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Practice</span>
              </Link>
              <Link
                href={`/notes/${m.id}`}
                className="py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                <span>Notes</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
