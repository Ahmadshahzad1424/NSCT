'use client';

import React from 'react';
import { ExternalLink, Youtube, Code, BookOpen } from 'lucide-react';
import { getMasterResources } from '@/lib/data-loader';

export default function MasterResourcesPage() {
  const data = getMasterResources();
  const subjects = data?.subjects || [];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Curated Video & Lab Directory</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Master Resources & Visual Guides
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
          Curated YouTube playlists (English + Urdu/Hindi) and interactive sandboxes across all 10 official subjects.
        </p>
      </div>

      {/* Grid of subjects */}
      <div className="space-y-6">
        {subjects.map((s: any) => (
          <div 
            key={s.subjectId}
            className="craft-card p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {s.subjectName}
              </h3>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                {s.weight}% Weight
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* English YouTube */}
              {s.youtubeEnglish && (
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Youtube className="w-4 h-4 text-rose-600" />
                      <span>YouTube (English)</span>
                    </span>
                    <a 
                      href={s.youtubeEnglish.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold flex items-center gap-1"
                    >
                      <span>Open Playlist</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-900">{s.youtubeEnglish.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.youtubeEnglish.description}</p>
                </div>
              )}

              {/* Urdu/Hindi YouTube */}
              {s.youtubeUrduHindi && (
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Youtube className="w-4 h-4 text-rose-600" />
                      <span>YouTube (Urdu / Hindi)</span>
                    </span>
                    <a 
                      href={s.youtubeUrduHindi.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-700 hover:text-emerald-800 font-semibold flex items-center gap-1"
                    >
                      <span>Open Playlist</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-900">{s.youtubeUrduHindi.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.youtubeUrduHindi.description}</p>
                </div>
              )}
            </div>

            {/* Practice Links */}
            {s.practiceLinks && s.practiceLinks.length > 0 && (
              <div className="pt-2">
                <span className="text-xs font-bold text-slate-600 block mb-2">
                  Interactive Practice Platforms & Sandboxes:
                </span>
                <div className="flex flex-wrap gap-2">
                  {s.practiceLinks.map((pl: any, idx: number) => (
                    <a
                      key={idx}
                      href={pl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 flex items-center gap-1.5 transition-colors"
                    >
                      <Code className="w-3 h-3 text-slate-500" />
                      <span>{pl.name}</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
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
