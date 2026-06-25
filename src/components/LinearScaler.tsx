import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  HelpCircle, 
  CheckCircle, 
  Sparkles, 
  Info, 
  RefreshCw, 
  ArrowRight,
  ArrowLeft,
  Sliders,
  Scale,
  Brain,
  LayoutGrid
} from 'lucide-react';
import { SVQ_STATEMENTS, SvqStatement } from '../data/svq_statements';
import { TelemetryEvent } from '../types';

interface LinearScalerProps {
  onFinish: () => void;
  onLogTelemetry: (event: TelemetryEvent) => void;
  onSaveAnswers: (answers: Record<string, number>) => void;
}

// Defining scale steps explicitly
export interface ScaleStep {
  value: number;
  label: string;
  colorClass: string;
  hoverColorClass: string;
  bgClass: string;
}

export const SCALE_STEPS: ScaleStep[] = [
  { value: -1, label: "Opposed to my values", colorClass: "text-rose-600 border-rose-300", hoverColorClass: "hover:bg-rose-50", bgClass: "bg-rose-500 text-white border-rose-600" },
  { value: 0, label: "Not important", colorClass: "text-slate-500 border-slate-300", hoverColorClass: "hover:bg-slate-50", bgClass: "bg-slate-500 text-white border-slate-600" },
  { value: 1, label: "Unimportant", colorClass: "text-slate-600 border-slate-300", hoverColorClass: "hover:bg-slate-50", bgClass: "bg-slate-400 text-white border-slate-500" },
  { value: 2, label: "Slightly important", colorClass: "text-amber-600 border-amber-300", hoverColorClass: "hover:bg-amber-50", bgClass: "bg-amber-500 text-white border-amber-600" },
  { value: 3, label: "Moderately important", colorClass: "text-amber-700 border-amber-300", hoverColorClass: "hover:bg-amber-50/70", bgClass: "bg-amber-600 text-white border-amber-700" },
  { value: 4, label: "Important", colorClass: "text-emerald-600 border-emerald-300", hoverColorClass: "hover:bg-emerald-50", bgClass: "bg-emerald-500 text-white border-emerald-600" },
  { value: 5, label: "Very important", colorClass: "text-emerald-700 border-emerald-300", hoverColorClass: "hover:bg-emerald-50/70", bgClass: "bg-emerald-600 text-white border-emerald-700" },
  { value: 6, label: "Highly important", colorClass: "text-indigo-600 border-indigo-300", hoverColorClass: "hover:bg-indigo-50", bgClass: "bg-indigo-500 text-white border-indigo-600" },
  { value: 7, label: "Of supreme importance", colorClass: "text-indigo-800 border-indigo-400", hoverColorClass: "hover:bg-indigo-100", bgClass: "bg-indigo-700 text-white border-indigo-800" }
];

const ITEMS_PER_PAGE = 6;

