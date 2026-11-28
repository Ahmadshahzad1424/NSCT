'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Lightbulb, 
  RotateCcw, 
  Bookmark, 
  Cpu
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

  const currentSubjectDomains = useMemo(() => {
    return domainNodes.filter((n) => n.subjectId === selectedSubject);
  }, [domainNodes, selectedSubject]);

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
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 mb-2">
          <Cpu className="w-3.5 h-3.5" />
          <span>Scenario Generator</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Custom Practice Scenarios
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
          Generate syllabus-aligned scenarios grounded in official HEC topics and common misconceptions.
        </p>
      </div>

      {/* Generator Control Card */}
      <div className="craft-card p-6 sm:p-8 space-y-6">
        <h3 className="font-bold text-base text-slate-900">
          Configure Scenario
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600">Subject Domain</label>
            <select
              value={selectedSubject}
              onChange={(e) => {
                setSelectedSubject(e.target.value);
                setSelectedDomainId('');
              }}
              className="w-full text-xs font-semibold p-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-emerald-600"
            >
              {SUBJECT_METAS.map((m) => (
                <option key={m.id} value={m.id}>{m.number}. {m.name} ({m.weight}%)</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600">Subtopic</label>
            <select
              value={selectedDomainId}
              onChange={(e) => setSelectedDomainId(e.target.value)}
              className="w-full text-xs font-semibold p-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-emerald-600"
            >
              {currentSubjectDomains.map((d) => (
                <option key={d.id} value={d.id}>{d.label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600">Style</label>
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value)}
              className="w-full text-xs font-semibold p-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-emerald-600"
            >
              <option value="Scenario-Based">Scenario-Based</option>
              <option value="Code-Tracing">Code-Tracing</option>
              <option value="Conceptual">Conceptual</option>
              <option value="Calculation">Calculation & Complexity</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full text-xs font-semibold p-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-emerald-600"
            >
              <option value="Medium">Medium (Standard CBT)</option>
              <option value="Hard">Hard (Distinction Tier)</option>
              <option value="Easy">Easy (Foundation)</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-3 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50 shadow-xs"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isGenerating ? 'Synthesizing Scenario...' : 'Generate MCQ Now'}</span>
        </button>
      </div>

      {/* Generated Question */}
      {generatedQuestion && (
        <div className="craft-card p-6 sm:p-8 space-y-6 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-100 text-emerald-800">
                Generated
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {generatedQuestion.subtopic}
              </span>
            </div>

            <button
              onClick={() => {
                toggleBookmark(generatedQuestion.id);
                setAddedToBank(true);
              }}
              className="text-xs font-semibold text-slate-500 hover:text-emerald-700 flex items-center gap-1 transition-colors"
            >
              <Bookmark className="w-4 h-4" />
              <span>{addedToBank ? 'Saved!' : 'Bookmark'}</span>
            </button>
          </div>

          <div className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
            {generatedQuestion.question}
          </div>

          <div className="space-y-3">
            {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
              const optText = generatedQuestion.options[optKey];
              const isChosen = selectedOption === optKey;
              const isRight = generatedQuestion.correctAnswer === optKey;

              let style = 'border-slate-200 bg-white hover:border-slate-300 text-slate-800';
              if (isTested) {
                if (isRight) {
                  style = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                } else if (isChosen && !isRight) {
                  style = 'border-rose-400 bg-rose-50 text-rose-950';
                } else {
                  style = 'border-slate-200 bg-white opacity-50';
                }
              }

              return (
                <button
                  key={optKey}
                  type="button"
                  onClick={() => handleSelectOption(optKey)}
                  disabled={isTested}
                  className={`w-full p-4 rounded-xl border text-left transition-colors flex items-start gap-3.5 ${style}`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    isTested && isRight
                      ? 'bg-emerald-700 text-white'
                      : isTested && isChosen && !isRight
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {optKey}
                  </div>
                  <span className="text-sm font-medium leading-relaxed">{optText}</span>
                </button>
              );
            })}
          </div>

          {/* Solution & Explanation */}
          {isTested && (
            <div className="mt-6 pt-5 border-t border-slate-100 space-y-4 animate-in fade-in duration-200">
              <div className={`p-3.5 rounded-lg border flex items-center gap-2 text-xs font-semibold ${
                isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}>
                {isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                )}
                <div>
                  <span>{isCorrect ? 'Correct!' : 'Incorrect.'}</span>
                  <span className="ml-1 text-slate-600 font-normal">• The right answer is Option ({generatedQuestion.correctAnswer}).</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1 text-xs">
                <span className="font-bold text-slate-800 block">Explanation:</span>
                <p className="text-slate-700 leading-relaxed">{generatedQuestion.explanation}</p>
              </div>

              {generatedQuestion.trapAlert && (
                <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-900 block mb-0.5 font-bold uppercase text-[11px]">
                      Common Distractor Trap:
                    </strong>
                    <span>{generatedQuestion.trapAlert}</span>
                  </div>
                </div>
              )}

              <div className="pt-2 text-right">
                <button
                  onClick={handleGenerate}
                  className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-1.5 shadow-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Generate Another</span>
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
    <React.Suspense fallback={<div className="max-w-3xl mx-auto px-4 py-16 text-center text-slate-500 text-sm">Loading Generator...</div>}>
      <AIGeneratorContent />
    </React.Suspense>
  );
}
