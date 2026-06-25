import React from 'react';
import { motion } from 'motion/react';
import { HelpCircle, Calculator, Book, Hash, Bookmark, ChevronRight, Flame, Grid3X3, Layers, ArrowUpDown, Search, Sparkles, Scale, Check, X, MessageSquare, Users, DollarSign, ShieldAlert } from 'lucide-react';
import { Question, SubDomain } from '../types';
import RavenGraphicRenderer from './RavenGraphicRenderer';
import { WATSON_GLASER_QUESTIONS } from '../data/watson_glaser_questions';

interface ActiveQuestionProps {
  question: Question;
  selectedOption: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | null;
  isFlagged: boolean;
  onSelectOption: (option: 'A' | 'B' | 'C' | 'D' | 'E' | 'F', clickCoords?: { x: number; y: number }) => void;
  onToggleFlag: () => void;
  onSkip: () => void;
  onSubmitAnswer: () => void;
  totalQuestions: number;
}

function IsometricCube({ top, front, right }: { top: string; front: string; right: string }) {
  const isShaded = (label: string) => label.includes('[S]') || label.toLowerCase().includes('shaded');
  const isDot = (label: string) => label.includes('•') || label.includes('[D]') || label.toLowerCase().includes('dot');
  const isCross = (label: string) => label.includes('[C]') || label.toLowerCase().includes('cross') || label.includes('x');
  const isArrow = (label: string) => label.includes('↑') || label.toLowerCase().includes('arrow');

  const getFaceFill = (label: string) => {
    if (isShaded(label)) return '#334155'; // slate-700
    return '#f8fafc'; // slate-50
  };

  const getFaceTextColor = (label: string) => {
    if (isShaded(label)) return '#f1f5f9';
    return '#334155';
  };

  return (
    <svg viewBox="0 0 100 100" className="w-14 h-14 drop-shadow-md flex-shrink-0 bg-white rounded-lg p-0.5 border border-slate-100">
      {/* Top Face */}
      <polygon
        points="50,15 80,32 50,50 20,32"
        fill={getFaceFill(top)}
        stroke="#1e293b"
        strokeWidth="1.5"
      />
      {isDot(top) && <circle cx="50" cy="32" r="4" fill={getFaceTextColor(top)} />}
      {isCross(top) && (
        <path d="M46,28 L54,36 M54,28 L46,36" stroke={getFaceTextColor(top)} strokeWidth="2" strokeLinecap="round" />
      )}
      {isArrow(top) && (
        <path d="M50,40 L50,24 M46,28 L50,24 L54,28" stroke={getFaceTextColor(top)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {!isDot(top) && !isCross(top) && !isArrow(top) && (
        <text x="50" y="35" textAnchor="middle" fill={getFaceTextColor(top)} className="text-[7px] font-mono font-black uppercase">
          {top.split(' ')[0]}
        </text>
      )}

      {/* Front Face */}
      <polygon
        points="20,32 50,50 50,85 20,67"
        fill={getFaceFill(front)}
        stroke="#1e293b"
        strokeWidth="1.5"
      />
      {isDot(front) && <circle cx="35" cy="58" r="4" fill={getFaceTextColor(front)} />}
      {isCross(front) && (
        <path d="M31,54 L39,62 M39,54 L31,62" stroke={getFaceTextColor(front)} strokeWidth="2" strokeLinecap="round" />
      )}
      {isArrow(front) && (
        <path d="M35,66 L35,50 M31,54 L35,50 L39,54" stroke={getFaceTextColor(front)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {!isDot(front) && !isCross(front) && !isArrow(front) && (
        <text x="35" y="61" textAnchor="middle" fill={getFaceTextColor(front)} className="text-[7px] font-mono font-black uppercase">
          {front.split(' ')[0]}
        </text>
      )}

      {/* Right Face */}
      <polygon
        points="50,50 80,32 80,67 50,85"
        fill={getFaceFill(right)}
        stroke="#1e293b"
        strokeWidth="1.5"
      />
      {isDot(right) && <circle cx="65" cy="58" r="4" fill={getFaceTextColor(right)} />}
      {isCross(right) && (
        <path d="M61,54 L69,62 M69,54 L61,62" stroke={getFaceTextColor(right)} strokeWidth="2" strokeLinecap="round" />
      )}
      {isArrow(right) && (
        <path d="M65,66 L65,50 M61,54 L65,50 L69,54" stroke={getFaceTextColor(right)} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {!isDot(right) && !isCross(right) && !isArrow(right) && (
        <text x="65" y="61" textAnchor="middle" fill={getFaceTextColor(right)} className="text-[7px] font-mono font-black uppercase">
          {right.split(' ')[0]}
        </text>
      )}
    </svg>
  );
}

export default function ActiveQuestion({
  question,
  selectedOption,
  isFlagged,
  onSelectOption,
  onToggleFlag,
  onSkip,
  onSubmitAnswer,
  totalQuestions,
}: ActiveQuestionProps) {
  // For Korn Ferry Talent Q layout
  const [talentQSortKey, setTalentQSortKey] = React.useState<string | null>(null);
  const [talentQSortOrder, setTalentQSortOrder] = React.useState<'asc' | 'desc'>('asc');
  const [talentQFilter, setTalentQFilter] = React.useState<string>('');
  const [highlightedRow, setHighlightedRow] = React.useState<number | null>(null);
  const [highlightedCol, setHighlightedCol] = React.useState<string | null>(null);

  // Reset states when question changes
  React.useEffect(() => {
    setTalentQSortKey(null);
    setTalentQSortOrder('asc');
    setTalentQFilter('');
    setHighlightedRow(null);
    setHighlightedCol(null);
  }, [question.id]);
  
  const getSubDomainBadge = (sub: SubDomain) => {
    switch (sub) {
      case 'math':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Calculator className="w-3.5 h-3.5" />
            WPT Math
          </span>
        );
      case 'vocabulary':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Book className="w-3.5 h-3.5" />
            WPT Analogy
          </span>
        );
      case 'logic':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Hash className="w-3.5 h-3.5" />
            WPT Logic
          </span>
        );
      case 'math_logic_ccat':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Calculator className="w-3.5 h-3.5" />
            CCAT Math & Logic
          </span>
        );
      case 'verbal_ccat':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Book className="w-3.5 h-3.5" />
            CCAT Verbal Ability
          </span>
        );
      case 'spatial_ccat':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Grid3X3 className="w-3.5 h-3.5" />
            CCAT Spatial Reasoning
          </span>
        );
      case 'abstract_ravens':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-50 border border-violet-200 text-violet-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Grid3X3 className="w-3.5 h-3.5" />
            Raven Matrix
          </span>
        );
      case 'cfit_series':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Layers className="w-3.5 h-3.5" />
            CFIT Series
          </span>
        );
      case 'cfit_classification':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Grid3X3 className="w-3.5 h-3.5" />
            CFIT Odd Shape
          </span>
        );
      case 'cfit_matrix':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Grid3X3 className="w-3.5 h-3.5" />
            CFIT Matrix
          </span>
        );
      case 'cfit_topological':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Layers className="w-3.5 h-3.5" />
            CFIT Topological
          </span>
        );
      case 'pica_abstract':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Grid3X3 className="w-3.5 h-3.5" />
            PICA Shape
          </span>
        );
      case 'pica_verbal':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Book className="w-3.5 h-3.5" />
            PICA Verbal
          </span>
        );
      case 'pica_math':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Calculator className="w-3.5 h-3.5" />
            PICA Math
          </span>
        );
      case 'shl_verbal':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Book className="w-3.5 h-3.5" />
            SHL Verbal Logic
          </span>
        );
      case 'shl_numerical':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Calculator className="w-3.5 h-3.5" />
            SHL Numerical Deduction
          </span>
        );
      case 'shl_inductive':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Layers className="w-3.5 h-3.5" />
            SHL Inductive Flowchart
          </span>
        );
      case 'saville_verbal':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Book className="w-3.5 h-3.5" />
            Saville Swift Verbal
          </span>
        );
      case 'saville_numerical':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Calculator className="w-3.5 h-3.5" />
            Saville Swift Numerical
          </span>
        );
      case 'dat_mechanical':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Flame className="w-3.5 h-3.5" />
            DAT Mechanical
          </span>
        );
      case 'dat_clerical':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Hash className="w-3.5 h-3.5" />
            DAT Clerical Speed
          </span>
        );
      case 'dat_spatial':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-50 border border-violet-200 text-violet-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Grid3X3 className="w-3.5 h-3.5" />
            DAT Space Relations
          </span>
        );
      case 'talent_q_numerical':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-50 border border-violet-200 text-violet-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Calculator className="w-3.5 h-3.5" />
            Talent Q Numerical
          </span>
        );
      case 'watson_glaser_inference':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Layers className="w-3.5 h-3.5" />
            WGCTA Inference
          </span>
        );
      case 'watson_glaser_assumption':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Bookmark className="w-3.5 h-3.5" />
            WGCTA Assumption
          </span>
        );
      case 'watson_glaser_deduction':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <ArrowUpDown className="w-3.5 h-3.5" />
            WGCTA Deduction
          </span>
        );
      case 'watson_glaser_interpretation':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Book className="w-3.5 h-3.5" />
            WGCTA Interpretation
          </span>
        );
      case 'sjt_disputes':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <Users className="w-3.5 h-3.5" />
            SJT Team Disputes
          </span>
        );
      case 'sjt_budget':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <DollarSign className="w-3.5 h-3.5" />
            SJT Operational Budget
          </span>
        );
      case 'sjt_ethics':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold rounded-full font-mono uppercase animate-fade-in">
            <ShieldAlert className="w-3.5 h-3.5" />
            SJT Ethical Compliance
          </span>
        );
    }
  };

  const getSubDomainGuideline = (sub: SubDomain) => {
    switch (sub) {
      case 'math':
      case 'math_logic_ccat':
        return "Solve mentally. Calculators are forbidden. Use rounding or patterns.";
      case 'vocabulary':
      case 'verbal_ccat':
        return "Analyze relationship structures between words. Think of synonyms/opposites.";
      case 'logic':
        return "Reorganize the sentence mentally or analyze syllogisms strictly.";
      case 'spatial_ccat':
        return "Mentally rotate or mirror the 2D block grid below to match the options.";
      case 'abstract_ravens':
        return "Analyze pattern progressions (rotation, addition, inversion) to find the missing 9th tile.";
      case 'cfit_series':
        return "Identify the sequential rule that continues the progress of the series.";
      case 'cfit_classification':
        return "Pinpoint the unique geometric element that violates the uniform pattern constraints.";
      case 'cfit_matrix':
        return "Perform proportional mapping across the 2x2 grid quadrants to find the missing block.";
      case 'cfit_topological':
        return "Observe overlapping boundaries and pick the candidate permitting exact dot placement.";
      case 'pica_abstract':
        return "Paced Shape Series. Choose the next logical vector sequence element.";
      case 'pica_verbal':
        return "Rapid classification. Select the word or analogy that completes the relational pairing.";
      case 'pica_math':
        return "Arithmetic sorting. Calculate the value of the missing variable to balance the equation.";
      case 'shl_verbal':
        return "Read the premise passage carefully. Evaluate whether the statement is logically True, False, or Cannot Say.";
      case 'shl_numerical':
        return "Analyze the reference table above. Calculate percentage increases, ratios, or values as prompted.";
      case 'shl_inductive':
        return "Deduce operator functions and decision rules in the flowchart diagram to determine the correct state.";
      case 'saville_verbal':
        return "Analyze the operational directive in the left pane. Evaluate the sub-questions strictly on the facts presented.";
      case 'saville_numerical':
        return "Examine the global energy production data in the left reference chart. Calculate correct ratios, totals, or percentages.";
      case 'dat_mechanical':
        return "Analyze force, gear ratios, and rotational vectors to deduce correct direction and speed of movement.";
      case 'dat_clerical':
        return "Speed and accuracy are key. Quickly scan the option characters against the target string to find the exact match.";
      case 'dat_spatial':
        return "Mentally fold the flat 2D pattern into a 3D structure. Avoid picking options with opposite faces visible.";
      case 'talent_q_numerical':
        return "Cross-reference nested headers, utilize interactive column sorting, and toggle filters to isolate key data values.";
      case 'watson_glaser_inference':
        return "Legal Inference. Determine if the premise supports the inference beyond reasonable doubt or as an assumption.";
      case 'watson_glaser_assumption':
        return "Recognition of Assumptions. Determine whether the statement is an assumption taken for granted in the passage.";
      case 'watson_glaser_deduction':
        return "Deductive Logic. Evaluate whether the proposed conclusion must follow necessarily from the given passage.";
      case 'watson_glaser_interpretation':
        return "Interpretation. Judge whether the proposed conclusion follows logically from the information given.";
      case 'sjt_disputes':
        return "Team Conflict Resolution. Choose the response that optimizes team collaboration, takes responsibility, and maintains professional accountability.";
      case 'sjt_budget':
        return "Resource Management. Choose the strategic action that maximizes cost-efficiency while protecting vital product security, QA processes, and human capital.";
      case 'sjt_ethics':
        return "Compliance & Integrity. Choose the ethical action that respects user privacy, follows legal compliance guidelines, and manages business disruptions strategically.";
    }
  };

  const isVisualQuestion = question.ravenMatrix || question.cfitFormat;

  if (question.talentQArtifact) {
    const artifact = question.talentQArtifact;
    
    // Process rows
    let processedRows = [...artifact.rows];
    
    // Filter
    if (talentQFilter) {
      const q = talentQFilter.toLowerCase();
      processedRows = processedRows.filter(row => 
        Object.values(row).some(val => String(val).toLowerCase().includes(q))
      );
    }
    
    // Sort
    if (talentQSortKey) {
      processedRows.sort((a, b) => {
        const valA = a[talentQSortKey];
        const valB = b[talentQSortKey];
        if (typeof valA === 'number' && typeof valB === 'number') {
          return talentQSortOrder === 'asc' ? valA - valB : valB - valA;
        }
        return talentQSortOrder === 'asc' 
          ? String(valA).localeCompare(String(valB)) 
          : String(valB).localeCompare(String(valA));
      });
    }

    const handleSort = (key: string) => {
      if (talentQSortKey === key) {
        setTalentQSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
      } else {
        setTalentQSortKey(key);
        setTalentQSortOrder('asc');
      }
    };

    // Build the double row headers
    const firstRowHeaders: { key: string; label: string; colSpan?: number; rowSpan?: number; isParent?: boolean }[] = [];
    const parentGroupsSeen = new Set<string>();

    artifact.headers.forEach(header => {
      if (header.parent) {
        if (!parentGroupsSeen.has(header.parent)) {
          parentGroupsSeen.add(header.parent);
          const colSpan = artifact.headers.filter(h => h.parent === header.parent).length;
          firstRowHeaders.push({
            key: `parent_${header.parent}`,
            label: header.parent,
            colSpan,
            isParent: true
          });
        }
      } else {
        firstRowHeaders.push({
          key: header.key,
          label: header.label,
          rowSpan: 2
        });
      }
    });

    const secondRowHeaders = artifact.headers.filter(h => !!h.parent);

    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
        {/* Question Header Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="text-sm font-semibold text-indigo-600 font-mono">
              ITEM {question.id.toString().padStart(2, '0')} / {totalQuestions}
            </div>
            {getSubDomainBadge(question.subDomain)}
            <span className="text-[10px] font-mono px-2 py-0.5 bg-violet-100 text-violet-800 font-bold rounded-md uppercase tracking-wider animate-pulse flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Adaptive Routing
            </span>
          </div>

          <button
            onClick={onToggleFlag}
            className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
              isFlagged
                ? 'bg-amber-100 border-amber-300 text-amber-800'
                : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
            title="Flag this question to review later"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-600' : ''}`} />
            {isFlagged ? 'Flagged' : 'Flag for Review'}
          </button>
        </div>

        {/* Split-pane flexible workspace container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 items-start" id="talentq-split-workspace">
          {/* Frozen-view Left Pane: Scrollable Reference Assets */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200/60 p-5 rounded-2xl space-y-4" id="talentq-left-pane">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black font-mono text-slate-400 uppercase tracking-widest">
                  📊 INTERACTIVE DATA CONSOLE
                </span>
                <span className={`text-[9px] font-bold font-mono px-1.5 py-0.5 rounded uppercase ${
                  artifact.difficulty === 'high' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                  artifact.difficulty === 'mid' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                  'bg-emerald-100 text-emerald-800 border border-emerald-200'
                }`}>
                  {artifact.difficulty} Level
                </span>
              </div>
              <span className="text-[9px] font-mono font-semibold text-slate-400">
                Tip: Click headers to sort | Hover cells to highlight
              </span>
            </div>
            
            <div>
              <h4 className="text-sm font-bold text-slate-800 font-sans tracking-tight">
                {artifact.title}
              </h4>
              {artifact.subtitle && (
                <p className="text-xs text-slate-400 mt-0.5">
                  {artifact.subtitle}
                </p>
              )}
            </div>

            {/* Quick Interactive Search filter */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                placeholder="Filter rows by region, sector, class, metrics..."
                value={talentQFilter}
                onChange={(e) => setTalentQFilter(e.target.value)}
                className="w-full text-xs font-sans pl-9 pr-3.5 py-2 border border-slate-200 bg-white hover:border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl outline-none transition-all text-slate-700 placeholder-slate-400/85 shadow-inner"
              />
              {talentQFilter && (
                <button 
                  onClick={() => setTalentQFilter('')} 
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs font-mono text-slate-400 hover:text-slate-600 font-bold animate-fade-in"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Interactive Data Matrix Table */}
            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-sm max-w-full">
              <table className="min-w-full divide-y divide-slate-200 text-[11px] table-auto">
                <thead className="bg-slate-50/80 font-mono text-slate-500 font-bold">
                  {/* First Row of Headers */}
                  <tr className="divide-x divide-slate-200 border-b border-slate-200">
                    {firstRowHeaders.map((hdr) => (
                      <th
                        key={hdr.key}
                        rowSpan={hdr.rowSpan}
                        colSpan={hdr.colSpan}
                        onClick={() => !hdr.isParent && handleSort(hdr.key)}
                        className={`px-2.5 py-2 text-center text-[10px] font-bold tracking-wider ${
                          !hdr.isParent ? 'cursor-pointer hover:bg-slate-100 select-none' : 'bg-slate-100/50 text-indigo-700 font-extrabold'
                        }`}
                      >
                        <div className="flex items-center justify-center gap-1">
                          <span>{hdr.label}</span>
                          {!hdr.isParent && (
                            <ArrowUpDown className={`w-3 h-3 ${talentQSortKey === hdr.key ? 'text-indigo-600 font-bold' : 'text-slate-300'}`} />
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                  
                  {/* Second Row of Headers (Nested variables) */}
                  {secondRowHeaders.length > 0 && (
                    <tr className="divide-x divide-slate-200 border-b border-slate-200">
                      {secondRowHeaders.map((hdr) => (
                        <th
                          key={hdr.key}
                          onClick={() => handleSort(hdr.key)}
                          className="px-2 py-1.5 text-center text-[9px] font-bold tracking-wider cursor-pointer hover:bg-slate-100 select-none"
                        >
                          <div className="flex items-center justify-center gap-1">
                            <span>{hdr.label}</span>
                            <ArrowUpDown className={`w-3 h-3 ${talentQSortKey === hdr.key ? 'text-indigo-600 font-bold' : 'text-slate-300'}`} />
                          </div>
                        </th>
                      ))}
                    </tr>
                  )}
                </thead>
                <tbody className="bg-white divide-y divide-slate-100 font-mono text-slate-600 text-center">
                  {processedRows.length === 0 ? (
                    <tr>
                      <td colSpan={artifact.headers.length} className="px-4 py-8 text-slate-400 text-xs italic">
                        No rows matching filtered criteria
                      </td>
                    </tr>
                  ) : (
                    processedRows.map((row, rIdx) => (
                      <tr 
                        key={rIdx} 
                        className={`transition-colors divide-x divide-slate-150 ${
                          highlightedRow === rIdx 
                            ? 'bg-indigo-50/60 font-semibold text-slate-900' 
                            : rIdx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'
                        }`}
                        onMouseEnter={() => setHighlightedRow(rIdx)}
                        onMouseLeave={() => setHighlightedRow(null)}
                      >
                        {artifact.headers.map((hdr) => {
                          const isHdrColSelected = highlightedCol === hdr.key;
                          const cellValue = row[hdr.key];
                          const formattedValue = typeof cellValue === 'number' 
                            ? cellValue.toLocaleString() 
                            : cellValue;
                            
                          return (
                            <td 
                              key={hdr.key} 
                              className={`px-2.5 py-2.5 whitespace-nowrap transition-colors ${
                                isHdrColSelected ? 'bg-indigo-50/30' : ''
                              }`}
                              onMouseEnter={() => setHighlightedCol(hdr.key)}
                              onMouseLeave={() => setHighlightedCol(null)}
                            >
                              {formattedValue}
                            </td>
                          );
                        })}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Pane: Multi-Choice Entry Panel View */}
          <div className="lg:col-span-5 space-y-5" id="talentq-right-pane">
            {/* Question Prompt */}
            <div className="space-y-2">
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-mono">
                QUESTION PROMPT
              </div>
              <p className="text-base font-sans font-semibold text-slate-800 leading-relaxed">
                {question.prompt}
              </p>
            </div>

            {/* Guideline Banner */}
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-2.5">
              <Flame className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0 animate-pulse" />
              <span className="text-[11px] font-medium text-slate-500">
                <strong>Guideline:</strong> {getSubDomainGuideline(question.subDomain)}
              </span>
            </div>

            {/* Multi-choice Radio List Block */}
            <div className="space-y-2">
              {Object.entries(question.options).map(([key, value]) => {
                const optKey = key as 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
                const isSelected = selectedOption === optKey;

                return (
                  <button
                    key={optKey}
                    id={`option-${question.id}-${optKey}`}
                    onClick={() => onSelectOption(optKey)}
                    className={`w-full text-left p-3 rounded-xl border-2 transition-all flex items-center gap-3 text-sm font-sans font-medium min-h-[44px] cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 ring-2 ring-indigo-100'
                        : 'border-slate-100 bg-white hover:border-slate-300 text-slate-700 hover:bg-slate-50/50'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 flex items-center justify-center rounded-lg text-[10px] font-mono font-bold border transition-colors ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-700'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      {optKey}
                    </span>
                    <span className="flex-1 text-xs">{value}</span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Controls inside Right Pane */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
              <button
                onClick={onSkip}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                Skip / Pass Question
              </button>

              <motion.button
                id="btn-submit-answer"
                whileHover={{ scale: selectedOption ? 1.02 : 1 }}
                whileTap={{ scale: selectedOption ? 0.98 : 1 }}
                onClick={onSubmitAnswer}
                disabled={!selectedOption}
                className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all shadow-sm ${
                  selectedOption
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer hover:shadow-md'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Submit & Advance</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (question.sjtThread) {
    const thread = question.sjtThread;
    
    // Get Channel Name based on subdomain
    const channelName = (() => {
      if (question.subDomain === 'sjt_disputes') return 'proj-core-delivery';
      if (question.subDomain === 'sjt_budget') return 'finance-alerts';
      if (question.subDomain === 'sjt_ethics') return 'security-confidential';
      return 'general';
    })();

    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6 animate-fade-in" id="sjt-workspace">
        {/* Question Header Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="text-sm font-semibold text-indigo-600 font-mono">
              SCENARIO {question.id.toString().padStart(2, '0')} / {totalQuestions}
            </div>
            {getSubDomainBadge(question.subDomain)}
            <span className="text-[10px] font-mono px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-md uppercase tracking-wider font-bold">
              SJT ATTITUDES
            </span>
          </div>

          <button
            onClick={onToggleFlag}
            className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
              isFlagged
                ? 'bg-amber-100 border-amber-300 text-amber-800'
                : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
            title="Flag this scenario to review later"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-600' : ''}`} />
            {isFlagged ? 'Flagged' : 'Flag for Review'}
          </button>
        </div>

        {/* Split-pane workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 items-stretch" id="sjt-split-workspace">
          {/* Left Viewport: Slack/Teams Mock Chat Stream */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-950 rounded-2xl flex flex-col justify-between overflow-hidden shadow-lg h-[550px]" id="sjt-left-pane">
            
            {/* Mock Slack/Teams Workspace Header */}
            <div className="bg-[#1a1d21] border-b border-[#2d3136] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-slate-400 font-bold font-mono">#</span>
                <span className="text-white font-semibold text-sm tracking-tight">{channelName}</span>
                <span className="w-2 h-2 bg-emerald-500 rounded-full ml-1" title="Active channel" />
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <span className="text-xs font-mono bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-md text-slate-300">
                  ⚡ Enterprise Slack Mock
                </span>
              </div>
            </div>

            {/* Chat Messages Body (Scrollable stream layout) */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#1a1d21]">
              {thread.map((msg, idx) => {
                // Get Initials of sender
                const initials = msg.sender.split(' ').map(n => n[0]).join('');
                return (
                  <div key={idx} className="flex items-start gap-3 text-slate-300 hover:bg-[#222529]/35 p-1 rounded-lg transition-colors">
                    {/* User Avatar Circle */}
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white text-xs ${msg.avatarColor || 'bg-slate-700'} shrink-0 shadow-inner`}>
                      {initials}
                    </div>
                    {/* Message Details */}
                    <div className="space-y-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-white font-bold text-sm tracking-tight">{msg.sender}</span>
                        <span className="text-[10px] bg-slate-800 text-slate-400 border border-slate-700 px-1.5 py-0.25 rounded">
                          {msg.role}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">{msg.timestamp}</span>
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed font-sans font-medium whitespace-pre-wrap">
                        {msg.text}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Silent Telemetry Action Indicator */}
              <div className="pt-2 border-t border-[#2d3136] flex items-center gap-2 text-[10px] font-mono text-indigo-400">
                <span className="animate-pulse">●</span>
                <span>TELEMETRY SENSORS ACTIVE: Tracking response click coordinates & response latency...</span>
              </div>
            </div>

            {/* Mock Slack/Teams Reply Footer */}
            <div className="p-3 bg-[#1a1d21] border-t border-[#2d3136]">
              <div className="border border-[#42464c] rounded-lg bg-[#222529] p-2 text-xs text-slate-400 flex flex-col gap-2 shadow-inner">
                <div className="italic text-slate-400 font-sans pl-1">
                  Draft reply: select one of the action options on the right pane to compose and dispatch...
                </div>
                <div className="flex items-center justify-between border-t border-[#2d3136]/60 pt-2 text-slate-400">
                  <div className="flex items-center gap-2.5 pl-1">
                    <span className="font-bold hover:text-white cursor-default">Aa</span>
                    <span className="font-bold hover:text-white cursor-default">@</span>
                    <span className="font-bold hover:text-white cursor-default">🙂</span>
                    <span className="font-mono hover:text-[#f1f5f9] cursor-default">{"</>"}</span>
                  </div>
                  <div className="text-[10px] font-mono uppercase bg-indigo-950/70 text-indigo-300 border border-indigo-900/40 px-2 py-0.5 rounded-md">
                    Reply Mode: Single-Click Send
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Viewport: Clickable Response Blocks */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6" id="sjt-right-pane">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="text-[10px] font-black font-mono text-slate-450 uppercase tracking-widest">
                  🛡️ CONTEXTUAL SCENARIO
                </div>
                <h4 className="text-sm font-bold text-slate-800 leading-snug font-sans tracking-tight">
                  {question.prompt}
                </h4>
              </div>

              <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-2.5">
                <Flame className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0 animate-pulse" />
                <span className="text-[11px] font-medium text-slate-500">
                  <strong>Guideline:</strong> {getSubDomainGuideline(question.subDomain)}
                </span>
              </div>

              <div className="space-y-3">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                  Select Reply Draft (Clicking sends reply immediately)
                </div>

                <div className="space-y-3">
                  {Object.entries(question.options).map(([key, value]) => {
                    const optKey = key as 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
                    const isSelected = selectedOption === optKey;

                    return (
                      <button
                        type="button"
                        key={optKey}
                        id={`option-${question.id}-${optKey}`}
                        onClick={(e) => {
                          // Standard action tracking coordinate recorder
                          const rect = e.currentTarget.getBoundingClientRect();
                          const x = Math.round(e.clientX - rect.left);
                          const y = Math.round(e.clientY - rect.top);
                          
                          // Track option, then immediately submit to make it a single-click submit as requested
                          onSelectOption(optKey, { x, y });
                          
                          // Use setTimeout to ensure state is registered before advancing
                          setTimeout(() => {
                            onSubmitAnswer();
                          }, 10);
                        }}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 relative shadow-sm cursor-pointer group text-slate-700 hover:text-slate-900 ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 ring-2 ring-indigo-100 scale-[1.01]'
                            : 'border-slate-150 bg-white hover:border-indigo-300 hover:shadow-md hover:bg-indigo-50/5'
                        }`}
                      >
                        {/* Draft Reply ID Pill */}
                        <span
                          className={`mt-0.5 w-6 h-6 shrink-0 flex items-center justify-center rounded-lg text-xs font-mono font-bold border transition-colors ${
                            isSelected
                              ? 'bg-indigo-600 text-white border-indigo-700'
                              : 'bg-slate-100 text-slate-500 border-slate-200 group-hover:bg-indigo-100 group-hover:text-indigo-700 group-hover:border-indigo-200'
                          }`}
                        >
                          {optKey}
                        </span>

                        <div className="flex-1 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 group-hover:text-indigo-600 transition-colors">
                              Draft Option {optKey}
                            </span>
                            <span className="text-[9px] font-mono text-slate-400 group-hover:inline hidden animate-fade-in text-indigo-500 font-bold">
                              Click to send 🚀
                            </span>
                          </div>
                          <p className="text-xs sm:text-xs leading-relaxed font-sans font-semibold">
                            "{value}"
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Extra manual controls */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={onSkip}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                Skip Scenario / Pass
              </button>
              <div className="text-[10px] font-mono text-slate-400">
                Attitudes & Behaviors Assessment
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  if (question.subDomain.startsWith('watson_glaser_')) {
    const currentPassageTitle = question.savilleArtifact?.title || '';
    const passagePropositions = WATSON_GLASER_QUESTIONS.filter(
      q => q.savilleArtifact?.title === currentPassageTitle
    );

    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6" id="wgcta-workspace">
        {/* Question Header Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="text-sm font-semibold text-indigo-600 font-mono">
              ITEM {question.id.toString().padStart(2, '0')} / {totalQuestions}
            </div>
            {getSubDomainBadge(question.subDomain)}
            <span className="text-[10px] font-mono px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-md uppercase tracking-wider font-bold">
              WGCTA ASSESS
            </span>
          </div>

          <button
            onClick={onToggleFlag}
            className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
              isFlagged
                ? 'bg-amber-100 border-amber-300 text-amber-800'
                : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
            title="Flag this question to review later"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-600' : ''}`} />
            {isFlagged ? 'Flagged' : 'Flag for Review'}
          </button>
        </div>

        {/* Split-pane workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 items-stretch" id="wgcta-split-workspace">
          {/* Left Viewport: Legal/Corporate/Financial Passage */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between space-y-4" id="wgcta-left-pane">
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2.5">
                <span className="p-1.5 bg-slate-800 rounded-lg text-white">
                  <Scale className="w-4 h-4" />
                </span>
                <span className="text-xs font-black font-mono text-slate-500 uppercase tracking-widest">
                  📜 LEGAL & FINANCIAL PREMISE
                </span>
              </div>
              
              <h4 className="text-base font-bold text-slate-800 font-sans tracking-tight">
                {question.savilleArtifact?.title}
              </h4>

              <p className="text-sm text-slate-700 leading-relaxed font-serif italic bg-white p-5 rounded-xl border border-slate-200 shadow-sm relative">
                <span className="absolute -top-3 left-4 px-2 py-0.5 bg-slate-800 text-white rounded text-[9px] font-mono font-bold uppercase">
                  MASTER REFERENCE
                </span>
                "{question.savilleArtifact?.content}"
              </p>
            </div>

            <div className="pt-4 text-[11px] text-slate-450 font-mono flex items-center gap-1.5 bg-slate-100/50 p-2.5 rounded-lg border border-slate-200/50">
              <span className="text-indigo-600 font-bold">INFO:</span> Read and evaluate the sub-propositions in the right pane based solely on this text.
            </div>
          </div>

          {/* Right Viewport: Nested Evaluation State Tree & Binary Toggle Chips */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6" id="wgcta-right-pane">
            {/* Nested Evaluation State Tree */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                  Nested Evaluation State Tree (5 propositions)
                </span>
                <span className="text-[10px] font-mono text-slate-500 font-medium">
                  Section: {question.subDomain.split('_')[2]?.toUpperCase()}
                </span>
              </div>

              <div className="space-y-2.5">
                {passagePropositions.map((prop, idx) => {
                  const isActive = prop.id === question.id;
                  
                  return (
                    <div
                      key={prop.id}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 flex items-start gap-3 relative overflow-hidden ${
                        isActive
                          ? 'border-indigo-600 bg-indigo-50/40 ring-1 ring-indigo-600/20 shadow-sm'
                          : 'border-slate-100 bg-slate-50/50'
                      }`}
                    >
                      {isActive && (
                        <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600" />
                      )}
                      
                      <div className={`mt-0.5 px-2 py-0.5 rounded text-[9px] font-bold font-mono uppercase ${
                        isActive
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}>
                        P{idx + 1}
                      </div>

                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] font-bold uppercase tracking-wider font-mono ${
                            isActive ? 'text-indigo-600' : 'text-slate-400'
                          }`}>
                            {prop.subDomain.split('_')[2]} Target
                          </span>
                          {isActive && (
                            <span className="text-[9px] font-mono font-bold bg-indigo-100 text-indigo-700 px-1.5 py-0.25 rounded uppercase tracking-wide">
                              Current Target
                            </span>
                          )}
                        </div>
                        <p className={`text-xs leading-relaxed font-medium ${
                          isActive ? 'text-slate-800 font-semibold' : 'text-slate-500 line-clamp-2'
                        }`}>
                          {prop.prompt}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Persistent Dual-State Toggle Switch Component */}
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-4 shadow-sm">
              <div className="space-y-1 text-center sm:text-left">
                <div className="text-[10px] font-black font-mono text-slate-450 uppercase tracking-widest">
                  ⚡ SELECT EVALUATION STATE
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  Assign the verification state for the highlighted proposition:
                </p>
              </div>

              {/* Toggle chips */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  id="btn-assumption-made"
                  onClick={() => onSelectOption('A')}
                  className={`py-3.5 px-4 rounded-xl border-2 font-mono font-bold text-sm tracking-wide transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    selectedOption === 'A'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800 shadow-md scale-[1.02] ring-2 ring-emerald-100'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-xs ${
                    selectedOption === 'A' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-slate-100 border-slate-200'
                  }`}>
                    {selectedOption === 'A' ? <Check className="w-3 h-3" /> : 'A'}
                  </span>
                  <span>Assumption Made</span>
                </button>

                <button
                  type="button"
                  id="btn-assumption-not-made"
                  onClick={() => onSelectOption('B')}
                  className={`py-3.5 px-4 rounded-xl border-2 font-mono font-bold text-sm tracking-wide transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    selectedOption === 'B'
                      ? 'border-rose-600 bg-rose-50 text-rose-800 shadow-md scale-[1.02] ring-2 ring-rose-100'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center border text-xs ${
                    selectedOption === 'B' ? 'bg-rose-600 text-white border-rose-700' : 'bg-slate-100 border-slate-200'
                  }`}>
                    {selectedOption === 'B' ? <X className="w-3 h-3" /> : 'B'}
                  </span>
                  <span>Assumption Not Made</span>
                </button>
              </div>

              {/* Guideline bar */}
              <div className="bg-white border border-slate-150 p-3 rounded-xl flex items-center gap-2">
                <Flame className="w-3.5 h-3.5 text-indigo-500 animate-pulse flex-shrink-0" />
                <span className="text-[11px] font-sans font-medium text-slate-500">
                  <strong>Guideline:</strong> {getSubDomainGuideline(question.subDomain)}
                </span>
              </div>
            </div>

            {/* Navigation and Submission Buttons */}
            <div className="pt-4 border-t border-slate-150 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
              <button
                onClick={onSkip}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-50 rounded-xl text-xs font-medium font-mono transition-colors cursor-pointer"
              >
                Skip / Skip Proposition
              </button>

              <motion.button
                id="btn-submit-answer"
                whileHover={{ scale: selectedOption ? 1.02 : 1 }}
                whileTap={{ scale: selectedOption ? 0.98 : 1 }}
                onClick={onSubmitAnswer}
                disabled={!selectedOption}
                className={`px-6 py-3 rounded-xl font-mono font-bold text-xs tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-sm uppercase ${
                  selectedOption
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer hover:shadow-md'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Submit & Advance</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (question.savilleArtifact) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
        {/* Question Header Status */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="text-sm font-semibold text-indigo-600 font-mono">
              ITEM {question.id.toString().padStart(2, '0')} / {totalQuestions}
            </div>
            {getSubDomainBadge(question.subDomain)}
          </div>

          <button
            onClick={onToggleFlag}
            className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
              isFlagged
                ? 'bg-amber-100 border-amber-300 text-amber-800'
                : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
            title="Flag this question to review later"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-600' : ''}`} />
            {isFlagged ? 'Flagged' : 'Flag for Review'}
          </button>
        </div>

        {/* Split-pane flexible workspace container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 items-start" id="saville-split-workspace">
          {/* Frozen-view Left Pane: Scrollable Reference Assets */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-100 p-5 rounded-2xl max-h-[500px] overflow-y-auto space-y-4" id="saville-left-pane">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-2 mb-2">
              <span className="text-[10px] font-black font-mono text-slate-400 uppercase tracking-widest">
                {question.savilleArtifact.type === 'table' ? '🛡️ SAVILLE REFERENCE CHART' : '📄 SAVILLE REFERENCE PARAGRAPH'}
              </span>
            </div>
            
            <h4 className="text-sm font-bold text-slate-800 font-sans tracking-tight">
              {question.savilleArtifact.title}
            </h4>

            {question.savilleArtifact.type === 'table' && question.savilleArtifact.tableData && (
              <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-sm">
                <table className="min-w-full divide-y divide-slate-200 text-[11px]">
                  <thead className="bg-slate-50">
                    <tr>
                      {question.savilleArtifact.tableData.headers.map((header, idx) => (
                        <th key={idx} className="px-2.5 py-2 text-left font-mono font-bold text-slate-500 tracking-wider">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-100 font-mono text-slate-600">
                    {question.savilleArtifact.tableData.rows.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-2.5 py-2 font-medium whitespace-nowrap">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {question.savilleArtifact.type === 'text' && question.savilleArtifact.content && (
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-serif italic bg-white p-4 rounded-xl border border-slate-200/60 shadow-inner">
                "{question.savilleArtifact.content}"
              </p>
            )}
          </div>

          {/* Right Pane: Multi-Choice Entry Panel View */}
          <div className="lg:col-span-6 space-y-5" id="saville-right-pane">
            {/* Question Prompt */}
            <div className="space-y-2">
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-mono">
                QUESTION PROMPT
              </div>
              <p className="text-base font-sans font-semibold text-slate-800 leading-relaxed">
                {question.prompt}
              </p>
            </div>

            {/* Guideline Banner */}
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-2.5">
              <Flame className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0 animate-pulse" />
              <span className="text-[11px] font-medium text-slate-500">
                <strong>Guideline:</strong> {getSubDomainGuideline(question.subDomain)}
              </span>
            </div>

            {/* Multi-choice Radio List Block */}
            <div className="space-y-2">
              {Object.entries(question.options).map(([key, value]) => {
                const optKey = key as 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
                const isSelected = selectedOption === optKey;

                return (
                  <button
                    key={optKey}
                    id={`option-${question.id}-${optKey}`}
                    onClick={() => onSelectOption(optKey)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center gap-3 text-sm font-sans font-medium min-h-[46px] cursor-pointer ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 ring-2 ring-indigo-100'
                        : 'border-slate-100 bg-white hover:border-slate-300 text-slate-700 hover:bg-slate-50/50'
                    }`}
                  >
                    <span
                      className={`w-5.5 h-5.5 flex items-center justify-center rounded-lg text-[11px] font-mono font-bold border transition-colors ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-700'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      {optKey}
                    </span>
                    <span className="flex-1">{value}</span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Controls inside Right Pane */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
              <button
                onClick={onSkip}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                Skip / Pass Question
              </button>

              <motion.button
                id="btn-submit-answer"
                whileHover={{ scale: selectedOption ? 1.02 : 1 }}
                whileTap={{ scale: selectedOption ? 0.98 : 1 }}
                onClick={onSubmitAnswer}
                disabled={!selectedOption}
                className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold transition-all shadow-sm ${
                  selectedOption
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer hover:shadow-md'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Submit & Advance</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
      {/* Question Header Status */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="text-sm font-semibold text-indigo-600 font-mono">
            ITEM {question.id.toString().padStart(2, '0')} / {totalQuestions}
          </div>
          {getSubDomainBadge(question.subDomain)}
        </div>

        <button
          onClick={onToggleFlag}
          className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
            isFlagged
              ? 'bg-amber-100 border-amber-300 text-amber-800'
              : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50'
          }`}
          title="Flag this question to review later"
        >
          <Bookmark className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-600' : ''}`} />
          {isFlagged ? 'Flagged' : 'Flag for Review'}
        </button>
      </div>

      {/* Main Question Prompt */}
      <div className="space-y-4">
        {/* --- SHL VERBAL: TEXT PASSAGE --- */}
        {(question as any).passage && (
          <div className="space-y-2 mb-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">
              VERBAL PREMISE PASSAGE
            </div>
            <div className="bg-indigo-50/30 border border-indigo-100/80 p-5 rounded-xl shadow-inner text-sm md:text-base text-slate-700 leading-relaxed italic font-serif">
              "{(question as any).passage}"
            </div>
          </div>
        )}

        {/* --- SHL NUMERICAL: DATA TABLE --- */}
        {(question as any).tableData && (
          <div className="space-y-3 mb-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">
              {(question as any).tableData.title || "Reference Table"}
            </div>
            <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-sm bg-white max-w-full">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    {(question as any).tableData.headers.map((header: string, idx: number) => (
                      <th key={idx} className="px-4 py-2.5 text-left text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-100">
                  {(question as any).tableData.rows.map((row: any[], rIdx: number) => (
                    <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}>
                      {row.map((cell: any, cIdx: number) => (
                        <td key={cIdx} className="px-4 py-2 text-xs font-sans text-slate-600 font-medium">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- SHL INDUCTIVE: FLOWCHART DIAGRAM --- */}
        {(question as any).flowchartNodes && (
          <div className="space-y-3 mb-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono text-center">
              Logical Flowchart Diagram
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 max-w-md mx-auto shadow-inner">
              <div className="flex flex-col items-center gap-3">
                {(question as any).flowchartNodes.map((node: any, idx: number) => {
                  const isLast = idx === (question as any).flowchartNodes.length - 1;
                  const conn = (question as any).flowchartConnections?.find((c: any) => c.from === node.id);
                  
                  let shapeClasses = "px-4 py-2 text-xs font-mono font-bold border-2 text-center shadow-sm w-full max-w-[280px] transition-all ";
                  if (node.type === 'input') {
                    shapeClasses += "bg-sky-50 border-sky-300 text-sky-800 rounded-full";
                  } else if (node.type === 'operator') {
                    shapeClasses += "bg-indigo-50 border-indigo-300 text-indigo-800 rounded-xl";
                  } else if (node.type === 'decision') {
                    shapeClasses += "bg-amber-50 border-amber-300 text-amber-800 rounded-lg border-dashed";
                  } else {
                    shapeClasses += "bg-emerald-50 border-emerald-300 text-emerald-800 rounded-full";
                  }
                  
                  return (
                    <React.Fragment key={node.id}>
                      <div className={shapeClasses}>
                        <span className="text-[8px] text-slate-400 uppercase block font-mono font-bold tracking-wider">{node.type}</span>
                        {node.label}
                      </div>
                      {!isLast && (
                        <div className="flex flex-col items-center">
                          <div className="w-0.5 h-5 bg-slate-300 relative">
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 border-[4px] border-transparent border-t-slate-300" />
                          </div>
                          {conn?.label && (
                            <span className="text-[8px] font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-500 mt-1">
                              {conn.label}
                            </span>
                          )}
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {question.prompt && (
          <>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">
              QUESTION PROMPT
            </div>
            <p className="text-lg md:text-xl font-sans font-semibold text-slate-800 leading-relaxed">
              {question.prompt}
            </p>
          </>
        )}

        {/* --- RAVEN'S MATRICES: 3x3 PUZZLE CANVAS --- */}
        {question.ravenMatrix && (
          <div className="space-y-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono text-center">
              3x3 Geometric Matrix Canvas
            </div>
            <div className="grid grid-cols-3 gap-2.5 max-w-sm mx-auto bg-slate-100 p-3.5 rounded-2xl border border-slate-200 shadow-sm">
              {question.ravenMatrix.map((item, index) => (
                <div key={index} className="aspect-square bg-white rounded-xl border border-slate-200/80 p-1.5 flex items-center justify-center relative shadow-sm overflow-hidden">
                  {item.shape === 'missing' ? (
                    <div className="w-full h-full flex items-center justify-center border-2 border-dashed border-violet-300 rounded-lg bg-violet-50/30">
                      <span className="text-sm font-black font-mono text-violet-500 animate-pulse">?</span>
                    </div>
                  ) : (
                    <RavenGraphicRenderer graphic={item} size={90} />
                  )}
                  <span className="absolute bottom-1 right-1 text-[8px] font-mono text-slate-300">{(index + 1)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- CFIT: NON-VERBAL SHAPES LAYER --- */}
        {question.cfitFormat === 'series' && (
          <div className="space-y-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono text-center">
              Vector Progression Series
            </div>
            <div className="flex justify-center items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 max-w-lg mx-auto">
              {question.cfitItems?.map((item, index) => (
                <div key={index} className="w-16 h-16 bg-white rounded-xl border border-slate-200/80 p-1 flex items-center justify-center relative shadow-sm shrink-0">
                  <RavenGraphicRenderer graphic={item} size={50} />
                  <span className="absolute bottom-0.5 right-1 text-[7px] font-mono font-bold text-slate-300">#{index+1}</span>
                </div>
              ))}
              <div className="w-16 h-16 flex items-center justify-center border-2 border-dashed border-slate-300 rounded-xl bg-slate-100/50 shrink-0">
                <span className="text-xs font-mono font-bold text-slate-400">?</span>
              </div>
            </div>
          </div>
        )}

        {/* CFIT Matrix layout */}
        {question.cfitFormat === 'matrix' && (
          <div className="space-y-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono text-center">
              2x2 Composition Matrix
            </div>
            <div className="grid grid-cols-2 gap-3.5 max-w-xs mx-auto bg-slate-100 p-4 rounded-2xl border border-slate-200 shadow-sm">
              {question.cfitItems?.map((item, index) => (
                <div key={index} className="aspect-square bg-white rounded-xl border border-slate-200/80 p-2 flex items-center justify-center relative shadow-sm">
                  {item.shape === 'missing' ? (
                    <div className="w-full h-full flex items-center justify-center border-2 border-dashed border-emerald-300 rounded-lg bg-emerald-50/30">
                      <span className="text-xs font-black font-mono text-emerald-500 animate-pulse">?</span>
                    </div>
                  ) : (
                    <RavenGraphicRenderer graphic={item} size={80} />
                  )}
                  <span className="absolute bottom-1 right-1 text-[8px] font-mono text-slate-300">{(index + 1)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CFIT Topological master diagram layout */}
        {question.cfitFormat === 'topological' && (
          <div className="space-y-4">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono text-center">
              Geometric Topological Diagram
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 max-w-xs mx-auto flex flex-col items-center gap-2 shadow-inner">
              <div className="w-36 h-36 bg-white rounded-xl border border-slate-200/80 p-2 flex items-center justify-center relative shadow-sm">
                {question.cfitItems && <RavenGraphicRenderer graphic={question.cfitItems[0]} size={120} />}
              </div>
              <span className="text-[9px] font-semibold font-mono text-slate-400 tracking-wider">OBSERVE INTERSECTION BOUNDARY</span>
            </div>
          </div>
        )}

        {/* Spatial grid renderer */}
        {question.spatialPattern && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-xs mx-auto flex flex-col items-center gap-3 shadow-inner">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Spatial Grid Matrix</span>
            <div className="grid grid-cols-3 gap-1.5 bg-slate-200 p-2.5 rounded-xl border border-slate-300">
              {question.spatialPattern.map((row, rIdx) => 
                row.map((cell, cIdx) => (
                  <div
                    key={`${rIdx}-${cIdx}`}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                      cell === '█'
                        ? 'bg-indigo-600 text-white shadow-md border border-indigo-700'
                        : 'bg-slate-100 text-slate-300 border border-slate-200'
                    }`}
                  >
                    {cell === '█' ? (
                      <div className="w-4 h-4 bg-white/20 rounded-sm" />
                    ) : null}
                  </div>
                ))
              )}
            </div>
            <span className="text-[10px] text-slate-400 font-mono">3x3 Unit Coordinates</span>
          </div>
        )}
      </div>

      {/* Warning/Guideline banner */}
      <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center gap-2.5">
        <Flame className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0 animate-pulse" />
        <span className="text-[11px] font-medium text-slate-500">
          <strong>Guideline:</strong> {getSubDomainGuideline(question.subDomain)}
        </span>
      </div>

      {/* --- MULTIPLE-CHOICE OPTIONS GRID --- */}
      <div className="space-y-3">
        {/* Visual Choices for Raven Matrix */}
        {question.ravenMatrix && question.ravenOptions && (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 pt-2">
            {Object.entries(question.ravenOptions).map(([key, item]) => {
              const optKey = key as 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
              const isSelected = selectedOption === optKey;
              return (
                <button
                  key={optKey}
                  id={`option-${question.id}-${optKey}`}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = Math.round(e.clientX - rect.left);
                    const y = Math.round(e.clientY - rect.top);
                    onSelectOption(optKey, { x, y });
                  }}
                  className={`aspect-square p-2 bg-white rounded-xl border-2 flex flex-col items-center justify-between relative shadow-sm cursor-pointer transition-all ${
                    isSelected 
                      ? 'border-violet-600 bg-violet-50/70 text-violet-900 ring-2 ring-violet-100 scale-[1.03]' 
                      : 'border-slate-150 hover:border-slate-350 hover:bg-slate-50/50'
                  }`}
                >
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${isSelected ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {optKey}
                  </span>
                  <div className="flex-1 flex items-center justify-center overflow-hidden">
                    <RavenGraphicRenderer graphic={item} size={65} />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Visual Choices for CFIT formats (series, matrix, topological) */}
        {question.cfitFormat && question.cfitFormat !== 'classification' && question.cfitOptions && (
          <div className="grid grid-cols-5 gap-3 pt-2">
            {Object.entries(question.cfitOptions).map(([key, item]) => {
              const optKey = key as 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
              const isSelected = selectedOption === optKey;
              return (
                <button
                  key={optKey}
                  id={`option-${question.id}-${optKey}`}
                  onClick={(e) => {
                    // SILENT TELEMETRY CLICK RECORDER
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = Math.round(e.clientX - rect.left);
                    const y = Math.round(e.clientY - rect.top);
                    onSelectOption(optKey, { x, y });
                  }}
                  className={`aspect-square p-2 bg-white rounded-xl border-2 flex flex-col items-center justify-between relative shadow-sm cursor-pointer transition-all ${
                    isSelected 
                      ? 'border-emerald-600 bg-emerald-50/70 text-emerald-900 ring-2 ring-emerald-100 scale-[1.03]' 
                      : 'border-slate-150 hover:border-slate-350 hover:bg-slate-50/50'
                  }`}
                >
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {optKey}
                  </span>
                  <div className="flex-1 flex items-center justify-center overflow-hidden">
                    <RavenGraphicRenderer graphic={item} size={50} />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Visual Choices for CFIT Classification (Odd Shape picker) */}
        {question.cfitFormat === 'classification' && question.cfitItems && (
          <div className="grid grid-cols-5 gap-3 pt-2">
            {question.cfitItems.map((item, index) => {
              const optKey = String.fromCharCode(65 + index) as 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
              const isSelected = selectedOption === optKey;
              return (
                <button
                  key={optKey}
                  id={`option-${question.id}-${optKey}`}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = Math.round(e.clientX - rect.left);
                    const y = Math.round(e.clientY - rect.top);
                    onSelectOption(optKey, { x, y });
                  }}
                  className={`aspect-square p-2.5 bg-white rounded-xl border-2 flex flex-col items-center justify-between relative shadow-sm cursor-pointer transition-all ${
                    isSelected 
                      ? 'border-emerald-600 bg-emerald-50/70 text-emerald-900 ring-2 ring-emerald-100 scale-[1.03]' 
                      : 'border-slate-150 hover:border-slate-350 hover:bg-slate-50/50'
                  }`}
                >
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {optKey}
                  </span>
                  <div className="flex-1 flex items-center justify-center overflow-hidden">
                    <RavenGraphicRenderer graphic={item} size={55} />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Standard Text Choices for non-visual/PICA/Wonderlic/CCAT questions */}
        {!isVisualQuestion && Object.entries(question.options).map(([key, value]) => {
          const optKey = key as 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
          const isSelected = selectedOption === optKey;

          return (
            <button
              key={optKey}
              id={`option-${question.id}-${optKey}`}
              onClick={() => onSelectOption(optKey)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 text-sm font-sans font-medium min-h-[50px] cursor-pointer ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 ring-2 ring-indigo-100'
                  : 'border-slate-100 bg-white hover:border-slate-300 text-slate-700 hover:bg-slate-50/50'
              }`}
            >
              {/* Option Selector Circle */}
              <span
                className={`w-6 h-6 flex items-center justify-center rounded-lg text-xs font-mono font-bold border transition-colors ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-700'
                    : 'bg-slate-100 text-slate-500 border-slate-200'
                }`}
              >
                {optKey}
              </span>
              <span className="flex-1">{value}</span>
            </button>
          );
        })}
      </div>

      {/* Control Navigation Drawer */}
      <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <button
          onClick={onSkip}
          className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl text-sm font-medium transition-colors cursor-pointer"
        >
          Skip / Pass Question
        </button>

        <motion.button
          id="btn-submit-answer"
          whileHover={{ scale: selectedOption ? 1.02 : 1 }}
          whileTap={{ scale: selectedOption ? 0.98 : 1 }}
          onClick={onSubmitAnswer}
          disabled={!selectedOption}
          className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all shadow-sm ${
            selectedOption
              ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer hover:shadow-md'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>Submit & Advance</span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
}
