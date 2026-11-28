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
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <Link 
            href="/notes" 
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide block">
              {meta.weight}% Exam Weight • Study Notes
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {meta.name}
            </h1>
          </div>
        </div>

        <Link
          href={`/practice/${meta.id}`}
          className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors shadow-xs"
        >
          <BookOpen className="w-4 h-4" />
          <span>Practice MCQs</span>
          <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
        </Link>
      </div>

      {subtopics.length === 0 ? (
        <div className="text-center py-16 text-slate-500 text-sm">
          <p>No study notes found for this subject.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {subtopics.map((st: any, idx: number) => {
            const isOpen = openSubtopics[idx] ?? false;

            return (
              <div 
                key={idx}
                className="craft-card overflow-hidden"
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => toggleSubtopic(idx)}
                  className="w-full p-5 text-left flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-md bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">
                      {st.subtopic_num || idx + 1}
                    </span>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900">
                      {st.title}
                    </h3>
                  </div>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>

                {/* Collapsible Content */}
                {isOpen && (
                  <div className="p-6 pt-2 border-t border-slate-100 space-y-6">
                    {/* 1. Quick Notes */}
                    {st.quick_notes && st.quick_notes.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wide">
                          <Lightbulb className="w-4 h-4 text-emerald-700" />
                          <span>Core Theory & Key Notes</span>
                        </span>
                        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-700 leading-relaxed">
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
                        <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5 uppercase tracking-wide">
                          <AlertTriangle className="w-4 h-4 text-amber-700" />
                          <span>Common Distractor Traps & Pitfalls</span>
                        </span>
                        <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 space-y-1.5 text-xs text-amber-900 leading-relaxed">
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
                        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wide">
                          <Check className="w-4 h-4 text-emerald-700" />
                          <span>Quick Revision Keypoints</span>
                        </span>
                        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1 text-xs text-slate-700 leading-relaxed">
                          {st.cheat_sheet.map((cs: string, cIdx: number) => (
                            <p key={cIdx}>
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
