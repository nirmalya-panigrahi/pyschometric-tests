import React from 'react';
import { motion } from 'motion/react';
import { 
  Brain, 
  Clock, 
  ShieldAlert, 
  Award, 
  FileText, 
  Compass, 
  Cpu, 
  Grid3X3, 
  Zap,
  TrendingUp,
  Database,
  Award as RibbonIcon,
  ShieldCheck
} from 'lucide-react';
import { TestId } from '../types';

interface WelcomeScreenProps {
  onStart: () => void;
  totalQuestions: number;
  testId: TestId;
}

export default function WelcomeScreen({ onStart, totalQuestions, testId }: WelcomeScreenProps) {
  
  // Custom definitions for each test type to achieve premium industrial feel
  const getTestSpecs = (id: TestId) => {
    switch (id) {
      case 'ccat':
        return {
          title: 'Criteria Cognitive Aptitude Test',
          subtitle: 'The premier cognitive evaluation measuring spatial reasoning, mathematical logic sequences, and advanced sentence mechanics.',
          badge: 'ASSESSMENT: CCAT',
          icon: <Cpu className="w-8 h-8 text-indigo-400" />,
          timeText: '15 Minutes (900s)',
          poolText: `${totalQuestions} Questions`,
          backtrackingText: 'Strictly Restricted',
          pacingRate: '18 seconds',
          domains: [
            { label: 'MATH & LOGIC', text: '17 items. Numeric progressions and analytical charts solved mentally.', color: 'bg-amber-100 text-amber-750' },
            { label: 'VERBAL SKILLS', text: '17 items. Advanced sentence completions, vocab synonyms, and relationships.', color: 'bg-sky-100 text-sky-750' },
            { label: 'SPATIAL / LOGIC', text: '16 items. 2D shape rotations, mirroring, and coordinate matches.', color: 'bg-indigo-100 text-indigo-750' },
          ],
          extraConstraints: [
            'Calculator Key Block: This interface implements active keystroke interceptors. Clicking or typing numeric operational signs (+, -, *, /) is prohibited and flagged.'
          ]
        };
      case 'ravens':
        return {
          title: 'Raven’s Advanced Progressive Matrices',
          subtitle: 'Premium non-verbal test generating abstract 3x3 graphic matrices. Decipher advanced geometric transformations under per-item paced pressure.',
          badge: 'ASSESSMENT: APM',
          icon: <Grid3X3 className="w-8 h-8 text-violet-400" />,
          timeText: '9 Minutes (540s)',
          poolText: `${totalQuestions} Pattern Items`,
          backtrackingText: 'Strictly Restricted',
          pacingRate: '45s / item limit',
          domains: [
            { label: 'SERIES EXPANSION', text: 'Identify growth, reduction, and progressive translation vectors.', color: 'bg-violet-100 text-violet-750' },
            { label: 'SPATIAL MUTATION', text: 'Analyze addition, subtraction, and overlap inclusion principles.', color: 'bg-rose-100 text-rose-750' },
            { label: 'COLOR INVERSION', text: 'Decipher background shading, stripes, and negative space reversals.', color: 'bg-amber-100 text-amber-750' },
          ],
          extraConstraints: [
            'Paced Item-Timer: You have exactly 45 seconds to submit each pattern. Failure to answer in time triggers automatic skipping and locks the matrix.'
          ]
        };
      case 'cfit':
        return {
          title: 'Cattell Culture Fair Test (CFIT)',
          subtitle: 'Strictly non-verbal and culture-free assessment mapping cognitive adaptability across 4 shape dimensions. Free from linguistics or regional references.',
          badge: 'ASSESSMENT: CFIT',
          icon: <Brain className="w-8 h-8 text-emerald-400" />,
          timeText: '12 Minutes (720s)',
          poolText: `${totalQuestions} Shape Grids`,
          backtrackingText: 'Strictly Restricted',
          pacingRate: '45 seconds',
          domains: [
            { label: 'SERIES COMPLETION', text: 'Identify the next logical geometric progression frame in sequence.', color: 'bg-emerald-100 text-emerald-750' },
            { label: 'ODD-ONE-OUT', text: 'Perform classification of five shapes to isolate spatial anomalies.', color: 'bg-sky-100 text-sky-750' },
            { label: 'TOPOLOGY RULES', text: 'Analyze dot coordinates within overlapping lines, squares, and circles.', color: 'bg-purple-100 text-purple-750' },
          ],
          extraConstraints: [
            'Telemetry Coordinate-Tracking: A silent background overlay records exact cursor placement relative to shape vertices during choice clicks.'
          ]
        };
      case 'pica':
        return {
          title: 'Predictive Index Cog (PICA)',
          subtitle: 'High-volume, rapid-fire cognitive engine consisting of 50 speed-optimized items. Built for extreme cognitive sorting under global time constraints.',
          badge: 'ASSESSMENT: PICA',
          icon: <Zap className="w-8 h-8 text-rose-400" />,
          timeText: '12 Minutes (720s)',
          poolText: `${totalQuestions} Rapid Items`,
          backtrackingText: 'Strictly Restricted',
          pacingRate: '14 seconds',
          domains: [
            { label: 'ARITHMETIC BALANCING', text: 'Balance quick mathematical equations with missing operations.', color: 'bg-rose-100 text-rose-750' },
            { label: 'VERBAL CATEGORIES', text: 'Perform high-speed vocabulary classification and semantic links.', color: 'bg-amber-100 text-amber-750' },
            { label: 'SHAPE SEQUENCES', text: 'Isolate quick abstract transitions and geometric shifts.', color: 'bg-violet-100 text-violet-750' },
          ],
          extraConstraints: [
            'Frictionless Input: Press numerical keys 1–4 to answer option A–D. Tap Spacebar to instantly skip. Intended for super-rapid pacing.'
          ]
        };
      case 'arctic':
        return {
          title: 'Arctic Shores / HireVue GBA Abilities',
          subtitle: 'Game-based risk aptitude test simulating a dynamic balloon inflation risk task (BART). Manage maximum points without letting the balloon burst.',
          badge: 'GBA: BALLOON RISK',
          icon: <TrendingUp className="w-8 h-8 text-indigo-400" />,
          timeText: '3 Minutes (180s)',
          poolText: '10 Balloons / Rounds',
          backtrackingText: 'Strictly Restricted',
          pacingRate: 'Interactive Risk-Paced',
          domains: [
            { label: 'BALANCED RISK', text: 'Each pump doubles current points but raises explosion danger.', color: 'bg-indigo-100 text-indigo-750' },
            { label: 'LATENCY LOGGING', text: 'Decision timestamps and pump hesitation speed are audited continuously.', color: 'bg-amber-100 text-amber-750' },
            { label: 'LIMIT DETERMINATION', text: 'Deduce dynamic explosion thresholds randomized per balloon round.', color: 'bg-rose-100 text-rose-750' },
          ],
          extraConstraints: [
            'Progression Multiplier: Each successful pump doubles the current balloon point multiplier (1x, 2x, 4x, 8x, 16x... 1024x). Popping reduces current round score to 0.',
            'Metadata Auditing: Tracks total click volume, click latency distribution, and peak risk points reached for reporting.'
          ]
        };
      case 'birkman':
        return {
          title: 'Birkman Cognitive-Style Data Evaluation',
          subtitle: 'Precision telemetry and data-stream analysis. Isolate logical contradictions, value overflows, and structural metric faults across multi-series SVG dashboard interfaces.',
          badge: 'COGNITIVE: DATA SANDBOX',
          icon: <Database className="w-8 h-8 text-emerald-400" />,
          timeText: '10 Minutes (600s)',
          poolText: '6 Scenario Rounds',
          backtrackingText: 'Restricted (Scenario Flow)',
          pacingRate: 'Analytical Self-Paced',
          domains: [
            { label: 'FUNNEL LOGIC', text: 'Validate customer conversion and retention ratios under algebraic constraints (e.g. conversion rates > 100%).', color: 'bg-emerald-100 text-emerald-750' },
            { label: 'FINANCIAL DATA BREACH', text: 'Identify operational metrics and cost allocation contradictions, including missing payroll inputs and zero-division outputs.', color: 'bg-indigo-100 text-indigo-750' },
            { label: 'LASER COORD TRACKING', text: 'Hover over SVG viewports to lock target coordinates. Hit and isolate precise logic faults.', color: 'bg-amber-100 text-amber-750' },
          ],
          extraConstraints: [
            'No Mocking Integration: This module processes actual algebraic metric streams. There are no faked or mocked datasets; calculations must balance perfectly.',
            'Precision Targeting: Misclicking stable metric coordinates deducts penalty points (-50 pts). Isolating the correct logic fault awards +300 pts.'
          ]
        };
      case 'shl':
        return {
          title: 'SHL Verify G+ Suite Abilities',
          subtitle: 'Multi-tiered adaptive testing simulating actual SHL corporate assessments. Evaluates reasoning across three distinct analytical tracks.',
          badge: 'ASSESSMENT: SHL VERIFY G+',
          icon: <Brain className="w-8 h-8 text-indigo-400" />,
          timeText: '12 Minutes (720s)',
          poolText: '12 Paced Questions',
          backtrackingText: 'Disabled (Adaptive)',
          pacingRate: '60s / item limit',
          domains: [
            { label: 'VERBAL LOGIC', text: 'Evaluate logical premises. Determine if statements are True, False, or Cannot Say based strictly on business passages.', color: 'bg-sky-100 text-sky-750' },
            { label: 'NUMERICAL DEDUCTION', text: 'Analyze financial, regional, or energy tables. Compute percentages, operational margins, and compound values.', color: 'bg-amber-100 text-amber-750' },
            { label: 'INDUCTIVE FLOWCHARTS', text: 'Trace characters, coordinates, or shape lists through complex operator nodes and conditional branching gates.', color: 'bg-indigo-100 text-indigo-750' },
          ],
          extraConstraints: [
            'Adaptive Routing Engine: Configured with adaptiveRouting="true". A background routing router escalates difficulty to HIGH on correct answers, and drops to LOW on incorrect answers or timeouts.',
            'Paced Item-Timer: You have exactly 60 seconds to answer each item. Expired timers auto-submit or skip, adjusting difficulty level downward.'
          ]
        };
      case 'saville':
        return {
          title: 'Saville Swift Series',
          subtitle: 'Elite dual-track corporate cognitive testing. Analyzes reading comprehension and core business metrics through shared reference artifacts.',
          badge: 'ASSESSMENT: SAVILLE SWIFT',
          icon: <Compass className="w-8 h-8 text-teal-400" />,
          timeText: '4 Minutes (240s)',
          poolText: `${totalQuestions} Questions`,
          backtrackingText: 'Disabled (Strict Telemetry)',
          pacingRate: '30 seconds',
          domains: [
            { label: 'SWIFT NUMERICAL', text: '4 items. Query regional energy, carbon, and production tables to compute ratios and percentages.', color: 'bg-rose-100 text-rose-750' },
            { label: 'SWIFT VERBAL', text: '4 items. Examine detailed operational work and compliance directives. Identify policy violations.', color: 'bg-teal-100 text-teal-750' },
            { label: 'SPLIT WORKSPACE', text: 'A frozen left pane displays the master reference asset, while the right pane renders active questions.', color: 'bg-indigo-100 text-indigo-750' },
          ],
          extraConstraints: [
            'Split-Pane Layout: Uses layoutVariant="split_pane". Keep reading passages and table cells frozen in view while answering sub-questions.',
            'Grouped Sub-Questions: A single identical primary data artifact remains identical while 4 separate sub-questions query its individual variables.'
          ]
        };
      case 'watson_glaser':
        return {
          title: 'Watson-Glaser (WGCTA) Critical Thinking',
          subtitle: 'The gold-standard assessment of critical thinking and analytical reasoning. Measure ability to recognize assumptions, draw deductions, and evaluate interpretations.',
          badge: 'ASSESSMENT: WGCTA',
          icon: <Compass className="w-8 h-8 text-indigo-400" />,
          timeText: '7.5 Minutes (450s)',
          poolText: `${totalQuestions} Analytical Items`,
          backtrackingText: 'Disabled (Strict Progress)',
          pacingRate: '45 seconds',
          domains: [
            { label: 'INFERENCE', text: 'Judge whether inferences drawn from a financial or corporate premise are true, false, or probably true/false.', color: 'bg-teal-100 text-teal-750' },
            { label: 'ASSUMPTIONS', text: 'Identify whether a statement is an assumption that was taken for granted in the given text passage.', color: 'bg-amber-100 text-amber-750' },
            { label: 'DEDUCTION & INTERPRETATION', text: 'Evaluate whether a proposed conclusion must follow necessarily from the given passage without any bias.', color: 'bg-indigo-100 text-indigo-750' },
          ],
          extraConstraints: [
            'Dual-State Toggle Switch: Displays layoutVariant="split_pane". Read the master legal text in the left pane, and assign the verification state using the dedicated "Assumption Made" toggle chips in the right pane.',
            'Nested Evaluation State Tree: Visualizes all 5 associated sub-propositions in a nested hierarchy to track your passage-evaluation progress.'
          ]
        };
      case 'wonderlic':
      default:
        return {
          title: 'Wonderlic Cognitive Ability Test',
          subtitle: 'The industry-standard psychometric evaluation measuring general mental capability, problem-solving, and cognitive speed.',
          badge: 'ASSESSMENT: WPT-R',
          icon: <Brain className="w-8 h-8 text-indigo-400" />,
          timeText: '12 Minutes (720s)',
          poolText: `${totalQuestions} Questions`,
          backtrackingText: 'Strictly Restricted',
          pacingRate: '14 seconds',
          domains: [
            { label: 'MATH & LOGIC', text: '17 items. Percentages, ratios, patterns, and worker rates solved purely mentally.', color: 'bg-amber-100 text-amber-750' },
            { label: 'VERBAL ANALOGIES', text: '17 items. Word analogies, vocabulary synonyms, and antonym relations.', color: 'bg-sky-100 text-sky-750' },
            { label: 'LOGIC SCRAMBLES', text: '16 items. Scrambled fact check sentences, height lineups, and syllogisms.', color: 'bg-purple-100 text-purple-750' },
          ],
          extraConstraints: []
        };
    }
  };

  const specs = getTestSpecs(testId);

  return (
    <motion.div
      id="welcome-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden md:mt-8"
    >
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-8 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_60%)]" />
        <div className="absolute top-4 right-4 bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 px-3 py-1 rounded-full text-xs font-mono tracking-wider">
          {specs.badge}
        </div>
        
        <div className="mx-auto w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4 border border-white/20">
          {specs.icon}
        </div>
        
        <h1 id="welcome-title" className="text-3xl font-sans font-bold tracking-tight mb-2">
          {specs.title}
        </h1>
        <p className="text-slate-300 text-sm max-w-xl mx-auto font-sans leading-relaxed">
          {specs.subtitle}
        </p>
      </div>

      {/* Constraints & Specs Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-slate-100 bg-slate-50/50">
        <div className="p-5 flex items-center gap-4 border-r border-b md:border-b-0 border-slate-100">
          <Clock className="w-8 h-8 text-indigo-600 flex-shrink-0" />
          <div>
            <div className="text-xs text-slate-500 font-mono">TIME LIMIT</div>
            <div className="font-semibold text-slate-800">{specs.timeText}</div>
          </div>
        </div>
        <div className="p-5 flex items-center gap-4 border-r border-b md:border-b-0 border-slate-100">
          <FileText className="w-8 h-8 text-indigo-600 flex-shrink-0" />
          <div>
            <div className="text-xs text-slate-500 font-mono">POOL SIZE</div>
            <div className="font-semibold text-slate-800">{specs.poolText}</div>
          </div>
        </div>
        <div className="p-5 flex items-center gap-4">
          <ShieldAlert className="w-8 h-8 text-rose-500 flex-shrink-0" />
          <div>
            <div className="text-xs text-rose-500 font-mono font-medium">BACKTRACKING</div>
            <div className="font-semibold text-rose-700">{specs.backtrackingText}</div>
          </div>
        </div>
      </div>

      {/* Main Instructions */}
      <div className="p-8 space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
            <Compass className="w-5 h-5 text-indigo-600" />
            Core Evaluation Parameters
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {specs.domains.map((dom, idx) => (
              <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded font-mono ${dom.color}`}>
                  {dom.label}
                </span>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {dom.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200/60 rounded-xl p-5 space-y-3">
          <h3 className="text-amber-800 font-semibold text-sm flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" />
            Critical Behavioral Constraints
          </h3>
          <ul className="list-disc pl-5 text-xs text-amber-900/80 space-y-1.5 leading-relaxed">
            <li>
              <strong>Paced Session Frame:</strong> The test is displayed in a speed format. You have approximately <strong>{specs.pacingRate}</strong> to finish items.
            </li>
            <li>
              <strong>Backtracking Locked:</strong> Once you submit a choice or skip a question, its state is finalized. <strong>You cannot go back or alter previous sessions.</strong>
            </li>
            {specs.extraConstraints.map((constraint, idx) => (
              <li key={idx} dangerouslySetInnerHTML={{ __html: constraint }} />
            ))}
            <li>
              <strong>Anti-Selection Flag:</strong> Text selection is strictly disabled to mimic professional non-copying counseling metrics.
            </li>
            <li>
              <strong>Click Telemetry Interceptor:</strong> Clicking outside active targets or dragging text will be flagged by our behavioral tracking sensors.
            </li>
          </ul>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
              <RibbonIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-700">{specs.title}</p>
              <p className="text-[11px] text-slate-400 font-mono">Calibrated psychometric testing engine.</p>
            </div>
          </div>

          <motion.button
            id="btn-start-test"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStart}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-700 to-indigo-850 hover:from-indigo-800 hover:to-indigo-950 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 font-sans cursor-pointer"
          >
            Acknowledge & Begin Test
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
