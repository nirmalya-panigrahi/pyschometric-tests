import { Question } from '../types';

export const CCAT_QUESTIONS: Question[] = [
  // === MATH & LOGIC (17 QUESTIONS: 1 to 17) ===
  {
    id: 1,
    subDomain: 'math_logic_ccat',
    prompt: "What is the next number in the series: 3, 7, 15, 31, 63, ...?",
    options: {
      A: "95",
      B: "123",
      C: "127",
      D: "129",
      E: "135"
    },
    correctAnswer: 'C',
    explanation: "The pattern is (Current * 2) + 1. 63 * 2 = 126. 126 + 1 = 127."
  },
  {
    id: 2,
    subDomain: 'math_logic_ccat',
    prompt: "A library contains 400 books. If 35% are fiction and 45% are non-fiction, how many books belong to other categories?",
    options: {
      A: "40",
      B: "80",
      C: "120",
      D: "160",
      E: "200"
    },
    correctAnswer: 'B',
    explanation: "Fiction + non-fiction = 35% + 45% = 80%. The remaining categories make up 20%. 20% of 400 is 80 books."
  },
  {
    id: 3,
    subDomain: 'math_logic_ccat',
    prompt: "Complete the numerical series: 80, 74, 69, 65, 62, ...",
    options: {
      A: "58",
      B: "59",
      C: "60",
      D: "61",
      E: "57"
    },
    correctAnswer: 'C',
    explanation: "The series subtracts decreasing integers: -6, -5, -4, -3, and then -2. 62 - 2 = 60."
  },
  {
    id: 4,
    subDomain: 'math_logic_ccat',
    prompt: "An offshore database server backup takes 15 minutes to clone 60 gigabytes. At this same speed, how many gigabytes can be cloned in 4 hours?",
    options: {
      A: "240 GB",
      B: "480 GB",
      C: "720 GB",
      D: "960 GB",
      E: "1200 GB"
    },
    correctAnswer: 'D',
    explanation: "The server copies 60 GB / 15 mins = 4 GB per minute. 4 hours equals 240 minutes. 240 * 4 = 960 GB."
  },
  {
    id: 5,
    subDomain: 'math_logic_ccat',
    prompt: "A retail store marks up all items by 40% over the cost price. If an executive suit’s wholesale cost is $150, what is the retail price tag?",
    options: {
      A: "$190",
      B: "$210",
      C: "$225",
      D: "$240",
      E: "$250"
    },
    correctAnswer: 'B',
    explanation: "40% of $150 is $60. The retail price is the cost plus markup: $150 + $60 = $210."
  },
  {
    id: 6,
    subDomain: 'math_logic_ccat',
    prompt: "Find the missing sequence value: 2, 6, 18, 54, ...",
    options: {
      A: "108",
      B: "150",
      C: "162",
      D: "180",
      E: "216"
    },
    correctAnswer: 'C',
    explanation: "Each step multiplies the previous term by 3. 54 * 3 = 162."
  },
  {
    id: 7,
    subDomain: 'math_logic_ccat',
    prompt: "If 4 workers can configure 12 desktop terminals in 6 hours, how many workers are needed to configure 24 terminals in 4 hours?",
    options: {
      A: "6",
      B: "8",
      C: "10",
      D: "12",
      E: "16"
    },
    correctAnswer: 'D',
    explanation: "12 terminals / (4 workers * 6 hours) = 0.5 terminals configured per worker-hour. To do 24 terminals in 4 hours: 24 / 4 hours = 6 terminals per hour needed. At a rate of 0.5 terminals/worker-hour, we need 6 / 0.5 = 12 workers."
  },
  {
    id: 8,
    subDomain: 'math_logic_ccat',
    prompt: "A project team splits a $1200 bonus. Programmer A gets 50%, Designer B gets 30%, and Tester C gets the rest. How much money does Tester C receive?",
    options: {
      A: "$120",
      B: "$240",
      C: "$360",
      D: "$400",
      E: "$480"
    },
    correctAnswer: 'B',
    explanation: "Tester C gets 100% - 50% - 30% = 20% of the total pool. 20% of $1200 is $240."
  },
  {
    id: 9,
    subDomain: 'math_logic_ccat',
    prompt: "Refer to the following pattern: 11, 22, 14, 28, 20, 40, ... What is the next number?",
    options: {
      A: "32",
      B: "35",
      C: "44",
      D: "48",
      E: "50"
    },
    correctAnswer: 'A',
    explanation: "The sequence alternates: multiply by 2, then subtract 8. 40 - 8 = 32."
  },
  {
    id: 10,
    subDomain: 'math_logic_ccat',
    prompt: "An office water cooler contains 24 liters of water. If a team consumes 75% of the water during the day, how many liters are left?",
    options: {
      A: "4 liters",
      B: "6 liters",
      C: "8 liters",
      D: "10 liters",
      E: "12 liters"
    },
    correctAnswer: 'B',
    explanation: "If 75% is consumed, 25% remains. 25% (or 1/4) of 24 liters is 6 liters."
  },
  {
    id: 11,
    subDomain: 'math_logic_ccat',
    prompt: "Find the next item in the series: 1, 4, 9, 16, 25, 36, ...",
    options: {
      A: "40",
      B: "45",
      C: "49",
      D: "52",
      E: "64"
    },
    correctAnswer: 'C',
    explanation: "These are successive perfect squares: 1², 2², 3², 4², 5², 6². The next is 7² = 49."
  },
  {
    id: 12,
    subDomain: 'math_logic_ccat',
    prompt: "A real estate agent makes a 3% commission on properties sold. If she sells a studio apartment for $200,000, what is her commission?",
    options: {
      A: "$3,000",
      B: "$4,500",
      C: "$6,000",
      D: "$8,000",
      E: "$9,000"
    },
    correctAnswer: 'C',
    explanation: "3% of $200,000 is 0.03 * 200,000 = $6,000."
  },
  {
    id: 13,
    subDomain: 'math_logic_ccat',
    prompt: "If 12 items cost $180, what is the cost of 5 of the same items?",
    options: {
      A: "$60",
      B: "$75",
      C: "$80",
      D: "$90",
      E: "$100"
    },
    correctAnswer: 'B',
    explanation: "Each item costs $180 / 12 = $15. Thus, 5 items cost 5 * $15 = $75."
  },
  {
    id: 14,
    subDomain: 'math_logic_ccat',
    prompt: "Solve the sequence: 5, 12, 26, 54, ...",
    options: {
      A: "108",
      B: "110",
      C: "112",
      D: "114",
      E: "120"
    },
    correctAnswer: 'B',
    explanation: "The pattern is (Current * 2) + 2. 54 * 2 = 108. 108 + 2 = 110."
  },
  {
    id: 15,
    subDomain: 'math_logic_ccat',
    prompt: "A logistics truck travels at 60 mph for 3 hours, then increases its speed to 75 mph for 2 hours. What is the total distance covered?",
    options: {
      A: "290 miles",
      B: "310 miles",
      C: "320 miles",
      D: "330 miles",
      E: "350 miles"
    },
    correctAnswer: 'D',
    explanation: "First leg: 60 * 3 = 180 miles. Second leg: 75 * 2 = 150 miles. Total distance: 180 + 150 = 330 miles."
  },
  {
    id: 16,
    subDomain: 'math_logic_ccat',
    prompt: "Next pattern value: 100, 95, 85, 70, 50, ...",
    options: {
      A: "20",
      B: "25",
      C: "30",
      D: "35",
      E: "40"
    },
    correctAnswer: 'B',
    explanation: "Subtract increasing multiples of 5: (-5), (-10), (-15), (-20). Next is (-25). 50 - 25 = 25."
  },
  {
    id: 17,
    subDomain: 'math_logic_ccat',
    prompt: "A tech workspace increases its layout square-footage by 20% each year. If it starts with 5,000 sq ft, what is its size after 2 years?",
    options: {
      A: "6,000 sq ft",
      B: "7,000 sq ft",
      C: "7,200 sq ft",
      D: "7,500 sq ft",
      E: "8,000 sq ft"
    },
    correctAnswer: 'C',
    explanation: "Year 1: 5,000 * 1.20 = 6,000. Year 2: 6,000 * 1.20 = 7,200 sq ft."
  },

  // === VERBAL ABILITY (17 QUESTIONS: 18 to 34) ===
  {
    id: 18,
    subDomain: 'verbal_ccat',
    prompt: "Select the word that is most nearly OPPOSITE to the word ALTRUISTIC.",
    options: {
      A: "Generous",
      B: "Benevolent",
      C: "Egocentric",
      D: "Magnanimous",
      E: "Charitable"
    },
    correctAnswer: 'C',
    explanation: "Altruistic refers to selfless concern for others. Its opposite is egocentric or selfish."
  },
  {
    id: 19,
    subDomain: 'verbal_ccat',
    prompt: "Choose the word combination that best completes the statement: 'The researcher was so ________ in her investigation that she barely noticed the ________ of the storm outside.'",
    options: {
      A: "distracted ... calmness",
      B: "absorbed ... fury",
      C: "indifferent ... height",
      D: "excited ... absence",
      E: "uninterested ... noise"
    },
    correctAnswer: 'B',
    explanation: "Being 'absorbed' correlates logically with not noticing the 'fury' of an external storm."
  },
  {
    id: 20,
    subDomain: 'verbal_ccat',
    prompt: "PERSISTENT is to REPEATED as TRANSIENT is to ...",
    options: {
      A: "ETERNAL",
      B: "FLEETING",
      C: "PROLONGED",
      D: "STABLE",
      E: "HEAVY"
    },
    correctAnswer: 'B',
    explanation: "Persistent and repeated are synonyms. Transient and fleeting are synonyms."
  },
  {
    id: 21,
    subDomain: 'verbal_ccat',
    prompt: "Which word does NOT belong with the others in the list below?",
    options: {
      A: "Vigilant",
      B: "Circumspect",
      C: "Wary",
      D: "Prudent",
      E: "Audacious"
    },
    correctAnswer: 'E',
    explanation: "Vigilant, circumspect, wary, and prudent relate to caution or watchfulness. Audacious means bold/reckless, acting as the odd word."
  },
  {
    id: 22,
    subDomain: 'verbal_ccat',
    prompt: "Select the closest SYNONYM for the word REVERE.",
    options: {
      A: "Dislike",
      B: "Venerate",
      C: "Ignore",
      D: "Examine",
      E: "Slander"
    },
    correctAnswer: 'B',
    explanation: "Revere means to feel deep respect or admiration for. Venerate is its direct synonym."
  },
  {
    id: 23,
    subDomain: 'verbal_ccat',
    prompt: "Complete the analogical pair: FLOWER is to petal as CONSTITUENT is to ...",
    options: {
      A: "REPRESENTATIVE",
      B: "VOTE",
      C: "ELECTION",
      D: "CITIZEN",
      E: "LEGISLATURE"
    },
    correctAnswer: 'E',
    explanation: "Petals are individual components that form a flower; constituents are individual voters that form a parliamentary/legislative body."
  },
  {
    id: 24,
    subDomain: 'verbal_ccat',
    prompt: "'Although the CEO was known for his ________ speech, his explanation of the sudden merger was surprisingly ________.'",
    options: {
      A: "verbose ... concise",
      B: "brief ... short",
      C: "vague ... confusing",
      D: "harsh ... cruel",
      E: "friendly ... warm"
    },
    correctAnswer: 'A',
    explanation: "The word 'Although' establishes a contrast. 'Verbose' (wordy) contrasting with 'concise' (brief) is logical."
  },
  {
    id: 25,
    subDomain: 'verbal_ccat',
    prompt: "Choose the word most similar in meaning to PRAGMATIC.",
    options: {
      A: "Idealistic",
      B: "Theoretical",
      C: "Sensible",
      D: "Impractical",
      E: "Irrational"
    },
    correctAnswer: 'C',
    explanation: "Pragmatic means dealing with things sensibly and realistically; sensible is the best match."
  },
  {
    id: 26,
    subDomain: 'verbal_ccat',
    prompt: "FALCON is to CARNIVORE as DEER is to ...",
    options: {
      A: "PREDATOR",
      B: "MAMMAL",
      C: "HERBIVORE",
      D: "FOREST",
      E: "STAG"
    },
    correctAnswer: 'C',
    explanation: "A falcon is classified biologically as a carnivore; a deer is classified as an herbivore."
  },
  {
    id: 27,
    subDomain: 'verbal_ccat',
    prompt: "Identify the word that is most nearly OPPOSITE to LETHARGIC.",
    options: {
      A: "Sluggish",
      B: "Vigorous",
      C: "Sullen",
      D: "Dormant",
      E: "Weary"
    },
    correctAnswer: 'B',
    explanation: "Lethargic means sluggish or lacking energy. Its opposite is vigorous or energetic."
  },
  {
    id: 28,
    subDomain: 'verbal_ccat',
    prompt: "AMBIGUOUS is to CLEAR as BENIGN is to ...",
    options: {
      A: "HARMLESS",
      B: "KIND",
      C: "MALIGNANT",
      D: "GENTLE",
      E: "TEMPORARY"
    },
    correctAnswer: 'C',
    explanation: "Ambiguous and clear are opposites. Benign (harmless) and malignant (harmful/cancerous) are opposites."
  },
  {
    id: 29,
    subDomain: 'verbal_ccat',
    prompt: "Choose the word that does NOT belong with the others.",
    options: {
      A: "Clarify",
      B: "Elucidate",
      C: "Obscure",
      D: "Explicate",
      E: "Illuminate"
    },
    correctAnswer: 'C',
    explanation: "Clarify, elucidate, explicate, and illuminate mean to make clear. Obscure means to make dark or unclear, making it the odd word."
  },
  {
    id: 30,
    subDomain: 'verbal_ccat',
    prompt: "'Despite the team's initial ________, they managed to complete the difficult project through sheer ________.'",
    options: {
      A: "cooperation ... laziness",
      B: "skepticism ... perseverance",
      C: "excitement ... apathy",
      D: "failure ... luck",
      E: "harmony ... discord"
    },
    correctAnswer: 'B',
    explanation: "'Despite' indicates contrast. Overcoming initial 'skepticism' using 'perseverance' is the standard semantic pairing."
  },
  {
    id: 31,
    subDomain: 'verbal_ccat',
    prompt: "Which of the following is the closest SYNONYM for EQUIVOCATE?",
    options: {
      A: "Agree",
      B: "Havel",
      C: "Prevaricate",
      D: "Clarify",
      E: "Support"
    },
    correctAnswer: 'C',
    explanation: "Equivocate means to use ambiguous language so as to conceal the truth (prevaricate)."
  },
  {
    id: 32,
    subDomain: 'verbal_ccat',
    prompt: "ENVELOPE is to LETTER as CASING is to ...",
    options: {
      A: "CABLE",
      B: "PAPER",
      C: "STAMP",
      D: "BOX",
      E: "POST"
    },
    correctAnswer: 'A',
    explanation: "An envelope contains and protects a letter; a casing contains and protects an inside wire or cable."
  },
  {
    id: 33,
    subDomain: 'verbal_ccat',
    prompt: "Select the word that is most nearly OPPOSITE to GARRULOUS.",
    options: {
      A: "Talkative",
      B: "Taciturn",
      C: "Voluble",
      D: "Friendly",
      E: "Eloquent"
    },
    correctAnswer: 'B',
    explanation: "Garrulous means excessively talkative. Taciturn means reserved or uncommunicative in speech."
  },
  {
    id: 34,
    subDomain: 'verbal_ccat',
    prompt: "EPISTEMOLOGY is to KNOWLEDGE as ENTOMOLOGY is to ...",
    options: {
      A: "WORDS",
      B: "INSECTS",
      C: "REPTILES",
      D: "ROCKS",
      E: "BIRDS"
    },
    correctAnswer: 'B',
    explanation: "Epistemology is the study of knowledge; entomology is the study of insects."
  },

  // === SPATIAL REASONING (16 QUESTIONS: 35 to 50) ===
  // These use custom block matrix layouts stored as string arrays to present 2D shapes
  {
    id: 35,
    subDomain: 'spatial_ccat',
    prompt: "Look at the pattern grid below. Which angle option represents a clockwise 90-degree rotation of this shape?",
    spatialPattern: [
      ['█', '░', '░'],
      ['█', '█', '░'],
      ['█', '░', '░']
    ],
    options: {
      A: "A horizontal bar with a center block pointing down",
      B: "The top row filled with three blocks, middle row having only the center block",
      // Correct: [ [█, █, █], [░, █, ░], [░, ░, ░] ] (translated)
      C: "A standard capital letter T shape",
      D: "Three vertical blocks with pointing left bar",
      E: "A symmetrical diagonal line of dark spaces"
    },
    correctAnswer: 'B',
    explanation: "Rotating a left-pointing anchor block (pointing right: [ █ ░ ], [ █ █ ], [ █ ░ ]) clockwise by 90 degrees puts the base bar on the top row, and the center extending block in the middle row (centered)."
  },
  {
    id: 36,
    subDomain: 'spatial_ccat',
    prompt: "If the following visual layout is reflected horizontally (mirrored left-to-right), what is the resulting pattern?",
    spatialPattern: [
      ['░', '░', '█'],
      ['░', '█', '░'],
      ['█', '░', '░']
    ],
    options: {
      A: "A horizontal straight bar on the middle row",
      B: "A vertical bar down the center column",
      C: "A diagonal line running from the top-left to the bottom-right",
      D: "The exact same diagonal line unchanged",
      E: "A block square clusters in all four corners"
    },
    correctAnswer: 'C',
    explanation: "A top-right to bottom-left diagonal, when reflected horizontally, becomes a top-left to bottom-right diagonal."
  },
  {
    id: 37,
    subDomain: 'spatial_ccat',
    prompt: "Examine the custom 3x3 L-shape grid below. Which option matches a 180-degree rotation?",
    spatialPattern: [
      ['█', '░', '░'],
      ['█', '░', '░'],
      ['█', '█', '█']
    ],
    options: {
      A: "An inverted L-shape in the top-right corner, base pointing left",
      B: "A vertical column of three blocks on the rightmost wall",
      C: "A square of four blocks in the absolute center",
      D: "An L-shape starting in the bottom-right, base pointing right",
      E: "A completely empty grid with a center dot"
    },
    correctAnswer: 'A',
    explanation: "A standard L-shape on the left wall with base on the bottom, rotated 180 degrees, flips upside down and moves to the top right. Its base will now point to the left."
  },
  {
    id: 38,
    subDomain: 'spatial_ccat',
    prompt: "If we rotate the shape below 90 degrees counter-clockwise (left), what are the status coordinates of the shaded blocks?",
    spatialPattern: [
      ['░', '█', '░'],
      ['░', '█', '░'],
      ['░', '░', '░']
    ],
    options: {
      A: "Two vertical blocks in the leftmost column",
      B: "Two horizontal blocks in the middle row, left and center positions",
      C: "A single central block",
      D: "A diagonal line from top-left",
      E: "Two vertical blocks in the center row"
    },
    correctAnswer: 'B',
    explanation: "The original shape is two vertical blocks in the top and center positions of the middle column. Rotating counter-clockwise 90 degrees turns them horizontal along the middle row, pointing left or occupying the left and center spots."
  },
  {
    id: 39,
    subDomain: 'spatial_ccat',
    prompt: "Identify the 2D shape that is a perfect mirror reflection of this visual layout across the horizontal axis (mirrored top-to-bottom):",
    spatialPattern: [
      ['█', '█', '░'],
      ['░', '░', '░'],
      ['░', '░', '░']
    ],
    options: {
      A: "Two shaded blocks in the bottom-left corner of the grid",
      B: "Two shaded blocks in the top-right corner of the grid",
      C: "A diagonal of shaded blocks",
      D: "Two vertical blocks in the left column",
      E: "No blocks remain visible"
    },
    correctAnswer: 'A',
    explanation: "Mirroring top-to-bottom shifts the two horizontal blocks from the top-left row to the bottom-left row."
  },
  {
    id: 40,
    subDomain: 'spatial_ccat',
    prompt: "In a 3x3 block space, we have three blocks in a diagonal line. If we rotate this shape clockwise 45 degrees, what basic configuration is created inside a square grid?",
    spatialPattern: [
      ['█', '░', '░'],
      ['░', '█', '░'],
      ['░', '░', '█']
    ],
    options: {
      A: "A vertical line down the center",
      B: "A horizontal line through the middle",
      C: "An upright cross shape",
      D: "An X-shape layout",
      E: "A central diamond structure"
    },
    correctAnswer: 'A',
    explanation: "A top-left to bottom-right diagonal rotated 45 degrees clockwise aligns perfectly with the vertical center axis."
  },
  {
    id: 41,
    subDomain: 'spatial_ccat',
    prompt: "Look at the asymmetrical cross-hair shape below. What is its shape representation after a 270-degree clockwise rotation?",
    spatialPattern: [
      ['░', '█', '░'],
      ['█', '█', '█'],
      ['░', '░', '░']
    ],
    options: {
      A: "A cross pointing down (T-shape pointing down)",
      B: "A cross pointing up (T-shape pointing up)",
      C: "A cross pointing right (T-shape pointing right)",
      D: "A cross pointing left (T-shape pointing left)",
      E: "A symmetrical square cluster"
    },
    correctAnswer: 'C',
    explanation: "Rotating 270 degrees clockwise is equivalent to a 90-degree counter-clockwise rotation. The original T-shape pointing UP rotates left to point RIGHT."
  },
  {
    id: 42,
    subDomain: 'spatial_ccat',
    prompt: "Reflect the pattern shown below across BOTH the horizontal and vertical axes. What is the final configuration?",
    spatialPattern: [
      ['█', '░', '░'],
      ['░', '░', '░'],
      ['░', '░', '░']
    ],
    options: {
      A: "A block in the top-left corner",
      B: "A block in the top-right corner",
      C: "A block in the bottom-left corner",
      D: "A block in the bottom-right corner",
      E: "A block in the center of the grid"
    },
    correctAnswer: 'D',
    explanation: "Reflecting once horizontally shifts the block to the top-right. Reflecting vertically from there shifts it to the bottom-right."
  },
  {
    id: 43,
    subDomain: 'spatial_ccat',
    prompt: "If you slide this 2D pattern 1 unit down and 1 unit to the right, which blocks remain inside the boundaries of our 3x3 grid?",
    spatialPattern: [
      ['░', '░', '░'],
      ['█', '█', '░'],
      ['░', '░', '░']
    ],
    options: {
      A: "One block in the middle center, and another in the middle right",
      B: "One block in the bottom center, and another in the bottom right",
      C: "Both blocks slide out of bounds completely",
      D: "No blocks are shifted",
      E: "A single block in the bottom right corner"
    },
    correctAnswer: 'B',
    explanation: "The original blocks are on the middle-left and middle-center. Shifting down 1 and right 1 puts them on the bottom-center and bottom-right positions."
  },
  {
    id: 44,
    subDomain: 'spatial_ccat',
    prompt: "An L-shape pointing down-right is shown. Rotating it by 90 degrees counter-clockwise yields which design?",
    spatialPattern: [
      ['░', '░', '░'],
      ['░', '█', '░'],
      ['░', '█', '█']
    ],
    options: {
      A: "An L-shape in the top-right corner, pointing right",
      B: "An L-shape pointing up-right",
      C: "An L-shape pointing down-left",
      D: "A straight diagonal block",
      E: "None of the above"
    },
    correctAnswer: 'A',
    explanation: "A bottom-right pointing L-shape rotated counter-clockwise rotates up into the top-right corner, base pointing flat right."
  },
  {
    id: 45,
    subDomain: 'spatial_ccat',
    prompt: "If the shape below is rotated 360 degrees, what is the ultimate layout?",
    spatialPattern: [
      ['█', '░', '█'],
      ['░', '█', '░'],
      ['█', '░', '█']
    ],
    options: {
      A: "The exact same initial layout with no variations",
      B: "An inverted crosshair",
      C: "A single central pixel",
      D: "The corners are empty, center is filled",
      E: "A circular loop of blocks"
    },
    correctAnswer: 'A',
    explanation: "A complete 360-degree rotation returns any shape exactly to its initial orientation."
  },
  {
    id: 46,
    subDomain: 'spatial_ccat',
    prompt: "Mirror this asymmetrical design vertically first (left-to-right), then rotate it 90 degrees clockwise. What is the result?",
    spatialPattern: [
      ['█', '░', '░'],
      ['█', '█', '░'],
      ['░', '░', '░']
    ],
    options: {
      A: "Three blocks forming an upside-down L in the top-left",
      B: "Three blocks forming a backward L in the bottom-right",
      C: "Three blocks forming a right-pointing bracket in the center row",
      D: "Three blocks along the bottom row with one pointing upward",
      E: "A flat vertical line"
    },
    correctAnswer: 'A',
    explanation: "Original: [ [ █ ░ ], [ █ █ ] ] on bottom-left. Mirrored L-to-R: [ [ ░ █ ], [ █ █ ] ] on bottom-right. Clockwise 90-deg: The block moves toward the top-left, forming an upside-down L shape."
  },
  {
    id: 47,
    subDomain: 'spatial_ccat',
    prompt: "Combine the shape below with another shape which has blocks only at the bottom-right corner. How many total blocks are filled in the union?",
    spatialPattern: [
      ['█', '░', '░'],
      ['█', '░', '░'],
      ['█', '░', '░']
    ],
    options: {
      A: "3 blocks",
      B: "4 blocks",
      C: "5 blocks",
      D: "6 blocks",
      E: "9 blocks"
    },
    correctAnswer: 'B',
    explanation: "The original shape has 3 vertical blocks. Adding a single block at the bottom-right yields 3 + 1 = 4 total shaded blocks in the union grid."
  },
  {
    id: 48,
    subDomain: 'spatial_ccat',
    prompt: "If you mirror this horizontal bar along its vertical axis, what is the outcome?",
    spatialPattern: [
      ['░', '░', '░'],
      ['█', '█', '░'],
      ['░', '░', '░']
    ],
    options: {
      A: "A horizontal bar on the middle-right of the screen",
      B: "A horizontal bar unchanged",
      C: "A vertical line",
      D: "A completely packed grid",
      E: "A single central block"
    },
    correctAnswer: 'A',
    explanation: "The horizontal bar covers middle-left and middle-center. Mirroring left-to-right flips it to middle-center and middle-right."
  },
  {
    id: 49,
    subDomain: 'spatial_ccat',
    prompt: "Look at the center T-shape below. Rotating it 180 degrees creates which letter orientation?",
    spatialPattern: [
      ['█', '█', '█'],
      ['░', '█', '░'],
      ['░', '█', '░']
    ],
    options: {
      A: "An upright standard letter T",
      B: "A letter T lying on its right side",
      C: "An inverted upside-down letter T",
      D: "A letter T lying on its left side",
      E: "A crosshair"
    },
    correctAnswer: 'C',
    explanation: "An upright T, when rotated 180 degrees, becomes an inverted, upside-down T pointing downward."
  },
  {
    id: 50,
    subDomain: 'spatial_ccat',
    prompt: "Identify the rotation state of this block array that results in all shaded pixels clustering perfectly in the three top-most squares of the grid:",
    spatialPattern: [
      ['█', '░', '░'],
      ['█', '░', '░'],
      ['█', '░', '░']
    ],
    options: {
      A: "Clockwise 45 degrees",
      B: "Clockwise 90 degrees",
      C: "Counter-clockwise 90 degrees",
      D: "Either B or C",
      E: "Reflecting it horizontally only"
    },
    correctAnswer: 'D',
    explanation: "The original configuration is a vertical bar in the left column. Rotating it 90 degrees either clockwise or counter-clockwise rotates it into a horizontal bar on the top (clockwise if base-anchored or depending on reference index, but universally a 90-degree axial shift)."
  }
];
