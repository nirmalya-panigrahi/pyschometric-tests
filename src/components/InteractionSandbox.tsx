import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Database, 
  TrendingUp, 
  Clock, 
  ShieldAlert, 
  Play, 
  Sparkles, 
  AlertCircle, 
  Activity, 
  Flame, 
  CheckCircle,
  BarChart2
} from 'lucide-react';
import { TelemetryEvent, UserAnswers } from '../types';

interface InteractionSandboxProps {
  onFinish: () => void;
  onLogTelemetry: (event: TelemetryEvent) => void;
  answers: UserAnswers;
  setAnswers: React.Dispatch<React.SetStateAction<UserAnswers>>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  radius: number;
  alpha: number;
  decay: number;
  rotation: number;
  rotationSpeed: number;
}

export default function InteractionSandbox({
  onFinish,
  onLogTelemetry,
  answers,
  setAnswers
}: InteractionSandboxProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Game states
  const [currentRound, setCurrentRound] = useState<number>(1);
  const [totalRounds] = useState<number>(10);
  const [bankedScore, setBankedScore] = useState<number>(0);
  const [currentMultiplier, setCurrentMultiplier] = useState<number>(1);
  const [pumpCount, setPumpCount] = useState<number>(0);
  const [roundHistory, setRoundHistory] = useState<{ round: number; multiplier: number; status: 'banked' | 'popped' }[]>([]);
  const [isPopped, setIsPopped] = useState<boolean>(false);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  
  // Physics balloon settings
  const [balloonScale, setBalloonScale] = useState<number>(1);
  const [targetScale, setTargetScale] = useState<number>(1);
  const [jiggleOffset, setJiggleOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [screenShake, setScreenShake] = useState<number>(0);
  const [screenFlash, setScreenFlash] = useState<boolean>(false);
  
  // Latency & Metadata State Tracking
  const [clickVolume, setClickVolume] = useState<number>(0);
  const [clickTimestamps, setClickTimestamps] = useState<number[]>([]);
  const [maxRiskReached, setMaxRiskReached] = useState<number>(1);
  
  // Randomized thresholds for the current round
  // Define progression curve: each pump raises probability of explosion or exceeds dynamic threshold
  const [explosionThreshold, setExplosionThreshold] = useState<number>(6); // Pumps threshold
  
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const lastClickTimeRef = useRef<number>(Date.now());

  // Generate explosion threshold on round setup
  useEffect(() => {
    // BART randomized threshold between 4 and 12 pumps for balanced gameplay risk
    const threshold = Math.floor(Math.random() * 8) + 4;
    setExplosionThreshold(threshold);
    setIsPopped(false);
    setCurrentMultiplier(1);
    setPumpCount(0);
    setTargetScale(1);
    setBalloonScale(1);
  }, [currentRound]);

  // Audio Synthesizers using offline friendly Web Audio API
  const playSound = (type: 'pump' | 'pop' | 'bank') => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      if (type === 'pump') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(140 + pumpCount * 15, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(280 + pumpCount * 20, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.11);
      } else if (type === 'pop') {
        // Pop noise & explosion rumble
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(250, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.28);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'bank') {
        // Success melodic chime
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc1.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
        osc1.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
        
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1046.50, ctx.currentTime); // C6
        
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        
        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.32);
        osc2.stop(ctx.currentTime + 0.32);
      }
    } catch (e) {
      console.warn("Audio Context block or unsupported browser: ", e);
    }
  };

  // Setup HTML5 Canvas rendering loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = 450;
    let height = canvas.height = 360;

    const render = () => {
      // Screen Shake & clear
      let dx = (Math.random() - 0.5) * screenShake;
      let dy = (Math.random() - 0.5) * screenShake;
      
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(dx, dy);

      // Draw background machine stand
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, 0, width, height);
      
      // Draw gridlines
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Air Pump nozzle base at bottom center
      const pumpX = width / 2;
      const pumpY = height - 40;
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(pumpX, pumpY + 10, 24, 0, Math.PI, true);
      ctx.fill();
      
      // Draw Pump nozzle pipe
      ctx.fillStyle = '#475569';
      ctx.fillRect(pumpX - 4, pumpY - 15, 8, 25);

      // Draw tethered Rope string
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pumpX, pumpY - 10);
      
      // Calculate balloon vertical position
      const bRadius = 45 * balloonScale;
      const balloonY = pumpY - 80 - bRadius * 0.8;
      
      // String wavy line
      ctx.quadraticCurveTo(
        pumpX + jiggleOffset.x * 0.5, 
        (pumpY + balloonY) / 2, 
        pumpX + jiggleOffset.x, 
        balloonY + bRadius
      );
      ctx.stroke();

      // Render balloon if not popped
      if (!isPopped) {
        ctx.save();
        ctx.translate(pumpX + jiggleOffset.x, balloonY);
        
        // Dynamic radial gradient based on inflation multiplier
        const rColor = Math.min(255, 30 + pumpCount * 22);
        const gColor = Math.max(20, 102 - pumpCount * 8);
        const bColor = Math.max(50, 241 - pumpCount * 18);
        
        const gradient = ctx.createRadialGradient(
          -bRadius * 0.3, 
          -bRadius * 0.3, 
          bRadius * 0.1, 
          0, 
          0, 
          bRadius
        );
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.2, `rgb(${rColor + 50}, ${gColor + 40}, ${bColor + 10})`);
        gradient.addColorStop(1, `rgb(${rColor}, ${gColor}, ${bColor})`);

        // Draw tear-drop balloon shape
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(0, bRadius);
        
        // Left side curve
        ctx.bezierCurveTo(
          -bRadius * 1.35, 
          -bRadius * 0.3, 
          -bRadius * 1.05, 
          -bRadius * 1.15, 
          0, 
          -bRadius * 1.15
        );
        // Right side curve
        ctx.bezierCurveTo(
          bRadius * 1.05, 
          -bRadius * 1.15, 
          bRadius * 1.35, 
          -bRadius * 0.3, 
          0, 
          bRadius
        );
        ctx.closePath();
        ctx.fill();

        // Draw highlights
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(-bRadius * 0.35, -bRadius * 0.35, bRadius * 0.3, Math.PI * 1.1, Math.PI * 1.6);
        ctx.stroke();

        // Balloon bottom knot
        ctx.fillStyle = `rgb(${rColor - 30}, ${gColor - 20}, ${bColor - 20})`;
        ctx.beginPath();
        ctx.moveTo(-6, bRadius);
        ctx.lineTo(6, bRadius);
        ctx.lineTo(10, bRadius + 8);
        ctx.lineTo(-10, bRadius + 8);
        ctx.closePath();
        ctx.fill();

        // Display current points inside or directly above balloon
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 4;
        ctx.font = `bold ${Math.max(12, 11 + balloonScale * 1.5)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${currentMultiplier}x`, 0, -5);
        ctx.shadowBlur = 0; // reset

        ctx.restore();
      }

      // Draw & Update active particles loop
      const activeParticles = particlesRef.current;
      for (let i = activeParticles.length - 1; i >= 0; i--) {
        const p = activeParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12; // mild gravity
        p.rotation += p.rotationSpeed;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          activeParticles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1.0;

      ctx.restore();

      // Request next frame
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [balloonScale, isPopped, screenShake, jiggleOffset, pumpCount, currentMultiplier]);

  // Smooth balloon scaling animation
  useEffect(() => {
    let scaleInterval = setInterval(() => {
      setBalloonScale((prev) => {
        const diff = targetScale - prev;
        if (Math.abs(diff) < 0.01) return targetScale;
        return prev + diff * 0.15; // smooth interpolation
      });

      // Dampen screen shake
      setScreenShake((prev) => Math.max(0, prev - 1.2));

      // Dampen jiggle offset
      setJiggleOffset((prev) => ({
        x: prev.x * 0.88,
        y: prev.y * 0.88
      }));
    }, 25);

    return () => clearInterval(scaleInterval);
  }, [targetScale]);

  // Trigger bursting particle physics effect
  const spawnPopParticles = (x: number, y: number) => {
    const colors = ['#f43f5e', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4', '#e2e8f0'];
    const pCount = 35;
    const tempParticles: Particle[] = [];
    
    for (let i = 0; i < pCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 8;
      tempParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2, // slightly upwards
        color: colors[Math.floor(Math.random() * colors.length)],
        radius: 2 + Math.random() * 5,
        alpha: 1.0,
        decay: 0.012 + Math.random() * 0.015,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.2
      });
    }
    particlesRef.current = tempParticles;
  };

  // Perform Pump Click Actions
  const handlePumpClick = (e?: React.MouseEvent) => {
    if (isPopped || isGameOver) return;
    
    const clickTime = Date.now();
    const latency = clickTime - lastClickTimeRef.current;
    lastClickTimeRef.current = clickTime;

    setClickVolume((v) => v + 1);
    setClickTimestamps((prev) => [...prev, latency]);

    const nextPumpCount = pumpCount + 1;
    setPumpCount(nextPumpCount);

    // Compute coordinate feedback if mouse event present
    const rect = canvasRef.current?.getBoundingClientRect();
    const xCoord = e && rect ? Math.round(e.clientX - rect.left) : undefined;
    const yCoord = e && rect ? Math.round(e.clientY - rect.top) : undefined;

    // Progression: points double on each mouse click
    const nextMultiplier = currentMultiplier * 2;
    setCurrentMultiplier(nextMultiplier);
    
    if (nextMultiplier > maxRiskReached) {
      setMaxRiskReached(nextMultiplier);
    }

    // Balloon jiggles and scales up
    setJiggleOffset({
      x: (Math.random() - 0.5) * 20,
      y: (Math.random() - 0.5) * 12
    });
    setTargetScale(1 + nextPumpCount * 0.15);

    // Dynamic telemetry logging
    onLogTelemetry({
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      type: 'answer_select',
      x: xCoord,
      y: yCoord,
      target: 'GBA_BALLOON_PUMP',
      details: `Inflation Pumped. Multiplier reached: ${nextMultiplier}x. Latency: ${latency}ms. Burst threshold proximity: ${nextPumpCount}/${explosionThreshold}`
    });

    // Check if exploded!
    if (nextPumpCount >= explosionThreshold) {
      // POPPED!
      setIsPopped(true);
      playSound('pop');
      setScreenShake(18);
      setScreenFlash(true);
      setTimeout(() => setScreenFlash(false), 200);

      const canvasWidth = canvasRef.current?.width || 450;
      const canvasHeight = canvasRef.current?.height || 360;
      spawnPopParticles(canvasWidth / 2, canvasHeight / 2 - 40);

      // Log pop telemetry
      onLogTelemetry({
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        type: 'flag_toggle',
        details: `BALLOON POPPED. Multiplier of ${nextMultiplier}x collapsed to 0 in Round ${currentRound}.`
      });

      // Update history
      const historyEntry = { round: currentRound, multiplier: nextMultiplier, status: 'popped' as const };
      setRoundHistory((prev) => [...prev, historyEntry]);

      // Map answers letter for this round as 'A' (Popped)
      const qId = currentRound;
      setAnswers((prev) => ({ ...prev, [qId]: 'A' }));

      // Auto-advance with visual cue delay
      setTimeout(() => {
        handleRoundTransition();
      }, 1600);
    } else {
      playSound('pump');
    }
  };

  // Perform Bank Points Action
  const handleBankClick = () => {
    if (isPopped || isGameOver || pumpCount === 0) return;

    playSound('bank');
    
    const clickTime = Date.now();
    const latency = clickTime - lastClickTimeRef.current;
    lastClickTimeRef.current = clickTime;
    
    setClickVolume((v) => v + 1);
    setClickTimestamps((prev) => [...prev, latency]);

    const scoredPoints = currentMultiplier;
    setBankedScore((prev) => prev + scoredPoints);

    // Update history
    const historyEntry = { round: currentRound, multiplier: scoredPoints, status: 'banked' as const };
    setRoundHistory((prev) => [...prev, historyEntry]);

    // Map answers option based on performance:
    // B = 1-4x, C = 8-32x, D = 64-256x, E = 512-2048x, F = 4096x+
    let mappedAnswer: 'B' | 'C' | 'D' | 'E' | 'F' = 'B';
    if (scoredPoints >= 4096) mappedAnswer = 'F';
    else if (scoredPoints >= 512) mappedAnswer = 'E';
    else if (scoredPoints >= 64) mappedAnswer = 'D';
    else if (scoredPoints >= 8) mappedAnswer = 'C';

    const qId = currentRound;
    setAnswers((prev) => ({ ...prev, [qId]: mappedAnswer }));

    // Log bank telemetry
    onLogTelemetry({
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      type: 'answer_select',
      details: `BANK CHOSEN. Saved multiplier ${scoredPoints}x in Round ${currentRound}. Current total cumulative points: ${bankedScore + scoredPoints}`
    });

    handleRoundTransition();
  };

  // Skip / Opt-out of current round
  const handleSkipRound = () => {
    if (isPopped || isGameOver) return;

    // Log skip telemetry
    onLogTelemetry({
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      type: 'misclick',
      details: `Round ${currentRound} voluntarily skipped or passed.`
    });

    const historyEntry = { round: currentRound, multiplier: 0, status: 'popped' as const };
    setRoundHistory((prev) => [...prev, historyEntry]);

    const qId = currentRound;
    setAnswers((prev) => ({ ...prev, [qId]: 'A' })); // treated as 0 multiplier

    handleRoundTransition();
  };

  // Central round advancer
  const handleRoundTransition = () => {
    if (currentRound < totalRounds) {
      setCurrentRound((r) => r + 1);
    } else {
      // Game over! Calculate averages and submit telemetry
      setIsGameOver(true);
      
      const validLatencies = clickTimestamps.filter((l) => l < 6000); // Filter out initial timeouts
      const avgLatency = validLatencies.length > 0 
        ? Math.round(validLatencies.reduce((a, b) => a + b, 0) / validLatencies.length) 
        : 350;

      // Bundle final GBA analytics for diagnostic screens
      const finalGbaMetadata = {
        total_clicks: clickVolume,
        average_latency_ms: avgLatency,
        max_risk_multiplier: maxRiskReached,
        cumulative_points: bankedScore,
        rounds_banked: roundHistory.filter((h) => h.status === 'banked').length
      };

      onLogTelemetry({
        id: 'GBA_ANALYTICS_METADATA',
        timestamp: Date.now(),
        type: 'answer_select',
        details: JSON.stringify(finalGbaMetadata)
      });
    }
  };

  // Calculate stats
  const validLatencies = clickTimestamps.filter((l) => l < 6000);
  const avgLatency = validLatencies.length > 0 
    ? Math.round(validLatencies.reduce((a, b) => a + b, 0) / validLatencies.length) 
    : 0;

  return (
    <div id="gba-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* LEFT: Game Canvas Sandbox Frame (LGs: col-span-8) */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        
        {/* Interactive Title & Rounds Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-indigo-50 border border-indigo-150 text-indigo-705 font-mono text-[10px] font-bold rounded-md uppercase">
                GBA MODULE 6
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400">
                <Activity className="w-3 h-3" /> Real-time Physics Engine
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 tracking-tight">
              Inflation Balloon Risk Task (BART)
            </h3>
          </div>
          
          <div className="text-right">
            <span className="text-xs text-slate-400 uppercase font-mono font-bold tracking-wider">Active Progress</span>
            <div className="text-2xl font-bold text-slate-900 font-sans">
              Balloon <span className="text-indigo-600">{currentRound}</span> / {totalRounds}
            </div>
          </div>
        </div>

        {/* Canvas Display Viewport with custom Screen Flash */}
        <div className="relative border-2 border-slate-200 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center bg-slate-100 min-h-[380px]">
          
          {screenFlash && (
            <div className="absolute inset-0 bg-red-500/25 pointer-events-none z-20 mix-blend-color" />
          )}

          <canvas 
            ref={canvasRef} 
            className="block max-w-full rounded-xl select-none"
            style={{ width: '450px', height: '360px' }}
          />

          {/* Floater risk meter */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2 text-xs shadow-md">
            <Flame className={`w-4 h-4 ${pumpCount > explosionThreshold - 2 ? 'text-rose-500 animate-pulse' : pumpCount > explosionThreshold / 2 ? 'text-amber-500' : 'text-slate-400'}`} />
            <div>
              <div className="text-[9px] text-slate-400 font-mono font-bold uppercase">Dynamic Tension</div>
              <div className="font-bold font-mono text-slate-700">
                {pumpCount > explosionThreshold - 2 ? (
                  <span className="text-rose-600 animate-pulse">EXTREME BURST PATH</span>
                ) : pumpCount > explosionThreshold / 2 ? (
                  <span className="text-amber-600">HIGH COMPRESSION</span>
                ) : (
                  <span className="text-slate-500">STABLE PRESSURE</span>
                )}
              </div>
            </div>
          </div>

          {/* Screen pop message */}
          <AnimatePresence>
            {isPopped && (
              <motion.div 
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1.1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/75 text-white z-10"
              >
                <div className="p-4 bg-rose-600/95 rounded-2xl text-center shadow-2xl max-w-xs space-y-2 border border-rose-450">
                  <span className="text-4xl">💥</span>
                  <h4 className="text-2xl font-bold font-mono tracking-tight text-white">BALLOON POPPED!</h4>
                  <p className="text-xs text-rose-100">
                    The explosion limit was crossed in pump {pumpCount}. Current round points collapsed to <strong className="font-mono">0x</strong>.
                  </p>
                </div>
              </motion.div>
            )}

            {isGameOver && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/95 text-white z-25"
              >
                <div className="p-8 max-w-md text-center space-y-6">
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-3xl font-sans font-bold tracking-tight text-white">GBA Assessment Complete</h4>
                    <p className="text-slate-400 text-sm">
                      Your balloon risk inflation profiles, micro latency, and decision limits have been successfully compiled.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-left font-mono">
                    <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50">
                      <div className="text-[10px] text-slate-400 uppercase">Banked Score</div>
                      <div className="text-lg font-bold text-emerald-400">{bankedScore} pts</div>
                    </div>
                    <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50">
                      <div className="text-[10px] text-slate-400 uppercase">Max Multiplier</div>
                      <div className="text-lg font-bold text-amber-400">{maxRiskReached}x</div>
                    </div>
                  </div>

                  <button
                    onClick={onFinish}
                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold font-mono text-sm tracking-wider shadow-lg hover:shadow-indigo-500/20 transition-all cursor-pointer"
                  >
                    GENERATE DIAGNOSTIC RE-CALIBRATION
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Controls Frame */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={handlePumpClick}
            disabled={isPopped || isGameOver}
            className="py-4 px-6 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 disabled:hover:bg-slate-900 text-white rounded-xl font-bold font-mono tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer group"
          >
            <TrendingUp className="w-4 h-4 text-indigo-400 animate-bounce" />
            <span>PUMP (+2x Multiplier)</span>
          </button>

          <button
            onClick={handleBankClick}
            disabled={isPopped || isGameOver || pumpCount === 0}
            className="py-4 px-6 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-600 text-white rounded-xl font-bold font-mono tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Database className="w-4 h-4" />
            <span>COLLECT & BANK</span>
          </button>

          <button
            onClick={handleSkipRound}
            disabled={isPopped || isGameOver}
            className="py-4 px-6 bg-slate-200 hover:bg-slate-300 disabled:opacity-50 disabled:hover:bg-slate-200 text-slate-700 rounded-xl font-bold font-mono tracking-wider flex items-center justify-center gap-2 border border-slate-300 transition-all cursor-pointer"
          >
            <span>SKIP ROUND</span>
          </button>
        </div>

      </div>

      {/* RIGHT: Live Feed and Metric Dashboards (LGs: col-span-4) */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Real-time metrics scorecard */}
        <div className="bg-slate-900 text-white border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-800 rounded-bl-full -mr-12 -mt-12 -z-10 opacity-30" />

          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-emerald-400" /> Scoreboard
            </h4>
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
              LIVE ACCUMULATION
            </span>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-slate-400 font-mono uppercase">Banked Score Points</div>
            <div className="text-4xl font-extrabold text-white tracking-tight font-sans">
              {bankedScore.toLocaleString()} <span className="text-xs text-slate-500 font-mono font-normal">PTS</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-4">
            <div className="space-y-1">
              <div className="text-[10px] text-slate-400 font-mono uppercase">Current Multiplier</div>
              <div className="text-xl font-bold text-amber-400 font-mono">{currentMultiplier}x</div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] text-slate-400 font-mono uppercase">Round Pumps</div>
              <div className="text-xl font-bold text-indigo-400 font-mono">{pumpCount}</div>
            </div>
          </div>
        </div>

        {/* Live GBA telemetry analytic stats */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm">
          <h4 className="text-xs font-bold font-mono text-slate-700 uppercase tracking-widest flex items-center gap-1.5 border-b pb-2">
            <BarChart2 className="w-4 h-4 text-indigo-500" /> GBA Live Telemetry
          </h4>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-400">Total Click Volume</span>
              <span className="font-bold text-slate-800">{clickVolume} clicks</span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-400">Avg Click Latency</span>
              <span className="font-bold text-indigo-600">
                {avgLatency > 0 ? `${avgLatency} ms` : '0 ms'}
              </span>
            </div>
            <div className="flex justify-between items-center py-1.5 border-b border-slate-100">
              <span className="text-slate-400">Max Threshold Reached</span>
              <span className="font-bold text-amber-600">{maxRiskReached}x multiplier</span>
            </div>
            <div className="flex justify-between items-center py-1.5">
              <span className="text-slate-400">Explosion Ratio</span>
              <span className="font-bold text-rose-500">
                {roundHistory.length > 0 
                  ? `${Math.round((roundHistory.filter((h) => h.status === 'popped').length / roundHistory.length) * 100)}%` 
                  : '0%'}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic history log feed */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
          <h4 className="text-xs font-bold font-mono text-slate-700 uppercase tracking-widest flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-slate-400" /> Historic Round Feed
          </h4>
          
          <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
            {roundHistory.length === 0 ? (
              <div className="text-center py-4 text-slate-400 text-xs font-sans">
                No balloons inflated in history list yet. Start pumping to log rounds.
              </div>
            ) : (
              [...roundHistory].reverse().map((h, i) => (
                <div key={i} className={`flex items-center justify-between p-2 rounded-lg border text-xs font-mono ${h.status === 'banked' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-rose-50 border-rose-100 text-rose-800'}`}>
                  <span>Balloon Round {h.round}</span>
                  <span className="font-bold">
                    {h.status === 'banked' ? `Banked ${h.multiplier}x` : `BURST @ ${h.multiplier}x`}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
