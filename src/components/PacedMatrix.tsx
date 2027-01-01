import React from 'react';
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
  timerMode = 'global',
  itemSecondsLeft
}: PacedMatrixProps) {
  const answeredCount = Object.values(answers).filter((val) => val !== null).length;
  const progressPercent = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

  return (
    <div className="bg-white border border-slate-200 p-5 space-y-5">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-900">Items</h3>
        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {answeredCount} / {totalQuestions} answered ({progressPercent}%)
        </span>
      </div>

      {timerMode === 'per_item' && typeof itemSecondsLeft === 'number' && (
        <div className="flex items-center justify-between text-xs border-y border-slate-200 py-2">
          <span className="text-slate-600">Item timer</span>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">{itemSecondsLeft}s left</span>
        </div>
      )}

      <div className="w-full h-1.5 bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-slate-900 transition-[width] duration-200"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5" id="matrix-grid-layout">
        {Array.from({ length: totalQuestions }).map((_, idx) => {
          const qId = idx + 1;
          const isActive = activeIndex === idx;
          const isAnswered = answers[qId] !== null;
          const isFlagged = flags[qId] === true;
          const isVisited = visited[qId] === true;
          const isLocked = !backtrackingAllowed && idx < activeIndex;

          let tileStyle = 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50';
          if (isActive) {
            tileStyle = 'bg-slate-900 border-slate-900 text-white font-semibold';
          } else if (isAnswered) {
            tileStyle = 'bg-emerald-50 border-emerald-200 text-emerald-800';
          } else if (isFlagged) {
            tileStyle = 'bg-amber-50 border-amber-300 text-amber-800';
          } else if (isVisited) {
            tileStyle = 'bg-slate-100 border-slate-300 text-slate-500';
          }

          tileStyle += isLocked ? ' opacity-45 cursor-not-allowed' : ' cursor-pointer';

          return (
            <button
              key={qId}
              id={`matrix-tile-${qId}`}
              type="button"
              onClick={() => {
                if (isLocked) return;
                onTileClick(idx);
              }}
              className={`h-9 border text-xs font-mono tabular-nums flex items-center justify-center relative transition-colors ${tileStyle}`}
              disabled={isLocked}
              title={isLocked ? `Item ${qId} locked` : `Go to item ${qId}`}
            >
              {qId}
              {isFlagged && !isActive && (
                <span className="absolute top-1 right-1 w-1 h-1 rounded-full bg-amber-500" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-slate-900" aria-hidden="true" /> Current
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-emerald-50 border border-emerald-300" aria-hidden="true" /> Answered
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-amber-50 border border-amber-300" aria-hidden="true" /> Flagged
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-slate-100 border border-slate-300" aria-hidden="true" /> Skipped
        </span>
      </div>

      {!backtrackingAllowed && (
        <p className="text-xs text-slate-500 leading-relaxed">
          Forward-only navigation. Passed items cannot be revisited.
        </p>
      )}
    </div>
  );
}
