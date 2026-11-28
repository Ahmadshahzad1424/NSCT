import React from 'react';
import Link from 'next/link';
import { Terminal, ExternalLink, ShieldCheck, Heart, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#070a12] text-slate-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Purpose */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-black text-lg tracking-tight text-white">
                NSCT<span className="text-emerald-400">2027</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                CBT Terminal
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Pakistan's open-access, zero-cost, client-first test preparation platform for the 
              Higher Education Commission (HEC) and Virtual University (VU) National Skill Competency Test. 
              Engineered with 2,144 verified MCQs, 1:1 exam room simulation, and deep Knowledge Graph diagnostics.
            </p>
            <div className="pt-1 flex items-center gap-3 text-xs text-slate-400">
              <a
                href="https://github.com/Ahmadshahzad1424/NSCT"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors flex items-center gap-1 font-mono"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
              <span>•</span>
              <a
                href="https://nsct.hec.gov.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors flex items-center gap-1 font-mono"
              >
                <ExternalLink className="w-3 h-3" />
                <span>HEC Portal</span>
              </a>
            </div>
          </div>

          {/* Core Modules */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase text-white tracking-wider mb-3">
              Preparation Modules
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/mock-test" className="hover:text-emerald-400 transition-colors">
                  1:1 CBT Exam Simulator (100 Qs)
                </Link>
              </li>
              <li>
                <Link href="/practice" className="hover:text-emerald-400 transition-colors">
                  Subject Practice & Trap Alerts
                </Link>
              </li>
              <li>
                <Link href="/knowledge-map" className="hover:text-emerald-400 transition-colors">
                  149-Topic Knowledge Graph
                </Link>
              </li>
              <li>
                <Link href="/ai-generator" className="hover:text-emerald-400 transition-colors">
                  AI Question Lab & Scenarios
                </Link>
              </li>
              <li>
                <Link href="/notes" className="hover:text-emerald-400 transition-colors">
                  Topic Cheat Sheets & Traps
                </Link>
              </li>
            </ul>
          </div>

          {/* Diagnostics & Resources */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase text-white tracking-wider mb-3">
              Diagnostics & Data
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/mistakes" className="hover:text-rose-400 transition-colors">
                  Mistake Bank & Error Review
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="hover:text-emerald-400 transition-colors">
                  Readiness Index (0–100 Score)
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-emerald-400 transition-colors">
                  Curated YouTube Playlists
                </Link>
              </li>
              <li>
                <span className="text-[11px] text-slate-400 font-mono block mt-3">
                  Format: 100 MCQs in 120 Mins<br />
                  2026 National Avg: 46.28%
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 mt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© 2026–2027 NSCT Preparation Terminal. MIT Licensed Open Source Platform.</p>
          <p className="flex items-center gap-1 font-mono text-[11px]">
            <span>100% In-Memory Client Jamstack</span>
            <span>•</span>
            <span className="text-emerald-400">Zero Server Cost</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
