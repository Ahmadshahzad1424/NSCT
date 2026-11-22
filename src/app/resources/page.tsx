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
      <div className="border-b border-white/[0.08] pb-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300 mb-2">
          <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
          <span>Curated Video & Lab Directory</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-100 tracking-tight">
          Master Resources & Visual Guides
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
          Curated YouTube playlists (English + Urdu/Hindi) and interactive sandboxes across all 10 official subjects from the master curriculum specification.
        </p>
      </div>

      {/* Grid of subjects */}
      <div className="space-y-5">
        {subjects.map((s: any) => (
          <div 
            key={s.subjectId}
            className="saas-card rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <h3 className="text-base font-semibold text-zinc-100">
                {s.subjectName}
              </h3>
              <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                {s.weight}% Weight
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* English YouTube */}
              {s.youtubeEnglish && (
                <div className="p-3.5 rounded-lg bg-zinc-900/60 border border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                      <Youtube className="w-3.5 h-3.5 text-rose-500" />
                      <span>YouTube (English)</span>
                    </span>
                    <a 
                      href={s.youtubeEnglish.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-zinc-400 hover:text-white font-mono flex items-center gap-1 transition-colors"
                    >
                      <span>Open Playlist</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <h4 className="text-xs font-medium text-zinc-200">{s.youtubeEnglish.title}</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed">{s.youtubeEnglish.description}</p>
                </div>
              )}

              {/* Urdu/Hindi YouTube */}
              {s.youtubeUrduHindi && (
                <div className="p-3.5 rounded-lg bg-zinc-900/60 border border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                      <Youtube className="w-3.5 h-3.5 text-rose-500" />
                      <span>YouTube (Urdu / Hindi)</span>
                    </span>
                    <a 
                      href={s.youtubeUrduHindi.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-zinc-400 hover:text-white font-mono flex items-center gap-1 transition-colors"
                    >
                      <span>Open Playlist</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <h4 className="text-xs font-medium text-zinc-200">{s.youtubeUrduHindi.title}</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed">{s.youtubeUrduHindi.description}</p>
                </div>
              )}
            </div>

            {/* Practice Links */}
            {s.practiceLinks && s.practiceLinks.length > 0 && (
              <div className="pt-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block mb-2">
                  Interactive Practice Platforms & Sandboxes:
                </span>
                <div className="flex flex-wrap gap-2">
                  {s.practiceLinks.map((pl: any, idx: number) => (
                    <a
                      key={idx}
                      href={pl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-md border border-white/[0.08] bg-zinc-900/50 hover:bg-zinc-800 text-xs font-mono text-zinc-300 flex items-center gap-1.5 transition-colors"
                    >
                      <Code className="w-3 h-3 text-zinc-400" />
                      <span>{pl.name}</span>
                      <ExternalLink className="w-2.5 h-2.5 text-zinc-500" />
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
