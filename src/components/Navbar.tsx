'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Terminal,
  Clock, 
  BookOpen, 
  FileText, 
  AlertTriangle, 
  Network, 
  BarChart3, 
  Sparkles,
  Menu,
  X,
  Zap,
  Target
} from 'lucide-react';
import { useProgressStore } from '@/lib/store/useProgressStore';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const mistakes = useProgressStore((state) => state.mistakes);
  const mistakeCount = Object.keys(mistakes).length;
  const completedCount = useProgressStore((state) => state.completedQuestionsCount);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { href: '/mock-test', label: 'CBT Exam Simulator', icon: Clock, badge: '100 Qs' },
    { href: '/practice', label: 'Practice & Traps', icon: BookOpen },
    { href: '/knowledge-map', label: 'Knowledge Graph', icon: Network, badge: '149 Topics' },
    { href: '/ai-generator', label: 'AI Question Lab', icon: Sparkles, highlight: true },
    { href: '/notes', label: 'Cheat Sheets', icon: FileText },
    { href: '/analytics', label: 'Readiness Index', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#090d16]/85 border-b border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform border border-emerald-400/30">
                <Terminal className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-lg tracking-tight text-white">
                    NSCT<span className="text-emerald-400">2027</span>
                  </span>
                  <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                    CBT PRO
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 tracking-wider uppercase font-semibold">
                  HEC / VU Test Prep Terminal
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded-full font-mono bg-slate-800 text-slate-300 border border-slate-700">
                      {link.badge}
                    </span>
                  )}
                  {link.highlight && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Widgets */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Mistake Bank Button */}
            <Link
              href="/mistakes"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 border ${
                mistakeCount > 0
                  ? 'bg-rose-500/10 text-rose-300 border-rose-500/30 hover:bg-rose-500/20'
                  : 'bg-slate-800/40 text-slate-400 border-slate-800 hover:bg-slate-800'
              }`}
              title="Mistake Bank: Review & Clear Inaccurate Answers"
            >
              <AlertTriangle className={`w-3.5 h-3.5 ${mistakeCount > 0 ? 'text-rose-400' : 'text-slate-500'}`} />
              <span>Mistakes</span>
              {mounted && mistakeCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-rose-500 text-white">
                  {mistakeCount}
                </span>
              )}
            </Link>

            {/* Live CBT Simulation CTA */}
            <Link
              href="/mock-test/live"
              className="px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 shadow-md shadow-emerald-500/20 hover:scale-[1.02] transition-all flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-slate-950 animate-ping"></span>
              <span>Live CBT Exam</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/mock-test/live"
              className="px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-500 text-slate-950"
            >
              CBT Test
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-[#090d16] px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-emerald-400" />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <Link
              href="/mistakes"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold text-rose-400 flex items-center gap-1.5"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Mistakes ({mounted ? mistakeCount : 0})</span>
            </Link>
            <Link
              href="/resources"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold text-slate-400 hover:text-white"
            >
              External Resources →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
