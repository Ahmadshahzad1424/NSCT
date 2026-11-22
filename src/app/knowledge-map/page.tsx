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
  Terminal,
  Cpu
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
      <div className="border-b border-white/[0.08] pb-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300 mb-2">
          <Network className="w-3.5 h-3.5 text-emerald-400" />
          <span>Curriculum Topology & Trap Explorer</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-100 tracking-tight">
          NSCT 149-Topic Knowledge Graph
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
          Official HEC computing curriculum topology: 10 subjects, 136 core domains, and 415 interconnected Common Trap distractor nodes.
        </p>
      </div>

      {/* Control Bar: Search & Subject Filter */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-8 relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search concepts, algorithms, traps (e.g. 'Deadlock', 'Virtual Memory', 'Dijkstra', 'XSS')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/80 text-xs sm:text-sm font-mono text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-700"
          />
        </div>

        <div className="sm:col-span-4">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full py-2 px-3 rounded-lg border border-zinc-800 bg-zinc-900 text-xs font-mono text-zinc-300 focus:outline-none focus:border-zinc-700"
          >
            <option value="ALL">All 10 Subjects ({allNodes.length} nodes)</option>
            {SUBJECT_METAS.map((m) => (
              <option key={m.id} value={m.id}>{m.number}. {m.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Graph Grid & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Nodes Grid (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
            <span>{filteredNodes.length} Graph Nodes</span>
            <span>Click any node to inspect connections</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[650px] overflow-y-auto pr-1">
            {filteredNodes.map((n) => {
              const isSelected = selectedNodeId === n.id;
              const isTrap = n.type === 'TRAP';
              const isSubject = n.type === 'SUBJECT';

              let badgeStyle = 'border-white/[0.06] bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/70';
              if (isSelected) {
                badgeStyle = 'border-emerald-500/80 bg-zinc-900 ring-1 ring-emerald-500/40';
              } else if (isTrap) {
                badgeStyle = 'border-amber-500/20 bg-amber-500/5 hover:border-amber-500/40';
              } else if (isSubject) {
                badgeStyle = 'border-white/[0.1] bg-zinc-900';
              }

              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setSelectedNodeId(n.id)}
                  className={`p-3.5 rounded-lg border text-left transition-all space-y-1.5 ${badgeStyle}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded ${
                      isTrap 
                        ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' 
                        : isSubject 
                        ? 'bg-zinc-800 text-zinc-300 border border-zinc-700' 
                        : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
                    }`}>
                      {n.type}
                    </span>
                    {n.weight && (
                      <span className="text-[10px] font-mono text-zinc-500">{n.weight}% Weight</span>
                    )}
                  </div>

                  <h4 className="text-xs sm:text-sm font-medium text-zinc-200 line-clamp-2 leading-snug">
                    {n.label}
                  </h4>

                  {n.subjectName && (
                    <span className="text-[11px] font-mono text-zinc-500 block truncate">
                      {n.subjectName}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Node Inspector Panel (5 cols) */}
        <div className="lg:col-span-5 saas-card rounded-xl p-5 space-y-5 sticky top-24">
          {selectedNode ? (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-1.5 border-b border-white/[0.06] pb-3.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                  {selectedNode.type} Node
                </span>
                <h3 className="text-lg font-semibold text-zinc-100">
                  {selectedNode.label}
                </h3>
                {selectedNode.subjectName && (
                  <p className="text-xs font-mono text-zinc-500">
                    Domain: {selectedNode.subjectName}
                  </p>
                )}
              </div>

              {selectedNode.description && (
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Curriculum Specification
                  </span>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                    {selectedNode.description}
                  </p>
                </div>
              )}

              {selectedNode.explanation && (
                <div className="p-3 rounded-md bg-amber-500/5 border border-amber-500/20 space-y-1 text-xs">
                  <span className="font-mono text-[10px] uppercase text-amber-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Distractor Misconception:</span>
                  </span>
                  <p className="text-zinc-300 leading-relaxed font-sans">
                    {selectedNode.explanation}
                  </p>
                </div>
              )}

              {/* Connected Traps */}
              {connectedTraps.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                    Interconnected Distractor Traps ({connectedTraps.length})
                  </span>
                  <div className="space-y-1.5">
                    {connectedTraps.map((t) => (
                      <div 
                        key={t.id} 
                        onClick={() => setSelectedNodeId(t.id)}
                        className="p-2.5 rounded-lg border border-amber-500/20 bg-amber-500/5 hover:border-amber-500/40 text-xs cursor-pointer transition-colors"
                      >
                        <div className="font-medium text-amber-300">{t.label}</div>
                        {t.explanation && (
                          <div className="text-[11px] text-zinc-400 line-clamp-2 mt-0.5">{t.explanation}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="pt-3 border-t border-white/[0.06] flex items-center gap-2">
                <Link
                  href={`/practice/${selectedNode.subjectId}`}
                  className="w-full py-2 px-3 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Practice this Domain</span>
                </Link>
                <Link
                  href={`/ai-generator?nodeId=${selectedNode.id}`}
                  className="w-full py-2 px-3 rounded-lg border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Cpu className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Generate Scenario</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="py-16 text-center space-y-3">
              <Network className="w-8 h-8 text-zinc-600 mx-auto" />
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-zinc-300">No Node Selected</h4>
                <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                  Select any curriculum domain or distractor trap on the left to inspect its definition and edge relationships.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
