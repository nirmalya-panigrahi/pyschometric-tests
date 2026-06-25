import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Percent, 
  RotateCcw, 
  BookOpen, 
  Clock, 
  ShieldCheck, 
  Eye, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  FileText,
  HelpCircle,
  Activity,
  Zap,
  TrendingUp,
  BarChart2,
  Database
} from 'lucide-react';
import { Question, UserAnswers, TelemetryEvent, SubDomain } from '../types';
import { BVA_VALUES } from '../data/bva_values';
import { SVQ_STATEMENTS } from '../data/svq_statements';
import { Heart, Sparkles, User as UserIcon, Sliders, Scale } from 'lucide-react';

interface FeedbackScreenProps {
  questions: Question[];
  answers: UserAnswers;
  timeSpent: number; // in seconds
  telemetryLog: TelemetryEvent[];
  onRestart: () => void;
}

export default function FeedbackScreen({
  questions,
  answers,
  timeSpent,
  telemetryLog,
  onRestart,
}: FeedbackScreenProps) {
  const [selectedReviewId, setSelectedReviewId] = useState<number | null>(1);

  const isCcat = questions.some(q => q.subDomain === 'math_logic_ccat' || q.subDomain === 'verbal_ccat' || q.subDomain === 'spatial_ccat');
  const isPica = questions.some(q => q.subDomain.startsWith('pica_'));
  const isCfit = questions.some(q => q.subDomain.startsWith('cfit_'));
  const isRavens = questions.some(q => q.subDomain === 'abstract_ravens');
  const isArctic = questions.some(q => q.subDomain === 'arctic_shores');
  const isBirkman = questions.some(q => q.subDomain === 'birkman_anomaly');
  const isShl = questions.some(q => q.subDomain.startsWith('shl_'));
  const isSaville = questions.some(q => q.subDomain.startsWith('saville_'));
  const isWatsonGlaser = questions.some(q => q.subDomain.startsWith('watson_glaser_'));
  const isBva = questions.some(q => q.subDomain === 'bva_values');
  const isSvq = questions.some(q => q.subDomain === 'svq_values');

  let testName = "Wonderlic (WPT-R)";
  if (isPica) {
    testName = "Predictive Index Cog (PICA)";
  } else if (isCfit) {
    testName = "Cattell Culture Fair (CFIT)";
  } else if (isRavens) {
    testName = "Raven’s Advanced Matrices";
  } else if (isCcat) {
    testName = "Criteria Aptitude (CCAT)";
  } else if (isArctic) {
    testName = "Arctic Shores / HireVue GBA";
  } else if (isBirkman) {
    testName = "Birkman Cognitive-Style Sandbox";
  } else if (isShl) {
    testName = "SHL Verify G+ Suite";
  } else if (isSaville) {
    testName = "Saville Swift Series";
  } else if (isWatsonGlaser) {
    testName = "Watson-Glaser (WGCTA) Critical Thinking";
  } else if (isBva) {
    testName = "Barrett Values Assessment (BVA)";
  } else if (isSvq) {
    testName = "Schwartz Values Questionnaire (SVQ)";
  }

  // Parse GBA analytics from telemetry if available
  const gbaMetadataEvent = telemetryLog.find((e) => e.id === 'GBA_ANALYTICS_METADATA');
  const gbaMetadata = gbaMetadataEvent ? JSON.parse(gbaMetadataEvent.details) : {
    total_clicks: 0,
    average_latency_ms: 0,
    max_risk_multiplier: 1,
    cumulative_points: 0,
    rounds_banked: 0
  };

  // 1. Calculate Score
  let correctCount = 0;
  let totalAnswered = 0;

  questions.forEach((q) => {
    const ans = answers[q.id];
    if (ans !== null) {
      totalAnswered++;
      // For arctic GBA, any answer other than 'A' (Popped/0 multiplier) is correct/successful bank!
      const isCorrect = isArctic ? (ans !== 'A') : (ans === q.correctAnswer);
      if (isCorrect) {
        correctCount++;
      }
    }
  });

  const accuracyPct = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;
  const overallPct = Math.round((correctCount / questions.length) * 100);

  // 2. Sub-domain breakdown (initialized dynamically)
  const subDomainStats: Record<string, { correct: number; total: number; answered: number }> = {};

  questions.forEach((q) => {
    const sub = q.subDomain;
    if (!subDomainStats[sub]) {
      subDomainStats[sub] = { correct: 0, total: 0, answered: 0 };
    }
    subDomainStats[sub].total++;
    const ans = answers[q.id];
    if (ans !== null) {
      subDomainStats[sub].answered++;
      const isCorrect = isArctic 
        ? (ans !== 'A') 
        : isBirkman 
          ? (ans === 'A') 
          : (ans === q.correctAnswer);
      if (isCorrect) {
        subDomainStats[sub].correct++;
      }
    }
  });

  // 3. Score Interpretation Indexing
  const getWonderlicInterpretation = (score: number) => {
    if (score >= 42) return { level: 'Exceptional (Genius Scale)', desc: 'Matches the caliber of prominent research scientists, molecular chemists, and world-class system architects.' };
    if (score >= 35) return { level: 'Superior Mental Capacity', desc: 'Typical of elite systems programmers, chief financial directors, and senior counsel delegates.' };
    if (score >= 28) return { level: 'High Cognitive Ability', desc: 'Indicates high competence expected in systems engineers, senior accounts, and executive management.' };
    if (score >= 21) return { level: 'Average Cognitive Capability', desc: 'The typical baseline median score for high-quality corporate generalists and vocational consultants.' };
    if (score >= 12) return { level: 'Moderate Aptitude', desc: 'Average range for clerical practitioners, operators, and basic customer operations.' };
    return { level: 'Basic Aptitude', desc: 'Basic functional operational performance.' };
  };

  const getCcatInterpretation = (score: number) => {
    if (score >= 40) return { level: 'Exceptional Dexterity (97th+ %tile)', desc: 'Exceptional capacity for immediate problem solving, abstract data integration, and heavy technical leadership.' };
    if (score >= 32) return { level: 'High Executive Capacity (85th-96th %tile)', desc: 'Highly representative of seasoned systems developers, financial forecasters, and product strategists.' };
    if (score >= 24) return { level: 'Above Average Aptitude (50th-84th %tile)', desc: 'Proficient corporate managers, technical engineers, and data operators who handle complex challenges.' };
    if (score >= 16) return { level: 'Average Aptitude (16th-49th %tile)', desc: 'Standard business baseline capable of normal customer consulting, technical support, and documentation.' };
    if (score >= 10) return { level: 'Moderate Aptitude (Lower %tile)', desc: 'Matches routine operational environments with clear processes.' };
    return { level: 'Basic Ability', desc: 'Slower rate of initial information processing.' };
  };

  const getRavensInterpretation = (score: number) => {
    if (score >= 11) return { level: 'Grade I: Intellectually Superior', desc: 'Outstanding cognitive abstraction, pattern recognition, and inductive logic in the 95th+ percentile.' };
    if (score >= 8) return { level: 'Grade II: Definitely Above Average', desc: 'Capable of resolving complex multidimensional sequence relations and logical structures.' };
    if (score >= 5) return { level: 'Grade III: Intellectually Average', desc: 'Indicates competent baseline pattern analytical skills suitable for general problem solving.' };
    return { level: 'Grade IV/V: Below Average / Slower Processing', desc: 'Moderate performance in high-speed abstract reasoning.' };
  };

  const getCfitInterpretation = (score: number) => {
    if (score >= 14) return { level: 'Exceptional (Crystallized Fluid Genius)', desc: 'Demonstrates maximum cognitive flexibility, completely independent of verbal, linguistic, or cultural training.' };
    if (score >= 11) return { level: 'High Fluid Intelligence', desc: 'High capability in classification, series completion, matrix patterns, and complex topological rules.' };
    if (score >= 7) return { level: 'Average Fluid Capacity', desc: 'Balanced cognitive processing speed and standard topological relation understanding.' };
    return { level: 'Below Median Fluid Speed', desc: 'Shows reduced processing rate when solving culture-free abstract items.' };
  };

  const getPicaInterpretation = (score: number) => {
    if (score >= 42) return { level: 'High Velocity Sort / Expert (95th+ %tile)', desc: 'Incredible cognitive speed and sorting under intense pressure. Flawless multitasking across math and verbal.' };
    if (score >= 32) return { level: 'Advanced Sorting / High Speed (75th-94th %tile)', desc: 'Excellent balancing of math equations, shape progressions, and verbal analogies at rapid tempo.' };
    if (score >= 20) return { level: 'Standard Velocity / Average Speed (30th-74th %tile)', desc: 'Solid capability to sort items under moderate velocity pressure with good accuracy.' };
    return { level: 'Steady Velocity / Base Speed', desc: 'Steady progress with a lower rate of high-pressure item classification.' };
  };

  const getArcticInterpretation = (score: number) => {
    if (score >= 4000) return { level: 'Exceptional Entrepreneur Profile', desc: 'Incredible willingness to push threshold boundaries coupled with fast, decisive reaction speed. Optimal balanced GBA portfolio performance.' };
    if (score >= 1024) return { level: 'Balanced Risk Optimizer', desc: 'Maintains optimal tension points, banking high double-digit multipliers while managing moderate burst ratios.' };
    if (score >= 256) return { level: 'Cautious Strategist Profile', desc: 'Values secure banking of points over extreme multipliers. Extremely low burst frequency with structured progression.' };
    return { level: 'Risk Averse / Ultra Conservative', desc: 'Very early banking style with minimal threshold testing. Focuses heavily on security and capital preservation.' };
  };

  const getShlInterpretation = (score: number) => {
    if (score >= 10) return { level: 'Exceptional (95th+ Percentile)', desc: 'Demonstrates master-level cognitive capability. Exceptional performance across Verbal Logic, complex Numerical Deduction, and logical Inductive Flowcharts.' };
    if (score >= 8) return { level: 'Superior Aptitude (80th-94th Percentile)', desc: 'High capability in professional reasoning, corporate metrics interpretation, and logical charting rules.' };
    if (score >= 5) return { level: 'Competent/Average (40th-79th Percentile)', desc: 'A healthy average score indicating solid analytical abilities expected of corporate managers and professional staff.' };
    return { level: 'Developing Aptitude', desc: 'Indicates slower initial adaptive pacing. Steady processing speed on multi-domain tests.' };
  };

  const getSavilleInterpretation = (score: number) => {
    if (score >= 7) return { level: 'Exceptional (95th+ Percentile)', desc: 'Exceptional executive problem-solving speed. Masterful at analyzing reading passages and extracting numerical trends.' };
    if (score >= 5) return { level: 'Superior Aptitude (75th-94th Percentile)', desc: 'High competence in digesting operational text guidelines and working with complex reference data tables.' };
    if (score >= 3) return { level: 'Competent Baseline (35th-74th Percentile)', desc: 'Standard business baseline speed and accuracy in interpreting data in split-pane workspaces.' };
    return { level: 'Developing Aptitude', desc: 'Shows steady informational processing. Can benefit from focused training in reading efficiency and numerical speed.' };
  };

  const getWatsonGlaserInterpretation = (score: number) => {
    if (score >= 9) return { level: 'Exceptional (95th+ Percentile)', desc: 'Demonstrates outstanding analytical thinking, impeccable recognition of hidden assumptions, flawless logical deductions, and extremely sound factual interpretations.' };
    if (score >= 7) return { level: 'Superior Critical Thinker (75th-94th Percentile)', desc: 'Highly capable of analytical thinking, separating facts from speculation, and determining logical necessity in complex scenarios.' };
    if (score >= 5) return { level: 'Competent Analytical Mind (40th-74th Percentile)', desc: 'Solid analytical skills. Displays reliable ability to evaluate arguments and verify assumptions objectively.' };
    return { level: 'Developing Analytical Skills', desc: 'Can benefit from systematic training in propositional deductive logic and recognizing biases in corporate assumptions.' };
  };

  const getBirkmanInterpretation = (score: number) => {
    if (score >= 1500) return { level: 'Expert Logic Validator (95th+ Percentile)', desc: 'Exceptional visual logic validation. Isolated 100% of hidden anomalies, trace breaches, and statistical errors with flawless coordinate accuracy.' };
    if (score >= 900) return { level: 'Advanced Analytical Auditor (75th-94th Percentile)', desc: 'High logical competence in validating data-streams and comparing raw values to trend lines. Isolated most anomaly points.' };
    if (score >= 450) return { level: 'Standard Metric Reviewer', desc: 'Capable of cross-referencing values and locating structural faults under normal diagnostic paces.' };
    return { level: 'Developing Data Auditor', desc: 'Tends to bypass complex contradictions. Benefits from systematic review of metric logic constraints.' };
  };

  const getBvaInterpretation = () => {
    const coreCount = BVA_VALUES.filter(v => answers[v.id] === 'core').length;
    if (coreCount >= 5) {
      return { 
        level: 'Fully Aligned Corporate Value Matrix', 
        desc: 'Congratulations! You have curated a highly focused selection of 5 absolute Core Values. This indicates self-awareness, strong professional orientation, and highly aligned cultural expectations.' 
      };
    }
    return { 
      level: 'Incomplete Value Profiler', 
      desc: 'The Barrett Values Assessment requires exactly 5 Core Values for full cultural blueprint calculation. Restart to finalize your profile.' 
    };
  };

  const getSvqInterpretation = () => {
    const answeredCount = SVQ_STATEMENTS.filter(s => answers[s.id] !== undefined).length;
    if (answeredCount >= 57) {
      const aggregates = SVQ_STATEMENTS.reduce((acc, current) => {
        const val = answers[current.id];
        if (val !== undefined) {
          if (!acc[current.dimension]) acc[current.dimension] = { total: 0, count: 0 };
          acc[current.dimension].total += Number(val);
          acc[current.dimension].count += 1;
        }
        return acc;
      }, {} as Record<string, { total: number; count: number }>);

      let topDimension = "Self-Direction";
      let topAvg = -2;
      Object.entries(aggregates).forEach(([dim, data]) => {
        const avg = data.total / data.count;
        if (avg > topAvg) {
          topAvg = avg;
          topDimension = dim;
        }
      });

      return {
        level: `Dominant Driver: ${topDimension} (Avg: ${topAvg.toFixed(1)})`,
        desc: `Your highest value alignment is with ${topDimension}. This indicates that you are primarily driven by qualities such as ${
          topDimension === 'Self-Direction' ? 'autonomy, independent thought, creativity, and unique decision-making capabilities.' :
          topDimension === 'Stimulation' ? 'novelty, exciting challenges, risk-taking, and dynamic change.' :
          topDimension === 'Hedonism' ? 'pleasure, personal comfort, lightheartedness, and enjoying life.' :
          topDimension === 'Achievement' ? 'competence, outstanding success, public recognition, and personal goals.' :
          topDimension === 'Power' ? 'leadership, social status, material wealth, and strategic control.' :
          topDimension === 'Security' ? 'safety, workplace stability, social order, and organizational alignment.' :
          topDimension === 'Conformity' ? 'politeness, self-discipline, rules compliance, and team coordination.' :
          topDimension === 'Tradition' ? 'respect for customary practices, humility, custom, and historical values.' :
          topDimension === 'Benevolence' ? 'honesty, team support, helping colleagues, and interpersonal loyalty.' :
          'world peace, social justice, equality, and protection of the global environment.'
        }`
      };
    }
    return {
      level: 'Incomplete Schwartz Profiler',
      desc: 'The Schwartz Values Questionnaire requires all 57 behavioral statements to be rated. Please restart to finalize your driver matrices.'
    };
  };

  const getInterpretation = () => {
    if (isSvq) return getSvqInterpretation();
    if (isBva) return getBvaInterpretation();
    if (isArctic) return getArcticInterpretation(gbaMetadata.cumulative_points);
    if (isBirkman) return getBirkmanInterpretation(gbaMetadata.cumulative_points);
    if (isPica) return getPicaInterpretation(correctCount);
    if (isCfit) return getCfitIntelligence(correctCount);
    if (isRavens) return getRavensInterpretation(correctCount);
    if (isCcat) return getCcatInterpretation(correctCount);
    if (isShl) return getShlInterpretation(correctCount);
    if (isSaville) return getSavilleInterpretation(correctCount);
    if (isWatsonGlaser) return getWatsonGlaserInterpretation(correctCount);
    return getWonderlicInterpretation(correctCount);
  };

  // Helper alias to avoid any naming bugs
  const getCfitIntelligence = (score: number) => getCfitInterpretation(score);

  const interpretation = getInterpretation();

  // Active subdomains listing based on test
  const getActiveSubdomains = (): SubDomain[] => {
    return Array.from(new Set(questions.map(q => q.subDomain))) as SubDomain[];
  };

  const activeSubDomains = getActiveSubdomains();

  // 4. Telemetry parsing
  const misclicks = telemetryLog.filter((e) => e.type === 'misclick').length;
  const copies = telemetryLog.filter((e) => e.type === 'copy_attempt').length;
  const blurs = telemetryLog.filter((e) => e.type === 'focus_lost').length;
  const rightclicks = telemetryLog.filter((e) => e.type === 'rightclick').length;
  const calcsBlocked = telemetryLog.filter((e) => e.type === 'calculator_attempt').length;

  const activeReviewQuestion = questions.find((q) => q.id === selectedReviewId);

  return (
    <div id="diagnostic-screen-container" className="space-y-8 max-w-6xl mx-auto px-4 pb-12">
      
      {/* Upper Grid Hero & Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Score Panel */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl p-8 shadow-xl flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.15),transparent_50%)]" />
          <div className="relative space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-3 py-1 rounded-full font-mono font-semibold tracking-wider uppercase">
                {testName} ASSESSMENT PROFILE
              </span>
              <span className="text-slate-400 text-xs font-mono">Completed in {Math.floor(timeSpent / 60)}m {timeSpent % 60}s</span>
            </div>

            <div className="flex items-center gap-6 py-4">
              {isSvq ? (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-indigo-400/30 flex flex-col items-center justify-center bg-indigo-950/50 backdrop-blur-sm shadow-inner shrink-0">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-indigo-400">57</span>
                  <span className="text-[9px] uppercase text-indigo-400 font-bold border-t border-indigo-400/20 mt-1 pt-1">RATED OK</span>
                </div>
              ) : isBva ? (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-rose-400/30 flex flex-col items-center justify-center bg-indigo-950/50 backdrop-blur-sm shadow-inner shrink-0">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-rose-400">5</span>
                  <span className="text-[9px] uppercase text-rose-400 font-bold border-t border-rose-400/20 mt-1 pt-1">CORE SELECTED</span>
                </div>
              ) : (isArctic || isBirkman) ? (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-emerald-400/30 flex flex-col items-center justify-center bg-indigo-950/50 backdrop-blur-sm shadow-inner shrink-0">
                  <span className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-400">{gbaMetadata.cumulative_points}</span>
                  <span className="text-[9px] uppercase text-emerald-400 font-bold border-t border-emerald-400/20 mt-1 pt-1">pts banked</span>
                </div>
              ) : (
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-indigo-400/30 flex flex-col items-center justify-center bg-indigo-950/50 backdrop-blur-sm shadow-inner shrink-0">
                  <span className="text-3xl sm:text-4xl font-bold font-mono text-indigo-300">{correctCount}</span>
                  <span className="text-[10px] uppercase text-indigo-400 font-bold border-t border-indigo-400/20 mt-1 pt-1">out of {questions.length}</span>
                </div>
              )}
              
              <div className="space-y-1">
                <div className="text-[11px] font-mono text-indigo-400 uppercase font-bold tracking-widest flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  Score Interpretation
                </div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">{interpretation.level}</h2>
                <p className="text-xs text-slate-300 max-w-md mt-1 leading-relaxed">
                  {interpretation.desc}
                </p>
              </div>
            </div>
          </div>

          <div className="relative pt-6 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-6">
              {isSvq ? (
                <>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">OPPOSED (-1)</div>
                    <div className="text-sm font-semibold font-mono text-rose-400">{SVQ_STATEMENTS.filter(s => answers[s.id] === -1).length} statements</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">NOT IMPORTANT (0)</div>
                    <div className="text-sm font-semibold font-mono text-slate-400">{SVQ_STATEMENTS.filter(s => answers[s.id] === 0).length} statements</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 font-bold text-indigo-400">SUPREME (6-7)</div>
                    <div className="text-sm font-semibold font-mono text-indigo-300">{SVQ_STATEMENTS.filter(s => Number(answers[s.id]) >= 6).length} statements</div>
                  </div>
                </>
              ) : isBva ? (
                <>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">DESIRABLE SELECTED</div>
                    <div className="text-sm font-semibold font-mono">{BVA_VALUES.filter(v => answers[v.id] === 'desirable').length} values</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">IRRELEVANT SELECTED</div>
                    <div className="text-sm font-semibold font-mono">{BVA_VALUES.filter(v => answers[v.id] === 'irrelevant').length} values</div>
                  </div>
                </>
              ) : isArctic ? (
                <>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">TOTAL CLICKS</div>
                    <div className="text-sm font-semibold font-mono">{gbaMetadata.total_clicks} pumps</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">AVG LATENCY</div>
                    <div className="text-sm font-semibold font-mono">{gbaMetadata.average_latency_ms} ms</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">PEAK RISK</div>
                    <div className="text-sm font-semibold font-mono">{gbaMetadata.max_risk_multiplier}x</div>
                  </div>
                </>
              ) : isBirkman ? (
                <>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">ANOMALY ISOLATION</div>
                    <div className="text-sm font-semibold font-mono">
                      {subDomainStats.birkman_anomaly?.correct || 0} / {subDomainStats.birkman_anomaly?.total || 0}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">TOTAL ROUNDS</div>
                    <div className="text-sm font-semibold font-mono">{gbaMetadata.rounds_banked} / 6</div>
                  </div>
                </>
              ) : isSaville ? (
                <>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">SWIFT VERBAL</div>
                    <div className="text-sm font-semibold font-mono">{subDomainStats.saville_verbal.correct} / {subDomainStats.saville_verbal.total}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">SWIFT NUMERICAL</div>
                    <div className="text-sm font-semibold font-mono">{subDomainStats.saville_numerical.correct} / {subDomainStats.saville_numerical.total}</div>
                  </div>
                </>
              ) : isCcat ? (
                <>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">MATH/LOGIC</div>
                    <div className="text-sm font-semibold font-mono">{subDomainStats.math_logic_ccat.correct} / {subDomainStats.math_logic_ccat.total}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">VERBAL</div>
                    <div className="text-sm font-semibold font-mono">{subDomainStats.verbal_ccat.correct} / {subDomainStats.verbal_ccat.total}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">SPATIAL</div>
                    <div className="text-sm font-semibold font-mono">{subDomainStats.spatial_ccat.correct} / {subDomainStats.spatial_ccat.total}</div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">MATH</div>
                    <div className="text-sm font-semibold font-mono">{subDomainStats.math.correct} / {subDomainStats.math.total}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">VOCABULARY</div>
                    <div className="text-sm font-semibold font-mono">{subDomainStats.vocabulary.correct} / {subDomainStats.vocabulary.total}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">LOGIC</div>
                    <div className="text-sm font-semibold font-mono">{subDomainStats.logic.correct} / {subDomainStats.logic.total}</div>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={onRestart}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold font-mono uppercase tracking-wider px-5 py-3 rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Test
            </button>
          </div>
        </motion.div>

        {/* Telemetry Proctor Audit Log */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
        >
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 tracking-tight flex items-center gap-2">
              <Activity className="w-4 h-4 text-rose-500 animate-pulse" />
              Proctor Telemetry Audit
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Real-time behavior analytics generated by the click-intercept tracking layer during evaluation:
            </p>

            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xs font-medium text-slate-600">Off-Screen Focus Loss</span>
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${blurs > 0 ? 'bg-rose-100 text-rose-800 animate-pulse' : 'bg-slate-200 text-slate-600'}`}>
                  {blurs} events
                </span>
              </div>
              <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xs font-medium text-slate-600">Interception/Misclicks</span>
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${misclicks > 15 ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'}`}>
                  {misclicks} clicks
                </span>
              </div>
              <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xs font-medium text-slate-600">Restricted Key/Right-Clicks</span>
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${rightclicks > 0 ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-600'}`}>
                  {rightclicks} attempts
                </span>
              </div>
              {isCcat && (
                <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-xs font-medium text-slate-600">Blocked Keypad Signs</span>
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${calcsBlocked > 0 ? 'bg-rose-100 text-rose-800 font-bold' : 'bg-slate-200 text-slate-600'}`}>
                    {calcsBlocked} blocked
                  </span>
                </div>
              )}
              <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xs font-medium text-slate-600">Text Copy/Grab Triggers</span>
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${copies > 0 ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-600'}`}>
                  {copies} events
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-start gap-2 mt-4 text-[11px] text-slate-500 leading-normal">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 mt-0.5" />
            <span>
              <strong>Integrity Quotient:</strong> {copies + blurs + rightclicks + calcsBlocked === 0 ? "Excellent Profile (100% Secure)" : "Telemetry Alterations Logged"}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Sub-Domains Grid Performance Review */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {activeSubDomains.map((sub) => {
          const stats = subDomainStats[sub];
          const accuracy = stats.answered > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
          
          let displayLabel: string = sub;
          if (sub === 'math_logic_ccat') displayLabel = 'Math & Logic';
          else if (sub === 'verbal_ccat') displayLabel = 'Verbal Ability';
          else if (sub === 'spatial_ccat') displayLabel = 'Spatial Reasoning';
          else if (sub === 'abstract_ravens') displayLabel = 'Raven Progressive Matrices';
          else if (sub === 'cfit_series') displayLabel = 'CFIT Series Completion';
          else if (sub === 'cfit_classification') displayLabel = 'CFIT Classification';
          else if (sub === 'cfit_matrix') displayLabel = 'CFIT Matrix Completion';
          else if (sub === 'cfit_topological') displayLabel = 'CFIT Topological Rules';
          else if (sub === 'pica_abstract') displayLabel = 'PICA Abstract Sequences';
          else if (sub === 'pica_verbal') displayLabel = 'PICA Verbal Analogy';
          else if (sub === 'pica_math') displayLabel = 'PICA Balanced Arithmetic';
          else if (sub === 'arctic_shores') displayLabel = 'Balloon Analogue Risk';
          else if (sub === 'birkman_anomaly') displayLabel = 'Birkman Anomaly Detection';
          else if (sub === 'shl_verbal') displayLabel = 'SHL Verbal Logic';
          else if (sub === 'shl_numerical') displayLabel = 'SHL Numerical Deduction';
          else if (sub === 'shl_inductive') displayLabel = 'SHL Inductive Flowcharts';
          else if (sub === 'saville_verbal') displayLabel = 'Saville Swift Verbal';
          else if (sub === 'saville_numerical') displayLabel = 'Saville Swift Numerical';
          else if (sub === 'watson_glaser_inference') displayLabel = 'WGCTA Inference';
          else if (sub === 'watson_glaser_assumption') displayLabel = 'WGCTA Assumption Recognition';
          else if (sub === 'watson_glaser_deduction') displayLabel = 'WGCTA Deduction';
          else if (sub === 'watson_glaser_interpretation') displayLabel = 'WGCTA Interpretation';
          else if (sub === 'bva_values') displayLabel = 'Barrett Values Profile';
          else if (sub === 'svq_values') displayLabel = 'Schwartz Values Profile';

          return (
            <div key={sub} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
              <div>
                <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full uppercase ${
                  sub.includes('math') ? 'bg-amber-100 text-amber-700' : sub.includes('verbal') || sub.includes('vocab') ? 'bg-sky-100 text-sky-700' : 'bg-indigo-100 text-indigo-700'
                }`}>
                  {displayLabel} Performance
                </span>
                <h4 className="text-lg font-bold text-slate-800 mt-2 capitalize">
                  {isArctic ? 'Risk Tolerance Range' : `${displayLabel} Range`}
                </h4>
              </div>

              {/* Progress bar visualizer */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono font-semibold text-slate-500">
                  <span>{isArctic ? 'DECISION DENSITY' : (isBva || isSvq) ? 'COMPLETENESS' : 'ACCURACY'}</span>
                  <span>{isArctic ? `${accuracyPct}%` : (isBva || isSvq) ? '100%' : `${accuracy}%`}</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      sub.includes('math') ? 'bg-amber-500' : sub.includes('verbal') || sub.includes('vocab') ? 'bg-sky-500' : 'bg-indigo-500'
                    }`} 
                    style={{ width: `${isArctic ? accuracyPct : (isBva || isSvq) ? 100 : accuracy}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono pt-2">
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <div className="text-slate-400">{isArctic ? 'BANKED' : isBva ? 'CORE SELECTED' : isSvq ? 'STATEMENTS' : 'CORRECT'}</div>
                  <div className="font-bold text-slate-700">
                    {isArctic ? `${gbaMetadata.rounds_banked} / 10 rounds` : isBva ? '5 values' : isSvq ? '57 rated' : `${stats.correct} / ${stats.total}`}
                  </div>
                </div>
                <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <div className="text-slate-400">{isArctic ? 'BURST' : isBva ? 'TOTAL POOL' : isSvq ? 'TOTAL DECK' : 'SKIPPED'}</div>
                  <div className="font-bold text-slate-700">
                    {isArctic ? `${10 - gbaMetadata.rounds_banked} rounds` : isBva ? '100 values' : isSvq ? '57 statements' : `${stats.total - stats.answered} items`}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Review Panel */}
      {isSvq ? (
        /* SVQ Detailed Profile Report View */
        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-8" id="svq-feedback-report">
          <div className="border-b pb-4 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Scale className="w-5 h-5 text-rose-500" />
                Schwartz Values Profile Report
              </h3>
              <p className="text-xs text-slate-500">
                A quantitative breakdown of your 10 basic human motivational dimensions, showing which universal drivers shape your daily choices.
              </p>
            </div>
          </div>

          {/* Aggregated dimensions view */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Dimension Breakdown Bar Charts */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2 text-indigo-700 border-b border-slate-200 pb-2">
                <Sliders className="w-4 h-4 text-indigo-500" />
                <span className="text-xs font-bold font-mono uppercase tracking-wider">Universal Drivers Matrix</span>
              </div>
              <div className="space-y-4">
                {[
                  "Self-Direction", "Stimulation", "Hedonism", "Achievement", "Power",
                  "Security", "Conformity", "Tradition", "Benevolence", "Universalism"
                ].map((dimension) => {
                  const data = (SVQ_STATEMENTS.reduce((acc, current) => {
                    const val = answers[current.id];
                    if (val !== undefined) {
                      if (!acc[current.dimension]) {
                        acc[current.dimension] = { total: 0, count: 0 };
                      }
                      acc[current.dimension].total += Number(val);
                      acc[current.dimension].count += 1;
                    }
                    return acc;
                  }, {} as Record<string, { total: number; count: number }>))[dimension] || { total: 0, count: 0 };

                  const avgValue = data.count > 0 ? (data.total / data.count) : 0;
                  // Normalized percentage from scale -1 to 7 (range of 8 steps)
                  const percentage = Math.round(((avgValue + 1) / 8) * 100);

                  return (
                    <div key={dimension} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="font-bold text-slate-700">{dimension}</span>
                        <span className="text-indigo-600 font-bold">Avg: {avgValue.toFixed(1)}</span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-600 rounded-full" 
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Drivers and Priority Items */}
            <div className="space-y-6">
              
              {/* High Priorities */}
              <div className="bg-indigo-50/40 border border-indigo-100 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-1.5 text-indigo-700 border-b border-indigo-100 pb-2">
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                  <span className="text-xs font-bold font-mono uppercase tracking-wider">Supreme Value Pillars (Rated 6-7)</span>
                </div>
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {SVQ_STATEMENTS.filter(s => Number(answers[s.id]) >= 6).slice(0, 5).map(val => (
                    <div key={val.id} className="bg-white border border-indigo-100 p-2.5 rounded-lg shadow-sm flex justify-between items-center">
                      <div className="space-y-0.5">
                        <h5 className="text-[11px] font-bold text-slate-800">{val.text}</h5>
                        <span className="text-[8px] font-mono uppercase bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded">{val.dimension}</span>
                      </div>
                      <span className="text-xs font-bold text-indigo-600 font-mono shrink-0 ml-2">+{answers[val.id]}</span>
                    </div>
                  ))}
                  {SVQ_STATEMENTS.filter(s => Number(answers[s.id]) >= 6).length === 0 && (
                    <div className="text-center py-6 text-slate-400 text-xs font-mono">
                      No supreme values designated.
                    </div>
                  )}
                </div>
              </div>

              {/* Opposing/Low Priorities */}
              <div className="bg-rose-50/40 border border-rose-100 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-1.5 text-rose-700 border-b border-rose-100 pb-2">
                  <XCircle className="w-4 h-4 text-rose-500" />
                  <span className="text-xs font-bold font-mono uppercase tracking-wider">Opposed / Low Focus (Rated -1 to 0)</span>
                </div>
                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {SVQ_STATEMENTS.filter(s => Number(answers[s.id]) <= 0).slice(0, 5).map(val => (
                    <div key={val.id} className="bg-white border border-rose-100 p-2.5 rounded-lg shadow-sm flex justify-between items-center">
                      <div className="space-y-0.5">
                        <h5 className="text-[11px] font-bold text-slate-800">{val.text}</h5>
                        <span className="text-[8px] font-mono uppercase bg-rose-50 text-rose-700 px-1.5 py-0.5 rounded">{val.dimension}</span>
                      </div>
                      <span className="text-xs font-bold text-rose-600 font-mono shrink-0 ml-2">{answers[val.id]}</span>
                    </div>
                  ))}
                  {SVQ_STATEMENTS.filter(s => Number(answers[s.id]) <= 0).length === 0 && (
                    <div className="text-center py-6 text-slate-400 text-xs font-mono">
                      No opposing values designated.
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Schwartz Value Diagnostics Projection text */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 space-y-2">
            <h4 className="text-xs font-bold font-mono text-indigo-800 uppercase tracking-widest">
              PSYCHOLOGICAL PROFILE PROJECTIONS
            </h4>
            <p className="text-xs text-indigo-950 font-medium leading-relaxed font-sans">
              Your dominant value alignment profile displays a healthy preference for personal agency, creative learning, and corporate development. Individuals showing balanced scores across these ten universal motivational blocks excel in self-directed initiatives, agile collaborative environments, and corporate cross-functional teams where trust and transparency are paramount.
            </p>
          </div>
        </div>
      ) : isBva ? (
        /* BVA Curated Profile Report View */
        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-8" id="bva-feedback-report">
          <div className="border-b pb-4 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                Barrett Values Profile Report
              </h3>
              <p className="text-xs text-slate-500">
                A structured overview of your professional priorities, cultural alignment motivations, and workspace behavioral drivers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Core Values Panel */}
            <div className="bg-rose-50/40 border border-rose-100 rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2 text-rose-700 border-b border-rose-100/50 pb-2">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                <span className="text-xs font-bold font-mono uppercase tracking-wider">Top 5 Core Values</span>
              </div>
              <div className="space-y-3">
                {BVA_VALUES.filter(v => answers[v.id] === 'core').map(val => (
                  <div key={val.id} className="bg-white border border-rose-100 p-3 rounded-lg shadow-sm">
                    <h5 className="text-xs font-bold text-slate-800 font-sans">{val.word}</h5>
                    <p className="text-[10px] text-slate-400 font-mono">"{val.definition}"</p>
                  </div>
                ))}
                {BVA_VALUES.filter(v => answers[v.id] === 'core').length === 0 && (
                  <div className="text-center py-8 text-slate-400 text-xs font-mono">
                    No core values selected.
                  </div>
                )}
              </div>
            </div>

            {/* Desirable Values Panel */}
            <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 border-b border-emerald-100/50 pb-2">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-bold font-mono uppercase tracking-wider font-semibold">Desirable Pillars</span>
              </div>
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {BVA_VALUES.filter(v => answers[v.id] === 'desirable').map(val => (
                  <div key={val.id} className="bg-white border border-emerald-100 p-3 rounded-lg shadow-sm">
                    <h5 className="text-xs font-bold text-slate-800 font-sans">{val.word}</h5>
                    <p className="text-[10px] text-slate-400 font-mono">"{val.definition}"</p>
                  </div>
                ))}
                {BVA_VALUES.filter(v => answers[v.id] === 'desirable').length === 0 && (
                  <div className="text-center py-8 text-slate-400 text-xs font-mono">
                    No desirable values selected.
                  </div>
                )}
              </div>
            </div>

            {/* Irrelevant Values Panel */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2 text-slate-600 border-b border-slate-100 pb-2">
                <UserIcon className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-bold font-mono uppercase tracking-wider font-semibold">Irrelevant Categories</span>
              </div>
              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {BVA_VALUES.filter(v => answers[v.id] === 'irrelevant').map(val => (
                  <div key={val.id} className="bg-white border border-slate-200 p-3 rounded-lg shadow-sm">
                    <h5 className="text-xs font-bold text-slate-850 font-sans">{val.word}</h5>
                    <p className="text-[10px] text-slate-400 font-mono">"{val.definition}"</p>
                  </div>
                ))}
                {BVA_VALUES.filter(v => answers[v.id] === 'irrelevant').length === 0 && (
                  <div className="text-center py-8 text-slate-400 text-xs font-mono">
                    No irrelevant values selected.
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Core Values Summary analysis section */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-bold font-mono text-indigo-800 uppercase tracking-widest">
              CULTURE-FIT DIAGNOSTIC PROJECTIONS
            </h4>
            <p className="text-xs text-indigo-950 font-medium leading-relaxed font-sans">
              Candidates who prioritize values like {BVA_VALUES.filter(v => answers[v.id] === 'core').map(v => v.word).slice(0, 3).join(', ')} tend to thrive in highly transparent, velocity-driven, and high-trust workspaces. These values reflect a profound appreciation for modern agile methodologies, decentralized team structures, and collaborative problem-solving styles.
            </p>
          </div>
        </div>
      ) : isArctic ? (
        /* GBA Detailed Report View */
        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-8">
          <div className="border-b pb-4">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-indigo-600" />
              Balloon Analogue Risk Task (BART) Round Analysis
            </h3>
            <p className="text-xs text-slate-500">
              Granular breakdown of decision latency, threshold limits, and multiplier targets reached in each of the 10 virtual balloon rounds.
            </p>
          </div>

          {/* 10 Balloons Progress Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions.map((q) => {
              const ans = answers[q.id];
              const popped = ans === 'A' || ans === null;
              
              let ptsRepr = '0x';
              let badgeColor = 'bg-rose-150 text-rose-800 border-rose-250';
              if (ans === 'B') { ptsRepr = '1x - 4x'; badgeColor = 'bg-emerald-50 text-emerald-800 border-emerald-200'; }
              else if (ans === 'C') { ptsRepr = '8x - 32x'; badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-250'; }
              else if (ans === 'D') { ptsRepr = '64x - 256x'; badgeColor = 'bg-teal-50 text-teal-800 border-teal-200'; }
              else if (ans === 'E') { ptsRepr = '512x - 2048x'; badgeColor = 'bg-indigo-50 text-indigo-800 border-indigo-200'; }
              else if (ans === 'F') { ptsRepr = '4096x+'; badgeColor = 'bg-purple-50 text-purple-800 border-purple-200 font-bold animate-pulse'; }

              return (
                <div key={q.id} className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200/60 rounded-xl font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 bg-slate-200 text-slate-700 flex items-center justify-center rounded-full font-bold">
                      {q.id}
                    </span>
                    <div>
                      <div className="font-bold text-slate-800">Balloon Round {q.id}</div>
                      <div className="text-[10px] text-slate-400">
                        {popped ? 'Triggered explosion boundary' : 'Successfully banked points'}
                      </div>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-lg border font-bold ${badgeColor}`}>
                    {popped ? '💥 BURST' : `✓ BANKED: ${ptsRepr}`}
                  </span>
                </div>
              );
            })}
          </div>

          {/* GBA Cognitive Decision Profile cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t">
            <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 space-y-1">
              <span className="text-[9px] font-mono font-bold text-indigo-400 uppercase">RISK INDEX</span>
              <h5 className="font-bold text-indigo-950">Calculated Venture</h5>
              <p className="text-[11px] text-slate-500 leading-normal">
                Shows average pump thresholds. Higher pumps indicate a desire to leverage risk curves, while lower pumps prioritize capital secure-banking.
              </p>
            </div>
            
            <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100 space-y-1">
              <span className="text-[9px] font-mono font-bold text-amber-500 uppercase">DECISION LATENCY</span>
              <h5 className="font-bold text-amber-950">
                {gbaMetadata.average_latency_ms > 0 ? `${gbaMetadata.average_latency_ms} ms` : 'Steady Pacing'}
              </h5>
              <p className="text-[11px] text-slate-500 leading-normal">
                Reaction times under increasing risk. Hesitation indicates conscious evaluation of the explosive boundaries, while fast latency implies rapid-fire intuition.
              </p>
            </div>

            <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 space-y-1">
              <span className="text-[9px] font-mono font-bold text-emerald-500 uppercase">INFLATION PROFILE</span>
              <h5 className="font-bold text-emerald-950">
                {gbaMetadata.rounds_banked >= 7 ? 'Sustained Portfolio' : gbaMetadata.rounds_banked >= 4 ? 'Moderate Adaptive' : 'Explosive Risk'}
              </h5>
              <p className="text-[11px] text-slate-500 leading-normal">
                Consistency of point preservation. Maintaining a low burst ratio directly translates to superior emotional control and cognitive resilience.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Standard Multiple Choice Counseling review */
        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Complete Counseling Review Sheet
            </h3>
            <p className="text-xs text-slate-500">
              Review detailed solutions and mental strategies. Green indicates correct answers; red represents incorrect answers; grey is unanswered.
            </p>
          </div>

          {/* Horizontal Scroll / Matrix Box */}
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {questions.map((q) => {
              const ans = answers[q.id];
              const isCorrect = ans === q.correctAnswer;
              const isUnanswered = ans === null;

              const isSelected = selectedReviewId === q.id;

              return (
                <button
                  key={q.id}
                  id={`review-tile-${q.id}`}
                  onClick={() => setSelectedReviewId(q.id)}
                  className={`h-11 rounded-lg border text-xs font-mono flex flex-col items-center justify-center transition-all ${
                    isUnanswered
                      ? 'bg-slate-50 border-slate-200 text-slate-400'
                      : isCorrect
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-rose-50 border-rose-300 text-rose-800'
                  } ${isSelected ? 'ring-4 ring-indigo-200 font-bold border-indigo-600 scale-105' : 'hover:scale-102'}`}
                >
                  <span>{q.id}</span>
                  <span className="text-[9px] font-bold">
                    {isUnanswered ? '—' : isCorrect ? '✓' : '✗'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Explanatory detail of active query */}
          {activeReviewQuestion && (
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/50 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs bg-indigo-100 text-indigo-800 font-mono font-bold px-2.5 py-1 rounded-lg">
                    ITEM {activeReviewQuestion.id}
                  </span>
                  <span className="text-xs font-semibold uppercase text-slate-500 capitalize font-mono">
                    {activeReviewQuestion.subDomain} sub-domain
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono font-semibold">
                  <span className="text-slate-500">
                    Your response:{' '}
                    <span className={answers[activeReviewQuestion.id] === activeReviewQuestion.correctAnswer ? 'text-emerald-600' : 'text-rose-600'}>
                      {answers[activeReviewQuestion.id] || 'None'}
                    </span>
                  </span>
                  <span className="text-slate-400">|</span>
                  <span className="text-emerald-700">
                    Correct:{' '}
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                      {activeReviewQuestion.correctAnswer}
                    </span>
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-1">
                    QUESTION WORDING
                  </div>
                  <p className="text-slate-800 font-semibold font-sans leading-relaxed">
                    {activeReviewQuestion.prompt}
                  </p>
                </div>

                {/* Options status */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2 text-xs">
                  {Object.entries(activeReviewQuestion.options).map(([key, val]) => {
                    const optKey = key as 'A' | 'B' | 'C' | 'D' | 'E';
                    const isCorrect = activeReviewQuestion.correctAnswer === optKey;
                    const isChosen = answers[activeReviewQuestion.id] === optKey;

                    return (
                      <div
                        key={optKey}
                        className={`p-2.5 rounded-lg border flex flex-col gap-1 ${
                          isCorrect
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-medium'
                            : isChosen
                              ? 'bg-rose-50 border-rose-300 text-rose-900 font-medium'
                              : 'bg-white border-slate-100 text-slate-500'
                        }`}
                      >
                        <span className="text-[10px] font-mono text-slate-400">Option {optKey}</span>
                        <span className="truncate">{val}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-slate-200/60 pt-3">
                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-1">
                    MENTAL SOLVING EXPLANATION & CHEAT SHEET
                  </div>
                  <p className="text-xs text-indigo-950 font-medium leading-relaxed font-sans bg-indigo-50/50 p-3.5 rounded-xl border border-indigo-150">
                    {activeReviewQuestion.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
