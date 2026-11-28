'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Sparkles, 
  Brain, 
  Layers, 
  Send, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Lightbulb, 
  RotateCcw, 
  Bookmark, 
  Cpu, 
  HelpCircle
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
      alert('Error contacting AI generation service');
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-[var(--border)] pb-6 max-w-3xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Neuro-Symbolic Question Synthesis</span>
        </div>
        <h1 className="text-3xl font-black text-[var(--foreground)] tracking-tight">
          AI Question Lab (KG-Grounded)
        </h1>
        <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
          Synthesize original, syllabus-aligned multiple-choice questions grounded in the 149 official HEC subtopics and 415 Knowledge Graph trap nodes.
        </p>
      </div>

      {/* Generator Control Card */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-sm">
        <h3 className="font-extrabold text-base text-[var(--foreground)] flex items-center gap-2">
          <Cpu className="w-4 h-4 text-emerald-600" />
          <span>Configure Question Parameters</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Subject */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Subject Domain</label>
            <select
              value={selectedSubject}
              onChange={(e) => {
                setSelectedSubject(e.target.value);
                setSelectedDomainId('');
              }}
              className="w-full text-xs font-bold p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
            >
              {SUBJECT_METAS.map((m) => (
                <option key={m.id} value={m.id}>{m.name} ({m.weight}%)</option>
              ))}
            </select>
          </div>

          {/* Subtopic */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Target HEC Subtopic</label>
            <select
              value={selectedDomainId}
              onChange={(e) => setSelectedDomainId(e.target.value)}
              className="w-full text-xs font-bold p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
            >
              {currentSubjectDomains.map((d) => (
                <option key={d.id} value={d.id}>{d.label}</option>
              ))}
            </select>
          </div>

          {/* Cognitive Style */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Cognitive Style</label>
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value)}
              className="w-full text-xs font-bold p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
            >
              <option value="Scenario-Based">Scenario-Based (Engineering Dilemma)</option>
              <option value="Code-Tracing">Code-Tracing & Output Analysis</option>
              <option value="Conceptual">Conceptual & Boundary Conditions</option>
              <option value="Calculation">Quantitative Math & Complexity</option>
            </select>
          </div>

          {/* Difficulty */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Difficulty Level</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full text-xs font-bold p-3 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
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
          className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isGenerating ? 'Synthesizing Question from Knowledge Graph...' : 'Generate Grounded MCQ Now'}</span>
        </button>
      </div>

      {/* Generated Question Display Area */}
      {generatedQuestion && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 space-y-6 shadow-sm animate-in fade-in">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md text-xs font-black bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                AI Generated
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[var(--accent)] text-[var(--muted)]">
                {generatedQuestion.type}
              </span>
              <span className="text-xs font-medium text-[var(--muted)] truncate max-w-xs">
                {generatedQuestion.subtopic}
              </span>
            </div>

            <button
              onClick={() => {
                toggleBookmark(generatedQuestion.id);
                setAddedToBank(true);
              }}
              className="text-xs font-bold text-[var(--muted)] hover:text-emerald-600 flex items-center gap-1 transition-colors"
            >
              <Bookmark className="w-4 h-4" />
              <span>{addedToBank ? 'Saved in Bank!' : 'Bookmark'}</span>
            </button>
          </div>

          {/* Question Text */}
          <div className="text-base sm:text-lg font-bold text-[var(--foreground)] leading-relaxed">
            {generatedQuestion.question}
          </div>

          {/* Interactive Options */}
          <div className="space-y-3">
            {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
              const optText = generatedQuestion.options[optKey];
              const isChosen = selectedOption === optKey;
              const isRight = generatedQuestion.correctAnswer === optKey;

              let style = 'border-[var(--border)] bg-[var(--card)] hover:border-slate-400 hover:bg-[var(--accent)]/40';
              if (isTested) {
                if (isRight) {
                  style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 ring-1 ring-emerald-500';
                } else if (isChosen && !isRight) {
                  style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100';
                } else {
                  style = 'border-[var(--border)] bg-[var(--card)] opacity-60';
                }
              }

              return (
                <button
                  key={optKey}
                  type="button"
                  onClick={() => handleSelectOption(optKey)}
                  disabled={isTested}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${style}`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                    isTested && isRight
                      ? 'bg-emerald-600 text-white'
                      : isTested && isChosen && !isRight
                      ? 'bg-rose-500 text-white'
                      : 'bg-[var(--accent)] text-[var(--foreground)] border border-[var(--border)]'
                  }`}>
                    {optKey}
                  </div>
                  <span className="text-sm font-medium leading-snug">{optText}</span>
                </button>
              );
            })}
          </div>

          {/* Solution & Trap Breakdown */}
          {isTested && (
            <div className="mt-6 pt-6 border-t border-[var(--border)] space-y-4 animate-in fade-in">
              <div className={`p-4 rounded-xl border flex items-center gap-3 ${
                isCorrect 
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200' 
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
              }`}>
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
                <div className="text-sm">
                  <span className="font-extrabold">{isCorrect ? 'Correct!' : 'Incorrect.'}</span>
                  <span className="ml-1 font-medium">Option ({generatedQuestion.correctAnswer}) is the right answer.</span>
                </div>
              </div>

              {/* Explanation */}
              <div className="p-5 rounded-xl bg-[var(--accent)]/50 border border-[var(--border)] space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wide">
                  <Lightbulb className="w-4 h-4" />
                  <span>Step-by-Step Solution & Graph Grounding</span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--foreground)] leading-relaxed">
                  {generatedQuestion.explanation}
                </p>
              </div>

              {/* Trap Alert if available */}
              {generatedQuestion.trapAlert && (
                <div className="p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 space-y-1.5">
                  <span className="text-xs font-black uppercase tracking-wider text-rose-700 dark:text-rose-300 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Distractor Analysis (Common Traps)</span>
                  </span>
                  <p className="text-xs text-rose-950 dark:text-rose-200 leading-relaxed">
                    {generatedQuestion.trapAlert}
                  </p>
                </div>
              )}

              {/* Next Question button */}
              <div className="pt-2 text-right">
                <button
                  onClick={handleGenerate}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-4 h-4" />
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
    <React.Suspense fallback={<div className="max-w-4xl mx-auto px-4 py-16 text-center text-slate-400">Loading AI Generator...</div>}>
      <AIGeneratorContent />
    </React.Suspense>
  );
}
