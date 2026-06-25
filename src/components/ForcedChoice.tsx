import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  Search, 
  HelpCircle, 
  CheckCircle, 
  Sparkles, 
  Trash2, 
  Info, 
  RefreshCw, 
  ArrowRight,
  User,
  Heart,
  Grid
} from 'lucide-react';
import { BVA_VALUES, BvaValue } from '../data/bva_values';
import { TelemetryEvent } from '../types';

interface ForcedChoiceProps {
  onFinish: () => void;
  onLogTelemetry: (event: TelemetryEvent) => void;
  onSaveAnswers: (answers: Record<string, 'core' | 'desirable' | 'irrelevant'>) => void;
}

export default function ForcedChoice({
  onFinish,
  onLogTelemetry,
  onSaveAnswers
}: ForcedChoiceProps) {
  // State for columns
  const [allocated, setAllocated] = useState<Record<string, 'core' | 'desirable' | 'irrelevant'>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'allocated' | 'unallocated'>('all');
  
  // Validation alert state
  const [showValidationOverlay, setShowValidationOverlay] = useState(false);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);

  // Play custom offline Web Audio feedback
  const playFeedbackSound = (type: 'success' | 'warning' | 'remove' | 'dragover') => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      if (type === 'success') {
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
      } else if (type === 'warning') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.setValueAtTime(147, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.32);
      } else if (type === 'remove') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(330, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.16);
      }
    } catch (e) {
      console.warn("Web Audio block:", e);
    }
  };

  // Lists of values
  const coreValues = BVA_VALUES.filter(v => allocated[v.id] === 'core');
  const desirableValues = BVA_VALUES.filter(v => allocated[v.id] === 'desirable');
  const irrelevantValues = BVA_VALUES.filter(v => allocated[v.id] === 'irrelevant');
  
  const unallocatedValues = BVA_VALUES.filter(v => !allocated[v.id]);

  // Handle Drag Start
  const handleDragStart = (e: React.DragEvent, valueId: string) => {
    e.dataTransfer.setData('text/plain', valueId);
    e.dataTransfer.effectAllowed = 'move';
    onLogTelemetry({
      id: Math.random().toString(36).substring(2, 9),
      timestamp: Date.now(),
      type: 'answer_select',
      target: 'BVA_CARD_DRAG_START',
      details: `Drag started for value ID ${valueId}`
    });
  };

  // Handle Drag Over
  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    if (dragOverColumn !== columnId) {
      setDragOverColumn(columnId);
    }
  };

  // Handle Drag Leave
  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  // Assign value helper
  const assignValue = (valueId: string, column: 'core' | 'desirable' | 'irrelevant' | null) => {
    if (column === 'core' && coreValues.length >= 5 && allocated[valueId] !== 'core') {
      // OVER LIMIT! Limit of 5 max in Core column
      playFeedbackSound('warning');
      setShowValidationOverlay(true);
      onLogTelemetry({
        id: Math.random().toString(36).substring(2, 9),
        timestamp: Date.now(),
        type: 'misclick',
        target: 'BVA_LIMIT_VIOLATION',
        details: `Failed to place card ${valueId} into 'core' column: max limit of 5 reached`
      });
      return;
    }

    setAllocated(prev => {
      const next = { ...prev };
      if (column === null) {
        delete next[valueId];
        playFeedbackSound('remove');
      } else {
        next[valueId] = column;
        playFeedbackSound('success');
      }
      return next;
    });

    onLogTelemetry({
      id: Math.random().toString(36).substring(2, 9),
      timestamp: Date.now(),
      type: 'answer_select',
      target: 'BVA_CARD_ALLOCATED',
      details: `Value ID ${valueId} allocated to column: ${column || 'none'}`
    });
  };

  // Handle Drop
  const handleDrop = (e: React.DragEvent, column: 'core' | 'desirable' | 'irrelevant') => {
    e.preventDefault();
    setDragOverColumn(null);
    const valueId = e.dataTransfer.getData('text/plain');
    if (!valueId) return;

    assignValue(valueId, column);
  };

  // Quick allocation by clicking buttons (Mobile friendly)
  const handleQuickAllocate = (valueId: string, column: 'core' | 'desirable' | 'irrelevant') => {
    assignValue(valueId, column);
  };

  // Clear a specific column or card
  const handleClearCard = (valueId: string) => {
    assignValue(valueId, null);
  };

  // Reset entire card sorting sandbox
  const handleReset = () => {
    setAllocated({});
    onLogTelemetry({
      id: Math.random().toString(36).substring(2, 9),
      timestamp: Date.now(),
      type: 'flag_toggle',
      target: 'BVA_RESET_SANDBOX',
      details: `Barrett Values card sort sandbox fully reset.`
    });
  };

  // Search filtered unallocated list
  const filteredUnallocated = unallocatedValues.filter(v => 
    v.word.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isSubmitReady = coreValues.length === 5;

  const handleSubmit = () => {
    if (!isSubmitReady) {
      playFeedbackSound('warning');
      setShowValidationOverlay(true);
      return;
    }
    onSaveAnswers(allocated);
    onFinish();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 relative" id="bva-sandbox-workspace">
      
      {/* Upper Information Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="text-xs bg-indigo-50 text-indigo-700 font-mono font-bold px-2.5 py-1 rounded-lg uppercase border border-indigo-200">
              Barrett Values Assessment
            </span>
            <span className="text-[10px] bg-slate-100 text-slate-600 font-mono font-bold px-2 py-1 rounded">
              CARD SORT MODE
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight font-sans">
            Personal Core Values Discovery Sandbox
          </h2>
          <p className="text-xs text-slate-400">
            Define your workplace values. Drag cards into categories below. You must isolate <strong>exactly 5 Core Values</strong>.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 rounded-xl text-xs font-medium transition-all cursor-pointer"
            title="Reset cards pool"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Sandbox</span>
          </button>
          
          <button
            onClick={handleSubmit}
            className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold font-mono transition-all uppercase tracking-wider ${
              isSubmitReady
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-indigo-500/10 cursor-pointer'
                : 'bg-slate-100 border border-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>Lock & Save Answers</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Split Pane: Left unallocated cards pool & search filter / Right columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 items-stretch">
        
        {/* Left pane: Cards Pool Column */}
        <div className="lg:col-span-4 bg-slate-50 border border-slate-150 rounded-2xl p-4 flex flex-col justify-between h-[680px]">
          <div className="space-y-4 flex-1 flex flex-col min-h-0">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <Grid className="w-4 h-4 text-slate-400" />
                Values Pool ({unallocatedValues.length})
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                100 Value Dictionary
              </span>
            </div>

            {/* Live Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search values or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 text-slate-700 font-medium"
              />
            </div>

            {/* Scrollable container for Card blocks */}
            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1" id="bva-unallocated-list">
              {filteredUnallocated.length > 0 ? (
                filteredUnallocated.map((val) => (
                  <motion.div
                    key={val.id}
                    id={`bva-card-${val.id}`}
                    layoutId={`bva-card-layout-${val.id}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, val.id)}
                    className="bg-white border border-slate-200 rounded-xl p-3.5 hover:shadow-md hover:border-indigo-200 transition-all cursor-grab active:cursor-grabbing group shadow-sm flex flex-col gap-1.5 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 tracking-tight font-sans">
                        {val.word}
                      </span>
                      {/* Interactive Drag Pill */}
                      <span className="text-[9px] text-slate-400 group-hover:text-indigo-500 transition-colors font-mono font-medium">
                        DRAG ➔
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium font-mono lowercase">
                      "{val.definition}"
                    </p>
                    
                    {/* Quick mobile-friendly sorting actions */}
                    <div className="pt-2 border-t border-slate-50 flex gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleQuickAllocate(val.id, 'core')}
                        className="px-1.5 py-0.5 bg-indigo-50 hover:bg-indigo-100 text-[9px] text-indigo-700 rounded border border-indigo-200/50 font-medium cursor-pointer"
                      >
                        + Core
                      </button>
                      <button
                        onClick={() => handleQuickAllocate(val.id, 'desirable')}
                        className="px-1.5 py-0.5 bg-emerald-50 hover:bg-emerald-100 text-[9px] text-emerald-700 rounded border border-emerald-200/50 font-medium cursor-pointer"
                      >
                        + Desirable
                      </button>
                      <button
                        onClick={() => handleQuickAllocate(val.id, 'irrelevant')}
                        className="px-1.5 py-0.5 bg-slate-100 hover:bg-slate-250 text-[9px] text-slate-600 rounded border border-slate-200/50 font-medium cursor-pointer"
                      >
                        + Irrelevant
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12 text-slate-400 text-xs">
                  {searchTerm ? 'No value matches your search term.' : 'All values sorted! Complete the assessment.'}
                </div>
              )}
            </div>
          </div>
          
          <div className="border-t border-slate-150 pt-3.5 mt-2 flex items-center gap-2 text-[10px] font-mono text-slate-450">
            <Info className="w-3.5 h-3.5 text-indigo-500" />
            <span>Click cards for instant allocation buttons or drag-and-drop.</span>
          </div>
        </div>

        {/* Right pane: Three vertical Kanban column tracks */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4" id="bva-kanban-columns">
          
          {/* Column 1: Core to Me (Limited to 5 max) */}
          <div 
            onDragOver={(e) => handleDragOver(e, 'core')}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, 'core')}
            className={`rounded-2xl border-2 flex flex-col h-[680px] p-4 transition-all relative ${
              dragOverColumn === 'core'
                ? 'border-indigo-500 bg-indigo-50/20 ring-4 ring-indigo-50'
                : 'border-slate-200 bg-slate-50/50'
            }`}
            id="bva-track-core"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-indigo-500" />
                <span className="text-xs font-bold text-slate-700 font-sans tracking-tight">Core to Me</span>
              </div>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg border ${
                coreValues.length === 5 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                  : coreValues.length > 5 
                  ? 'bg-rose-50 text-rose-700 border-rose-200' 
                  : 'bg-indigo-50 text-indigo-700 border-indigo-200'
              }`}>
                {coreValues.length} / 5 Max
              </span>
            </div>

            {/* Core Column card body */}
            <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
              <AnimatePresence>
                {coreValues.map(val => (
                  <motion.div
                    key={val.id}
                    layoutId={`bva-card-layout-${val.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white border-2 border-indigo-150 rounded-xl p-3 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-1 group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h5 className="text-xs font-bold text-indigo-900 tracking-tight">{val.word}</h5>
                        <p className="text-[9px] text-slate-400 font-mono">"{val.definition}"</p>
                      </div>
                      <button
                        onClick={() => handleClearCard(val.id)}
                        className="text-slate-350 hover:text-rose-600 transition-colors cursor-pointer"
                        title="Remove value"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {coreValues.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-2">
                    <Heart className="w-5 h-5 text-slate-400" />
                  </div>
                  <span className="text-xs font-medium">Drag 5 Primary Core Values Here</span>
                  <p className="text-[10px] text-slate-400 mt-1">This column defines your ultimate workspace pillars.</p>
                </div>
              )}
            </div>
            
            {/* Limit Warning block */}
            <div className="pt-3 border-t border-slate-100 text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
              <span>Strict 5-card maximum quota</span>
            </div>
          </div>

          {/* Column 2: Desirable */}
          <div 
            onDragOver={(e) => handleDragOver(e, 'desirable')}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, 'desirable')}
            className={`rounded-2xl border-2 flex flex-col h-[680px] p-4 transition-all relative ${
              dragOverColumn === 'desirable'
                ? 'border-emerald-500 bg-emerald-50/20 ring-4 ring-emerald-50'
                : 'border-slate-200 bg-slate-50/50'
            }`}
            id="bva-track-desirable"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-bold text-slate-700 font-sans tracking-tight">Desirable</span>
              </div>
              <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold px-2 py-0.5 rounded-lg">
                {desirableValues.length} Cards
              </span>
            </div>

            {/* Desirable Column card body */}
            <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
              <AnimatePresence>
                {desirableValues.map(val => (
                  <motion.div
                    key={val.id}
                    layoutId={`bva-card-layout-${val.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-1 group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h5 className="text-xs font-bold text-slate-800 tracking-tight">{val.word}</h5>
                        <p className="text-[9px] text-slate-400 font-mono">"{val.definition}"</p>
                      </div>
                      <button
                        onClick={() => handleClearCard(val.id)}
                        className="text-slate-350 hover:text-rose-600 transition-colors cursor-pointer"
                        title="Remove value"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {desirableValues.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-2">
                    <Sparkles className="w-5 h-5 text-slate-400" />
                  </div>
                  <span className="text-xs font-medium">Drag Desirable Values Here</span>
                  <p className="text-[10px] text-slate-400 mt-1">Values that are highly helpful but secondary.</p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 text-[10px] font-mono text-slate-400">
              No maximum limit quota
            </div>
          </div>

          {/* Column 3: Irrelevant */}
          <div 
            onDragOver={(e) => handleDragOver(e, 'irrelevant')}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, 'irrelevant')}
            className={`rounded-2xl border-2 flex flex-col h-[680px] p-4 transition-all relative ${
              dragOverColumn === 'irrelevant'
                ? 'border-slate-500 bg-slate-100/20 ring-4 ring-slate-100'
                : 'border-slate-200 bg-slate-50/50'
            }`}
            id="bva-track-irrelevant"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-bold text-slate-700 font-sans tracking-tight">Irrelevant</span>
              </div>
              <span className="text-[10px] font-mono bg-slate-100 text-slate-600 border border-slate-200 font-bold px-2 py-0.5 rounded-lg">
                {irrelevantValues.length} Cards
              </span>
            </div>

            {/* Irrelevant Column card body */}
            <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
              <AnimatePresence>
                {irrelevantValues.map(val => (
                  <motion.div
                    key={val.id}
                    layoutId={`bva-card-layout-${val.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-1 group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h5 className="text-xs font-bold text-slate-800 tracking-tight">{val.word}</h5>
                        <p className="text-[9px] text-slate-400 font-mono">"{val.definition}"</p>
                      </div>
                      <button
                        onClick={() => handleClearCard(val.id)}
                        className="text-slate-350 hover:text-rose-600 transition-colors cursor-pointer"
                        title="Remove value"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {irrelevantValues.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-2">
                    <User className="w-5 h-5 text-slate-400" />
                  </div>
                  <span className="text-xs font-medium">Drag Irrelevant Values Here</span>
                  <p className="text-[10px] text-slate-400 mt-1">Values that carry zero priority or relevance to you.</p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 text-[10px] font-mono text-slate-400">
              No maximum limit quota
            </div>
          </div>

        </div>
      </div>

      {/* Constraint Validation Overlay Dialog */}
      <AnimatePresence>
        {showValidationOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/65 backdrop-blur-sm rounded-3xl flex items-center justify-center z-50 p-4"
            id="bva-constraint-overlay"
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
                  <h4 className="text-sm font-bold font-mono uppercase tracking-wider">Constraint Threshold Warning</h4>
                  <p className="text-[10px] text-slate-400 font-mono">BVA EXCEEDS COLUMN QUOTA ALLOCATION</p>
                </div>
              </div>

              <div className="text-xs text-slate-600 leading-relaxed font-sans">
                {coreValues.length >= 5 ? (
                  <span>
                    Your <strong>"Core to Me"</strong> column is strictly capped at a <strong>maximum of 5 values</strong>. This ensures high-density value focus. You must remove one or more existing core values to allocate another!
                  </span>
                ) : (
                  <span>
                    To validate the Barrett Values profile correctly, you must select <strong>exactly 5 core values</strong> in your "Core to Me" column before locking in and submitting your answers.
                  </span>
                )}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setShowValidationOverlay(false)}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs font-mono transition-colors cursor-pointer"
                >
                  DISMISS AND RE-ALLOCATE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
