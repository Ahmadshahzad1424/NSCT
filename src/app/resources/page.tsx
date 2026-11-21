'use client';

import React from 'react';
import { 
  ExternalLink, 
  Youtube, 
  Code, 
  BookOpen, 
  ShieldCheck, 
  GraduationCap 
} from 'lucide-react';
import { getMasterResources } from '@/lib/data-loader';

export default function MasterResourcesPage() {
  const data = getMasterResources();
  const subjects = data?.subjects || [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-[var(--border)] pb-6 max-w-3xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Curated Video & Lab Directory</span>
        </div>
        <h1 className="text-3xl font-black text-[var(--foreground)] tracking-tight">
          Master Resources & Visual Guides
        </h1>
        <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
          Hand-picked YouTube playlists (English + Urdu/Hindi) and interactive sandboxes across all 10 official subjects from File 00.
        </p>
      </div>

      {/* Grid of subjects */}
      <div className="space-y-6">
        {subjects.map((s: any) => (
          <div 
            key={s.subjectId}
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-5 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <h3 className="text-lg font-bold text-[var(--foreground)]">
                {s.subjectName}
              </h3>
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-[var(--accent)] text-[var(--muted)]">
                {s.weight}% Weight
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* English YouTube */}
              {s.youtubeEnglish && (
                <div className="p-4 rounded-xl bg-[var(--accent)]/40 border border-[var(--border)] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-600 flex items-center gap-1.5">
                      <Youtube className="w-4 h-4" />
                      <span>YouTube (English)</span>
                    </span>
                    <a 
                      href={s.youtubeEnglish.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-600 font-bold hover:underline flex items-center gap-1"
                    >
                      <span>Open Playlist</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <h4 className="text-sm font-bold text-[var(--foreground)]">{s.youtubeEnglish.title}</h4>
                  <p className="text-xs text-[var(--muted)]">{s.youtubeEnglish.description}</p>
                </div>
              )}

              {/* Urdu/Hindi YouTube */}
              {s.youtubeUrduHindi && (
                <div className="p-4 rounded-xl bg-[var(--accent)]/40 border border-[var(--border)] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-600 flex items-center gap-1.5">
                      <Youtube className="w-4 h-4" />
                      <span>YouTube (Urdu / Hindi)</span>
                    </span>
                    <a 
                      href={s.youtubeUrduHindi.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-600 font-bold hover:underline flex items-center gap-1"
                    >
                      <span>Open Playlist</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <h4 className="text-sm font-bold text-[var(--foreground)]">{s.youtubeUrduHindi.title}</h4>
                  <p className="text-xs text-[var(--muted)]">{s.youtubeUrduHindi.description}</p>
                </div>
              )}
            </div>

            {/* Practice Links */}
            {s.practiceLinks && s.practiceLinks.length > 0 && (
              <div className="pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] block mb-2">
                  Interactive Practice Platforms & Sandboxes:
                </span>
                <div className="flex flex-wrap gap-2">
                  {s.practiceLinks.map((pl: any, idx: number) => (
                    <a
                      key={idx}
                      href={pl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--accent)] text-xs font-bold text-[var(--foreground)] flex items-center gap-1.5 transition-colors"
                    >
                      <Code className="w-3 h-3 text-emerald-600" />
                      <span>{pl.name}</span>
                      <ExternalLink className="w-3 h-3 text-[var(--muted)]" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
