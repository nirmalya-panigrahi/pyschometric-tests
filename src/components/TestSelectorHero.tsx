import React from 'react';
import { motion } from 'motion/react';
import { Brain, Star, Clock, AlertCircle, Sparkles, Binary, FileText, ArrowRight, Activity, Cpu, TrendingUp, Database, MessageSquare, Heart, Sliders } from 'lucide-react';
import { TestId } from '../types';

interface TestSelectorHeroProps {
  onSelectTest: (testId: TestId) => void;
}

export default function TestSelectorHero({ onSelectTest }: TestSelectorHeroProps) {
  return (
    <div id="test-selector-hero-container" className="max-w-7xl mx-auto py-8 md:py-16 px-4 space-y-12">
      {/* Editorial Title Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-150 text-indigo-705 text-[11px] font-mono font-bold uppercase rounded-full"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-505 animate-pulse" />
          Standardized Cognitive Testing Suite
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-sans font-bold text-slate-900 tracking-tight"
        >
          Industrial Psychometric Portal
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-sm md:text-base text-slate-500 leading-relaxed font-sans font-medium"
        >
          Select one of our calibrated premium diagnostic matrix testing profiles. Secure browser locks and active telemetry logs will initiate upon start.
        </motion.p>
      </div>

      {/* Grid of Tests */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
        {/* WONDERLIC CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-indigo-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-slate-900 rounded-xl text-white shadow-md">
                <Brain className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 border border-slate-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 1 / WPT-R
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Wonderlic Cognitive Ability
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Standardized general mental ability (GMA) test measuring problem-solving speed, numeric analogies, and logical deduction. Manageable under extreme speed constraints.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">12:00 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TOTAL POOL</div>
                  <div className="font-bold text-slate-700 font-mono">50 Questions</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-lg">Basic Math Word Problems</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-sky-50 text-sky-800 border border-sky-200/50 rounded-lg">Vocabulary & Analogies</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-purple-50 text-purple-800 border border-purple-200/50 rounded-lg">Logic Scrambles</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('wonderlic')}
            className="w-full py-4 px-6 bg-slate-900 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-indigo-650 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH WONDERLIC</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* CCAT CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-indigo-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-indigo-650 rounded-xl text-white shadow-md">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 2 / CCAT
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Criteria Aptitude Test
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Comprehensive psychological test mapping spatial matching, numeric sequences, and precise verbal completion. Hardened against external calculators.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-indigo-500 shrink-0 animate-pulse" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">15:00 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Binary className="w-4 h-4 text-indigo-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TOTAL POOL</div>
                  <div className="font-bold text-slate-700 font-mono">50 Questions</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-lg">Math Logic Sequences</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-sky-50 text-sky-800 border border-sky-200/50 rounded-lg">Verbal & Completions</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-indigo-50 text-indigo-800 border border-indigo-200/50 rounded-lg">Spatial Rotations (3D/2D)</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('ccat')}
            className="w-full py-4 px-6 bg-indigo-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-indigo-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH CRITERIA CCAT</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* RAVENS CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-violet-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-violet-600 rounded-xl text-white shadow-md">
                <Activity className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-violet-50 text-violet-700 border border-violet-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 3 / APM
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Raven’s Advanced Matrices
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Premium non-verbal test generating abstract 3x3 graphic matrices. Decipher advanced geometric transformations under per-item paced pressure.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-violet-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">Pacing Mode</div>
                  <div className="font-bold text-slate-700 font-mono">45s / Pattern</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Binary className="w-4 h-4 text-violet-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TOTAL POOL</div>
                  <div className="font-bold text-slate-700 font-mono">12 Questions</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-violet-50 text-violet-800 border border-violet-200/50 rounded-lg">Geometric Rotation</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-rose-50 text-rose-800 border border-rose-200/50 rounded-lg">Spatial Addition</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-lg">Color Inversion</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('ravens')}
            className="w-full py-4 px-6 bg-violet-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-violet-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH RAVEN’S</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* CFIT CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-emerald-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-emerald-650 rounded-xl text-white shadow-md">
                <Activity className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 4 / CFIT
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Cattell Culture Fair (CFIT)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Strictly non-verbal and culture-free assessment mapping cognitive adaptability across 4 shape dimensions. Free from linguistics or regional references.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">12:00 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Binary className="w-4 h-4 text-emerald-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TOTAL POOL</div>
                  <div className="font-bold text-slate-700 font-mono">16 Questions</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-lg">Series Completion</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-sky-50 text-sky-800 border border-sky-200/50 rounded-lg">Odd Shape Classification</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-purple-50 text-purple-800 border border-purple-200/50 rounded-lg">Matrix & Dot-Placement</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('cfit')}
            className="w-full py-4 px-6 bg-emerald-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-emerald-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH CFIT</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* PICA CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-rose-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-rose-650 rounded-xl text-white shadow-md">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 5 / PICA
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Predictive Index Cog (PICA)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                High-volume, rapid-fire cognitive engine consisting of 50 speed-optimized items. Built for extreme cognitive sorting under global time constraints.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-rose-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">12:00 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Binary className="w-4 h-4 text-rose-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TOTAL POOL</div>
                  <div className="font-bold text-slate-700 font-mono">50 Questions</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-lg">Arithmetic Balancing</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-sky-50 text-sky-800 border border-sky-200/50 rounded-lg">Verbal Analogies</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-purple-50 text-purple-800 border border-purple-200/50 rounded-lg">Rapid Shape Sequences</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('pica')}
            className="w-full py-4 px-6 bg-rose-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-rose-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH PICA</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* ARCTIC SHORES GBA CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-indigo-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-indigo-900 rounded-xl text-white shadow-md">
                <TrendingUp className="w-6 h-6 text-indigo-300" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 6 / GBA
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Arctic Shores GBA Abilities
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                High-performance Game-Based Assessment simulating an inflation balloon risk task (BART). Manage maximum accumulated points without letting the balloon pop.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-indigo-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">3:00 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Binary className="w-4 h-4 text-indigo-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TOTAL POOL</div>
                  <div className="font-bold text-slate-700 font-mono">10 Balloons</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-indigo-50 text-indigo-800 border border-indigo-200/50 rounded-lg">Balanced Risk Pumps</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-lg">Latency Monitoring</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-rose-50 text-rose-800 border border-rose-200/50 rounded-lg">Threshold Limits</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('arctic')}
            className="w-full py-4 px-6 bg-indigo-900 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-indigo-950 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH HIREVUE GBA</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* SHL VERIFY G+ CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-sky-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-sky-900 rounded-xl text-white shadow-md">
                <Cpu className="w-6 h-6 text-sky-200" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-sky-50 text-sky-700 border border-sky-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 7 / SHL G+
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                SHL Verify G+ Abilities
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Adaptive cognitive suite simulating SHL General Ability. Includes Verbal Logic, Numerical Tables, and Inductive Flowcharts with real-time routing.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-sky-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">Pacing Mode</div>
                  <div className="font-bold text-slate-700 font-mono">60s / Item Paced</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-sky-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">ROUTING</div>
                  <div className="font-bold text-slate-700 font-mono">Fully Adaptive</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-sky-50 text-sky-800 border border-sky-200/50 rounded-lg">Verbal Logic Premises</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-lg">Numerical Table Deduction</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-indigo-50 text-indigo-800 border border-indigo-200/50 rounded-lg">Inductive Flowcharts</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('shl')}
            className="w-full py-4 px-6 bg-sky-900 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-sky-950 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH SHL VERIFY G+</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* SAVILLE SWIFT CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-teal-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-teal-900 rounded-xl text-white shadow-md">
                <FileText className="w-6 h-6 text-teal-200" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-teal-50 text-teal-700 border border-teal-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 8 / Saville
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Saville Swift Series
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Elite corporate aptitude sub-tests mixing numerical charts and long-form operational text paragraphs using an advanced split-pane workspace.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">4:00 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-teal-600 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TOTAL POOL</div>
                  <div className="font-bold text-slate-700 font-mono">8 Questions</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-teal-50 text-teal-800 border border-teal-200/50 rounded-lg">Saville Swift Verbal</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-rose-50 text-rose-800 border border-rose-200/50 rounded-lg">Saville Swift Numerical</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('saville')}
            className="w-full py-4 px-6 bg-teal-900 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-teal-950 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH SAVILLE SWIFT</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* DAT CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-amber-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-amber-600 rounded-xl text-white shadow-md">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 9 / DAT
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Differential Aptitude Test (DAT)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Specialized question sets isolated across distinct operational fields: Mechanical Reasoning (pulleys/gears), Clerical Speed (matching pairs), and Space Relations (2D to 3D folding).
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">7:30 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-amber-600 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TOTAL POOL</div>
                  <div className="font-bold text-slate-700 font-mono">10 Questions</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-lg">DAT Mechanical</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-sky-50 text-sky-800 border border-sky-200/50 rounded-lg">DAT Clerical Speed</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-violet-50 text-violet-800 border border-violet-200/50 rounded-lg">DAT Space Relations</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('dat')}
            className="w-full py-4 px-6 bg-amber-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-amber-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH DAT ASSESSMENT</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* TALENT Q CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-indigo-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-indigo-600 rounded-xl text-white shadow-md">
                <TrendingUp className="w-6 h-6 text-indigo-300" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 10 / Talent Q
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Korn Ferry Talent Q
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Complex numerical data matrix tables where correct answers require cross-referencing multiple nested column variables to filter out irrelevant information.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-indigo-600 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">Pacing Mode</div>
                  <div className="font-bold text-slate-700 font-mono">60s / Item Paced</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-indigo-600 shrink-0 animate-pulse" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">ROUTING</div>
                  <div className="font-bold text-slate-700 font-mono">Fully Adaptive</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-violet-50 text-violet-800 border border-violet-200/50 rounded-lg">Talent Q Numerical</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-sky-50 text-sky-800 border border-sky-200/50 rounded-lg">Complex Matrices</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('talent_q')}
            className="w-full py-4 px-6 bg-indigo-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-indigo-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH TALENT Q</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* WATSON GLASER CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-teal-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-teal-600 rounded-xl text-white shadow-md">
                <FileText className="w-6 h-6 text-teal-100" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-teal-50 text-teal-700 border border-teal-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 11 / WGCTA
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Watson-Glaser (WGCTA)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Critical thinking evaluation measuring assumption recognition, logical deduction, inference, and interpretation of short legal, corporate, or financial premises.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">7.5 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-teal-600 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">LAYOUT</div>
                  <div className="font-bold text-slate-700 font-mono">Split Viewport</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-teal-50 text-teal-800 border border-teal-200/50 rounded-lg">WGCTA Inference & Assumption</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-indigo-50 text-indigo-800 border border-indigo-200/50 rounded-lg">Deduction & Interpretation</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('watson_glaser')}
            className="w-full py-4 px-6 bg-teal-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-teal-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH WATSON-GLASER</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* BIRKMAN COGNITIVE SANDBOX CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-emerald-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-emerald-600 rounded-xl text-white shadow-md">
                <Database className="w-6 h-6 text-emerald-150" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 12 / BIRKMAN
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Birkman Cognitive Sandbox
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Enterprise telemetry and data-stream analysis. Isolate logic contradictions, value overflows, and operational breaches across multi-series SVG dashboard interfaces.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">10 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-emerald-600 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">LAYOUT</div>
                  <div className="font-bold text-slate-700 font-mono">Interactive Dashboard</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200/50 rounded-lg">Numerical Logic Validation</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-indigo-50 text-indigo-800 border border-indigo-200/50 rounded-lg">Data Anomaly Detection</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('birkman')}
            className="w-full py-4 px-6 bg-emerald-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-emerald-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH BIRKMAN COGNITIVE</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* CUSTOM SJT CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-indigo-200 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-indigo-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-indigo-600 rounded-xl text-white shadow-md">
                <MessageSquare className="w-6 h-6 text-indigo-100" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 13 / SJTs
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Custom SJTs (Attitudes / Behave)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Analyze inter-personal team disputes, operational budget shortages, and ethical compliance issues. Rendered as an enterprise chat stream with actionable response options.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-indigo-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">7.5 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-indigo-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TOTAL POOL</div>
                  <div className="font-bold text-slate-700 font-mono">6 Questions</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-rose-50 text-rose-800 border border-rose-200/50 rounded-lg">Inter-personal Disputes</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-lg">Operational Budgets</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200/50 rounded-lg">Ethical Compliance</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('sjt')}
            className="w-full py-4 px-6 bg-indigo-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-indigo-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH CUSTOM SJT</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* BARRETT VALUES (BVA) CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-indigo-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-rose-600 rounded-xl text-white shadow-md">
                <Heart className="w-6 h-6 text-rose-100 fill-rose-100" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 14 / BVA
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Barrett Values (BVA)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Personal attitudes and workplace behaviors alignment. Select and refine your top 5 professional pillars from a curated 100-value dictionary inside a validated Kanban sorting sandbox.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-rose-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">10.0 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-rose-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">DICTIONARY</div>
                  <div className="font-bold text-slate-700 font-mono">100 Core Words</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-rose-50 text-rose-850 border border-rose-200/50 rounded-lg">Core Workspace Priorities</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-slate-50 text-slate-800 border border-slate-200/50 rounded-lg">Kanban Track Sorting</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('bva')}
            className="w-full py-4 px-6 bg-rose-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-rose-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH BARRETT BVA</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* SCHWARTZ VALUES (SVQ) CARD */}
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 12px 24px -10px rgba(0,0,0,0.08)' }}
          className="bg-white border-2 border-slate-200/90 rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8 relative overflow-hidden group transition-all"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 -z-10 group-hover:bg-rose-50/50 transition-colors" />
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-rose-600 rounded-xl text-white shadow-md">
                <Sliders className="w-6 h-6 text-rose-100" />
              </div>
              <span className="text-[10px] font-mono font-bold bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-md uppercase">
                Profile 15 / SVQ
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight font-sans">
                Schwartz Values (SVQ)
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Universal behavioral motivators and core priorities alignment. Rate 57 distinct self-direction statements across a fine-grained, non-linear 9-point scale.
              </p>
            </div>

            {/* Test facts */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-rose-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">TIME LIMIT</div>
                  <div className="font-bold text-slate-700 font-mono">10.0 Minutes</div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-rose-500 shrink-0" />
                <div className="text-xs">
                  <div className="text-slate-400 font-bold font-mono text-[9px] uppercase">STATEMENTS</div>
                  <div className="font-bold text-slate-700 font-mono">57 Motivators</div>
                </div>
              </div>
            </div>

            {/* Subdomain details */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Included Sub-domains</span>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-rose-50 text-rose-850 border border-rose-200/50 rounded-lg">Linear Scaler (9-Steps)</span>
                <span className="text-[11px] font-medium font-sans px-2.5 py-1 bg-slate-50 text-slate-800 border border-slate-200/50 rounded-lg">Universal Drivers Matrix</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectTest('svq')}
            className="w-full py-4 px-6 bg-rose-600 text-white rounded-xl font-bold font-mono text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-rose-700 hover:shadow-lg transition-all group cursor-pointer"
          >
            <span>LAUNCH SCHWARTZ SVQ</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>

      {/* Proctor Suite Security Details */}
      <div className="bg-amber-50/70 border border-amber-200/70 rounded-2xl p-5 flex items-start gap-4 text-xs text-amber-800 max-w-2xl mx-auto">
        <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold">Strict Proctoring Standards:</span>
          <p className="leading-relaxed">
            Both examinations record browser tab exits, focus shifting, text copiar controls, and clipboard activities. Use of external computing, calculators, or reference materials is strictly categorized as alert criteria.
          </p>
        </div>
      </div>
    </div>
  );
}
