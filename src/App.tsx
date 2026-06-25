import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Sparkles, LogOut, Info, ShieldCheck, AlertCircle, Home } from 'lucide-react';
import { QUESTIONS } from './data/questions';
import { CCAT_QUESTIONS } from './data/ccat_questions';
import { RAVENS_QUESTIONS } from './data/ravens_questions';
import { CFIT_QUESTIONS } from './data/cfit_questions';
import { PICA_QUESTIONS } from './data/pica_questions';
import { ARCTIC_QUESTIONS } from './data/arctic_questions';
import { BIRKMAN_QUESTIONS } from './data/birkman_questions';
import { UserAnswers, QuestionFlags, QuestionVisited, TelemetryEvent, TestPhase, TestId } from './types';
import { SHL_QUESTIONS_TREE } from './data/shl_questions';
import { SAVILLE_QUESTIONS } from './data/saville_questions';
import { DAT_QUESTIONS } from './data/dat_questions';
import { TALENT_Q_QUESTIONS_TREE } from './data/talent_q_questions';
import { WATSON_GLASER_QUESTIONS } from './data/watson_glaser_questions';
import { SJT_QUESTIONS } from './data/sjt_questions';
import { BVA_QUESTIONS } from './data/bva_questions';
import { SVQ_QUESTIONS } from './data/svq_questions';

// Importing Custom Sub-components
import TestSelectorHero from './components/TestSelectorHero';
import WelcomeScreen from './components/WelcomeScreen';
import TimerBanner from './components/TimerBanner';
import PacedMatrix from './components/PacedMatrix';
import ActiveQuestion from './components/ActiveQuestion';
import TrackingOverlay from './components/TrackingOverlay';
import FeedbackScreen from './components/FeedbackScreen';
import InteractionSandbox from './components/InteractionSandbox';
import ForcedChoice from './components/ForcedChoice';
import LinearScaler from './components/LinearScaler';

