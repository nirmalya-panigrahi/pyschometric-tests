import { Question } from '../types';

export const RAVENS_QUESTIONS: Question[] = [
  {
    id: 1,
    subDomain: 'abstract_ravens',
    prompt: "Identify the missing block (bottom-right) to complete the 3x3 geometric pattern.",
    options: {
      A: "Triangle rotated 180°",
      B: "Triangle rotated 270°",
      C: "Triangle rotated 90°",
      D: "Circle rotated 0°",
      E: "Square outline",
      F: "Triangle rotated 0°"
    },
    correctAnswer: 'B',
    explanation: "Rotation Rule: The single triangle rotates 90° clockwise in each step across the row. Row 3 begins at 180°, progresses to 225°, and must conclude with 270° (pointing left).",
    ravenMatrix: [
      { shape: 'triangle', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'indigo', rotation: 45, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'indigo', rotation: 90, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'indigo', rotation: 90, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'indigo', rotation: 135, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'indigo', rotation: 180, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'indigo', rotation: 180, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'indigo', rotation: 225, count: 1, fill: 'outline' },
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'triangle', color: 'indigo', rotation: 180, count: 1, fill: 'outline' },
      B: { shape: 'triangle', color: 'indigo', rotation: 270, count: 1, fill: 'outline' },
      C: { shape: 'triangle', color: 'indigo', rotation: 90, count: 1, fill: 'outline' },
      D: { shape: 'circle', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      E: { shape: 'square', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      F: { shape: 'triangle', color: 'indigo', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 2,
    subDomain: 'abstract_ravens',
    prompt: "Analyze the sequence of circles and determine the shape of the 9th block.",
    options: {
      A: "3 circles",
      B: "4 circles",
      C: "5 circles",
      D: "1 circle",
      E: "2 circles",
      F: "6 circles"
    },
    correctAnswer: 'C',
    explanation: "Count Progression Rule: The count of circles increases by 1 across rows and columns. Row 3 has 3 circles, then 4 circles, and must conclude with 5 circles.",
    ravenMatrix: [
      { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 2, fill: 'solid' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 3, fill: 'solid' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 2, fill: 'solid' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 3, fill: 'solid' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 4, fill: 'solid' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 3, fill: 'solid' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 4, fill: 'solid' },
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'circle', color: 'rose', rotation: 0, count: 3, fill: 'solid' },
      B: { shape: 'circle', color: 'rose', rotation: 0, count: 4, fill: 'solid' },
      C: { shape: 'circle', color: 'rose', rotation: 0, count: 5, fill: 'solid' },
      D: { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'solid' },
      E: { shape: 'circle', color: 'rose', rotation: 0, count: 2, fill: 'solid' },
      F: { shape: 'circle', color: 'rose', rotation: 0, count: 6, fill: 'solid' }
    }
  },
  {
    id: 3,
    subDomain: 'abstract_ravens',
    prompt: "Solve the spatial addition matrix. Select the option that logically fills the bottom-right space.",
    options: {
      A: "Single Ring",
      B: "Nested Squares",
      // We will make C the correct one
      C: "Ring with Dot inside",
      D: "Solid Circle",
      E: "Empty Square",
      F: "Cross shape"
    },
    correctAnswer: 'C',
    explanation: "Spatial Superposition Rule: Element A + Element B = Element C. In Row 3, Ring + Square (with center dot) = Ring with dot inside.",
    ravenMatrix: [
      { shape: 'circle', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'nested_squares', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'striped' }, // stands for hybrid
      { shape: 'ring', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'ring', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'nested_squares', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      C: { shape: 'dot_in_circle', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'circle', color: 'violet', rotation: 0, count: 1, fill: 'solid' },
      E: { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      F: { shape: 'cross', color: 'violet', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 4,
    subDomain: 'abstract_ravens',
    prompt: "Determine the correct fill mode and color inversion pattern for the missing element.",
    options: {
      A: "Solid Diamond",
      B: "Striped Diamond",
      C: "Outline Diamond",
      D: "Inverted Circle",
      E: "Dots Square",
      F: "Empty space"
    },
    correctAnswer: 'C',
    explanation: "Fill Alternation Rule: Each row contains one Outline, one Solid, and one Striped diamond. Row 3 has a Solid and a Striped diamond, so the missing shape must be an Outline diamond.",
    ravenMatrix: [
      { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'striped' },
      { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'striped' },
      { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'striped' },
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'solid' },
      B: { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'striped' },
      C: { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'circle', color: 'amber', rotation: 0, count: 1, fill: 'invert' },
      E: { shape: 'square', color: 'amber', rotation: 0, count: 1, fill: 'dots' },
      F: { shape: 'empty' }
    }
  },
  {
    id: 5,
    subDomain: 'abstract_ravens',
    prompt: "Identify the shape that satisfies the joint alignment and rotation requirements.",
    options: {
      A: "1 Cross",
      B: "2 Crosses",
      C: "3 Crosses",
      D: "3 Dots",
      E: "1 Square",
      F: "4 Circles"
    },
    correctAnswer: 'C',
    explanation: "Combined Shape-Count Pattern: Row 1 uses horizontal bars, Row 2 uses vertical bars, and Row 3 uses crosses. The item count increases 1 -> 2 -> 3 across each row. Row 3 requires 3 crosses.",
    ravenMatrix: [
      { shape: 'bar_h', color: 'emerald', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'bar_h', color: 'emerald', rotation: 0, count: 2, fill: 'solid' },
      { shape: 'bar_h', color: 'emerald', rotation: 0, count: 3, fill: 'solid' },
      { shape: 'bar_v', color: 'emerald', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'bar_v', color: 'emerald', rotation: 0, count: 2, fill: 'solid' },
      { shape: 'bar_v', color: 'emerald', rotation: 0, count: 3, fill: 'solid' },
      { shape: 'cross', color: 'emerald', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'cross', color: 'emerald', rotation: 0, count: 2, fill: 'solid' },
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'cross', color: 'emerald', rotation: 0, count: 1, fill: 'solid' },
      B: { shape: 'cross', color: 'emerald', rotation: 0, count: 2, fill: 'solid' },
      C: { shape: 'cross', color: 'emerald', rotation: 0, count: 3, fill: 'solid' },
      D: { shape: 'dots', color: 'emerald', rotation: 0, count: 3, fill: 'solid' },
      E: { shape: 'square', color: 'emerald', rotation: 0, count: 1, fill: 'solid' },
      F: { shape: 'circle', color: 'emerald', rotation: 0, count: 4, fill: 'outline' }
    }
  },
  {
    id: 6,
    subDomain: 'abstract_ravens',
    prompt: "Solve the spatial overlay puzzle by examining outline and dot associations.",
    options: {
      A: "Star Outline with Corner Dots",
      B: "Square Outline with Dots",
      C: "Circle with Central Dot",
      D: "Solid Star",
      E: "Single Dot",
      F: "Star with No Dots"
    },
    correctAnswer: 'A',
    explanation: "Topological Overlay Rule: Column 1 (Outline) + Column 2 (Dots) = Column 3 (Combined). In Row 3, we have the Star Outline in Column 1 and need to find the Star with Dots in Column 2 to combine with Column 3.",
    ravenMatrix: [
      { shape: 'circle', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'dots', color: 'sky', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'dot_in_circle', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'dots', color: 'sky', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'nested_squares', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'star', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'missing' },
      { shape: 'star', color: 'sky', rotation: 0, count: 1, fill: 'dots' }
    ],
    ravenOptions: {
      A: { shape: 'star', color: 'sky', rotation: 0, count: 1, fill: 'dots' },
      B: { shape: 'square', color: 'sky', rotation: 0, count: 1, fill: 'dots' },
      C: { shape: 'dot_in_circle', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'star', color: 'sky', rotation: 0, count: 1, fill: 'solid' },
      E: { shape: 'dots', color: 'sky', rotation: 0, count: 1, fill: 'solid' },
      F: { shape: 'star', color: 'sky', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 7,
    subDomain: 'abstract_ravens',
    prompt: "Follow the 45-degree rotation increments of the shapes across the final row.",
    options: {
      A: "Star Rotated 0°",
      B: "Star Rotated 45°",
      C: "Star Rotated 90°",
      D: "Star Rotated 185°",
      E: "Cross Rotated 90°",
      F: "Hexagon Rotated 0°"
    },
    correctAnswer: 'C',
    explanation: "Shift Rotation Rule: In Row 1, a Plus rotates 0° -> 45° -> 90°. In Row 2, a Cross rotates 45° -> 90° -> 135°. In Row 3, a Star rotates 0° -> 45° -> 90°. The correct answer is Star rotated 90°.",
    ravenMatrix: [
      { shape: 'plus', color: 'slate', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'plus', color: 'slate', rotation: 45, count: 1, fill: 'outline' },
      { shape: 'plus', color: 'slate', rotation: 90, count: 1, fill: 'outline' },
      { shape: 'cross', color: 'slate', rotation: 45, count: 1, fill: 'outline' },
      { shape: 'cross', color: 'slate', rotation: 90, count: 1, fill: 'outline' },
      { shape: 'cross', color: 'slate', rotation: 135, count: 1, fill: 'outline' },
      { shape: 'star', color: 'slate', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'star', color: 'slate', rotation: 45, count: 1, fill: 'outline' },
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'star', color: 'slate', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'star', color: 'slate', rotation: 45, count: 1, fill: 'outline' },
      C: { shape: 'star', color: 'slate', rotation: 90, count: 1, fill: 'outline' },
      D: { shape: 'star', color: 'slate', rotation: 180, count: 1, fill: 'outline' },
      E: { shape: 'cross', color: 'slate', rotation: 90, count: 1, fill: 'outline' },
      F: { shape: 'hexagon', color: 'slate', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 8,
    subDomain: 'abstract_ravens',
    prompt: "Determine the element count subtraction pattern in the 3x3 matrix.",
    options: {
      A: "3 circles",
      B: "2 circles",
      C: "1 circle",
      D: "4 circles",
      E: "No circles (empty)",
      F: "5 circles"
    },
    correctAnswer: 'C',
    explanation: "Count Decrement Rule: Item counts decrease by 1 across rows. Row 1 has 5 -> 4 -> 3. Row 2 has 4 -> 3 -> 2. Row 3 has 3 -> 2 -> 1. The final block is 1 circle.",
    ravenMatrix: [
      { shape: 'circle', color: 'rose', rotation: 0, count: 5, fill: 'outline' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 4, fill: 'outline' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 3, fill: 'outline' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 4, fill: 'outline' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 3, fill: 'outline' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 2, fill: 'outline' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 3, fill: 'outline' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 2, fill: 'outline' },
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'circle', color: 'rose', rotation: 0, count: 3, fill: 'outline' },
      B: { shape: 'circle', color: 'rose', rotation: 0, count: 2, fill: 'outline' },
      C: { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'circle', color: 'rose', rotation: 0, count: 4, fill: 'outline' },
      E: { shape: 'empty' },
      F: { shape: 'circle', color: 'rose', rotation: 0, count: 5, fill: 'outline' }
    }
  },
  {
    id: 9,
    subDomain: 'abstract_ravens',
    prompt: "Complete the shape addition mapping across columns.",
    options: {
      A: "Square outline with central Cross",
      B: "Square outline with Dots",
      C: "Square outline only",
      D: "Circle outline with Cross",
      E: "Cross outline only",
      F: "Hexagon outline with Cross"
    },
    correctAnswer: 'A',
    explanation: "Shape Intersection Rule: Col 1 + Col 2 = Col 3. Row 3 contains a Square in Col 1, a Cross in Col 2, so Col 3 must combine them to be a Square with a Cross inside.",
    ravenMatrix: [
      { shape: 'bar_h', color: 'violet', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'bar_v', color: 'violet', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'cross', color: 'violet', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'circle', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'bar_v', color: 'violet', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'dot_in_circle', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'cross', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'nested_squares', color: 'violet', rotation: 0, count: 1, fill: 'outline' }, // closest representable combined
      B: { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'dots' },
      C: { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'circle', color: 'violet', rotation: 0, count: 1, fill: 'dots' },
      E: { shape: 'cross', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      F: { shape: 'hexagon', color: 'violet', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 10,
    subDomain: 'abstract_ravens',
    prompt: "Formulate the double transformation rule linking shape, color, and fill modes.",
    options: {
      A: "Rose Triangle Outline",
      B: "Sky Triangle Solid",
      C: "Emerald Circle Outline",
      D: "Rose Circle Solid",
      E: "Violet Square Striped",
      F: "Rose Star Outline"
    },
    correctAnswer: 'A',
    explanation: "Double Shift Rule: Across each row, Col 1 is colored shape outline, Col 2 is colored shape solid, and Col 3 is rose shape outline. For Row 3: Sky Triangle Outline -> Sky Triangle Solid -> Rose Triangle Outline.",
    ravenMatrix: [
      { shape: 'circle', color: 'emerald', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'circle', color: 'emerald', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'square', color: 'rose', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'sky', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'sky', rotation: 0, count: 1, fill: 'solid' },
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'triangle', color: 'rose', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'triangle', color: 'sky', rotation: 0, count: 1, fill: 'solid' },
      C: { shape: 'circle', color: 'emerald', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'circle', color: 'rose', rotation: 0, count: 1, fill: 'solid' },
      E: { shape: 'square', color: 'violet', rotation: 0, count: 1, fill: 'striped' },
      F: { shape: 'star', color: 'rose', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 11,
    subDomain: 'abstract_ravens',
    prompt: "Determine the shape overlay progression linking pentagons and hexagons.",
    options: {
      A: "Hexagon with Dots",
      B: "Hexagon Solid",
      C: "Pentagon Outline",
      D: "Ring Outline",
      E: "Square Striped",
      F: "Hexagon Outline"
    },
    correctAnswer: 'A',
    explanation: "Outer-Inner Pattern: Row 1 maps squares, Row 2 maps circles, and Row 3 maps hexagons. Column 3 has dots inside. Col 3 of Row 3 must be a Hexagon with Dots inside.",
    ravenMatrix: [
      { shape: 'square', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'nested_squares', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'square', color: 'indigo', rotation: 0, count: 1, fill: 'dots' },
      { shape: 'circle', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'ring', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'circle', color: 'indigo', rotation: 0, count: 1, fill: 'dots' },
      { shape: 'hexagon', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'hexagon', color: 'indigo', rotation: 0, count: 1, fill: 'striped' }, // stands for hybrid/double
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'hexagon', color: 'indigo', rotation: 0, count: 1, fill: 'dots' },
      B: { shape: 'hexagon', color: 'indigo', rotation: 0, count: 1, fill: 'solid' },
      C: { shape: 'pentagon', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'ring', color: 'indigo', rotation: 0, count: 1, fill: 'outline' },
      E: { shape: 'square', color: 'indigo', rotation: 0, count: 1, fill: 'striped' },
      F: { shape: 'hexagon', color: 'indigo', rotation: 0, count: 1, fill: 'outline' }
    }
  },
  {
    id: 12,
    subDomain: 'abstract_ravens',
    prompt: "Solve the axial reflection and composition rule for the final item.",
    options: {
      A: "Cross Shape",
      B: "Vertical Bar",
      C: "Horizontal Bar",
      D: "Plus Shape",
      E: "Circle Outline",
      F: "Empty Space"
    },
    correctAnswer: 'A',
    explanation: "Axial Overlay Rule: Row 1 reflectively pairs Arc 0° & 180° to form a Ring. Row 2 pairs Triangle 0° & 180° to form a Diamond. Row 3 pairs Horizontal Bar & Vertical Bar to form a Cross.",
    ravenMatrix: [
      { shape: 'arc', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'arc', color: 'amber', rotation: 180, count: 1, fill: 'outline' },
      { shape: 'ring', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'triangle', color: 'amber', rotation: 180, count: 1, fill: 'outline' },
      { shape: 'diamond', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'bar_h', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'bar_v', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      { shape: 'missing' }
    ],
    ravenOptions: {
      A: { shape: 'cross', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      B: { shape: 'bar_v', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      C: { shape: 'bar_h', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      D: { shape: 'plus', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      E: { shape: 'circle', color: 'amber', rotation: 0, count: 1, fill: 'outline' },
      F: { shape: 'empty' }
    }
  }
];
