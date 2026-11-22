import React from 'react';
import Link from 'next/link';
import { Terminal, ExternalLink, Github, Shield, Cpu, BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b] text-zinc-400 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand & Purpose */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-200">
                <Terminal className="w-3.5 h-3.5" />
              </div>
              <span className="font-semibold text-sm tracking-tight text-zinc-100">
                NSCT <span className="text-zinc-500 font-mono font-normal text-xs">2027</span>
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                v2.4 Production
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-md">
              Open-access, zero-cost examination preparation platform for Pakistan's Higher Education Commission (HEC) and Virtual University (VU) National Skill Competency Test. 
              Engineered with 2,144 syllabus-verified MCQs, 1:1 Computer-Based Test simulation, and diagnostic distractor traps.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs font-mono text-zinc-500">
              <a
                href="https://github.com/Ahmadshahzad1424/NSCT"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-300 transition-colors flex items-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
              <span>•</span>
              <a
                href="https://nsct.hec.gov.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-zinc-300 transition-colors flex items-center gap-1.5"
              >
                <ExternalLink className="w-3 h-3" />
                <span>HEC Portal</span>
              </a>
            </div>
          </div>

          {/* System Modules */}
          <div>
            <h4 className="text-[11px] font-mono font-medium uppercase text-zinc-300 tracking-wider mb-3">
              Core Modules
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/mock-test" className="text-zinc-400 hover:text-zinc-200 transition-colors">
                  100-Q CBT Exam Simulator
                </Link>
              </li>
              <li>
                <Link href="/practice" className="text-zinc-400 hover:text-zinc-200 transition-colors">
                  10-Subject Practice Drills
                </Link>
              </li>
              <li>
                <Link href="/knowledge-map" className="text-zinc-400 hover:text-zinc-200 transition-colors">
                  149-Topic Knowledge Graph
                </Link>
              </li>
              <li>
                <Link href="/ai-generator" className="text-zinc-400 hover:text-zinc-200 transition-colors">
                  Adaptive Scenario Engine
                </Link>
              </li>
              <li>
                <Link href="/notes" className="text-zinc-400 hover:text-zinc-200 transition-colors">
                  High-Yield Study Notes
                </Link>
              </li>
            </ul>
          </div>

          {/* Diagnostics & Verification */}
          <div>
            <h4 className="text-[11px] font-mono font-medium uppercase text-zinc-300 tracking-wider mb-3">
              Diagnostics & Data
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/mistakes" className="text-zinc-400 hover:text-zinc-200 transition-colors">
                  Error Notebook & Remediation
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="text-zinc-400 hover:text-zinc-200 transition-colors">
                  Readiness Index & Benchmarking
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-zinc-400 hover:text-zinc-200 transition-colors">
                  Video Directory & Official Curricula
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            Grounded in HEC Official Curricula 2026/2027 • 2,144 MCQs • 149 Subtopics
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>All 10 Computing Domains Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
