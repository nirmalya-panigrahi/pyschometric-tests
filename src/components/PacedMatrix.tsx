import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Bookmark, EyeOff, ShieldAlert } from 'lucide-react';
import { UserAnswers, QuestionFlags, QuestionVisited } from '../types';

interface PacedMatrixProps {
  totalQuestions: number;
  activeIndex: number;
  answers: UserAnswers;
  flags: QuestionFlags;
  visited: QuestionVisited;
  onTileClick: (index: number) => void;
  backtrackingAllowed: boolean;
  layoutVariant?: 'visual_pattern_grid' | 'non_verbal_shapes' | 'keyboard_speed_optimized' | 'split_pane' | 'default';
  timerMode?: 'global' | 'per_item';
  itemSecondsLeft?: number;
}

export default function PacedMatrix({
  totalQuestions,
  activeIndex,
  answers,
  flags,
  visited,
  onTileClick,
  backtrackingAllowed,
  layoutVariant = 'default',
  timerMode = 'global',
  itemSecondsLeft
}: PacedMatrixProps) {
  // Compute metrics
  const answeredCount = Object.values(answers).filter((val) => val !== null).length;
  const flaggedCount = Object.keys(flags).filter((key) => flags[Number(key)]).length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
      {/* Matrix Header */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800 tracking-tight flex items-center gap-2">
            Assessment Item Matrix
          </h3>
          <span className="text-xs bg-indigo-50 text-indigo-700 font-mono font-semibold px-2.5 py-1 rounded-lg">
            {answeredCount} / {totalQuestions} Answered
          </span>
        </div>
        <p className="text-xs text-slate-400">
          {layoutVariant === 'keyboard_speed_optimized' 
            ? "Speed-optimized. Row keys 1-4 mapped to options A-D. Spacebar skips."
            : layoutVariant === 'non_verbal_shapes'
            ? "Strictly non-verbal shapes mode. Click coordinates logged silently."
            : layoutVariant === 'split_pane'
            ? "Split Workspace. Left pane displays shared reference asset. Right pane holds prompt."
            : "Click-navigation is restricted to forward-only moves due to strict telemetry mode."}
        </p>
      </div>

      {/* Radial Timer/Item Pacing Visualizer if per_item */}
      {timerMode === 'per_item' && typeof itemSecondsLeft === 'number' && (
        <div className="bg-violet-50/70 border border-violet-100 rounded-xl p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-violet-600 animate-ping" />
            <span className="text-xs font-mono font-bold text-violet-800">ITEM PACED TIMER</span>
          </div>
          <span className="text-sm font-mono font-black text-violet-700 px-2 py-0.5 bg-violet-100 rounded">
            {itemSecondsLeft}s Left
          </span>
        </div>
      )}

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-mono text-slate-500">
          <span>PROGRESS</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${layoutVariant === 'keyboard_speed_optimized' ? 'bg-rose-500' : 'bg-indigo-600'}`}
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2.5" id="matrix-grid-layout">
        {Array.from({ length: totalQuestions }).map((_, idx) => {
          const qId = idx + 1;
          const isActive = activeIndex === idx;
          const isAnswered = answers[qId] !== null;
          const isFlagged = flags[qId] === true;
          const isVisited = visited[qId] === true;

          // Backtracking logic guard
          // If backtracking is disabled, any index less than standard activeIndex is locked and cannot be selected
          const isLocked = !backtrackingAllowed && idx < activeIndex;

          let tileStyle = 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100';
          if (isActive) {
            tileStyle = 'bg-indigo-600 border-indigo-700 text-white font-bold ring-4 ring-indigo-100';
          } else if (isAnswered) {
            tileStyle = 'bg-emerald-50 border-emerald-200 text-emerald-800 font-medium hover:bg-emerald-100/80';
          } else if (isFlagged) {
            tileStyle = 'bg-amber-50 border-amber-300 text-amber-800 font-medium hover:bg-amber-100/80';
          } else if (isVisited) {
            tileStyle = 'bg-slate-100 border-slate-300 text-slate-500 hover:bg-slate-200/80';
          }

          if (isLocked) {
            tileStyle += ' opacity-50 cursor-not-allowed';
          } else {
            tileStyle += ' cursor-pointer';
          }

          return (
            <motion.button
              key={qId}
              id={`matrix-tile-${qId}`}
              whileHover={!isLocked && !isActive ? { scale: 1.05 } : {}}
              whileTap={!isLocked && !isActive ? { scale: 0.95 } : {}}
              onClick={() => {
                if (isLocked) {
                  // Alert in context that backtracking is prohibited
                  return;
                }
                onTileClick(idx);
              }}
              className={`h-11 rounded-lg border text-xs flex flex-col items-center justify-center relative transition-all duration-200 font-mono ${tileStyle}`}
              disabled={isLocked}
              title={
                isLocked 
                  ? `Question ${qId} is Locked (Backtracking Restricted)` 
                  : `Jump to Question ${qId}`
              }
            >
              <span>{qId}</span>
              {/* Mini Indicators */}
              <div className="absolute bottom-1 flex gap-0.5">
                {isFlagged && <div className="w-1 h-1 rounded-full bg-amber-500" />}
                {isAnswered && !isActive && <div className="w-1 h-1 rounded-full bg-emerald-500" />}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Grid Status Legends */}
      <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <div className="w-3.5 h-3.5 bg-indigo-600 border border-indigo-700 rounded" />
          <span>Active Focus</span>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <div className="w-3.5 h-3.5 bg-emerald-50 border border-emerald-200 rounded" />
          <span>Answered</span>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <div className="w-3.5 h-3.5 bg-amber-50 border border-amber-300 rounded" />
          <span>Flagged</span>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <div className="w-3.5 h-3.5 bg-slate-100 border border-slate-300 rounded" />
          <span>Skipped</span>
        </div>
      </div>

      {/* Alert on Backtracking Restrictions */}
      {!backtrackingAllowed && (
        <div className="bg-rose-50 border border-rose-100 rounded-xl p-3.5 flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
          <div className="text-[11px] text-rose-800 leading-relaxed">
            <span className="font-semibold block uppercase tracking-wider font-mono mb-0.5">Lockout Protocol Active</span>
            Once a tile is passed, you are prohibited from going back. Focus carefully before finalizing your selection.
          </div>
        </div>
      )}
    </div>
  );
}
