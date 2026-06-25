export type SubDomain = 
  | 'math' 
  | 'vocabulary' 
  | 'logic' 
  | 'math_logic_ccat' 
  | 'verbal_ccat' 
  | 'spatial_ccat' 
  | 'abstract_ravens'
  | 'cfit_series'
  | 'cfit_classification'
  | 'cfit_matrix'
  | 'cfit_topological'
  | 'pica_abstract'
  | 'pica_verbal'
  | 'pica_math'
  | 'arctic_shores'
  | 'shl_verbal'
  | 'shl_numerical'
  | 'shl_inductive'
  | 'saville_verbal'
  | 'saville_numerical'
  | 'dat_mechanical'
  | 'dat_clerical'
  | 'dat_spatial'
  | 'talent_q_numerical'
  | 'watson_glaser_inference'
  | 'watson_glaser_assumption'
  | 'watson_glaser_deduction'
  | 'watson_glaser_interpretation'
  | 'birkman_anomaly'
  | 'sjt_disputes'
  | 'sjt_budget'
      | 'sjt_ethics'
      | 'bva_values'
      | 'svq_values';
    
    export type TestId = 'wonderlic' | 'ccat' | 'ravens' | 'cfit' | 'pica' | 'arctic' | 'shl' | 'saville' | 'dat' | 'talent_q' | 'watson_glaser' | 'birkman' | 'sjt' | 'bva' | 'svq';

export interface SjtMessage {
  sender: string;
  avatarColor: string; // Tailwind color class like bg-indigo-500
  role: string;
  text: string;
  timestamp: string;
}

export interface RavenGraphic {
  shape: 'circle' | 'square' | 'triangle' | 'diamond' | 'cross' | 'plus' | 'dots' | 'grid' | 'arc' | 'star' | 'bar_h' | 'bar_v' | 'empty' | 'missing' | 'hexagon' | 'pentagon' | 'ring' | 'dot_in_circle' | 'nested_squares';
  color?: string; // e.g. 'indigo' | 'rose' | 'amber' | 'emerald' | 'slate' | 'violet' | 'sky'
  rotation?: number; // 0, 45, 90, 135, 180, 270
  count?: number; // 1, 2, 3, 4, 5
  fill?: 'solid' | 'outline' | 'striped' | 'dots' | 'invert' | 'half';
  dotCoords?: { x: number; y: number }[]; // For topological dot rules
}

export interface Question {
  id: number;
  prompt: string;
  subDomain: SubDomain;
  options: {
    A: string;
    B: string;
    C?: string;
    D?: string;
    E?: string;
    F?: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  explanation: string;
  // Spatial visual representation for CCAT
  spatialPattern?: string[][]; 
  // For Raven's matrices (3x3 = 9 graphic elements)
  ravenMatrix?: RavenGraphic[]; 
  ravenOptions?: {
    A: RavenGraphic;
    B: RavenGraphic;
    C: RavenGraphic;
    D: RavenGraphic;
    E: RavenGraphic;
    F: RavenGraphic;
  };
  // For Cattell Culture Fair (CFIT) Non-Verbal formats
  cfitFormat?: 'series' | 'classification' | 'matrix' | 'topological';
  cfitItems?: RavenGraphic[]; // Sequence items or 5 classification boxes
  cfitOptions?: {
    A: RavenGraphic;
    B: RavenGraphic;
    C: RavenGraphic;
    D: RavenGraphic;
    E: RavenGraphic;
    F?: RavenGraphic;
  };
  // For Saville Swift SeriesAbilities (Shared artifact across questions)
  savilleArtifact?: {
    type: 'text' | 'table';
    title: string;
    content?: string;
    tableData?: {
      headers: string[];
      rows: string[][];
    };
  };
  // For Differential Aptitude (DAT) Abilities
  datArtifact?: {
    type: 'mechanical' | 'clerical' | 'spatial';
    mechanical?: {
      pulleys?: { id: string; size: 'small' | 'medium' | 'large'; connection: 'belt_straight' | 'belt_crossed' | 'shaft' | 'gear'; rotation?: 'CW' | 'CCW' }[];
      gears?: { id: string; teeth: number; dir?: 'CW' | 'CCW' }[];
      driverId: string;
      driverDir: 'CW' | 'CCW';
    };
    clerical?: {
      target: string;
      options: string[];
    };
    spatial?: {
      // 2D grid flat folding pattern
      // 'S' = shaded, 'W' = white/blank, 'D' = dot, 'C' = cross, ' ' = empty
      flatPattern: string[][];
      // Options with 3D faces visible
      faceOptions: {
        A: string[]; // 3 faces visible (top, front, right)
        B: string[];
        C: string[];
        D: string[];
      };
    };
  };
  // For Korn Ferry Talent Q Abilities
  talentQArtifact?: {
    title: string;
    subtitle?: string;
    headers: {
      key: string;
      label: string;
      parent?: string; // For nesting multi-variable columns
    }[];
    rows: Record<string, string | number>[];
    difficulty: 'low' | 'mid' | 'high';
  };
  sjtThread?: SjtMessage[];
}

export type UserAnswers = Record<string | number, any>;
export type QuestionFlags = Record<number, boolean>;
export type QuestionVisited = Record<number, boolean>;

export interface TelemetryEvent {
  id: string;
  timestamp: number;
  type: 'misclick' | 'rightclick' | 'copy_attempt' | 'focus_lost' | 'answer_select' | 'flag_toggle' | 'calculator_attempt';
  x?: number;
  y?: number;
  target?: string;
  details?: string;
}

export type TestPhase = 'hero' | 'welcome' | 'active' | 'diagnostic';

export interface MetricBreakdown {
  accuracy: number;
  total: number;
  correct: number;
  totalTime: number;
  avgTime: number;
}