export default function LinearScaler({
  onFinish,
  onLogTelemetry,
  onSaveAnswers
}: LinearScalerProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentPage, setCurrentPage] = useState(0);
  const [showValidationOverlay, setShowValidationOverlay] = useState(false);

  // Play custom offline Web Audio feedback
  const playFeedbackSound = (type: 'select' | 'error' | 'success' | 'page') => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      if (type === 'select') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime); // A4
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);
        osc.start();
        osc.stop(ctx.currentTime + 0.13);
      } else if (type === 'success') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.26);
      } else if (type === 'error') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.27);
      } else if (type === 'page') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(330, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.11);
      }
    } catch (e) {
      console.warn("Web Audio Context blocked:", e);
    }
  };

  const handleSelectValue = (statementId: string, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [statementId]: value
    }));
    playFeedbackSound('select');

    onLogTelemetry({
      id: Math.random().toString(36).substring(2, 9),
      timestamp: Date.now(),
      type: 'answer_select',
      target: 'SVQ_SCALE_VALUE_SELECTED',
      details: `Statement ${statementId} set to value: ${value}`
    });
  };

  const totalStatements = SVQ_STATEMENTS.length;
  const totalAnswered = Object.keys(answers).length;
  const progressPercent = Math.round((totalAnswered / totalStatements) * 100);

  const totalPages = Math.ceil(totalStatements / ITEMS_PER_PAGE);
  const startIndex = currentPage * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalStatements);
  const visibleStatements = SVQ_STATEMENTS.slice(startIndex, endIndex);

  // Validation check: Is every statement on the current page answered?
  const isCurrentPageFullyAnswered = visibleStatements.every(s => answers[s.id] !== undefined);

  const handleNextPage = () => {
    if (!isCurrentPageFullyAnswered) {
      playFeedbackSound('error');
      setShowValidationOverlay(true);
      return;
    }
    if (currentPage < totalPages - 1) {
      setCurrentPage(prev => prev + 1);
      playFeedbackSound('page');
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
      playFeedbackSound('page');
    }
  };

  const isAllAnswered = totalAnswered === totalStatements;

  const handleSubmit = () => {
    if (!isAllAnswered) {
      playFeedbackSound('error');
      setShowValidationOverlay(true);
      return;
    }
    onSaveAnswers(answers);
    playFeedbackSound('success');
    onFinish();
  };

  // Grouped answers for visual insights side-rail
  const dimensionAggregates = SVQ_STATEMENTS.reduce((acc, current) => {
    const value = answers[current.id];
    if (value !== undefined) {
      if (!acc[current.dimension]) {
        acc[current.dimension] = { total: 0, count: 0 };
      }
      acc[current.dimension].total += value;
      acc[current.dimension].count += 1;
    }
    return acc;
  }, {} as Record<string, { total: number; count: number }>);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 relative" id="svq-assessment-container">
      
      {/* Header section with telemetry identity */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="text-xs bg-rose-50 text-rose-700 font-mono font-bold px-2.5 py-1 rounded-lg uppercase border border-rose-200">
              Schwartz Values Questionnaire
            </span>
            <span className="text-[10px] bg-indigo-50 text-indigo-700 font-mono font-bold px-2 py-1 rounded border border-indigo-150">
              9-POINT ASYMMETRIC SCALER
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight font-sans">
            Universal Behavioral Motivators Profiler
          </h2>
          <p className="text-xs text-slate-400">
            Assess how strongly each of the 57 self-direction and value-alignment statements matches your internal beliefs.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="text-right mr-1 hidden sm:block">
            <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">Total Progress</div>
            <div className="text-xs font-mono font-bold text-slate-700">{totalAnswered} / {totalStatements} Statements</div>
          </div>

          <button
            onClick={handleSubmit}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold font-mono transition-all uppercase tracking-wider ${
              isAllAnswered
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md hover:shadow-rose-500/10 cursor-pointer'
                : 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>Lock & Save Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress visualizer segment */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-500">
          <span className="flex items-center gap-1.5 uppercase">
            <Sliders className="w-4 h-4 text-rose-500" />
            Page {currentPage + 1} of {totalPages}
          </span>
          <span>{progressPercent}% Complete</span>
        </div>
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-150 p-0.5">
          <div 
            className="h-full bg-rose-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Layout Split-Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 items-start">
        
        {/* Left Side: Interactive Scaler Block */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`page-${currentPage}`}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.18 }}
                className="space-y-4"
              >
                {visibleStatements.map((statement, idx) => {
                  const selectedVal = answers[statement.id];
                  return (
                    <div 
                      key={statement.id}
                      className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 transition-all"
                      id={`statement-row-${statement.id}`}
                    >
                      {/* Statement Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex gap-2.5">
                          <span className="w-6 h-6 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center font-mono text-[10px] font-bold text-slate-500 shrink-0 mt-0.5">
                            {startIndex + idx + 1}
                          </span>
                          <p className="text-sm font-semibold text-slate-800 leading-relaxed font-sans">
                            {statement.text}
                          </p>
                        </div>
                        <span className="text-[9px] font-mono font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded uppercase shrink-0">
                          {statement.dimension}
                        </span>
                      </div>

                      {/* Asymmetric 9-Point Segment Control Panel */}
                      <div className="pt-2">
                        <div className="grid grid-cols-9 gap-1.5 sm:gap-2">
                          {SCALE_STEPS.map((step) => {
                            const isSelected = selectedVal === step.value;
                            return (
                              <button
                                key={step.value}
                                onClick={() => handleSelectValue(statement.id, step.value)}
                                className={`h-11 sm:h-12 rounded-xl flex flex-col items-center justify-center border transition-all relative group cursor-pointer ${
                                  isSelected 
                                    ? step.bgClass + " shadow-md ring-2 ring-indigo-100" 
                                    : "border-slate-200 bg-white hover:border-slate-300 " + step.hoverColorClass
                                }`}
                                title={step.label}
                              >
                                <span className={`text-xs font-extrabold font-mono ${isSelected ? 'text-white' : 'text-slate-700'}`}>
                                  {step.value}
                                </span>
                                
                                {/* Label indicator on top on hover */}
                                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-mono px-2 py-1 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-30 shadow-lg">
                                  {step.label}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Labels positioned as helpful context underlay */}
                        <div className="flex justify-between text-[9px] font-mono text-slate-400 font-bold uppercase pt-2.5 px-1 tracking-wider">
                          <span className="text-rose-500">Opposed (-1)</span>
                          <span className="text-slate-400">Not Important (0)</span>
                          <span className="text-indigo-600 text-right">Supreme (7)</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Pagination controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 0}
              className={`flex items-center gap-1.5 px-4 py-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-semibold text-slate-600 transition-colors ${
                currentPage === 0 ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous Page</span>
            </button>

            <span className="text-[11px] font-mono font-bold text-slate-400">
              PAGE {currentPage + 1} OF {totalPages}
            </span>

            {currentPage < totalPages - 1 ? (
              <button
                onClick={handleNextPage}
                className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold font-mono uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>Next Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className={`flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold font-mono uppercase tracking-wider transition-all ${
                  isAllAnswered
                    ? 'bg-rose-600 hover:bg-rose-700 text-white cursor-pointer'
                    : 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Submit All</span>
                <CheckCircle className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Real-Time Dimension Aggregation and Alignment Feed */}
        <div className="lg:col-span-4 bg-slate-50 border border-slate-150 rounded-2xl p-4 flex flex-col justify-between h-full min-h-[480px]">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-600 border-b border-slate-200 pb-2">
              <Scale className="w-4 h-4 text-indigo-500" />
              <span className="text-xs font-bold font-mono uppercase tracking-wider">Universal Drivers Matrix</span>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
              Values aggregated by motivational dimension indexing:
            </p>

            <div className="space-y-3.5">
              {[
                "Self-Direction", "Stimulation", "Hedonism", "Achievement", "Power",
                "Security", "Conformity", "Tradition", "Benevolence", "Universalism"
              ].map((dimension) => {
                const data = dimensionAggregates[dimension] || { total: 0, count: 0 };
                const avgValue = data.count > 0 ? (data.total / data.count).toFixed(1) : "0.0";
                const totalInDim = SVQ_STATEMENTS.filter(s => s.dimension === dimension).length;
                const answeredInDim = data.count;
                const progressPct = Math.round((answeredInDim / totalInDim) * 100);

                return (
                  <div key={dimension} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-semibold text-slate-700 font-sans">{dimension}</span>
                      <span className="font-mono font-bold text-slate-500">Avg Score: <span className="text-indigo-600">{avgValue}</span></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 transition-all duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-slate-400 shrink-0">{answeredInDim}/{totalInDim}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3.5 mt-4 flex items-center gap-2 text-[10px] font-mono text-slate-450">
            <Info className="w-3.5 h-3.5 text-rose-500 shrink-0" />
            <span>Scale points represent alignment from opposing value (-1) to highest focus motivation (7).</span>
          </div>
        </div>
      </div>

      {/* Validation Prompt Overlay Box */}
      <AnimatePresence>
        {showValidationOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/65 backdrop-blur-sm rounded-3xl flex items-center justify-center z-50 p-4"
            id="svq-validation-overlay"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white border border-rose-100 max-w-md w-full rounded-2xl p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center gap-3 text-rose-600">
                <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center flex-shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-mono uppercase tracking-wider">Unanswered Statements</h4>
                  <p className="text-[10px] text-slate-400 font-mono">COMPLETE ALL VALUE SEGMENTS</p>
                </div>
              </div>

              <div className="text-xs text-slate-600 leading-relaxed font-sans">
                To continue to the next section or lock in your profile correctly, you must answer **every statement** on the current page. Please click an option for each item before advancing.
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setShowValidationOverlay(false)}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs font-mono transition-colors cursor-pointer"
                >
                  DISMISS AND FINISH ITEMS
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
