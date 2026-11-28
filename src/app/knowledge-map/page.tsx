'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  Network, 
  Search, 
  AlertTriangle, 
  BookOpen, 
  ArrowRight
} from 'lucide-react';
import { getKnowledgeGraph, SUBJECT_METAS } from '@/lib/data-loader';

export default function KnowledgeGraphPage() {
  const kg = useMemo(() => getKnowledgeGraph(), []);
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const allNodes = useMemo(() => Object.values(kg.nodes), [kg]);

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2">
          <Network className="w-3.5 h-3.5" />
          <span>Curriculum Topology</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          149-Topic Curriculum & Traps
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
          Explore the official computing curriculum topology: 10 subjects, 136 core domains, and 415 interconnected Common Trap nodes.
        </p>
      </div>

      {/* Control Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-8 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search concepts, algorithms, traps (e.g. 'Deadlock', 'Virtual Memory', 'Dijkstra')..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600"
          />
        </div>

        <div className="sm:col-span-4">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full py-2.5 px-3 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-emerald-600"
          >
            <option value="ALL">All 10 Subjects ({allNodes.length} nodes)</option>
            {SUBJECT_METAS.map((m) => (
              <option key={m.id} value={m.id}>{m.number}. {m.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid & Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Nodes Grid (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>{filteredNodes.length} Curriculum Nodes</span>
            <span>Click any node to inspect</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1">
            {filteredNodes.map((n) => {
              const isSelected = selectedNodeId === n.id;
              const isTrap = n.type === 'TRAP';
              const isSubject = n.type === 'SUBJECT';

              let style = 'border-slate-200 bg-white hover:border-slate-300';
              if (isSelected) {
                style = 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-500';
              } else if (isTrap) {
                style = 'border-amber-200 bg-amber-50/30';
              }

              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setSelectedNodeId(n.id)}
                  className={`p-4 rounded-xl border text-left transition-colors space-y-1.5 shadow-2xs ${style}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      isTrap 
                        ? 'bg-amber-100 text-amber-800' 
                        : isSubject 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {n.type}
                    </span>
                    {n.weight && (
                      <span className="text-xs font-semibold text-slate-500">{n.weight}% Weight</span>
                    )}
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
                    {n.label}
                  </h4>

                  {n.subjectName && (
                    <span className="text-xs text-slate-500 block truncate">
                      {n.subjectName}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Node Inspector Panel (5 cols) */}
        <div className="lg:col-span-5 craft-card p-6 space-y-5 sticky top-24">
          {selectedNode ? (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="space-y-1 border-b border-slate-100 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  {selectedNode.type} Node
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedNode.label}
                </h3>
                {selectedNode.subjectName && (
                  <p className="text-xs text-slate-500">
                    Subject: {selectedNode.subjectName}
                  </p>
                )}
              </div>

              {selectedNode.description && (
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Description
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {selectedNode.description}
                  </p>
                </div>
              )}

              {selectedNode.explanation && (
                <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 space-y-1 text-xs">
                  <span className="font-bold text-amber-900 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                    <span>Common Distractor Trap:</span>
                  </span>
                  <p className="text-amber-900 leading-relaxed">
                    {selectedNode.explanation}
                  </p>
                </div>
              )}

              {connectedTraps.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-600 block">
                    Connected Traps ({connectedTraps.length})
                  </span>
                  <div className="space-y-1.5">
                    {connectedTraps.map((t) => (
                      <div 
                        key={t.id} 
                        onClick={() => setSelectedNodeId(t.id)}
                        className="p-2.5 rounded-lg border border-amber-200 bg-amber-50/50 hover:bg-amber-100/50 text-xs cursor-pointer transition-colors"
                      >
                        <div className="font-semibold text-amber-900">{t.label}</div>
                        {t.explanation && (
                          <div className="text-xs text-amber-800 line-clamp-2 mt-0.5">{t.explanation}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2">
                <Link
                  href={`/practice/${selectedNode.subjectId}`}
                  className="w-full py-2.5 px-3 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Practice this Domain</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="py-16 text-center space-y-2 text-slate-500">
              <Network className="w-8 h-8 text-slate-400 mx-auto" />
              <h4 className="text-sm font-bold text-slate-700">No Node Selected</h4>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Select any curriculum domain or common trap on the left to inspect its definition and edge relationships.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
