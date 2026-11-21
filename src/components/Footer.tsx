import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ExternalLink, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight">NSCT <span className="text-emerald-600 dark:text-emerald-400">MASTER</span></span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
                Community Edition
              </span>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-md">
              A comprehensive, independent preparation platform for the National Skill Competency Test (NSCT) conducted by HEC and Virtual University of Pakistan.
            </p>
            <div className="flex items-center gap-2 text-xs text-[var(--muted)] pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Grounded in official HEC syllabus & 2026 Virtual University exam reality.</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)] mb-3">Core Modules</h4>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li><Link href="/mock-test" className="hover:text-emerald-600 transition-colors">100-Q CBT Mock Simulator</Link></li>
              <li><Link href="/practice" className="hover:text-emerald-600 transition-colors">Subject & Topic Practice</Link></li>
              <li><Link href="/notes" className="hover:text-emerald-600 transition-colors">Quick Notes & Cheat Sheets</Link></li>
              <li><Link href="/mistakes" className="hover:text-emerald-600 transition-colors">Mistake Notebook (Error Bank)</Link></li>
              <li><Link href="/knowledge-map" className="hover:text-emerald-600 transition-colors">149-Topic Knowledge Graph</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--foreground)] mb-3">Official Links</h4>
            <ul className="space-y-2 text-sm text-[var(--muted)]">
              <li>
                <a href="https://hec.gov.pk" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 transition-colors flex items-center gap-1">
                  <span>HEC Pakistan</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://vu.edu.pk" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 transition-colors flex items-center gap-1">
                  <span>Virtual University</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://pasha.org.pk" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 transition-colors flex items-center gap-1">
                  <span>P@SHA Pakistan</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="https://pseb.org.pk" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-600 transition-colors flex items-center gap-1">
                  <span>PSEB IT Talent Pool</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--border)] mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--muted)] gap-4">
          <p>© {new Date().getFullYear()} NSCT Prep Master. Built with <Heart className="w-3 h-3 inline text-rose-500 fill-rose-500" /> for Pakistani Computing & IT Graduates.</p>
          <p>Unofficial community study platform. Not affiliated with HEC, VU, or PSEB.</p>
        </div>
      </div>
    </footer>
  );
}
