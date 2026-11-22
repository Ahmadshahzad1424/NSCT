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
  Cpu,
  Menu,
  X
} from 'lucide-react';
import { useProgressStore } from '@/lib/store/useProgressStore';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const mistakes = useProgressStore((state) => state.mistakes);
  const mistakeCount = Object.keys(mistakes).length;

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { href: '/mock-test', label: 'CBT Simulator' },
    { href: '/practice', label: 'Practice & Traps' },
    { href: '/knowledge-map', label: 'Knowledge Graph', badge: '149 Topics' },
    { href: '/ai-generator', label: 'Adaptive Engine' },
    { href: '/notes', label: 'Revision Notes' },
    { href: '/analytics', label: 'Cohort Analytics' },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#09090b]/90 border-b border-white/[0.08] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo & Platform Label */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/[0.12] flex items-center justify-center text-emerald-400 group-hover:border-emerald-500/40 transition-colors">
                <Terminal className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm tracking-tight text-white">
                  NSCT<span className="text-zinc-400">2027</span>
                </span>
                <span className="hidden sm:inline-block w-px h-3.5 bg-zinc-800"></span>
                <span className="hidden sm:inline-block text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                  HEC Preparation Terminal
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? 'text-white bg-zinc-800/80 border border-white/[0.1]'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Widgets */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Mistake Bank Counter */}
            <Link
              href="/mistakes"
              className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-colors flex items-center gap-1.5 border ${
                mistakeCount > 0
                  ? 'bg-rose-950/30 text-rose-300 border-rose-500/30 hover:border-rose-500/50'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-700'
              }`}
              title="Review Question Mistakes"
            >
              <AlertTriangle className={`w-3.5 h-3.5 ${mistakeCount > 0 ? 'text-rose-400' : 'text-zinc-500'}`} />
              <span>Mistakes</span>
              {mounted && mistakeCount > 0 && (
                <span className="px-1.5 py-0.2 rounded text-[10px] bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
                  {mistakeCount}
                </span>
              )}
            </Link>

            {/* Live CBT Exam CTA */}
            <Link
              href="/mock-test/live"
              className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-white hover:bg-zinc-200 text-zinc-950 transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>Launch Mock CBT</span>
            </Link>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/mock-test/live"
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-white text-zinc-950"
            >
              CBT Test
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-900 border border-zinc-800 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-zinc-800 bg-[#09090b]/95 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-1 animate-in slide-in-from-top-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                  isActive 
                    ? 'text-white bg-zinc-800/80 border border-white/[0.1]' 
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
          
          <div className="pt-3 mt-2 border-t border-zinc-800 flex items-center justify-between px-1">
            <Link
              href="/mistakes"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-mono text-rose-400 flex items-center gap-1.5"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Mistakes ({mounted ? mistakeCount : 0})</span>
            </Link>
            <Link
              href="/resources"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs text-zinc-400 hover:text-white"
            >
              External Resources →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
