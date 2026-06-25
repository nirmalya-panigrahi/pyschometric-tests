import { Question } from '../types';

export const CFIT_QUESTIONS: Question[] = [
  // === SUBTEST 1: SERIES COMPLETION (4 ITEMS) ===
  {
    id: 1,
    subDomain: 'cfit_series',
    prompt: "", // Strictly non-verbal
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'D',
    explanation: "Series Pattern: A single circle grows in count from 1 to 4. The 5th item in the series must have 5 circles.",
    cfitFormat: 'series',
    cfitItems: [
      { shape: 'circle', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'circle', color: 'indigo', rotation: 0, count: 2, fill: 'outline' },
      { shape: 'circle', color: 'indigo', rotation: 0, count: 3, fill: 'outline' },
      { shape: 'circle', color: 'indigo', rotation: 0, count: 4, fill: 'outline' }
    ],
    cfitOptions: {
      A: { shape: 'circle', color: 'indigo', rotation: 0, count: 2, fill: 'solid' },
      B: { shape: 'square', color: 'indigo', rotation: 0, count: 4, fill: 'outline' },
      C: { shape: 'circle', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'circle', color: 'indigo', rotation: 0, count: 5, fill: 'outline' }, // Correct
      E: { shape: 'triangle', color: 'indigo', rotation: 0, count: 5, fill: 'outline' }
    }
  },
  {
    id: 2,
    subDomain: 'cfit_series',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'A',
    explanation: "Series Pattern: The bar rotates clockwise in 45-degree increments (0° -> 45° -> 90° -> 135°). The next item must be rotated 180°.",
    cfitFormat: 'series',
    cfitItems: [
      { shape: 'bar_v', color: 'violet', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'bar_v', color: 'violet', rotation: 45, count: 1, fill: 'solid' },
      { shape: 'bar_v', color: 'violet', rotation: 90, count: 1, fill: 'solid' },
      { shape: 'bar_v', color: 'violet', rotation: 135, count: 1, fill: 'solid' }
    ],
    cfitOptions: {
      A: { shape: 'bar_v', color: 'violet', rotation: 180, count: 1, fill: 'solid' }, // Correct (180 deg)
      B: { shape: 'bar_h', color: 'violet', rotation: 90, count: 1, fill: 'solid' },
      // other options
      C: { shape: 'cross', color: 'violet', rotation: 0, count: 1, fill: 'solid' },
      D: { shape: 'bar_v', color: 'violet', rotation: 45, count: 1, fill: 'solid' },
      E: { shape: 'plus', color: 'violet', rotation: 135, count: 1, fill: 'solid' }
    }
  },
  {
    id: 3,
    subDomain: 'cfit_series',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'C',
    explanation: "Series Pattern: Shape alternates Square -> Circle -> Square -> Circle. The 5th shape must be a Square, and its fill is transitioning from Outline -> Solid -> Striped -> Dots -> Invert.",
    cfitFormat: 'series',
    cfitItems: [
      { shape: 'square', color: 'rose', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'square', color: 'rose', rotation: 0, count: 1, fill: 'striped' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'dots' }
    ],
    cfitOptions: {
      A: { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'invert' },
      B: { shape: 'square', color: 'rose', rotation: 0, count: 1, fill: 'solid' },
      C: { shape: 'square', color: 'rose', rotation: 0, count: 1, fill: 'invert' }, // Correct (Square Invert)
      D: { shape: 'triangle', color: 'rose', rotation: 0, count: 1, fill: 'outline' },
      E: { shape: 'circle', color: 'rose', rotation: 0, count: 2, fill: 'outline' }
    }
  },
  {
    id: 4,
    subDomain: 'cfit_series',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'E',
    explanation: "Series Pattern: The number of dots decreases from 5 to 2. The 5th item must contain exactly 1 dot.",
    cfitFormat: 'series',
    cfitItems: [
      { shape: 'circle', color: 'emerald', rotation: 0, count: 5, fill: 'solid' },
      { shape: 'circle', color: 'emerald', rotation: 0, count: 4, fill: 'solid' },
      { shape: 'circle', color: 'emerald', rotation: 0, count: 3, fill: 'solid' },
      { shape: 'circle', color: 'emerald', rotation: 0, count: 2, fill: 'solid' }
    ],
    cfitOptions: {
      A: { shape: 'circle', color: 'emerald', rotation: 0, count: 3, fill: 'solid' },
      B: { shape: 'square', color: 'emerald', rotation: 0, count: 2, fill: 'solid' },
      C: { shape: 'circle', color: 'emerald', rotation: 0, count: 0, fill: 'outline' },
      D: { shape: 'plus', color: 'emerald', rotation: 0, count: 1, fill: 'outline' },
      E: { shape: 'circle', color: 'emerald', rotation: 0, count: 1, fill: 'solid' } // Correct
    }
  },

  // === SUBTEST 2: CLASSIFICATION / SPOT ODD ONE (4 ITEMS) ===
  {
    id: 5,
    subDomain: 'cfit_classification',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'E',
    explanation: "Classification: All options are Outline shapes, except Option E which is a Solid shape.",
    cfitFormat: 'classification',
    cfitItems: [
      { shape: 'circle', color: 'sky', rotation: 0, count: 1, fill: 'outline' }, // A
      { shape: 'square', color: 'sky', rotation: 0, count: 1, fill: 'outline' }, // B
      { shape: 'triangle', color: 'sky', rotation: 0, count: 1, fill: 'outline' }, // C
      { shape: 'diamond', color: 'sky', rotation: 0, count: 1, fill: 'outline' }, // D
      { shape: 'circle', color: 'sky', rotation: 0, count: 1, fill: 'solid' }  // E (Odd One)
    ],
    cfitOptions: {
      A: { shape: 'circle', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'square', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      C: { shape: 'triangle', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'diamond', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      E: { shape: 'circle', color: 'sky', rotation: 0, count: 1, fill: 'solid' }
    }
  },
  {
    id: 6,
    subDomain: 'cfit_classification',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'C',
    explanation: "Classification: All items are vertical bars, except Option C which is a horizontal bar.",
    cfitFormat: 'classification',
    cfitItems: [
      { shape: 'bar_v', color: 'amber', rotation: 0, count: 1, fill: 'solid' }, // A
      { shape: 'bar_v', color: 'amber', rotation: 0, count: 2, fill: 'solid' }, // B
      { shape: 'bar_h', color: 'amber', rotation: 0, count: 1, fill: 'solid' }, // C (Odd One)
      { shape: 'bar_v', color: 'amber', rotation: 0, count: 3, fill: 'solid' }, // D
      { shape: 'bar_v', color: 'amber', rotation: 0, count: 4, fill: 'solid' }  // E
    ],
    cfitOptions: {
      A: { shape: 'bar_v', color: 'amber', rotation: 0, count: 1, fill: 'solid' },
      B: { shape: 'bar_v', color: 'amber', rotation: 0, count: 2, fill: 'solid' },
      C: { shape: 'bar_h', color: 'amber', rotation: 0, count: 1, fill: 'solid' },
      D: { shape: 'bar_v', color: 'amber', rotation: 0, count: 3, fill: 'solid' },
      E: { shape: 'bar_v', color: 'amber', rotation: 0, count: 4, fill: 'solid' }
    }
  },
  {
    id: 7,
    subDomain: 'cfit_classification',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'B',
    explanation: "Classification: All items have an odd shape count (1, 3, 5), except Option B which has an even shape count (2).",
    cfitFormat: 'classification',
    cfitItems: [
      { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'outline' }, // A
      { shape: 'circle', color: 'rose', rotation: 0, count: 2, fill: 'outline' }, // B (Odd One)
      { shape: 'circle', color: 'rose', rotation: 0, count: 3, fill: 'outline' }, // C
      { shape: 'circle', color: 'rose', rotation: 0, count: 5, fill: 'outline' }, // D
      { shape: 'triangle', color: 'rose', rotation: 0, count: 3, fill: 'outline' } // E
    ],
    cfitOptions: {
      A: { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'circle', color: 'rose', rotation: 0, count: 2, fill: 'outline' },
      C: { shape: 'circle', color: 'rose', rotation: 0, count: 3, fill: 'outline' },
      D: { shape: 'circle', color: 'rose', rotation: 0, count: 5, fill: 'outline' },
      E: { shape: 'triangle', color: 'rose', rotation: 0, count: 3, fill: 'outline' }
    }
  },
  {
    id: 8,
    subDomain: 'cfit_classification',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'D',
    explanation: "Classification: All items are oriented at 0° or 90° angles (vertical/horizontal symmetry), except Option D which is rotated at 45°.",
    cfitFormat: 'classification',
    cfitItems: [
      { shape: 'square', color: 'indigo', rotation: 0, count: 1, fill: 'outline' }, // A
      { shape: 'square', color: 'indigo', rotation: 90, count: 1, fill: 'outline' }, // B
      { shape: 'square', color: 'indigo', rotation: 180, count: 1, fill: 'outline' }, // C
      { shape: 'square', color: 'indigo', rotation: 45, count: 1, fill: 'outline' }, // D (Odd One)
      { shape: 'square', color: 'indigo', rotation: 270, count: 1, fill: 'outline' }  // E
    ],
    cfitOptions: {
      A: { shape: 'square', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'square', color: 'indigo', rotation: 90, count: 1, fill: 'outline' },
      C: { shape: 'square', color: 'indigo', rotation: 180, count: 1, fill: 'outline' },
      D: { shape: 'square', color: 'indigo', rotation: 45, count: 1, fill: 'outline' },
      E: { shape: 'square', color: 'indigo', rotation: 270, count: 1, fill: 'outline' }
    }
  },

  // === SUBTEST 3: MATRIX COMPLETION (2x2 GRID - 4 ITEMS) ===
  {
    id: 9,
    subDomain: 'cfit_matrix',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'A',
    explanation: "Matrix Pattern: 2x2. Row 1 has Circle -> Square. Row 2 has Triangle -> (Hexagon). So the shape changes to Hexagon.",
    cfitFormat: 'matrix',
    cfitItems: [
      { shape: 'circle', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'missing' }
    ],
    cfitOptions: {
      A: { shape: 'hexagon', color: 'violet', rotation: 0, count: 1, fill: 'outline' }, // Correct
      B: { shape: 'circle', color: 'violet', rotation: 0, count: 2, fill: 'solid' },
      C: { shape: 'triangle', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'star', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      E: { shape: 'cross', color: 'violet', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 10,
    subDomain: 'cfit_matrix',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'C',
    explanation: "Matrix Pattern: Row 1 transforms Outline -> Solid. Row 2 must transform Outline Rose Star -> Solid Rose Star.",
    cfitFormat: 'matrix',
    cfitItems: [
      { shape: 'square', color: 'rose', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'rose', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'star', color: 'rose', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'missing' }
    ],
    cfitOptions: {
      A: { shape: 'star', color: 'rose', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'solid' },
      C: { shape: 'star', color: 'rose', rotation: 0, count: 1, fill: 'solid' }, // Correct
      D: { shape: 'diamond', color: 'rose', rotation: 0, count: 1, fill: 'striped' },
      E: { shape: 'cross', color: 'rose', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 11,
    subDomain: 'cfit_matrix',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'E',
    explanation: "Matrix Pattern: 2x2. Shape increases in count. Row 1 has 1 diamond -> 3 diamonds. Row 2 has 2 crosses -> 4 crosses.",
    cfitFormat: 'matrix',
    cfitItems: [
      { shape: 'diamond', color: 'emerald', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'diamond', color: 'emerald', rotation: 0, count: 3, fill: 'outline' },
      { shape: 'cross', color: 'emerald', rotation: 0, count: 2, fill: 'outline' },
      { shape: 'missing' }
    ],
    cfitOptions: {
      A: { shape: 'cross', color: 'emerald', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'circle', color: 'emerald', rotation: 0, count: 4, fill: 'solid' },
      C: { shape: 'square', color: 'emerald', rotation: 0, count: 3, fill: 'outline' },
      D: { shape: 'cross', color: 'emerald', rotation: 0, count: 3, fill: 'outline' },
      E: { shape: 'cross', color: 'emerald', rotation: 0, count: 4, fill: 'outline' } // Correct
    }
  },
  {
    id: 12,
    subDomain: 'cfit_matrix',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'B',
    explanation: "Matrix Pattern: Row 1 is rotated by 90°. Row 2 must rotate the triangle by 90°.",
    cfitFormat: 'matrix',
    cfitItems: [
      { shape: 'bar_v', color: 'sky', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'bar_v', color: 'sky', rotation: 90, count: 1, fill: 'solid' },
      { shape: 'triangle', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'missing' }
    ],
    cfitOptions: {
      A: { shape: 'triangle', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'triangle', color: 'sky', rotation: 90, count: 1, fill: 'outline' }, // Correct
      C: { shape: 'triangle', color: 'sky', rotation: 180, count: 1, fill: 'outline' },
      D: { shape: 'square', color: 'sky', rotation: 90, count: 1, fill: 'outline' },
      E: { shape: 'circle', color: 'sky', rotation: 0, count: 1, fill: 'outline' }
    }
  },

  // === SUBTEST 4: TOPOLOGICAL DOT-PLACEMENT RULES (4 ITEMS) ===
  {
    id: 13,
    subDomain: 'cfit_topological',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'A',
    explanation: "Topological Dot Rule: The dot is located INSIDE the Circle but OUTSIDE the Square. Option A allows a dot to be placed inside the circle but outside the square because they do not fully overlap. In other words, there is an exclusive region.",
    cfitFormat: 'topological',
    cfitItems: [
      // Master shape: Circle and Square overlapping with a dot inside circle but outside square
      { shape: 'nested_squares', color: 'slate', rotation: 0, count: 1, fill: 'outline', dotCoords: [{ x: 30, y: 50 }] }
    ],
    cfitOptions: {
      A: { shape: 'nested_squares', color: 'slate', rotation: 0, count: 1, fill: 'outline', dotCoords: [] }, // Option A (Correct: Circle & Square overlap, leaving exclusive circle space)
      B: { shape: 'dot_in_circle', color: 'slate', rotation: 0, count: 1, fill: 'solid' },
      C: { shape: 'square', color: 'slate', rotation: 0, count: 1, fill: 'solid' },
      D: { shape: 'circle', color: 'slate', rotation: 0, count: 1, fill: 'outline' },
      E: { shape: 'cross', color: 'slate', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 14,
    subDomain: 'cfit_topological',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'C',
    explanation: "Topological Dot Rule: The dot is inside BOTH the circle and the square (intersection). Option C allows a dot to be placed inside both shapes because they overlap.",
    cfitFormat: 'topological',
    cfitItems: [
      // Master shape: Overlapping square & circle with dot in the intersection
      { shape: 'dot_in_circle', color: 'slate', rotation: 0, count: 1, fill: 'outline', dotCoords: [{ x: 50, y: 50 }] }
    ],
    cfitOptions: {
      A: { shape: 'circle', color: 'slate', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'square', color: 'slate', rotation: 0, count: 1, fill: 'outline' },
      C: { shape: 'nested_squares', color: 'slate', rotation: 0, count: 1, fill: 'outline' }, // Correct (allows intersection dot)
      D: { shape: 'cross', color: 'slate', rotation: 0, count: 1, fill: 'outline' },
      E: { shape: 'ring', color: 'slate', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 15,
    subDomain: 'cfit_topological',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'D',
    explanation: "Topological Dot Rule: Dot is inside the Ring but outside the outer circle. Option D represents the ring which has distinct nested layers, allowing separate dot placement.",
    cfitFormat: 'topological',
    cfitItems: [
      { shape: 'ring', color: 'slate', rotation: 0, count: 1, fill: 'outline', dotCoords: [{ x: 50, y: 30 }] }
    ],
    cfitOptions: {
      A: { shape: 'circle', color: 'slate', rotation: 0, count: 1, fill: 'solid' },
      B: { shape: 'square', color: 'slate', rotation: 0, count: 1, fill: 'outline' },
      C: { shape: 'cross', color: 'slate', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'ring', color: 'slate', rotation: 0, count: 1, fill: 'outline' }, // Correct
      E: { shape: 'triangle', color: 'slate', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 16,
    subDomain: 'cfit_topological',
    prompt: "",
    options: {
      A: "Option A",
      B: "Option B",
      C: "Option C",
      D: "Option D",
      E: "Option E"
    },
    correctAnswer: 'B',
    explanation: "Topological Dot Rule: Dot is inside the circle but outside the inner dots. Option B allows a dot inside the circle, outside other elements.",
    cfitFormat: 'topological',
    cfitItems: [
      { shape: 'dot_in_circle', color: 'slate', rotation: 0, count: 1, fill: 'outline', dotCoords: [{ x: 35, y: 35 }] }
    ],
    cfitOptions: {
      A: { shape: 'square', color: 'slate', rotation: 0, count: 1, fill: 'solid' },
      B: { shape: 'dot_in_circle', color: 'slate', rotation: 0, count: 1, fill: 'outline' }, // Correct
      C: { shape: 'cross', color: 'slate', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'dots', color: 'slate', rotation: 0, count: 1, fill: 'solid' },
      E: { shape: 'bar_h', color: 'slate', rotation: 0, count: 1, fill: 'solid' }
    }
  }
];
