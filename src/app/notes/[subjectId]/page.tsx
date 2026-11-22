'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  ArrowLeft, 
  FileText, 
  AlertTriangle, 
  Lightbulb, 
  BookOpen, 
  Check, 
  ChevronDown, 
  ChevronUp,
  ArrowRight
} from 'lucide-react';
import { SUBJECT_METAS, getSubjectNotes } from '@/lib/data-loader';

export default function SubjectNotesDetailPage() {
  const params = useParams();
  const subjectId = params.subjectId as string;
  const meta = SUBJECT_METAS.find((m) => m.id === subjectId) || SUBJECT_METAS[0];
  const notesData = getSubjectNotes(subjectId);

  const [openSubtopics, setOpenSubtopics] = useState<Record<number, boolean>>({ 0: true, 1: true });

  const toggleSubtopic = (idx: number) => {
    setOpenSubtopics((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const subtopics = notesData?.subtopics || [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-3">
          <Link 
            href="/notes" 
            className="p-2 rounded-lg border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
              {meta.weight}% Exam Weight • Study Hub
            </span>
            <h1 className="text-xl sm:text-2xl font-semibold text-zinc-100">
              {meta.name}
            </h1>
          </div>
        </div>

        <Link
          href={`/practice/${meta.id}`}
          className="px-3.5 py-2 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Practice {meta.name} MCQs</span>
          <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
        </Link>
      </div>

      {subtopics.length === 0 ? (
        <div className="text-center py-16 text-xs font-mono text-zinc-500">
          <p>No study notes found for this domain.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {subtopics.map((st: any, idx: number) => {
            const isOpen = openSubtopics[idx] ?? false;

            return (
              <div 
                key={idx}
                className="saas-card rounded-xl overflow-hidden transition-all"
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => toggleSubtopic(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between hover:bg-zinc-900/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-xs flex items-center justify-center shrink-0">
                      {st.subtopic_num || idx + 1}
                    </span>
                    <h3 className="font-semibold text-sm sm:text-base text-zinc-100">
                      {st.title}
                    </h3>
                  </div>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                </button>

                {/* Collapsible Content */}
                {isOpen && (
                  <div className="p-5 pt-1 border-t border-white/[0.06] space-y-5">
                    {/* 1. Quick Notes */}
                    {st.quick_notes && st.quick_notes.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5 text-zinc-400" />
                          <span>Core Theory & Key Definitions</span>
                        </span>
                        <div className="p-3.5 rounded-lg bg-zinc-950/80 border border-white/[0.06] space-y-1.5 text-xs text-zinc-300 leading-relaxed">
                          {st.quick_notes.map((note: string, nIdx: number) => (
                            <p key={nIdx}>
                              • {note}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 2. Common Traps & Confusions */}
                    {st.traps && st.traps.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                          <span>Common Distractor Traps & Exam Pitfalls</span>
                        </span>
                        <div className="p-3.5 rounded-lg bg-amber-500/5 border border-amber-500/20 space-y-1.5 text-xs text-amber-200/90 leading-relaxed">
                          {st.traps.map((trap: string, tIdx: number) => (
                            <p key={tIdx}>
                              ⚠️ {trap}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 3. Quick Revision Cheat Sheet */}
                    {st.cheat_sheet && st.cheat_sheet.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Rapid Revision Keypoints</span>
                        </span>
                        <div className="p-3.5 rounded-lg bg-zinc-900/60 border border-white/[0.06] space-y-1 text-xs text-zinc-300 leading-relaxed font-mono">
                          {st.cheat_sheet.map((cs: string, cIdx: number) => (
                            <p key={cIdx} className="text-zinc-300">
                              ✓ {cs}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
