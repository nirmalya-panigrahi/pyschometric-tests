import { Question } from '../types';

export const PICA_QUESTIONS: Question[] = [
  // --- SUB-DOMAIN: MATH (17 Items) ---
  {
    id: 1,
    subDomain: 'pica_math',
    prompt: "Solve: 12 + 6 = ? + 8",
    options: { A: "8", B: "10", C: "12", D: "14" },
    correctAnswer: 'B',
    explanation: "12 + 6 = 18. To balance, ? + 8 = 18, which means ? = 10."
  },
  {
    id: 2,
    subDomain: 'pica_math',
    prompt: "Solve: 3 * 8 = 6 * ?",
    options: { A: "3", B: "4", C: "5", D: "6" },
    correctAnswer: 'B',
    explanation: "3 * 8 = 24. To balance, 6 * ? = 24, which means ? = 4."
  },
  {
    id: 3,
    subDomain: 'pica_math',
    prompt: "Solve: 25 - 9 = ? * 4",
    options: { A: "3", B: "4", C: "5", D: "6" },
    correctAnswer: 'B',
    explanation: "25 - 9 = 16. To balance, ? * 4 = 16, which means ? = 4."
  },
  {
    id: 4,
    subDomain: 'pica_math',
    prompt: "Solve: 14 + 18 = ? + 10",
    options: { A: "20", B: "22", C: "24", D: "26" },
    correctAnswer: 'B',
    explanation: "14 + 18 = 32. To balance, ? + 10 = 32, which means ? = 22."
  },
  {
    id: 5,
    subDomain: 'pica_math',
    prompt: "Solve: 48 / 6 = ? - 2",
    options: { A: "6", B: "8", C: "10", D: "12" },
    correctAnswer: 'C',
    explanation: "48 / 6 = 8. To balance, ? - 2 = 8, which means ? = 10."
  },
  {
    id: 6,
    subDomain: 'pica_math',
    prompt: "Solve: 7 * 5 = ? + 15",
    options: { A: "15", B: "20", C: "25", D: "30" },
    correctAnswer: 'B',
    explanation: "7 * 5 = 35. To balance, ? + 15 = 35, which means ? = 20."
  },
  {
    id: 7,
    subDomain: 'pica_math',
    prompt: "Solve: 36 - 12 = ? * 3",
    options: { A: "6", B: "8", C: "10", D: "12" },
    correctAnswer: 'B',
    explanation: "36 - 12 = 24. To balance, ? * 3 = 24, which means ? = 8."
  },
  {
    id: 8,
    subDomain: 'pica_math',
    prompt: "Solve: 15 + 27 = ? + 20",
    options: { A: "20", B: "22", C: "24", D: "26" },
    correctAnswer: 'B',
    explanation: "15 + 27 = 42. To balance, ? + 20 = 42, which means ? = 22."
  },
  {
    id: 9,
    subDomain: 'pica_math',
    prompt: "Solve: 9 * 4 = 18 * ?",
    options: { A: "1", B: "2", C: "3", D: "4" },
    correctAnswer: 'B',
    explanation: "9 * 4 = 36. To balance, 18 * ? = 36, which means ? = 2."
  },
  {
    id: 10,
    subDomain: 'pica_math',
    prompt: "Solve: 50 - 15 = ? * 5",
    options: { A: "5", B: "7", C: "9", D: "11" },
    correctAnswer: 'B',
    explanation: "50 - 15 = 35. To balance, ? * 5 = 35, which means ? = 7."
  },
  {
    id: 11,
    subDomain: 'pica_math',
    prompt: "Solve: 64 / 8 = ? - 4",
    options: { A: "8", B: "10", C: "12", D: "14" },
    correctAnswer: 'C',
    explanation: "64 / 8 = 8. To balance, ? - 4 = 8, which means ? = 12."
  },
  {
    id: 12,
    subDomain: 'pica_math',
    prompt: "Solve: 16 + 17 = ? + 15",
    options: { A: "16", B: "18", C: "20", D: "22" },
    correctAnswer: 'B',
    explanation: "16 + 17 = 33. To balance, ? + 15 = 33, which means ? = 18."
  },
  {
    id: 13,
    subDomain: 'pica_math',
    prompt: "Solve: 8 * 6 = ? + 28",
    options: { A: "16", B: "20", C: "24", D: "28" },
    correctAnswer: 'B',
    explanation: "8 * 6 = 48. To balance, ? + 28 = 48, which means ? = 20."
  },
  {
    id: 14,
    subDomain: 'pica_math',
    prompt: "Solve: 45 - 19 = ? * 2",
    options: { A: "11", B: "12", C: "13", D: "14" },
    correctAnswer: 'C',
    explanation: "45 - 19 = 26. To balance, ? * 2 = 26, which means ? = 13."
  },
  {
    id: 15,
    subDomain: 'pica_math',
    prompt: "Solve: 100 / 5 = ? + 8",
    options: { A: "10", B: "12", C: "14", D: "16" },
    correctAnswer: 'B',
    explanation: "100 / 5 = 20. To balance, ? + 8 = 20, which means ? = 12."
  },
  {
    id: 16,
    subDomain: 'pica_math',
    prompt: "Solve: 29 + 13 = ? * 6",
    options: { A: "6", B: "7", C: "8", D: "9" },
    correctAnswer: 'B',
    explanation: "29 + 13 = 42. To balance, ? * 6 = 42, which means ? = 7."
  },
  {
    id: 17,
    subDomain: 'pica_math',
    prompt: "Solve: 12 * 4 = ? + 18",
    options: { A: "24", B: "30", C: "32", D: "36" },
    correctAnswer: 'B',
    explanation: "12 * 4 = 48. To balance, ? + 18 = 48, which means ? = 30."
  },

  // --- SUB-DOMAIN: VERBAL (17 Items) ---
  {
    id: 18,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: Apple, Pear, Peach, Potato",
    options: { A: "Apple", B: "Pear", C: "Peach", D: "Potato" },
    correctAnswer: 'D',
    explanation: "Potato is a root vegetable, whereas the others are tree fruits."
  },
  {
    id: 19,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: Desk, Chair, Sofa, Pizza",
    options: { A: "Desk", B: "Chair", C: "Sofa", D: "Pizza" },
    correctAnswer: 'D',
    explanation: "Pizza is a food, whereas the others are items of furniture."
  },
  {
    id: 20,
    subDomain: 'pica_verbal',
    prompt: "Hot is to Cold as Fire is to:",
    options: { A: "Smoke", B: "Ice", C: "Ash", D: "Heat" },
    correctAnswer: 'B',
    explanation: "Hot and Cold are opposites. The opposite of Fire (extreme heat) is Ice (extreme cold)."
  },
  {
    id: 21,
    subDomain: 'pica_verbal',
    prompt: "Glove is to Hand as Sock is to:",
    options: { A: "Toe", B: "Foot", C: "Leg", D: "Boot" },
    correctAnswer: 'B',
    explanation: "A glove covers a hand; a sock covers a foot."
  },
  {
    id: 22,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: Triangle, Square, Circle, Diamond",
    options: { A: "Triangle", B: "Square", C: "Circle", D: "Diamond" },
    correctAnswer: 'C',
    explanation: "Circle is a curved geometric shape, while the others are polygons with straight edges."
  },
  {
    id: 23,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: Run, Walk, Jog, Sleep",
    options: { A: "Run", B: "Walk", C: "Jog", D: "Sleep" },
    correctAnswer: 'D',
    explanation: "Sleep is a resting state, whereas run, walk, and jog are physical activities of motion."
  },
  {
    id: 24,
    subDomain: 'pica_verbal',
    prompt: "Chef is to Food as Painter is to:",
    options: { A: "Canvas", B: "Art", C: "Brush", D: "Studio" },
    correctAnswer: 'B',
    explanation: "A chef produces food as their primary creation; a painter produces art."
  },
  {
    id: 25,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: Lion, Tiger, Leopard, Sheep",
    options: { A: "Lion", B: "Tiger", C: "Leopard", D: "Sheep" },
    correctAnswer: 'D',
    explanation: "Sheep is a herbivorous domesticated animal, while the others are wild carnivorous felines."
  },
  {
    id: 26,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: Gold, Silver, Platinum, Wood",
    options: { A: "Gold", B: "Silver", C: "Platinum", D: "Wood" },
    correctAnswer: 'D',
    explanation: "Wood is an organic material, while gold, silver, and platinum are precious metals."
  },
  {
    id: 27,
    subDomain: 'pica_verbal',
    prompt: "Doctor is to Hospital as Teacher is to:",
    options: { A: "Student", B: "School", C: "Book", D: "Lesson" },
    correctAnswer: 'B',
    explanation: "A doctor works in a hospital; a teacher works in a school."
  },
  {
    id: 28,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: Tokyo, Paris, London, Canada",
    options: { A: "Tokyo", B: "Paris", C: "London", D: "Canada" },
    correctAnswer: 'D',
    explanation: "Canada is a country, whereas Tokyo, Paris, and London are capital cities."
  },
  {
    id: 29,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: Piano, Violin, Guitar, Drum",
    options: { A: "Piano", B: "Violin", C: "Guitar", D: "Drum" },
    correctAnswer: 'D',
    explanation: "Drum is a percussion instrument, whereas the others are string or keyboard string instruments."
  },
  {
    id: 30,
    subDomain: 'pica_verbal',
    prompt: "Bird is to Sky as Fish is to:",
    options: { A: "Ocean", B: "Water", C: "River", D: "Lake" },
    correctAnswer: 'B',
    explanation: "A bird flies in the sky (its medium of travel); a fish swims in water."
  },
  {
    id: 31,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: Copper, Bronze, Aluminum, Glass",
    options: { A: "Copper", B: "Bronze", C: "Aluminum", D: "Glass" },
    correctAnswer: 'D',
    explanation: "Glass is a non-metallic amorphous solid, whereas copper, bronze, and aluminum are metals."
  },
  {
    id: 32,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: Happy, Joyful, Cheerful, Sad",
    options: { A: "Happy", B: "Joyful", C: "Cheerful", D: "Sad" },
    correctAnswer: 'D',
    explanation: "Sad is a negative emotion, whereas the others represent positive states of happiness."
  },
  {
    id: 33,
    subDomain: 'pica_verbal',
    prompt: "Wing is to Airplane as Wheel is to:",
    options: { A: "Bicycle", B: "Road", C: "Engine", D: "Tire" },
    correctAnswer: 'A',
    explanation: "Wings are the primary structures enabling an airplane to function; wheels enable a bicycle."
  },
  {
    id: 34,
    subDomain: 'pica_verbal',
    prompt: "Spot the odd word out: English, Spanish, French, Physics",
    options: { A: "English", B: "Spanish", C: "French", D: "Physics" },
    correctAnswer: 'D',
    explanation: "Physics is a science subject, whereas English, Spanish, and French are languages."
  },

  // --- SUB-DOMAIN: ABSTRACT (16 Items) ---
  {
    id: 35,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Triangle (3 sides), Square (4 sides), Pentagon (5 sides), ...?",
    options: { A: "Circle", B: "Hexagon", C: "Octagon", D: "Star" },
    correctAnswer: 'B',
    explanation: "The number of sides increases by 1: 3 -> 4 -> 5. The next shape must have 6 sides, which is a Hexagon."
  },
  {
    id: 36,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Circle, Ring, Dot in Circle, ...?",
    options: { A: "Nested Squares", B: "Cross", C: "Star", D: "Square" },
    correctAnswer: 'A',
    explanation: "The shapes increase in nesting complexity: simple circle -> nested rings -> circle with internal element -> nested squares."
  },
  {
    id: 37,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Bar H, Bar V, Cross, ...?",
    options: { A: "Star", B: "Circle", C: "Plus", D: "Empty" },
    correctAnswer: 'C',
    explanation: "The bars combine: single horizontal -> single vertical -> diagonal intersection (cross) -> perpendicular intersection (plus)."
  },
  {
    id: 38,
    subDomain: 'pica_abstract',
    prompt: "Determine the next item in sequence: 1 Circle, 2 Circles, 3 Circles, ...?",
    options: { A: "4 Circles", B: "1 Square", C: "5 Circles", D: "Cross" },
    correctAnswer: 'A',
    explanation: "The count of circles increments by 1: 1 -> 2 -> 3 -> 4 circles."
  },
  {
    id: 39,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Hexagon, Pentagon, Square, ...?",
    options: { A: "Octagon", B: "Triangle", C: "Circle", D: "Diamond" },
    correctAnswer: 'B',
    explanation: "The number of sides decreases by 1: 6 -> 5 -> 4. The next shape must have 3 sides, which is a Triangle."
  },
  {
    id: 40,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Solid Circle, Outline Circle, Solid Circle, ...?",
    options: { A: "Outline Circle", B: "Solid Square", C: "Striped Circle", D: "Star" },
    correctAnswer: 'A',
    explanation: "The fill pattern alternates: Solid -> Outline -> Solid -> Outline circle."
  },
  {
    id: 41,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Vertical Bar 0°, Vertical Bar 45°, Vertical Bar 90°, ...?",
    options: { A: "Vertical Bar 135°", B: "Vertical Bar 0°", C: "Cross", D: "Horizontal Bar" },
    correctAnswer: 'A',
    explanation: "The bar rotates clockwise by 45° in each step: 0° -> 45° -> 90° -> 135°."
  },
  {
    id: 42,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: 4 Dots, 3 Dots, 2 Dots, ...?",
    options: { A: "5 Dots", B: "1 Dot", C: "Empty", D: "Plus" },
    correctAnswer: 'B',
    explanation: "The count of dots decrements by 1: 4 -> 3 -> 2 -> 1 dot."
  },
  {
    id: 43,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Star, Cross, Star, Cross, ...?",
    options: { A: "Plus", B: "Circle", C: "Star", D: "Square" },
    correctAnswer: 'C',
    explanation: "The shape alternates: Star -> Cross -> Star -> Cross -> Star."
  },
  {
    id: 44,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Solid Square, Striped Square, Outline Square, ...?",
    options: { A: "Solid Square", B: "Striped Circle", C: "Dots Square", D: "Empty" },
    correctAnswer: 'C',
    explanation: "The fill becomes less dense: Solid -> Striped -> Outline -> Dots."
  },
  {
    id: 45,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: 1 Triangle, 2 Triangles, 3 Triangles, ...?",
    options: { A: "4 Triangles", B: "1 Circle", C: "5 Triangles", D: "Square" },
    correctAnswer: 'A',
    explanation: "The count of triangles increments by 1: 1 -> 2 -> 3 -> 4 triangles."
  },
  {
    id: 46,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Ring, Nested Squares, Ring, ...?",
    options: { A: "Circle", B: "Nested Squares", C: "Cross", D: "Diamond" },
    correctAnswer: 'B',
    explanation: "The complex nested shape alternates: Ring -> Nested Squares -> Ring -> Nested Squares."
  },
  {
    id: 47,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Plus 0°, Plus 30°, Plus 60°, ...?",
    options: { A: "Plus 90°", B: "Plus 45°", C: "Plus 0°", D: "Cross" },
    correctAnswer: 'A',
    explanation: "The shape rotates by 30° in each step: 0° -> 30° -> 60° -> 90°."
  },
  {
    id: 48,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: 5 Dots, 4 Dots, 3 Dots, ...?",
    options: { A: "2 Dots", B: "1 Dot", C: "Empty", D: "Square" },
    correctAnswer: 'A',
    explanation: "The count of dots decrements by 1: 5 -> 4 -> 3 -> 2 dots."
  },
  {
    id: 49,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Square, Circle, Diamond, Square, ...?",
    options: { A: "Circle", B: "Triangle", C: "Star", D: "Pentagon" },
    correctAnswer: 'A',
    explanation: "The repeating pattern sequence is Square -> Circle -> Diamond -> Square -> Circle."
  },
  {
    id: 50,
    subDomain: 'pica_abstract',
    prompt: "Determine the next shape in sequence: Emerald Diamond, Emerald Diamond (Rotated 45°), Rose Diamond, ...?",
    options: { A: "Rose Diamond (Rotated 45°)", B: "Emerald Diamond", C: "Rose Circle", D: "Plus" },
    correctAnswer: 'A',
    explanation: "The pattern replicates color-rotation combinations: Emerald 0° -> Emerald 45° -> Rose 0° -> Rose 45°."
  }
];
