import React, { useEffect } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TimerBannerProps {
  secondsLeft: number;
  setSecondsLeft: React.Dispatch<React.SetStateAction<number>>;
  isActive: boolean;
  onTimeout: () => void;
}

export default function TimerBanner({ secondsLeft, setSecondsLeft, isActive, onTimeout }: TimerBannerProps) {
  useEffect(() => {
    if (!isActive) return;

    if (secondsLeft <= 0) {
      onTimeout();
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, secondsLeft, setSecondsLeft, onTimeout]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const isLowTime = secondsLeft <= 120; // 2 minutes remaining
  const isCriticalTime = secondsLeft <= 30; // 30 seconds remaining

  return (
    <div 
      id="timer-banner-container"
      className={`border-b transition-colors duration-500 py-3 px-6 sticky top-0 z-40 backdrop-blur-md flex items-center justify-between ${
        isCriticalTime 
          ? 'bg-rose-50/95 border-rose-200 text-rose-800' 
          : isLowTime 
            ? 'bg-amber-50/95 border-amber-200 text-amber-800' 
            : 'bg-slate-900/95 border-slate-800 text-white'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`p-1.5 rounded-lg ${
          isLowTime ? 'bg-amber-100 text-amber-700 animate-pulse' : 'bg-slate-800 text-indigo-400'
        }`}>
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <span className="text-xs uppercase font-semibold font-mono tracking-wider text-slate-400">
            WPT-R Standard Timer
          </span>
          <h2 className="text-sm font-semibold">Cognitive Assessment Progress</h2>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Rapid countdown warnings */}
        <AnimatePresence>
          {isLowTime && (
            <motion.div 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold"
            >
              <AlertTriangle className={`w-4 h-4 ${isCriticalTime ? 'text-rose-500 animate-bounce' : 'text-amber-500'}`} />
              <span className={isCriticalTime ? 'text-rose-600' : 'text-amber-600'}>
                {isCriticalTime ? 'CRITICAL PACE WARNING' : 'TIME RUNNING LOW'}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global timer display */}
        <div className="flex items-baseline gap-1 bg-black/20 px-4 py-1.5 rounded-xl border border-white/5 font-mono">
          <span 
            id="timer-display" 
            className={`text-2xl font-bold font-mono tracking-tight ${
              isCriticalTime 
                ? 'text-rose-500 animate-ping-once' 
                : isLowTime 
                  ? 'text-amber-500' 
                  : 'text-indigo-400'
            }`}
          >
            {formatTime(secondsLeft)}
          </span>
          <span className="text-[10px] text-slate-400 uppercase font-bold">Left</span>
        </div>
      </div>
    </div>
  );
}
