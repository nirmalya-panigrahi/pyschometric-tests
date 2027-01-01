import React from 'react';
import { TestId } from '../types';

interface WelcomeScreenProps {
  onStart: () => void;
  totalQuestions: number;
  testId: TestId;
}

interface TestSpec {
  code: string;
  title: string;
  subtitle: string;
  timeText: string;
  poolText: string;
  backtrackingText: string;
  pacingRate: string;
  domains: { label: string; text: string }[];
  extraConstraints: string[];
}

export default function WelcomeScreen({ onStart, totalQuestions, testId }: WelcomeScreenProps) {
  const getTestSpecs = (id: TestId): TestSpec => {
    switch (id) {
      case 'ccat':
        return {
          code: 'CCAT',
          title: 'Criteria Cognitive Aptitude Test',
          subtitle: 'Measures spatial reasoning, numerical sequences, and verbal completion.',
          timeText: '15:00 (900s)',
          poolText: `${totalQuestions} items`,
          backtrackingText: 'Disabled',
          pacingRate: '18 seconds per item',
          domains: [
            { label: 'Math & Logic', text: '17 items. Numeric progressions and word problems solved mentally.' },
            { label: 'Verbal', text: '17 items. Sentence completion, synonyms, and analogies.' },
            { label: 'Spatial', text: '16 items. 2D rotations, mirroring, and pattern matching.' },
          ],
          extraConstraints: [
            'Calculator keys (+, -, *, /) are intercepted and logged during this session.',
          ],
        };
      case 'ravens':
        return {
          code: 'APM',
          title: "Raven's Advanced Progressive Matrices",
          subtitle: 'Non-verbal 3x3 matrix items testing geometric pattern deduction.',
          timeText: '9:00 (540s)',
          poolText: `${totalQuestions} items`,
          backtrackingText: 'Disabled',
          pacingRate: '45 seconds per item',
          domains: [
            { label: 'Series Expansion', text: 'Progressive growth, reduction, and translation rules.' },
            { label: 'Spatial Composition', text: 'Addition, subtraction, and overlap across matrix rows.' },
            { label: 'Shading Inversion', text: 'Alternating fills, stripes, and negative space reversals.' },
          ],
          extraConstraints: [
            'Each matrix has a 45-second limit. Unanswered items automatically skip when time expires.',
          ],
        };
      case 'cfit':
        return {
          code: 'CFIT',
          title: 'Cattell Culture Fair Test',
          subtitle: 'Non-verbal visual reasoning assessment across four shape subtests.',
          timeText: '12:00 (720s)',
          poolText: `${totalQuestions} items`,
          backtrackingText: 'Disabled',
          pacingRate: '45 seconds per item',
          domains: [
            { label: 'Series Completion', text: 'Select the shape that continues the sequence.' },
            { label: 'Classification', text: 'Identify the outlier among five shapes.' },
            { label: 'Topology', text: 'Match dot placement conditions inside overlapping outlines.' },
          ],
          extraConstraints: [
            'Cursor click coordinates relative to answer shapes are recorded.',
          ],
        };
      case 'pica':
        return {
          code: 'PICA',
          title: 'Predictive Index Cognitive Assessment',
          subtitle: 'High-tempo sorting test covering arithmetic, verbal, and shape items.',
          timeText: '12:00 (720s)',
          poolText: `${totalQuestions} items`,
          backtrackingText: 'Disabled',
          pacingRate: '14 seconds per item',
          domains: [
            { label: 'Arithmetic', text: 'Solve quick equations and comparisons.' },
            { label: 'Verbal', text: 'Classify vocabulary links and analogies.' },
            { label: 'Abstract Shapes', text: 'Identify geometric progressions.' },
          ],
          extraConstraints: [
            'Keyboard controls: press 1 to 4 for options A to D, and Space to skip.',
          ],
        };
      case 'arctic':
        return {
          code: 'BART',
          title: 'Balloon Analogue Risk Task',
          subtitle: 'Sequential risk task where each pump increases reward and burst probability.',
          timeText: '3:00 (180s)',
          poolText: '10 rounds',
          backtrackingText: 'Disabled',
          pacingRate: 'Self-paced per round',
          domains: [
            { label: 'Risk Scaling', text: 'Each pump doubles the round multiplier up to 1024x.' },
            { label: 'Response Latency', text: 'Decision timing between pumps is recorded.' },
            { label: 'Burst Thresholds', text: 'Explosion limits vary per balloon round.' },
          ],
          extraConstraints: [
            'Popping a balloon resets that round to 0 points. Bank points before the limit is reached.',
          ],
        };
      case 'birkman':
        return {
          code: 'Birkman',
          title: 'Cognitive Data Evaluation Sandbox',
          subtitle: 'Identify arithmetic contradictions and data anomalies across SVG charts.',
          timeText: '10:00 (600s)',
          poolText: '6 rounds',
          backtrackingText: 'Disabled',
          pacingRate: 'Self-paced per round',
          domains: [
            { label: 'Funnel Logic', text: 'Verify conversion and retention ratios against bounds.' },
            { label: 'Financial Checks', text: 'Spot inconsistent totals, missing inputs, or overflow values.' },
            { label: 'Coordinate Selection', text: 'Click directly on the chart element containing the fault.' },
          ],
          extraConstraints: [
            'Correctly locating an anomaly awards +300 points. Misclicks deduct 50 points.',
          ],
        };
      case 'shl':
        return {
          code: 'SHL G+',
          title: 'SHL Verify G+',
          subtitle: 'Adaptive assessment spanning verbal logic, numerical tables, and flowcharts.',
          timeText: '12:00 (720s)',
          poolText: '12 items',
          backtrackingText: 'Disabled (adaptive)',
          pacingRate: '60 seconds per item',
          domains: [
            { label: 'Verbal Logic', text: 'Mark statements True, False, or Cannot Say from short passages.' },
            { label: 'Numerical Tables', text: 'Compute ratios, margins, and changes from data tables.' },
            { label: 'Inductive Flowcharts', text: 'Trace inputs through conditional operators.' },
          ],
          extraConstraints: [
            'Difficulty increases after correct answers and decreases after incorrect answers or timeouts.',
          ],
        };
      case 'saville':
        return {
          code: 'Saville',
          title: 'Saville Swift Series',
          subtitle: 'Split-pane verbal and numerical reasoning using shared reference documents.',
          timeText: '4:00 (240s)',
          poolText: `${totalQuestions} items`,
          backtrackingText: 'Disabled',
          pacingRate: '30 seconds per item',
          domains: [
            { label: 'Swift Numerical', text: '4 items. Query regional tables to calculate ratios and totals.' },
            { label: 'Swift Verbal', text: '4 items. Verify statements against operational directives.' },
            { label: 'Split View', text: 'Reference artifacts remain fixed on the left while questions advance.' },
          ],
          extraConstraints: [
            'Multiple sub-questions reference the same data artifact in sequence.',
          ],
        };
      case 'dat':
        return {
          code: 'DAT',
          title: 'Differential Aptitude Test',
          subtitle: 'Measures mechanical reasoning, clerical comparison speed, and spatial folding.',
          timeText: '7:30 (450s)',
          poolText: `${totalQuestions} items`,
          backtrackingText: 'Disabled',
          pacingRate: '45 seconds per item',
          domains: [
            { label: 'Mechanical', text: '3 items. Pulleys, belts, and gear rotation direction.' },
            { label: 'Clerical Speed', text: '3 items. Exact character-string matching.' },
            { label: 'Space Relations', text: '3 items. 2D net to 3D cube projection.' },
          ],
          extraConstraints: [],
        };
      case 'talent_q':
        return {
          code: 'Talent Q',
          title: 'Korn Ferry Talent Q',
          subtitle: 'Adaptive numerical reasoning using sortable multi-variable data tables.',
          timeText: '4:00 (240s)',
          poolText: `${totalQuestions} items`,
          backtrackingText: 'Disabled (adaptive)',
          pacingRate: '60 seconds per item',
          domains: [
            { label: 'Data Filtering', text: 'Cross-reference nested columns and ignore distractors.' },
            { label: 'Adaptive Routing', text: 'Table complexity adjusts based on item accuracy.' },
          ],
          extraConstraints: [
            'Each item has a 60-second limit before auto-advancing.',
          ],
        };
      case 'watson_glaser':
        return {
          code: 'WGCTA',
          title: 'Watson-Glaser Critical Thinking',
          subtitle: 'Evaluates inference, assumption recognition, deduction, and interpretation.',
          timeText: '7:30 (450s)',
          poolText: `${totalQuestions} items`,
          backtrackingText: 'Disabled',
          pacingRate: '45 seconds per item',
          domains: [
            { label: 'Inference', text: 'Rate whether conclusions are supported by the passage.' },
            { label: 'Assumptions', text: 'Determine whether an unstated premise is taken for granted.' },
            { label: 'Deduction & Interpretation', text: 'Judge if conclusions follow logically from the text.' },
          ],
          extraConstraints: [
            'Passages stay fixed on the left pane while individual propositions update on the right.',
          ],
        };
      case 'wonderlic':
      default:
        return {
          code: 'WPT-R',
          title: 'Wonderlic Cognitive Ability Test',
          subtitle: 'Timed general mental ability test covering math, vocabulary, and logic.',
          timeText: '12:00 (720s)',
          poolText: `${totalQuestions} items`,
          backtrackingText: 'Disabled',
          pacingRate: '14 seconds per item',
          domains: [
            { label: 'Math & Logic', text: '17 items. Percentages, ratios, and rate problems.' },
            { label: 'Verbal Analogies', text: '17 items. Synonyms, antonyms, and word relations.' },
            { label: 'Logic Scrambles', text: '16 items. Fact checks, ordering, and syllogisms.' },
          ],
          extraConstraints: [],
        };
    }
  };

  const specs = getTestSpecs(testId);

  return (
    <div
      id="welcome-container"
      className="max-w-3xl mx-auto bg-white border border-slate-200 md:mt-6"
    >
      <div className="p-6 md:p-8 border-b border-slate-200 space-y-2">
        <div className="font-mono text-xs text-slate-500">{specs.code}</div>
        <h1 id="welcome-title" className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
          {specs.title}
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
          {specs.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50/50">
        <div className="p-4">
          <div className="text-xs text-slate-500">Time limit</div>
          <div className="font-mono text-sm font-medium text-slate-900 tabular-nums mt-0.5">{specs.timeText}</div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">Items</div>
          <div className="font-mono text-sm font-medium text-slate-900 tabular-nums mt-0.5">{specs.poolText}</div>
        </div>
        <div className="p-4">
          <div className="text-xs text-slate-500">Backtracking</div>
          <div className="font-mono text-sm font-medium text-rose-700 mt-0.5">{specs.backtrackingText}</div>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Sections</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {specs.domains.map((dom) => (
              <div key={dom.label} className="space-y-1">
                <div className="text-xs font-medium text-slate-900">{dom.label}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{dom.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2.5 border-t border-slate-200 pt-6">
          <h3 className="text-sm font-semibold text-slate-900">Session rules</h3>
          <ul className="list-disc pl-5 text-xs text-slate-600 space-y-1.5 leading-relaxed">
            <li>Target pacing: {specs.pacingRate}.</li>
            <li>Once submitted or skipped, previous items are locked and cannot be edited.</li>
            {specs.extraConstraints.map((constraint, idx) => (
              <li key={idx}>{constraint}</li>
            ))}
            <li>Text selection and right-click context menus are disabled. Focus loss and off-target clicks are logged.</li>
          </ul>
        </section>

        <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
          <button
            id="btn-start-test"
            type="button"
            onClick={onStart}
            className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Start test
          </button>
        </div>
      </div>
    </div>
  );
}
