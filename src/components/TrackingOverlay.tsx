import React, { useEffect, useState } from 'react';
import { ShieldAlert, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TelemetryEvent } from '../types';

interface TrackingOverlayProps {
  children: React.ReactNode;
  onLogEvent: (event: TelemetryEvent) => void;
  isActive: boolean;
}

export default function TrackingOverlay({ children, onLogEvent, isActive }: TrackingOverlayProps) {
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  const triggerWarning = (msg: string) => {
    setWarningMessage(msg);
    setTimeout(() => {
      setWarningMessage(null);
    }, 4000);
  };

  useEffect(() => {
    if (!isActive) return;

    // 1. Block standard Copy & Paste, Context Menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      const event: TelemetryEvent = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        type: 'rightclick',
        x: e.clientX,
        y: e.clientY,
        target: (e.target as HTMLElement).tagName,
      };
      onLogEvent(event);
      triggerWarning("Security Protocol: Right-clicking and context menus are disabled inside the assessment environment.");
    };

    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      const event: TelemetryEvent = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        type: 'copy_attempt',
        target: (e.target as HTMLElement).tagName,
      };
      onLogEvent(event);
      triggerWarning("Security Alert: Copying text is restricted to protect psychometric integrity.");
    };

    // 2. Track window focus lost (Blur)
    const handleBlur = () => {
      const event: TelemetryEvent = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        type: 'focus_lost',
        target: 'window',
      };
      onLogEvent(event);
      triggerWarning("Proctor Notice: Window lost focus. External lookup triggers are recorded in behavioral logs.");
    };

    // 3. Overall click tracker to identify random/misclick patterns
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // If click target isn't a button, or selectable interactive option
      const isButton = target.closest('button');
      const isInput = target.closest('input');
      const isSelect = target.closest('select');

      if (!isButton && !isInput && !isSelect) {
        const event: TelemetryEvent = {
          id: Math.random().toString(36).substr(2, 9),
          timestamp: Date.now(),
          type: 'misclick',
          x: e.clientX,
          y: e.clientY,
          target: target.tagName + '.' + target.className.split(' ').slice(0, 2).join('.'),
        };
        onLogEvent(event);
      }
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('copy', handleCopy);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('click', handleGlobalClick);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('copy', handleCopy);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('click', handleGlobalClick);
    };
  }, [isActive, onLogEvent]);

  return (
    <div className="relative select-none" style={{ WebkitUserSelect: 'none', MozUserSelect: 'none', msUserSelect: 'none' }}>
      {/* Alert Warning Toast */}
      <AnimatePresence>
        {warningMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-18 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4"
          >
            <div className="bg-slate-900 border border-slate-700 text-white p-4 rounded-xl shadow-2xl flex items-start gap-3">
              <div className="p-1 bg-amber-500/10 text-amber-500 rounded-lg shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 font-mono">
                  Telemetry Triggered
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
                  {warningMessage}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Content Wrapper */}
      {children}
    </div>
  );
}
