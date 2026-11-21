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
  Layers,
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div className="flex items-center gap-3">
          <Link href="/notes" className="p-2 rounded-xl border border-[var(--border)] hover:bg-[var(--accent)] text-[var(--muted)]">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
              {meta.weight}% Exam Weight • Study Hub
            </span>
            <h1 className="text-2xl font-black text-[var(--foreground)]">
              {meta.name}
            </h1>
          </div>
        </div>

        <Link
          href={`/practice/${meta.id}`}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-sm transition-colors"
        >
          <BookOpen className="w-4 h-4" />
          <span>Practice {meta.name} MCQs</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {subtopics.length === 0 ? (
        <div className="text-center py-16 text-[var(--muted)]">
          <p>No notes found for this subject.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {subtopics.map((st: any, idx: number) => {
            const isOpen = openSubtopics[idx] ?? false;

            return (
              <div 
                key={idx}
                className="rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden shadow-xs"
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => toggleSubtopic(idx)}
                  className="w-full p-5 text-left flex items-center justify-between hover:bg-[var(--accent)]/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[var(--accent)] text-[var(--foreground)] font-black text-xs flex items-center justify-center shrink-0">
                      {st.subtopic_num || idx + 1}
                    </span>
                    <h3 className="font-extrabold text-base text-[var(--foreground)]">
                      {st.title}
                    </h3>
                  </div>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-[var(--muted)]" /> : <ChevronDown className="w-5 h-5 text-[var(--muted)]" />}
                </button>

                {/* Collapsible Content */}
                {isOpen && (
                  <div className="p-6 pt-2 border-t border-[var(--border)] space-y-6">
                    {/* 1. Quick Notes */}
                    {st.quick_notes && st.quick_notes.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          <Lightbulb className="w-4 h-4" />
                          <span>Quick Notes & Essential Theory</span>
                        </div>
                        <div className="p-4 rounded-xl bg-[var(--accent)]/40 border border-[var(--border)] space-y-2 text-xs leading-relaxed">
                          {st.quick_notes.map((note: string, nIdx: number) => (
                            <p key={nIdx} className="text-[var(--foreground)] font-medium">
                              • {note}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 2. Common Traps & Confusions */}
                    {st.traps && st.traps.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-rose-700 dark:text-rose-300">
                          <AlertTriangle className="w-4 h-4" />
                          <span>Common Traps & Confusions (Danger Zones)</span>
                        </div>
                        <div className="p-4 rounded-xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 space-y-2 text-xs leading-relaxed">
                          {st.traps.map((trap: string, tIdx: number) => (
                            <p key={tIdx} className="text-rose-900 dark:text-rose-200 font-medium">
                              ⚠️ {trap}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 3. Quick Revision Cheat Sheet */}
                    {st.cheat_sheet && st.cheat_sheet.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                          <Check className="w-4 h-4" />
                          <span>Quick Revision Cheat Sheet</span>
                        </div>
                        <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/40 space-y-1.5 text-xs leading-relaxed">
                          {st.cheat_sheet.map((cs: string, cIdx: number) => (
                            <p key={cIdx} className="text-indigo-950 dark:text-indigo-200 font-medium">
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
