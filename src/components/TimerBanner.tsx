import React, { useEffect } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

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

  const isLowTime = secondsLeft <= 120;
  const isCriticalTime = secondsLeft <= 30;

  return (
    <div
      id="timer-banner-container"
      className={`border-b py-2.5 px-6 sticky top-0 z-40 flex items-center justify-between transition-colors ${
        isCriticalTime
          ? 'bg-rose-50 border-rose-200 text-rose-800'
          : isLowTime
            ? 'bg-amber-50 border-amber-200 text-amber-900'
            : 'bg-slate-900 border-slate-800 text-white'
      }`}
    >
      <div className="flex items-center gap-2 text-xs font-medium">
        <Clock className="w-4 h-4 shrink-0 opacity-75" />
        <span>Session timer</span>
      </div>

      <div className="flex items-center gap-4">
        {isLowTime && (
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{isCriticalTime ? 'Less than 30 seconds remaining' : 'Under 2 minutes remaining'}</span>
          </div>
        )}

        <div className="font-mono text-lg font-semibold tabular-nums tracking-tight">
          <span id="timer-display">{formatTime(secondsLeft)}</span>
        </div>
      </div>
    </div>
  );
}
