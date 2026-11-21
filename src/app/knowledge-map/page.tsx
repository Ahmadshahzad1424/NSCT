'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Network, 
  Search, 
  AlertTriangle, 
  BookOpen, 
  Layers, 
  ArrowRight,
  Filter,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { getKnowledgeGraph, SUBJECT_METAS } from '@/lib/data-loader';

export default function KnowledgeGraphPage() {
  const kg = useMemo(() => getKnowledgeGraph(), []);
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const allNodes = useMemo(() => Object.values(kg.nodes), [kg]);

  // Filter nodes
  const filteredNodes = useMemo(() => {
    return allNodes.filter((n) => {
      if (selectedSubject !== 'ALL' && n.subjectId !== selectedSubject) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesLabel = n.label.toLowerCase().includes(q);
        const matchesDesc = (n.description || '').toLowerCase().includes(q);
        const matchesExp = (n.explanation || '').toLowerCase().includes(q);
        return matchesLabel || matchesDesc || matchesExp;
      }
      return true;
    });
  }, [allNodes, selectedSubject, searchQuery]);

  const selectedNode = selectedNodeId ? kg.nodes[selectedNodeId] : null;

  // Find traps connected to the selected node
  const connectedTraps = useMemo(() => {
    if (!selectedNodeId) return [];
    const trapEdges = kg.edges.filter(
      (e) => e.relation === 'HAS_TRAP' && (e.source === selectedNodeId || e.target === selectedNodeId)
    );
    return trapEdges
      .map((e) => (e.source === selectedNodeId ? kg.nodes[e.target] : kg.nodes[e.source]))
      .filter(Boolean);
  }, [kg, selectedNodeId]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-[var(--border)] pb-6 max-w-3xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 mb-2">
          <Network className="w-3.5 h-3.5" />
          <span>Curriculum Topology</span>
        </div>
        <h1 className="text-3xl font-black text-[var(--foreground)] tracking-tight">
          NSCT 149-Topic Knowledge Graph
        </h1>
        <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
          Explore the official HEC computing curriculum topology: 10 subjects, 136 core domains, and 415 interconnected Common Trap nodes.
        </p>
      </div>

      {/* Control Bar: Search & Subject Filter */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-8 relative">
          <Search className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search concepts, algorithms, traps (e.g. 'Deadlock', 'Virtual Memory', 'Dijkstra', 'XSS')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs sm:text-sm font-medium text-[var(--foreground)] focus:outline-emerald-500"
          />
        </div>

        <div className="sm:col-span-4">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full py-2.5 px-3 rounded-xl border border-[var(--border)] bg-[var(--card)] text-xs sm:text-sm font-bold text-[var(--foreground)]"
          >
            <option value="ALL">All 10 Subjects ({allNodes.length} nodes)</option>
            {SUBJECT_METAS.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Graph Grid & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Nodes Grid (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-[var(--muted)]">
            <span>Showing {filteredNodes.length} Graph Nodes</span>
            <span>Click any node to inspect connections</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[650px] overflow-y-auto pr-1">
            {filteredNodes.map((n) => {
              const isSelected = selectedNodeId === n.id;
              const isTrap = n.type === 'TRAP';
              const isSubject = n.type === 'SUBJECT';

              let badgeStyle = 'border-[var(--border)] bg-[var(--card)] hover:border-slate-400';
              if (isSelected) {
                badgeStyle = 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20';
              } else if (isTrap) {
                badgeStyle = 'border-rose-200 dark:border-rose-900/30 bg-rose-50/40 dark:bg-rose-950/20';
              } else if (isSubject) {
                badgeStyle = 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/30 font-black';
              }

              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setSelectedNodeId(n.id)}
                  className={`p-4 rounded-xl border text-left transition-all space-y-1.5 shadow-2xs ${badgeStyle}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      isTrap 
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' 
                        : isSubject 
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' 
                        : 'bg-[var(--accent)] text-[var(--muted)]'
                    }`}>
                      {n.type}
                    </span>
                    {n.weight && (
                      <span className="text-[10px] font-bold text-[var(--muted)]">{n.weight}% Weight</span>
                    )}
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-[var(--foreground)] line-clamp-2 leading-snug">
                    {n.label}
                  </h4>

                  {n.subjectName && (
                    <span className="text-[11px] text-[var(--muted)] font-medium block truncate">
                      {n.subjectName}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Node Inspector Panel (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-6 shadow-sm sticky top-24">
          {selectedNode ? (
            <div className="space-y-5 animate-in fade-in">
              <div className="space-y-2 border-b border-[var(--border)] pb-4">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {selectedNode.type} Node
                </span>
                <h3 className="text-xl font-black text-[var(--foreground)]">
                  {selectedNode.label}
                </h3>
                {selectedNode.subjectName && (
                  <p className="text-xs text-[var(--muted)] font-medium">
                    Subject: {selectedNode.subjectName}
                  </p>
                )}
              </div>

              {selectedNode.description && (
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] block">Description</span>
                  <p className="text-xs text-[var(--foreground)] leading-relaxed">
                    {selectedNode.description}
                  </p>
                </div>
              )}

              {selectedNode.explanation && (
                <div className="p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 space-y-1 text-xs">
                  <span className="font-bold text-rose-800 dark:text-rose-200 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Common Distractor Trap:</span>
                  </span>
                  <p className="text-rose-950 dark:text-rose-200 leading-relaxed">
                    {selectedNode.explanation}
                  </p>
                </div>
              )}

              {/* Connected Traps */}
              {connectedTraps.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 block">
                    Connected Traps ({connectedTraps.length}):
                  </span>
                  <div className="space-y-1.5 max-h-48 overflow-y-auto">
                    {connectedTraps.map((ct: any) => (
                      <div key={ct.id} className="p-2.5 rounded-lg border border-[var(--border)] bg-[var(--accent)]/40 text-xs">
                        <span className="font-bold text-[var(--foreground)] block">⚠️ {ct.label}</span>
                        {ct.explanation && (
                          <span className="text-[11px] text-[var(--muted)] block mt-0.5 line-clamp-2">{ct.explanation}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action buttons */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Link
                  href={`/practice/${selectedNode.subjectId}`}
                  className="py-2.5 px-3 rounded-xl border border-[var(--border)] hover:bg-[var(--accent)] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-[var(--muted)]" />
                  <span>Practice Questions</span>
                </Link>
                <Link
                  href={`/ai-generator?nodeId=${selectedNode.id}`}
                  className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Quiz</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <Network className="w-10 h-10 text-[var(--muted)] mx-auto opacity-50" />
              <h4 className="font-bold text-sm text-[var(--foreground)]">No Node Selected</h4>
              <p className="text-xs text-[var(--muted)]">
                Select any concept, subtopic, or trap node on the left to inspect its curriculum relationships and danger zones.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