export default function App() {
  // State variables
  const [phase, setPhase] = useState<TestPhase>('hero');
  const [selectedTest, setSelectedTest] = useState<TestId>('wonderlic');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [flags, setFlags] = useState<QuestionFlags>({});
  const [visited, setVisited] = useState<QuestionVisited>({});
  
  // SHL Adaptive States
  const getInitialShlQuestions = () => {
    const list = [];
    for (let i = 1; i <= 12; i++) {
      list.push(SHL_QUESTIONS_TREE[i]['mid']);
    }
    return list;
  };

  const [shlQuestions, setShlQuestions] = useState<any[]>(getInitialShlQuestions());
  const [currentShlDifficulty, setCurrentShlDifficulty] = useState<'low' | 'mid' | 'high'>('mid');

  // Talent Q Adaptive States
  const getInitialTalentQQuestions = () => {
    const list = [];
    for (let i = 1; i <= 4; i++) {
      list.push(TALENT_Q_QUESTIONS_TREE[i]['mid']);
    }
    return list;
  };

  const [talentQQuestions, setTalentQQuestions] = useState<any[]>(getInitialTalentQQuestions());
  const [currentTalentQDifficulty, setCurrentTalentQDifficulty] = useState<'low' | 'mid' | 'high'>('mid');
  
  const getSecondsTotal = (testId: TestId) => {
    if (testId === 'ccat') return 900;
    if (testId === 'pica') return 720;
    if (testId === 'cfit') return 720;
    if (testId === 'ravens') return 540;
    if (testId === 'shl') return 720; // 12 minutes total
    if (testId === 'arctic') return 180; // 3 minutes for BART GBA
    if (testId === 'saville') return 240; // 4 minutes for Saville Swift SeriesAbilities
    if (testId === 'talent_q') return 240; // 4 minutes total (4 questions @ 60 seconds)
    if (testId === 'dat') return 450; // 7.5 minutes total (10 questions @ 45 seconds)
    if (testId === 'watson_glaser') return 450; // 7.5 minutes total
    if (testId === 'sjt') return 450; // 7.5 minutes total for Custom SJTs
    if (testId === 'bva') return 600; // 10.0 minutes total for Barrett BVA
    if (testId === 'svq') return 600; // 10.0 minutes total for Schwartz SVQ
    return 720;
  };
  
  const [secondsLeft, setSecondsLeft] = useState<number>(720);
  const [itemSecondsLeft, setItemSecondsLeft] = useState<number>(45);
  const [telemetryLog, setTelemetryLog] = useState<TelemetryEvent[]>([]);
  const [timeSpent, setTimeSpent] = useState<number>(0);

  const activeQuestionsList = (() => {
    if (selectedTest === 'ccat') return CCAT_QUESTIONS;
    if (selectedTest === 'ravens') return RAVENS_QUESTIONS;
    if (selectedTest === 'cfit') return CFIT_QUESTIONS;
    if (selectedTest === 'pica') return PICA_QUESTIONS;
    if (selectedTest === 'arctic') return ARCTIC_QUESTIONS;
    if (selectedTest === 'birkman') return BIRKMAN_QUESTIONS;
    if (selectedTest === 'shl') return shlQuestions;
    if (selectedTest === 'saville') return SAVILLE_QUESTIONS;
    if (selectedTest === 'dat') return DAT_QUESTIONS;
    if (selectedTest === 'talent_q') return talentQQuestions;
    if (selectedTest === 'watson_glaser') return WATSON_GLASER_QUESTIONS;
    if (selectedTest === 'sjt') return SJT_QUESTIONS;
    if (selectedTest === 'bva') return BVA_QUESTIONS;
    if (selectedTest === 'svq') return SVQ_QUESTIONS;
    return QUESTIONS;
  })();

  // Initialize maps whenever test selected changes
  useEffect(() => {
    const initialAnswers: UserAnswers = {};
    const initialFlags: QuestionFlags = {};
    const initialVisited: QuestionVisited = {};
    activeQuestionsList.forEach((q) => {
      initialAnswers[q.id] = null;
      initialFlags[q.id] = false;
      initialVisited[q.id] = false;
    });
    setAnswers(initialAnswers);
    setFlags(initialFlags);
    setVisited(initialVisited);
  }, [selectedTest]);

  // Update visited status for current active question
  useEffect(() => {
    if (phase === 'active' && activeQuestionsList[activeIndex]) {
      const qId = activeQuestionsList[activeIndex].id;
      setVisited((prev) => ({ ...prev, [qId]: true }));
    }
  }, [activeIndex, phase, selectedTest]);

  const getItemPacingSeconds = (testId: TestId) => {
    if (testId === 'shl' || testId === 'talent_q') return 60;
    return 45;
  };

  // Item-paced timer logic (Raven's, SHL, and Talent Q)
  useEffect(() => {
    if (phase !== 'active') return;
    
    const isPaced = selectedTest === 'ravens' || selectedTest === 'shl' || selectedTest === 'talent_q';
    if (!isPaced) return;

    setItemSecondsLeft(getItemPacingSeconds(selectedTest));
  }, [activeIndex, phase, selectedTest]);

  useEffect(() => {
    if (phase !== 'active') return;
    const isPaced = selectedTest === 'ravens' || selectedTest === 'shl' || selectedTest === 'talent_q';
    if (!isPaced) return;

    const timer = setInterval(() => {
      setItemSecondsLeft((prev) => {
        if (prev <= 1) {
          // Time expired for this item - auto skip!
          handleSkip();
          return getItemPacingSeconds(selectedTest);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, selectedTest, activeIndex]);

  // Keyboard shortcut keys for super-fast answering
  useEffect(() => {
    if (phase !== 'active') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const currentQ = activeQuestionsList[activeIndex];
      if (!currentQ) return;

      const key = e.key.toUpperCase();

      if (selectedTest === 'pica') {
        // Special PICA keyboard binds: 1–4 to options A–D, and spacebar to skip
        if (['1', '2', '3', '4'].includes(e.key)) {
          const optionMap: Record<string, 'A' | 'B' | 'C' | 'D'> = {
            '1': 'A',
            '2': 'B',
            '3': 'C',
            '4': 'D'
          };
          handleSelectOption(optionMap[e.key]);
        } else if (e.key === ' ') {
          e.preventDefault(); // prevent window scroll
          // Velocity logger trigger: log a frictionless telemetry event
          handleLogTelemetry({
            id: Math.random().toString(36).substr(2, 9),
            timestamp: Date.now(),
            type: 'misclick',
            details: `Spacebar pressed to skip item. Registered under frictionless sorting mode.`
          });
          handleSkip();
        } else if (e.key === 'Enter' && answers[currentQ.id]) {
          handleSubmitAnswer();
        }
      } else {
        // Standard keys A-F
        if (['A', 'B', 'C', 'D', 'E', 'F'].includes(key)) {
          handleSelectOption(key as 'A' | 'B' | 'C' | 'D' | 'E' | 'F');
        } else if (e.key === 'Enter' && answers[currentQ.id]) {
          handleSubmitAnswer();
        } else if (e.key === 'ArrowRight') {
          handleSkip();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, activeIndex, answers, selectedTest, activeQuestionsList]);

  // CCAT Operational Keypad interceptor block (+, -, *, /)
  useEffect(() => {
    if (phase !== 'active' || selectedTest !== 'ccat') return;

    const handleBlockedKeypad = (e: KeyboardEvent) => {
      if (['+', '-', '*', '/'].includes(e.key)) {
        e.preventDefault();
        
        // Log telemetry
        handleLogTelemetry({
          id: Math.random().toString(36).substr(2, 9),
          timestamp: Date.now(),
          type: 'calculator_attempt',
          details: `Blocked keyboard operational sign: ${e.key}`
        });
      }
    };

    window.addEventListener('keydown', handleBlockedKeypad, true);
    return () => window.removeEventListener('keydown', handleBlockedKeypad, true);
  }, [phase, selectedTest]);

  // --- ACTIONS ---

  const handleSelectTestProfile = (testId: TestId) => {
    setSelectedTest(testId);
    setSecondsLeft(getSecondsTotal(testId));
    setPhase('welcome');
  };

  const handleStartTest = () => {
    const totalSeconds = getSecondsTotal(selectedTest);
    setSecondsLeft(totalSeconds);
    setTelemetryLog([]);
    setActiveIndex(0);
    
    let initialList = activeQuestionsList;
    if (selectedTest === 'shl') {
      initialList = getInitialShlQuestions();
      setShlQuestions(initialList);
      setCurrentShlDifficulty('mid');
    }
    if (selectedTest === 'talent_q') {
      initialList = getInitialTalentQQuestions();
      setTalentQQuestions(initialList);
      setCurrentTalentQDifficulty('mid');
    }

    // Clear responses
    const cleanAnswers: UserAnswers = {};
    const cleanFlags: QuestionFlags = {};
    const cleanVisited: QuestionVisited = {};
    initialList.forEach((q) => {
      cleanAnswers[q.id] = null;
      cleanFlags[q.id] = false;
      cleanVisited[q.id] = false;
    });
    setAnswers(cleanAnswers);
    setFlags(cleanFlags);
    setVisited(cleanVisited);
    
    setPhase('active');
  };

  const handleLogTelemetry = (event: TelemetryEvent) => {
    setTelemetryLog((prev) => [...prev, event]);
  };

  const handleSelectOption = (option: 'A' | 'B' | 'C' | 'D' | 'E' | 'F', clickCoords?: { x: number; y: number }) => {
    const qId = activeQuestionsList[activeIndex].id;
    setAnswers((prev) => ({ ...prev, [qId]: option }));

    if (clickCoords) {
      handleLogTelemetry({
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        type: 'misclick', // Categorized as interaction in telemetry
        details: `Non-verbal coordinate registered: Option ${option} clicked at offset coordinates (${clickCoords.x}px, ${clickCoords.y}px).`
      });
    }
  };

  const handleToggleFlag = () => {
    const qId = activeQuestionsList[activeIndex].id;
    setFlags((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleSkip = () => {
    if (selectedTest === 'shl') {
      // Skipping counts as incorrect, difficulty goes down
      let nextDiff: 'low' | 'mid' | 'high' = 'mid';
      nextDiff = currentShlDifficulty === 'high' ? 'mid' : 'low';
      
      handleLogTelemetry({
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        type: 'answer_select',
        details: `Adaptive routing hook: Q${activeQuestionsList[activeIndex].id} was SKIPPED. Next difficulty routed to: ${nextDiff.toUpperCase()}`
      });
      
      setCurrentShlDifficulty(nextDiff);
      
      if (activeIndex < 11) {
        setShlQuestions((prev) => {
          const updated = [...prev];
          const nextPos = activeIndex + 2;
          updated[activeIndex + 1] = SHL_QUESTIONS_TREE[nextPos][nextDiff];
          return updated;
        });
      }
    }

    if (selectedTest === 'talent_q') {
      // Skipping/timeout counts as incorrect, difficulty goes down
      let nextDiff: 'low' | 'mid' | 'high' = 'mid';
      nextDiff = currentTalentQDifficulty === 'high' ? 'mid' : 'low';
      
      handleLogTelemetry({
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        type: 'answer_select',
        details: `Adaptive routing hook: Talent Q Q${activeQuestionsList[activeIndex].id} was SKIPPED/TIMED OUT. Next difficulty routed to: ${nextDiff.toUpperCase()}`
      });
      
      setCurrentTalentQDifficulty(nextDiff);
      
      if (activeIndex < 3) {
        setTalentQQuestions((prev) => {
          const updated = [...prev];
          const nextPos = activeIndex + 2;
          updated[activeIndex + 1] = TALENT_Q_QUESTIONS_TREE[nextPos][nextDiff];
          return updated;
        });
      }
    }

    // If skipping, move forward
    if (activeIndex < activeQuestionsList.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else {
      // Prompt confirm completion if reached end
      handleFinishTest();
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedTest === 'shl') {
      const currentQ = activeQuestionsList[activeIndex];
      const chosenAnswer = answers[currentQ.id];
      const isCorrect = chosenAnswer === currentQ.correctAnswer;
      
      let nextDiff: 'low' | 'mid' | 'high' = 'mid';
      if (isCorrect) {
        nextDiff = currentShlDifficulty === 'low' ? 'mid' : 'high';
      } else {
        nextDiff = currentShlDifficulty === 'high' ? 'mid' : 'low';
      }
      
      handleLogTelemetry({
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        type: 'answer_select',
        details: `Adaptive routing hook: Q${currentQ.id} answered ${isCorrect ? 'CORRECTLY' : 'INCORRECTLY'}. Next difficulty routed to: ${nextDiff.toUpperCase()}`
      });
      
      setCurrentShlDifficulty(nextDiff);
      
      if (activeIndex < 11) {
        setShlQuestions((prev) => {
          const updated = [...prev];
          const nextPos = activeIndex + 2;
          updated[activeIndex + 1] = SHL_QUESTIONS_TREE[nextPos][nextDiff];
          return updated;
        });
      }
    }

    if (selectedTest === 'talent_q') {
      const currentQ = activeQuestionsList[activeIndex];
      const chosenAnswer = answers[currentQ.id];
      const isCorrect = chosenAnswer === currentQ.correctAnswer;
      
      let nextDiff: 'low' | 'mid' | 'high' = 'mid';
      if (isCorrect) {
        nextDiff = currentTalentQDifficulty === 'low' ? 'mid' : 'high';
      } else {
        nextDiff = currentTalentQDifficulty === 'high' ? 'mid' : 'low';
      }
      
      handleLogTelemetry({
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        type: 'answer_select',
        details: `Adaptive routing hook: Talent Q Q${currentQ.id} answered ${isCorrect ? 'CORRECTLY' : 'INCORRECTLY'}. Next difficulty routed to: ${nextDiff.toUpperCase()}`
      });
      
      setCurrentTalentQDifficulty(nextDiff);
      
      if (activeIndex < 3) {
        setTalentQQuestions((prev) => {
          const updated = [...prev];
          const nextPos = activeIndex + 2;
          updated[activeIndex + 1] = TALENT_Q_QUESTIONS_TREE[nextPos][nextDiff];
          return updated;
        });
      }
    }

    if (activeIndex < activeQuestionsList.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else {
      handleFinishTest();
    }
  };

  const handleFinishTest = () => {
    setTimeSpent(getSecondsTotal(selectedTest) - secondsLeft);
    setPhase('diagnostic');
  };

  const handleTimeout = () => {
    // Hard lock on timeout
    setTimeSpent(getSecondsTotal(selectedTest));
    setPhase('diagnostic');
  };

  const handleTileNavigation = (index: number) => {
    // Backtracking is turned off, which means:
    // They can only click on ahead tiles (index > activeIndex) unless backtrackingAllowed=true
    setActiveIndex(index);
  };

  const handleRestartToHub = () => {
    setPhase('hero');
  };

  return (
    <TrackingOverlay isActive={phase === 'active'} onLogEvent={handleLogTelemetry}>
      <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
        
        {/* Global Nav Header */}
        <header className="bg-white border-b border-slate-200/80 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <button 
              onClick={handleRestartToHub}
              className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md hover:bg-indigo-700 transition-colors cursor-pointer"
              title="Return to Selection Hub"
            >
              <Brain className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base font-bold text-slate-800 tracking-tight">Standardized Assessment Hub</h1>
              <span className="text-[10px] text-indigo-600 font-mono font-bold tracking-wider uppercase">
                {phase === 'hero' ? 'PORTAL INDEX' : selectedTest === 'ccat' ? 'CRITERIA CCAT ACTIVE' : 'WONDERLIC WPT-R ACTIVE'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
              <ShieldCheck className="w-4 h-4" />
              <span>Secure Session</span>
            </div>
            {phase !== 'hero' && (
              <button
                onClick={handleRestartToHub}
                className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-250 text-slate-700 text-xs font-medium rounded-lg transition-colors cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Hub</span>
              </button>
            )}
            {phase === 'active' && (
              <button
                onClick={handleFinishTest}
                className="px-4 py-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Submit Early
              </button>
            )}
          </div>
        </header>

        {/* Dynamic Countdown Banner (Only visible during Assessment) */}
        {phase === 'active' && (
          <TimerBanner
            secondsLeft={secondsLeft}
            setSecondsLeft={setSecondsLeft}
            isActive={phase === 'active'}
            onTimeout={handleTimeout}
          />
        )}

        {/* Principal Dynamic Body Portion */}
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">
          <AnimatePresence mode="wait">
            {phase === 'hero' && (
              <TestSelectorHero onSelectTest={handleSelectTestProfile} />
            )}

            {phase === 'welcome' && (
              <WelcomeScreen 
                onStart={handleStartTest} 
                totalQuestions={activeQuestionsList.length} 
                testId={selectedTest}
              />
            )}

            {phase === 'active' && (
              selectedTest === 'svq' ? (
                <motion.div
                  key="svq-sandbox"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full"
                >
                  <LinearScaler
                    onFinish={handleFinishTest}
                    onLogTelemetry={handleLogTelemetry}
                    onSaveAnswers={(svqAnswers) => {
                      setAnswers(prev => ({ ...prev, ...svqAnswers }));
                    }}
                  />
                </motion.div>
              ) : selectedTest === 'bva' ? (
                <motion.div
                  key="bva-sandbox"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full"
                >
                  <ForcedChoice
                    onFinish={handleFinishTest}
                    onLogTelemetry={handleLogTelemetry}
                    onSaveAnswers={(bvaAnswers) => {
                      setAnswers(prev => ({ ...prev, ...bvaAnswers }));
                    }}
                  />
                </motion.div>
              ) : (selectedTest === 'arctic' || selectedTest === 'birkman') ? (
                <motion.div
                  key={`${selectedTest}-sandbox`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full"
                >
                  <InteractionSandbox
                    onFinish={handleFinishTest}
                    onLogTelemetry={handleLogTelemetry}
                    answers={answers}
                    setAnswers={setAnswers}
                    sandboxType={selectedTest === 'birkman' ? 'data_dashboard' : 'bart'}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="active-test"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                  {/* Active Question detail core (2/3 column on desktop) */}
                  <div className="lg:col-span-2">
                    <ActiveQuestion
                      question={activeQuestionsList[activeIndex]}
                      selectedOption={answers[activeQuestionsList[activeIndex].id] || null}
                      isFlagged={flags[activeQuestionsList[activeIndex].id] || false}
                      onSelectOption={handleSelectOption}
                      onToggleFlag={handleToggleFlag}
                      onSkip={handleSkip}
                      onSubmitAnswer={handleSubmitAnswer}
                      totalQuestions={activeQuestionsList.length}
                    />
                  </div>

                  {/* Question Matrix Status sidebar representation (1/3 column) */}
                  <div className="space-y-6">
                    {/* Paced Matrix Container, Passing backtrackingAllowed="false" */}
                    <PacedMatrix
                      totalQuestions={activeQuestionsList.length}
                      activeIndex={activeIndex}
                      answers={answers}
                      flags={flags}
                      visited={visited}
                      onTileClick={handleTileNavigation}
                      backtrackingAllowed={false} // Strict backtrackingAllowed constraint
                      timerMode={(selectedTest === 'ravens' || selectedTest === 'shl' || selectedTest === 'talent_q') ? 'per_item' : 'global'}
                      itemSecondsLeft={itemSecondsLeft}
                      layoutVariant={
                        (selectedTest === 'saville' || selectedTest === 'talent_q' || selectedTest === 'sjt')
                          ? 'split_pane'
                          : (selectedTest === 'ravens' || selectedTest === 'shl')
                          ? 'visual_pattern_grid'
                          : selectedTest === 'cfit'
                          ? 'non_verbal_shapes'
                          : selectedTest === 'pica'
                          ? 'keyboard_speed_optimized'
                          : 'default'
                      }
                    />

                    {/* Keyboard Shortcuts Helper Drawer */}
                    <div className="bg-slate-100 border border-slate-200 rounded-2xl p-4 space-y-2.5">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest font-mono flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5 text-slate-400" />
                        Keyboard Shortcut Keys
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-500">
                        {selectedTest === 'pica' ? (
                          <>
                            <div className="flex justify-between p-1.5 bg-white rounded border border-slate-200/50">
                              <span>Pick A - D:</span>
                              <kbd className="bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-bold border font-sans">1 - 4</kbd>
                            </div>
                            <div className="flex justify-between p-1.5 bg-white rounded border border-slate-200/50">
                              <span>Skip Item:</span>
                              <kbd className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 font-bold border font-sans">Space</kbd>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex justify-between p-1.5 bg-white rounded border border-slate-200/50">
                              <span>{selectedTest === 'ravens' ? 'Pick A - F:' : 'Pick A - E:'}</span>
                              <kbd className="bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-bold border font-sans">
                                {selectedTest === 'ravens' ? 'A-F' : 'A-E'}
                              </kbd>
                            </div>
                            <div className="flex justify-between p-1.5 bg-white rounded border border-slate-200/50">
                              <span>Skip Item:</span>
                              <kbd className="bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-bold border font-sans">➔</kbd>
                            </div>
                          </>
                        )}
                        <div className="flex justify-between p-1.5 bg-white rounded border border-slate-200/50 col-span-2">
                          <span>Submit Current Item:</span>
                          <kbd className="bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-bold border font-sans">Enter</kbd>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            )}

            {phase === 'diagnostic' && (
              <FeedbackScreen
                questions={activeQuestionsList}
                answers={answers}
                timeSpent={timeSpent}
                telemetryLog={telemetryLog}
                onRestart={handleStartTest}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Global Standard footer */}
        <footer className="bg-white border-t border-slate-200 py-6 px-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 font-sans mt-8">
          <div>
            © 2026 standardized testing systems, Inc. General Mental Ability Scales.
          </div>
          <div className="flex gap-4 mt-2 md:mt-0 font-mono">
            <span>PLATFORM VER: 3.6.0</span>
            <span>SEC_SESSION_ID: {activeQuestionsList.length}-SEC</span>
          </div>
        </footer>

      </div>
    </TrackingOverlay>
  );
}

