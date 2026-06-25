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
  BarChart2,
  Check,
  X,
  Info,
  Search,
  Cpu,
  Users,
  DollarSign,
  Bug,
  ArrowRight,
  ChevronRight,
  AlertTriangle
} from 'lucide-react';
import { TelemetryEvent, UserAnswers } from '../types';
import { BIRKMAN_ROUNDS, BirkmanRound } from '../data/birkman_questions';

interface InteractionSandboxProps {
  onFinish: () => void;
  onLogTelemetry: (event: TelemetryEvent) => void;
  answers: UserAnswers;
  setAnswers: React.Dispatch<React.SetStateAction<UserAnswers>>;
  sandboxType?: 'bart' | 'data_dashboard';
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
  setAnswers,
  sandboxType = 'bart'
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

  // Birkman Cognitive / Component Sandbox States
  const [birkmanRound, setBirkmanRound] = useState<number>(1);
  const [totalBirkmanRounds] = useState<number>(6); // BIRKMAN_ROUNDS.length = 6
  const [birkmanScore, setBirkmanScore] = useState<number>(0);
  const [isAnomalousDetected, setIsAnomalousDetected] = useState<boolean>(false);
  const [isWrongClicked, setIsWrongClicked] = useState<boolean>(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');
  const [hoveredCoordinate, setHoveredCoordinate] = useState<{ chart: string; x: number; y: number } | null>(null);
  const [birkmanLogs, setBirkmanLogs] = useState<string[]>([
    "[SYSTEM INIT] Birkman Component Sandbox Online.",
    "[SCANNER] Ready. Standing by for telemetry coordinate hits..."
  ]);
  const [explanationConfirmed, setExplanationConfirmed] = useState<boolean>(false);
  const [birkmanHistory, setBirkmanHistory] = useState<{ round: number; score: number; status: 'success' | 'incorrect' | 'skipped' }[]>([]);
  const [birkmanFinished, setBirkmanFinished] = useState<boolean>(false);
  const [lastScanResult, setLastScanResult] = useState<{ chart: string; x: number; y: number; success: boolean } | null>(null);
  const [birkmanAnswersSaved, setBirkmanAnswersSaved] = useState<boolean>(false);

  const handleMouseMove = (chartKey: string, e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const localX = Math.round((e.clientX - rect.left) / rect.width * 300);
    const localY = Math.round((e.clientY - rect.top) / rect.height * 160);
    setHoveredCoordinate({ chart: chartKey, x: localX, y: localY });
  };

  const handleMouseLeave = () => {
    setHoveredCoordinate(null);
  };
  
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

  // ==========================================
  // BIRKMAN COGNITIVE SANDBOX HANDLERS & HELPERS
  // ==========================================
  const addBirkmanLog = (logText: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour12: false });
    setBirkmanLogs((prev) => [`[${timeStr}] ${logText}`, ...prev.slice(0, 19)]);
  };

  const playBirkmanSound = (type: 'success' | 'failure' | 'scan') => {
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
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      } else if (type === 'failure') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.setValueAtTime(110, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      } else {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
        osc.start();
        osc.stop(ctx.currentTime + 0.06);
      }
    } catch (e) {
      console.warn("Audio Context blocked: ", e);
    }
  };

  const handleBirkmanClick = (
    chartType: 'churn' | 'conversion' | 'overhead',
    e: React.MouseEvent<SVGSVGElement, MouseEvent>
  ) => {
    if (isAnomalousDetected || birkmanFinished) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const svgX = Math.round((clickX / rect.width) * 300);
    const svgY = Math.round((clickY / rect.height) * 160);

    const roundData = BIRKMAN_ROUNDS[birkmanRound - 1];
    if (!roundData) return;

    let dataPoints: { label: string; value: number; isAnomalous?: boolean }[] = [];
    if (chartType === 'churn') dataPoints = roundData.charts.churnData;
    else if (chartType === 'conversion') dataPoints = roundData.charts.conversionData;
    else dataPoints = roundData.charts.overheadData;

    const startX = 50;
    const availableWidth = 210;
    const step = dataPoints.length > 1 ? availableWidth / (dataPoints.length - 1) : availableWidth;

    let foundPointIndex = -1;
    let minDistance = 9999;

    dataPoints.forEach((pt, idx) => {
      const cx = startX + idx * step;
      let cy = 80;
      if (chartType === 'churn') {
        cy = 140 - (pt.value * 20);
      } else if (chartType === 'conversion') {
        cy = 140 - (pt.value * 0.9);
      } else {
        cy = 140 - (pt.value / 12000);
      }

      const dist = Math.sqrt(Math.pow(svgX - cx, 2) + Math.pow(svgY - cy, 2));
      if (dist < minDistance) {
        minDistance = dist;
        foundPointIndex = idx;
      }
    });

    const clickedPoint = foundPointIndex !== -1 ? dataPoints[foundPointIndex] : null;

    setClickVolume((v) => v + 1);

    if (clickedPoint && minDistance < 28) {
      if (clickedPoint.isAnomalous) {
        playBirkmanSound('success');
        setIsAnomalousDetected(true);
        setIsWrongClicked(false);
        setBirkmanScore((prev) => prev + 300);
        setFeedbackMessage(`SUCCESS: Anomalous node isolated! ${roundData.correctExplanation}`);
        addBirkmanLog(`[ALERT-RESOLVED] Structural logic fault detected in ${chartType.toUpperCase()} metrics! Node Value: ${clickedPoint.value}, Coord: (${svgX},${svgY})`);
        
        onLogTelemetry({
          id: `birkman_round_${birkmanRound}_success`,
          timestamp: Date.now(),
          type: 'answer_select',
          details: `Round ${birkmanRound} isolated correct anomaly in ${chartType} chart. Click: (${svgX},${svgY}), value: ${clickedPoint.value}`
        });
      } else {
        playBirkmanSound('failure');
        setIsWrongClicked(true);
        setBirkmanScore((prev) => Math.max(0, prev - 50));
        setFeedbackMessage(`STABLE FEED: Scan rejected. Node Value: ${clickedPoint.value} is logically consistent. Re-evaluate metrics.`);
        addBirkmanLog(`[SCAN-REJECTED] Coordinate (${svgX},${svgY}) checked. Stable metric detected. No logic fault.`);
        
        onLogTelemetry({
          id: `birkman_round_${birkmanRound}_normal_hit`,
          timestamp: Date.now(),
          type: 'misclick',
          details: `Round ${birkmanRound} clicked stable element in ${chartType} chart. Click: (${svgX},${svgY}), value: ${clickedPoint.value}`
        });
      }
      setLastScanResult({ chart: chartType, x: svgX, y: svgY, success: !!clickedPoint.isAnomalous });
    } else {
      playBirkmanSound('scan');
      addBirkmanLog(`[SCANNER] Scanned coordinate (${svgX}, ${svgY}) on ${chartType.toUpperCase()} chart. No metric data detected at this address.`);
      setLastScanResult({ chart: chartType, x: svgX, y: svgY, success: false });
    }
  };

  const handleBirkmanSkip = () => {
    if (birkmanFinished) return;
    addBirkmanLog(`[SYSTEM] Scenario ${birkmanRound} voluntarily bypassed.`);
    
    setBirkmanHistory((prev) => [
      ...prev,
      { round: birkmanRound, score: 0, status: 'skipped' as const }
    ]);

    onLogTelemetry({
      id: `birkman_round_${birkmanRound}_skipped`,
      timestamp: Date.now(),
      type: 'misclick',
      details: `Birkman Scenario ${birkmanRound} bypassed.`
    });

    handleBirkmanRoundAdvance(0, 'skipped');
  };

  const handleBirkmanNext = () => {
    if (!isAnomalousDetected) return;
    
    setBirkmanHistory((prev) => [
      ...prev,
      { round: birkmanRound, score: 300, status: 'success' as const }
    ]);

    handleBirkmanRoundAdvance(300, 'success');
  };

  const handleBirkmanRoundAdvance = (earnedPoints: number, status: 'success' | 'skipped') => {
    const qId = 100 + birkmanRound;
    const mappedAnswer = status === 'success' ? 'A' : 'B';
    setAnswers((prev) => ({ ...prev, [qId]: mappedAnswer }));

    if (birkmanRound < totalBirkmanRounds) {
      setBirkmanRound((r) => r + 1);
      setIsAnomalousDetected(false);
      setIsWrongClicked(false);
      setFeedbackMessage('');
      setLastScanResult(null);
      setExplanationConfirmed(false);
      addBirkmanLog(`[SYSTEM] Initialized Scenario ${birkmanRound + 1}: loading raw stream...`);
    } else {
      setBirkmanFinished(true);
      addBirkmanLog(`[SYSTEM-OVER] Birkman Component Test completed successfully! Total score compiled.`);
    }
  };

  const handleBirkmanFinish = () => {
    if (birkmanAnswersSaved) {
      onFinish();
      return;
    }

    const finalBirkmanMetadata = {
      total_clicks: clickVolume,
      birkman_score: birkmanScore,
      rounds_completed: birkmanHistory.length,
      success_count: birkmanHistory.filter(h => h.status === 'success').length,
      skipped_count: birkmanHistory.filter(h => h.status === 'skipped').length,
      is_birkman_perfect: birkmanHistory.filter(h => h.status === 'success').length === totalBirkmanRounds
    };

    onLogTelemetry({
      id: 'GBA_ANALYTICS_METADATA',
      timestamp: Date.now(),
      type: 'answer_select',
      details: JSON.stringify({
        ...finalBirkmanMetadata,
        cumulative_points: birkmanScore
      })
    });

    setBirkmanAnswersSaved(true);
    onFinish();
  };

  // Calculate stats
  const validLatencies = clickTimestamps.filter((l) => l < 6000);
  const avgLatency = validLatencies.length > 0 
    ? Math.round(validLatencies.reduce((a, b) => a + b, 0) / validLatencies.length) 
    : 0;

  if (sandboxType === 'data_dashboard') {
    const roundData = BIRKMAN_ROUNDS[birkmanRound - 1];

    if (birkmanFinished) {
      const perfectScore = birkmanHistory.filter(h => h.status === 'success').length === totalBirkmanRounds;
      return (
        <div id="birkman-completion-screen" className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-xl space-y-8">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-indigo-50 border border-indigo-150 text-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-sm animate-pulse">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <span className="px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-xs font-bold rounded-full uppercase tracking-wider">
                Assessment Compiled
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 font-sans tracking-tight">
                Birkman Component Test Complete
              </h2>
              <p className="text-slate-500 max-w-lg mx-auto text-sm leading-relaxed">
                Your cognitive-style metrics, micro-interaction speeds, and logical coordinate isolation accuracy have been successfully calibrated.
              </p>
            </div>
          </div>

          {/* Performance Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-mono font-bold uppercase">
                <BarChart2 className="w-4 h-4 text-indigo-500" /> Cumulative Score
              </div>
              <div className="mt-4">
                <div className="text-4xl font-black text-slate-900 font-mono">{birkmanScore}</div>
                <div className="text-xs text-slate-400 mt-1">out of {totalBirkmanRounds * 300} max points</div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-mono font-bold uppercase">
                <Check className="w-4 h-4 text-emerald-500" /> Isolation Accuracy
              </div>
              <div className="mt-4">
                <div className="text-4xl font-black text-slate-900 font-mono">
                  {Math.round((birkmanHistory.filter(h => h.status === 'success').length / totalBirkmanRounds) * 100)}%
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {birkmanHistory.filter(h => h.status === 'success').length} of {totalBirkmanRounds} logic faults isolated
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-slate-400 text-xs font-mono font-bold uppercase">
                <Activity className="w-4 h-4 text-amber-500" /> Scanning Pace
              </div>
              <div className="mt-4">
                <div className="text-4xl font-black text-slate-900 font-mono">
                  {clickVolume > 0 ? `${Math.round(60 / clickVolume)}s` : 'N/A'}
                </div>
                <div className="text-xs text-slate-400 mt-1">average dwell scan time per node</div>
              </div>
            </div>
          </div>

          {/* Round-by-Round breakdown audit */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold font-mono text-slate-700 uppercase tracking-widest flex items-center gap-2">
              <Cpu className="w-4 h-4 text-slate-500" /> Cognitive Scenario Audit Log
            </h4>
            <div className="border border-slate-150 rounded-2xl divide-y divide-slate-150 overflow-hidden">
              {birkmanHistory.map((h, i) => {
                const rd = BIRKMAN_ROUNDS[i];
                return (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-slate-400">Scenario #{h.round}</span>
                        <span className="text-sm font-bold text-slate-800">{rd?.title}</span>
                      </div>
                      <p className="text-xs text-slate-500 max-w-xl">{rd?.faultDescription}</p>
                    </div>
                    <div>
                      {h.status === 'success' ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-xs font-bold rounded-lg">
                          <Check className="w-3.5 h-3.5" /> Isolated
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 border border-slate-200 text-slate-600 font-mono text-xs font-bold rounded-lg">
                          <X className="w-3.5 h-3.5" /> Bypassed
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleBirkmanFinish}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold font-mono text-sm tracking-widest shadow-lg hover:shadow-indigo-500/20 transition-all cursor-pointer flex items-center justify-center gap-2 uppercase"
          >
            <span>COMPILE BIRKMAN COGNITIVE PROFILE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      );
    }

    return (
      <div id="birkman-dashboard-layout" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT PANEL: Live raw data streams & diagnostics (col-span-4) */}
        <div className="lg:col-span-4 flex flex-col space-y-6">
          
          {/* Active Progress Scorecard */}
          <div className="bg-slate-900 text-white border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-800 rounded-bl-full -mr-12 -mt-12 -z-10 opacity-35" />
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="px-2.5 py-0.5 bg-indigo-500/20 text-indigo-300 font-mono text-[9px] font-bold rounded-md uppercase tracking-wider">
                Birkman Sandbox
              </span>
              <span className="text-xs font-mono font-bold text-indigo-400">
                Aptitude Score: {birkmanScore} pts
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Active Scenario</div>
              <h4 className="text-xl font-extrabold text-white tracking-tight">
                Scenario {birkmanRound} of {totalBirkmanRounds}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed pt-1 font-sans">
                {roundData?.scenario}
              </p>
            </div>
          </div>

          {/* Raw JSON Data Stream block */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-5 shadow-inner flex flex-col space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                <Database className="w-4 h-4" /> Raw JSON Metric Stream
              </h4>
              <span className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-500 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                LIVE BLOCK
              </span>
            </div>

            <div className="overflow-x-auto text-[11px] font-mono text-emerald-400 bg-slate-900/60 p-4 rounded-xl max-h-[280px] overflow-y-auto leading-normal border border-slate-800/50">
              <pre className="whitespace-pre-wrap">{roundData?.rawJson}</pre>
            </div>

            <div className="text-[9px] text-slate-500 font-mono flex items-center gap-1">
              <Info className="w-3.5 h-3.5" />
              <span>Trace mathematical contradictions or value breaches in fields above.</span>
            </div>
          </div>

          {/* Scanner diagnostics live console */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm flex flex-col space-y-3">
            <h4 className="text-xs font-bold font-mono text-slate-700 uppercase tracking-widest flex items-center gap-1.5 border-b pb-2">
              <Bug className="w-4 h-4 text-slate-400" /> Scanner Logs & Coordinates
            </h4>

            {/* Hovered coordinates overlay tracker */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-150 flex items-center justify-between text-xs font-mono text-slate-600">
              <span>SCANNER CROSSHAIR:</span>
              <span>
                {hoveredCoordinate ? (
                  <strong className="text-indigo-600">
                    {hoveredCoordinate.chart.toUpperCase()} (X: {hoveredCoordinate.x}, Y: {hoveredCoordinate.y})
                  </strong>
                ) : (
                  <span className="text-slate-400">OUT OF BOUNDS</span>
                )}
              </span>
            </div>

            {/* Live Ticker Feed */}
            <div className="space-y-1.5 max-h-[140px] overflow-y-auto font-mono text-[10px] text-slate-500 leading-normal pr-1">
              {birkmanLogs.map((log, idx) => (
                <div key={idx} className="truncate border-b border-slate-50 pb-1">
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT PANEL: Interactive localized coordinate SVG charts (col-span-8) */}
        <div className="lg:col-span-8 flex flex-col space-y-6">
          
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm flex flex-col space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono font-bold text-indigo-500 uppercase tracking-wider">
                  Interactive Analytical Pipeline
                </span>
                <h3 className="text-lg font-bold text-slate-800 tracking-tight">
                  Coordinate Charts: {roundData?.title}
                </h3>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-400">
                  <Search className="w-3.5 h-3.5 animate-pulse" /> Precision Hit Selector Active
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Hover over charts to activate the coordinate laser scanner. Compare the charted values to the JSON configuration stream, then <strong>click directly on the logical anomaly point</strong> to isolate and quarantine it.
            </p>
          </div>

          {/* THE THREE LOCALIZED COORDINATE CHARTS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Chart 1: Customer Churn Trend */}
            <div className="bg-white border-2 border-slate-200/90 rounded-3xl p-4 flex flex-col space-y-3 relative overflow-hidden group">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold font-mono uppercase text-slate-500 tracking-wider">
                  1. Churn Ratio (%)
                </h4>
                <span className="text-[10px] font-mono bg-slate-50 border px-1.5 py-0.5 rounded text-slate-500">
                  Line Chart
                </span>
              </div>

              <div className="relative bg-slate-50/50 rounded-2xl border border-slate-100 h-[170px] flex items-center justify-center">
                <svg
                  viewBox="0 0 300 160"
                  className="w-full h-full cursor-crosshair"
                  onMouseMove={(e) => handleMouseMove('churn', e)}
                  onMouseLeave={handleMouseLeave}
                  onClick={(e) => handleBirkmanClick('churn', e)}
                >
                  <defs>
                    <linearGradient id="churnGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Grid Lines */}
                  <line x1="30" y1="30" x2="280" y2="30" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="30" y1="65" x2="280" y2="65" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="30" y1="100" x2="280" y2="100" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="30" y1="140" x2="280" y2="140" stroke="#cbd5e1" strokeWidth="1.5" />

                  {/* Y Axis ticks & numbers */}
                  <text x="12" y="34" className="text-[8px] font-mono fill-slate-400">5%</text>
                  <text x="12" y="69" className="text-[8px] font-mono fill-slate-400">3%</text>
                  <text x="12" y="104" className="text-[8px] font-mono fill-slate-400">1%</text>
                  <text x="12" y="144" className="text-[8px] font-mono fill-slate-400">0%</text>

                  {/* Dynamic Path drawing */}
                  {(() => {
                    const points = roundData?.charts.churnData || [];
                    const startX = 50;
                    const step = points.length > 1 ? 210 / (points.length - 1) : 210;
                    const coords = points.map((p, idx) => ({
                      x: startX + idx * step,
                      y: 140 - (p.value * 20)
                    }));
                    const dPath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
                    const dArea = `${dPath} L ${coords[coords.length - 1]?.x || 260} 140 L 50 140 Z`;

                    return (
                      <>
                        <path d={dArea} fill="url(#churnGradient)" />
                        <path d={dPath} stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

                        {/* Nodes */}
                        {points.map((p, idx) => {
                          const cx = startX + idx * step;
                          const cy = 140 - (p.value * 20);
                          const isAnomDetected = p.isAnomalous && isAnomalousDetected;
                          return (
                            <g key={idx} className="group/node">
                              {isAnomDetected && (
                                <circle cx={cx} cy={cy} r={14} fill="#10b981" fillOpacity="0.25" className="animate-ping" />
                              )}
                              <circle
                                cx={cx}
                                cy={cy}
                                r={p.isAnomalous && isAnomalousDetected ? 7 : 5}
                                fill={isAnomDetected ? "#10b981" : "#f43f5e"}
                                stroke="white"
                                strokeWidth="1.5"
                                className="transition-all hover:scale-150 duration-200"
                              />
                              <text x={cx} y="154" textAnchor="middle" className="text-[8px] font-mono fill-slate-500 font-bold">{p.label}</text>
                              <text x={cx} y={cy - 10} textAnchor="middle" className="text-[7px] font-mono fill-slate-700 font-bold opacity-0 group-hover/node:opacity-100 bg-white transition-opacity">{p.value}%</text>
                            </g>
                          );
                        })}
                      </>
                    );
                  })()}

                  {/* Real-time Hover Crosshair overlay */}
                  {hoveredCoordinate && hoveredCoordinate.chart === 'churn' && (
                    <>
                      <line x1="30" y1={hoveredCoordinate.y} x2="280" y2={hoveredCoordinate.y} stroke="#6366f1" strokeWidth="0.75" strokeDasharray="2 2" />
                      <line x1={hoveredCoordinate.x} y1="30" x2={hoveredCoordinate.x} y2="140" stroke="#6366f1" strokeWidth="0.75" strokeDasharray="2 2" />
                      <circle cx={hoveredCoordinate.x} cy={hoveredCoordinate.y} r={3} fill="#6366f1" />
                    </>
                  )}
                </svg>
              </div>
            </div>

            {/* Chart 2: Lead-to-Customer Conversion Funnel */}
            <div className="bg-white border-2 border-slate-200/90 rounded-3xl p-4 flex flex-col space-y-3 relative overflow-hidden group">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold font-mono uppercase text-slate-500 tracking-wider">
                  2. Conversion Rate (%)
                </h4>
                <span className="text-[10px] font-mono bg-slate-50 border px-1.5 py-0.5 rounded text-slate-500">
                  Bar Chart
                </span>
              </div>

              <div className="relative bg-slate-50/50 rounded-2xl border border-slate-100 h-[170px] flex items-center justify-center">
                <svg
                  viewBox="0 0 300 160"
                  className="w-full h-full cursor-crosshair"
                  onMouseMove={(e) => handleMouseMove('conversion', e)}
                  onMouseLeave={handleMouseLeave}
                  onClick={(e) => handleBirkmanClick('conversion', e)}
                >
                  {/* Grid Lines */}
                  <line x1="30" y1="30" x2="280" y2="30" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="30" y1="65" x2="280" y2="65" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="30" y1="100" x2="280" y2="100" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="30" y1="140" x2="280" y2="140" stroke="#cbd5e1" strokeWidth="1.5" />

                  {/* Y Axis ticks & numbers */}
                  <text x="10" y="34" className="text-[8px] font-mono fill-slate-400">120%</text>
                  <text x="10" y="69" className="text-[8px] font-mono fill-slate-400">80%</text>
                  <text x="10" y="104" className="text-[8px] font-mono fill-slate-400">40%</text>
                  <text x="10" y="144" className="text-[8px] font-mono fill-slate-400">0%</text>

                  {/* Dynamic Bars drawing */}
                  {(() => {
                    const points = roundData?.charts.conversionData || [];
                    const startX = 50;
                    const step = points.length > 1 ? 210 / (points.length - 1) : 210;

                    return points.map((p, idx) => {
                      const cx = startX + idx * step;
                      const cy = 140 - (p.value * 0.9);
                      const isAnomDetected = p.isAnomalous && isAnomalousDetected;
                      
                      return (
                        <g key={idx} className="group/bar">
                          {isAnomDetected && (
                            <rect x={cx - 16} y={cy - 4} width={32} height={140 - cy + 8} rx={6} fill="#10b981" fillOpacity="0.2" className="animate-pulse" />
                          )}
                          <rect
                            x={cx - 10}
                            y={cy}
                            width={20}
                            height={Math.max(1, 140 - cy)}
                            rx={3}
                            fill={isAnomDetected ? "#10b981" : "#4f46e5"}
                            className="transition-all duration-200 hover:brightness-110"
                          />
                          <text x={cx} y="154" textAnchor="middle" className="text-[8px] font-mono fill-slate-500 font-bold">{p.label}</text>
                          <text x={cx} y={cy - 8} textAnchor="middle" className="text-[7px] font-mono fill-slate-700 font-bold opacity-0 group-hover/bar:opacity-100 bg-white transition-opacity">{p.value}%</text>
                        </g>
                      );
                    });
                  })()}

                  {/* Real-time Hover Crosshair overlay */}
                  {hoveredCoordinate && hoveredCoordinate.chart === 'conversion' && (
                    <>
                      <line x1="30" y1={hoveredCoordinate.y} x2="280" y2={hoveredCoordinate.y} stroke="#6366f1" strokeWidth="0.75" strokeDasharray="2 2" />
                      <line x1={hoveredCoordinate.x} y1="30" x2={hoveredCoordinate.x} y2="140" stroke="#6366f1" strokeWidth="0.75" strokeDasharray="2 2" />
                      <circle cx={hoveredCoordinate.x} cy={hoveredCoordinate.y} r={3} fill="#6366f1" />
                    </>
                  )}
                </svg>
              </div>
            </div>

            {/* Chart 3: Operating Overhead Cost */}
            <div className="bg-white border-2 border-slate-200/90 rounded-3xl p-4 flex flex-col space-y-3 relative overflow-hidden group">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold font-mono uppercase text-slate-500 tracking-wider">
                  3. Operating Overhead ($)
                </h4>
                <span className="text-[10px] font-mono bg-slate-50 border px-1.5 py-0.5 rounded text-slate-500">
                  Area Chart
                </span>
              </div>

              <div className="relative bg-slate-50/50 rounded-2xl border border-slate-100 h-[170px] flex items-center justify-center">
                <svg
                  viewBox="0 0 300 160"
                  className="w-full h-full cursor-crosshair"
                  onMouseMove={(e) => handleMouseMove('overhead', e)}
                  onMouseLeave={handleMouseLeave}
                  onClick={(e) => handleBirkmanClick('overhead', e)}
                >
                  <defs>
                    <linearGradient id="overheadGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Grid Lines */}
                  <line x1="30" y1="30" x2="280" y2="30" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="30" y1="65" x2="280" y2="65" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="30" y1="100" x2="280" y2="100" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="30" y1="140" x2="280" y2="140" stroke="#cbd5e1" strokeWidth="1.5" />

                  {/* Y Axis ticks & numbers */}
                  <text x="8" y="34" className="text-[8px] font-mono fill-slate-400">1.3M</text>
                  <text x="8" y="69" className="text-[8px] font-mono fill-slate-400">900k</text>
                  <text x="8" y="104" className="text-[8px] font-mono fill-slate-400">500k</text>
                  <text x="8" y="144" className="text-[8px] font-mono fill-slate-400">0</text>

                  {/* Dynamic Area drawing */}
                  {(() => {
                    const points = roundData?.charts.overheadData || [];
                    const startX = 50;
                    const step = points.length > 1 ? 210 / (points.length - 1) : 210;
                    const coords = points.map((p, idx) => ({
                      x: startX + idx * step,
                      y: 140 - (p.value / 12000)
                    }));
                    const dPath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
                    const dArea = `${dPath} L ${coords[coords.length - 1]?.x || 260} 140 L 50 140 Z`;

                    return (
                      <>
                        <path d={dArea} fill="url(#overheadGradient)" />
                        <path d={dPath} stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

                        {/* Nodes */}
                        {points.map((p, idx) => {
                          const cx = startX + idx * step;
                          const cy = 140 - (p.value / 12000);
                          const isAnomDetected = p.isAnomalous && isAnomalousDetected;
                          return (
                            <g key={idx} className="group/overheadNode">
                              {isAnomDetected && (
                                <circle cx={cx} cy={cy} r={14} fill="#10b981" fillOpacity="0.25" className="animate-ping" />
                              )}
                              <circle
                                cx={cx}
                                cy={cy}
                                r={p.isAnomalous && isAnomalousDetected ? 7 : 5}
                                fill={isAnomDetected ? "#10b981" : "#f59e0b"}
                                stroke="white"
                                strokeWidth="1.5"
                                className="transition-all hover:scale-150 duration-200"
                              />
                              <text x={cx} y="154" textAnchor="middle" className="text-[8px] font-mono fill-slate-500 font-bold">{p.label}</text>
                              <text x={cx} y={cy - 10} textAnchor="middle" className="text-[7px] font-mono fill-slate-700 font-bold opacity-0 group-hover/overheadNode:opacity-100 bg-white transition-opacity">${p.value.toLocaleString()}</text>
                            </g>
                          );
                        })}
                      </>
                    );
                  })()}

                  {/* Real-time Hover Crosshair overlay */}
                  {hoveredCoordinate && hoveredCoordinate.chart === 'overhead' && (
                    <>
                      <line x1="30" y1={hoveredCoordinate.y} x2="280" y2={hoveredCoordinate.y} stroke="#6366f1" strokeWidth="0.75" strokeDasharray="2 2" />
                      <line x1={hoveredCoordinate.x} y1="30" x2={hoveredCoordinate.x} y2="140" stroke="#6366f1" strokeWidth="0.75" strokeDasharray="2 2" />
                      <circle cx={hoveredCoordinate.x} cy={hoveredCoordinate.y} r={3} fill="#6366f1" />
                    </>
                  )}
                </svg>
              </div>
            </div>

          </div>

          {/* ACTIVE QUARANTINE FEEDBACK & EXPLANATION HUB */}
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-2xl shrink-0 text-white ${isAnomalousDetected ? 'bg-emerald-600' : isWrongClicked ? 'bg-rose-600' : 'bg-slate-700'}`}>
                {isAnomalousDetected ? (
                  <Check className="w-6 h-6" />
                ) : isWrongClicked ? (
                  <AlertTriangle className="w-6 h-6" />
                ) : (
                  <Search className="w-6 h-6 animate-pulse" />
                )}
              </div>

              <div className="space-y-1.5 flex-1">
                <h4 className="text-sm font-bold text-slate-800 font-mono uppercase tracking-wider">
                  {isAnomalousDetected ? 'ALERT ISOLATED & RESOLVED' : isWrongClicked ? 'SCAN EXCEPTION REPORT' : 'FEED INTEGRITY MONITOR'}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {feedbackMessage || 'System standing by. Cross-reference the raw JSON configuration parameters with the charted trends. Once you identify a value breach or algebraic contradiction, click its precise data point on the graphs.'}
                </p>
              </div>
            </div>

            {/* If isolated, render detailed cognitive summary & progression button */}
            {isAnomalousDetected && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-50 border border-emerald-250 p-4 rounded-2xl space-y-3"
              >
                <div className="text-xs text-emerald-850 font-sans leading-relaxed">
                  <strong>EXPLANATION & ANALYSIS:</strong> {roundData?.faultDescription}
                </div>
                
                <button
                  onClick={handleBirkmanNext}
                  className="py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold font-mono text-xs tracking-wider flex items-center gap-1.5 cursor-pointer uppercase transition-all shadow-md hover:shadow-emerald-500/10"
                >
                  <span>CONFIRM & ADVANCE TO SCENARIO {birkmanRound < totalBirkmanRounds ? birkmanRound + 1 : 'RESULTS'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* Skip Actions */}
            {!isAnomalousDetected && (
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={handleBirkmanSkip}
                  className="py-2.5 px-5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl font-bold font-mono text-xs tracking-wider transition-all cursor-pointer"
                >
                  SKIP SCENARIO
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    );
  }

  // ==========================================
  // DEFAULT BART BALLOON GAME VIEWPORT
  // ==========================================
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
