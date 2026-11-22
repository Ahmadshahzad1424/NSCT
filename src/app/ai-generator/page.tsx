'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Cpu, 
  Layers, 
  Send, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Lightbulb, 
  RotateCcw, 
  Bookmark, 
  Play,
  Terminal,
  Check
} from 'lucide-react';
import { SUBJECT_METAS, getKnowledgeGraph } from '@/lib/data-loader';
import { useProgressStore } from '@/lib/store/useProgressStore';
import { Question } from '@/types';

function AIGeneratorContent() {
  const searchParams = useSearchParams();
  const initialNodeId = searchParams.get('nodeId');

  const kg = useMemo(() => getKnowledgeGraph(), []);
  const allNodes = useMemo(() => Object.values(kg.nodes), [kg]);
  const domainNodes = useMemo(() => allNodes.filter((n) => n.type === 'DOMAIN'), [allNodes]);

  const [selectedSubject, setSelectedSubject] = useState<string>('operating-systems');
  const [selectedDomainId, setSelectedDomainId] = useState<string>('');
  const [questionType, setQuestionType] = useState<string>('Scenario-Based');
  const [difficulty, setDifficulty] = useState<string>('Medium');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuestion, setGeneratedQuestion] = useState<Question | null>(null);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [isTested, setIsTested] = useState(false);
  const [addedToBank, setAddedToBank] = useState(false);

  const recordAnswer = useProgressStore((state) => state.recordAnswer);
  const toggleBookmark = useProgressStore((state) => state.toggleBookmark);

  // Filter domain topics by subject
  const currentSubjectDomains = useMemo(() => {
    return domainNodes.filter((n) => n.subjectId === selectedSubject);
  }, [domainNodes, selectedSubject]);

  // Sync initial selection
  useEffect(() => {
    if (initialNodeId && kg.nodes[initialNodeId]) {
      const node = kg.nodes[initialNodeId];
      setSelectedSubject(node.subjectId);
      setSelectedDomainId(node.id);
    } else if (currentSubjectDomains.length > 0 && !selectedDomainId) {
      setSelectedDomainId(currentSubjectDomains[0].id);
    }
  }, [initialNodeId, kg, currentSubjectDomains, selectedDomainId]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGeneratedQuestion(null);
    setSelectedOption(null);
    setIsTested(false);
    setAddedToBank(false);

    try {
      const res = await fetch('/api/generate-mcq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId: selectedSubject,
          domainId: selectedDomainId || currentSubjectDomains[0]?.id,
          questionType,
          difficulty,
        }),
      });

      const data = await res.json();
      if (data.success && data.question) {
        setGeneratedQuestion(data.question);
      } else {
        alert(data.error || 'Failed to generate question');
      }
    } catch (err: any) {
      alert('Error contacting scenario generator service');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectOption = (opt: 'A' | 'B' | 'C' | 'D') => {
    if (isTested) return;
    setSelectedOption(opt);
    setIsTested(true);
    if (generatedQuestion) {
      recordAnswer(generatedQuestion, opt);
    }
  };

  const isCorrect = generatedQuestion && selectedOption === generatedQuestion.correctAnswer;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-mono uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300 mb-2">
          <Cpu className="w-3.5 h-3.5 text-emerald-400" />
          <span>Curriculum Grounded Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-100 tracking-tight">
          Adaptive Scenario & MCQ Generator
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
          Synthesize original, syllabus-aligned multiple-choice questions grounded in the 149 official HEC subtopics and 415 Knowledge Graph trap nodes.
        </p>
      </div>

      {/* Generator Control Card */}
      <div className="saas-card rounded-xl p-6 sm:p-7 space-y-5">
        <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-300 flex items-center gap-2">
          <Terminal className="w-4 h-4 text-zinc-400" />
          <span>Configure Scenario Parameters</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Subject */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
              Domain
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => {
                setSelectedSubject(e.target.value);
                setSelectedDomainId('');
              }}
              className="w-full text-xs font-mono p-2.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 focus:outline-none focus:border-zinc-700"
            >
              {SUBJECT_METAS.map((m) => (
                <option key={m.id} value={m.id}>{m.number}. {m.name} ({m.weight}%)</option>
              ))}
            </select>
          </div>

          {/* Subtopic */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
              Target HEC Subtopic
            </label>
            <select
              value={selectedDomainId}
              onChange={(e) => setSelectedDomainId(e.target.value)}
              className="w-full text-xs font-mono p-2.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 focus:outline-none focus:border-zinc-700"
            >
              {currentSubjectDomains.map((d) => (
                <option key={d.id} value={d.id}>{d.label}</option>
              ))}
            </select>
          </div>

          {/* Cognitive Style */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
              Cognitive Style
            </label>
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value)}
              className="w-full text-xs font-mono p-2.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 focus:outline-none focus:border-zinc-700"
            >
              <option value="Scenario-Based">Scenario-Based (Engineering Dilemma)</option>
              <option value="Code-Tracing">Code-Tracing & Output Analysis</option>
              <option value="Conceptual">Conceptual & Boundary Conditions</option>
              <option value="Calculation">Quantitative Math & Complexity</option>
            </select>
          </div>

          {/* Difficulty */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
              Difficulty Tier
            </label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full text-xs font-mono p-2.5 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 focus:outline-none focus:border-zinc-700"
            >
              <option value="Medium">Medium (Standard CBT Level)</option>
              <option value="Hard">Hard (Distinction / Top 5% Level)</option>
              <option value="Easy">Easy (Conceptual Foundation)</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-50 shadow-sm"
        >
          <Play className="w-3.5 h-3.5 fill-zinc-950" />
          <span>{isGenerating ? 'Synthesizing Scenario from Knowledge Graph...' : 'Generate Grounded MCQ Now'}</span>
        </button>
      </div>

      {/* Generated Question Display Area */}
      {generatedQuestion && (
        <div className="saas-card rounded-xl p-6 sm:p-7 space-y-5 animate-in fade-in duration-200">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-900 text-emerald-400 border border-zinc-800">
                Generated
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400">
                {generatedQuestion.type}
              </span>
              <span className="text-xs font-mono text-zinc-400 truncate max-w-xs">
                {generatedQuestion.subtopic}
              </span>
            </div>

            <button
              onClick={() => {
                toggleBookmark(generatedQuestion.id);
                setAddedToBank(true);
              }}
              className="text-xs font-mono text-zinc-400 hover:text-zinc-200 flex items-center gap-1.5 transition-colors"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{addedToBank ? 'Saved!' : 'Save'}</span>
            </button>
          </div>

          {/* Question Text */}
          <div className="text-base sm:text-lg font-medium text-zinc-100 leading-relaxed">
            {generatedQuestion.question}
          </div>

          {/* Interactive Options */}
          <div className="space-y-2.5 pt-1">
            {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
              const optText = generatedQuestion.options[optKey];
              const isChosen = selectedOption === optKey;
              const isRight = generatedQuestion.correctAnswer === optKey;

              let style = 'border-white/[0.08] bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/80 text-zinc-300';
              let badgeStyle = 'bg-zinc-800 text-zinc-400 border border-zinc-700';

              if (isTested) {
                if (isRight) {
                  style = 'border-emerald-500/80 bg-emerald-500/10 text-emerald-100 ring-1 ring-emerald-500/40';
                  badgeStyle = 'bg-emerald-500 text-zinc-950 font-bold';
                } else if (isChosen && !isRight) {
                  style = 'border-rose-500/80 bg-rose-500/10 text-rose-100 ring-1 ring-rose-500/40';
                  badgeStyle = 'bg-rose-500 text-white font-bold';
                } else {
                  style = 'border-white/[0.04] bg-zinc-950/40 opacity-40 text-zinc-500';
                  badgeStyle = 'bg-zinc-900 text-zinc-600 border border-zinc-800';
                }
              }

              return (
                <button
                  key={optKey}
                  type="button"
                  onClick={() => handleSelectOption(optKey)}
                  disabled={isTested}
                  className={`w-full p-3.5 rounded-lg border text-left transition-all flex items-start gap-3 ${style}`}
                >
                  <div className={`w-5 h-5 rounded flex items-center justify-center text-xs font-mono shrink-0 ${badgeStyle}`}>
                    {optKey}
                  </div>
                  <span className="text-sm font-normal leading-relaxed flex-1">{optText}</span>
                </button>
              );
            })}
          </div>

          {/* Solution & Trap Breakdown */}
          {isTested && (
            <div className="mt-4 pt-4 border-t border-white/[0.08] space-y-3 animate-in fade-in duration-200">
              <div className={`p-3 rounded-lg border flex items-center gap-2.5 font-mono text-xs ${
                isCorrect 
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
              }`}>
                {isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                )}
                <div>
                  <span className="font-semibold">{isCorrect ? 'Correct!' : 'Incorrect.'}</span>
                  <span className="ml-1 text-zinc-400">• Option ({generatedQuestion.correctAnswer}) is the right answer.</span>
                </div>
              </div>

              {/* Explanation */}
              <div className="p-4 rounded-lg bg-zinc-950/80 border border-white/[0.06] space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block">
                  Step-by-Step Solution & Concept Grounding
                </span>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {generatedQuestion.explanation}
                </p>
              </div>

              {/* Trap Alert if available */}
              {generatedQuestion.trapAlert && (
                <div className="p-3 rounded-md bg-amber-500/5 border border-amber-500/20 text-xs text-amber-200 flex items-start gap-2.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-300 block mb-0.5 font-mono text-[10px] uppercase tracking-wider">
                      Distractor Analysis (Common Traps):
                    </strong>
                    <span className="text-zinc-300 font-sans">{generatedQuestion.trapAlert}</span>
                  </div>
                </div>
              )}

              {/* Next Question button */}
              <div className="pt-2 text-right">
                <button
                  onClick={handleGenerate}
                  className="px-4 py-2 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-medium text-xs transition-colors inline-flex items-center gap-1.5 shadow-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Generate Another on this Topic</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AIGeneratorPage() {
  return (
    <React.Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-16 text-center text-xs font-mono text-zinc-500">Loading Adaptive Generator...</div>}>
      <AIGeneratorContent />
    </React.Suspense>
  );
}
