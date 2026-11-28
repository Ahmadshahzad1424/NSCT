import React from 'react';
import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-100">
          <div>
            <span className="font-bold text-base text-slate-900 block">
              NSCT Prep
            </span>
            <p className="text-xs text-slate-500 mt-1 max-w-md">
              A free, student-first preparation platform for Pakistan's Higher Education Commission (HEC) and Virtual University National Skill Competency Test.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-600 font-medium">
            <Link href="/mock-test" className="hover:text-emerald-700 transition-colors">
              100-Q CBT Exam
            </Link>
            <Link href="/practice" className="hover:text-emerald-700 transition-colors">
              10 Subjects
            </Link>
            <Link href="/notes" className="hover:text-emerald-700 transition-colors">
              Study Notes
            </Link>
            <Link href="/mistakes" className="hover:text-emerald-700 transition-colors">
              Mistake Bank
            </Link>
            <a
              href="https://github.com/Ahmadshahzad1424/NSCT"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-700 transition-colors inline-flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>Grounded in official HEC computing curricula • 2,144 MCQs • 149 Topics</span>
          <span>Zero-cost & Open Access for all Pakistani university students</span>
        </div>
      </div>
    </footer>
  );
}
