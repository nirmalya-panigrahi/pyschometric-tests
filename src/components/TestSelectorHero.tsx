import React from 'react';
import { ArrowRight } from 'lucide-react';
import { TestId } from '../types';

interface TestSelectorHeroProps {
  onSelectTest: (testId: TestId) => void;
}

interface TestCatalogItem {
  id: TestId;
  code: string;
  name: string;
  description: string;
  meta: string[];
  domains: string[];
}

const TEST_CATALOG: TestCatalogItem[] = [
  {
    id: 'wonderlic',
    code: 'WPT-R',
    name: 'Wonderlic Cognitive Ability',
    description: 'Timed general mental ability test covering arithmetic word problems, vocabulary, and logical deduction.',
    meta: ['12:00 limit', '50 items'],
    domains: ['Math word problems', 'Vocabulary & analogies', 'Logic scrambles'],
  },
  {
    id: 'ccat',
    code: 'CCAT',
    name: 'Criteria Aptitude Test',
    description: 'Cognitive aptitude assessment measuring numeric sequences, verbal completion, and spatial matching without calculators.',
    meta: ['15:00 limit', '50 items'],
    domains: ['Math sequences', 'Verbal completion', 'Spatial rotation'],
  },
  {
    id: 'ravens',
    code: 'APM',
    name: "Raven's Advanced Matrices",
    description: 'Non-verbal 3x3 matrix reasoning test focused on abstract geometric transformations.',
    meta: ['45s per item', '12 items'],
    domains: ['Geometric rotation', 'Spatial addition', 'Shading inversion'],
  },
  {
    id: 'cfit',
    code: 'CFIT',
    name: 'Cattell Culture Fair Test',
    description: 'Non-verbal visual assessment across four shape subtests with no linguistic or regional references.',
    meta: ['12:00 limit', '16 items'],
    domains: ['Series completion', 'Classification', 'Matrices & topology'],
  },
  {
    id: 'pica',
    code: 'PICA',
    name: 'Predictive Index Cognitive',
    description: 'Speed-oriented cognitive sorting test with keyboard shortcuts (1 to 4 to answer, Space to skip).',
    meta: ['12:00 limit', '50 items'],
    domains: ['Arithmetic balancing', 'Verbal analogies', 'Shape sequences'],
  },
  {
    id: 'arctic',
    code: 'BART',
    name: 'Balloon Risk Task (GBA)',
    description: 'Balloon Analogue Risk Task measuring risk tolerance and decision latency across sequential rounds.',
    meta: ['3:00 limit', '10 rounds'],
    domains: ['Risk threshold', 'Response latency', 'Points banking'],
  },
  {
    id: 'shl',
    code: 'SHL G+',
    name: 'SHL Verify G+',
    description: 'Adaptive general ability test that adjusts item difficulty based on previous responses.',
    meta: ['60s per item', 'Adaptive'],
    domains: ['Verbal logic', 'Numerical tables', 'Inductive flowcharts'],
  },
  {
    id: 'saville',
    code: 'Saville',
    name: 'Saville Swift Series',
    description: 'Split-pane verbal and numerical assessment pairing shared reference documents with rapid sub-questions.',
    meta: ['4:00 limit', '8 items'],
    domains: ['Swift verbal', 'Swift numerical'],
  },
  {
    id: 'dat',
    code: 'DAT',
    name: 'Differential Aptitude Test',
    description: 'Multi-domain aptitude test covering mechanical reasoning, clerical comparison speed, and 2D-to-3D folding.',
    meta: ['7:30 limit', '9 items'],
    domains: ['Mechanical', 'Clerical speed', 'Space relations'],
  },
  {
    id: 'talent_q',
    code: 'Talent Q',
    name: 'Korn Ferry Talent Q',
    description: 'Adaptive numerical reasoning test built around multi-variable data tables with sortable columns.',
    meta: ['60s per item', 'Adaptive'],
    domains: ['Numerical tables', 'Multi-variable filtering'],
  },
  {
    id: 'watson_glaser',
    code: 'WGCTA',
    name: 'Watson-Glaser Critical Thinking',
    description: 'Split-pane evaluation of assumptions, deductions, inferences, and interpretations of short passages.',
    meta: ['7:30 limit', 'Split view'],
    domains: ['Inference', 'Assumptions', 'Deduction & interpretation'],
  },
  {
    id: 'birkman',
    code: 'Birkman',
    name: 'Cognitive Data Sandbox',
    description: 'Interactive chart inspection task requiring precise identification of arithmetic contradictions and data anomalies.',
    meta: ['10:00 limit', '6 rounds'],
    domains: ['Logic validation', 'Anomaly detection'],
  },
];

export default function TestSelectorHero({ onSelectTest }: TestSelectorHeroProps) {
  return (
    <div id="test-selector-hero-container" className="max-w-6xl mx-auto py-8 md:py-12 space-y-10">
      <div className="space-y-2 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight">
          Assessment Index
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Select a standardized test format below. Sessions enforce forward-only progression and record focus changes, copy attempts, and input timing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-white">
        {TEST_CATALOG.map((item) => (
          <article
            key={item.id}
            className="border-r border-b border-slate-200 p-6 flex flex-col justify-between gap-6 hover:bg-slate-50/70 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {item.code}
                </span>
                <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                  {item.meta.join(' · ')}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 tracking-tight">
                {item.name}
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>

              <p className="text-xs text-slate-500 pt-1">
                {item.domains.join(' · ')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectTest(item.id)}
              className="inline-flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium text-slate-900 border border-slate-300 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Start test</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </article>
        ))}
      </div>

      <p className="text-xs text-slate-500 border-t border-slate-200 pt-4 max-w-3xl leading-relaxed">
        Proctoring rules: active tests log tab switches, window blur events, copy attempts, and right-clicks. Do not use external calculators or reference tools during timed sessions.
      </p>
    </div>
  );
}
