import { Question } from '../types';

export const DAT_QUESTIONS: Question[] = [
  // ==========================================
  // SECTION 1: MECHANICAL REASONING (Q1 - Q3)
  // ==========================================
  {
    id: 1,
    prompt: "In the pulley assembly shown, Driver Wheel A (Medium) rotates Clockwise (CW). Pulley Wheel B is connected to A via a crossed belt, and shares a central shaft with Wheel C (Large). Wheel C is connected to Driven Wheel D (Medium) via a straight belt. In which direction and speed does Wheel C rotate?",
    subDomain: "dat_mechanical",
    options: {
      A: "Clockwise (CW), slower than Wheel A",
      B: "Counter-Clockwise (CCW), slower than Wheel A",
      C: "Clockwise (CW), faster than Wheel A",
      D: "Counter-Clockwise (CCW), faster than Wheel A"
    },
    correctAnswer: "D",
    explanation: "1. Driver Wheel A is CW. The crossed belt to Wheel B reverses the rotation direction, making Wheel B rotate Counter-Clockwise (CCW).\n2. Since Wheel B is smaller than Wheel A, it completes more rotations per minute, rotating faster than A.\n3. Wheel B and Wheel C share a rigid central shaft, which means they must rotate in the same direction and angular speed. Therefore, Wheel C also rotates Counter-Clockwise (CCW) and faster than Wheel A.",
    datArtifact: {
      type: "mechanical",
      mechanical: {
        pulleys: [
          { id: "A", size: "medium", connection: "belt_crossed", rotation: "CW" },
          { id: "B", size: "small", connection: "shaft" },
          { id: "C", size: "large", connection: "belt_straight" },
          { id: "D", size: "medium", connection: "gear" }
        ],
        driverId: "A",
        driverDir: "CW"
      }
    }
  },
  {
    id: 2,
    prompt: "In the 3-gear train shown, Driver Gear A (24 teeth) rotates Clockwise (CW) at 100 RPM. It drives Idler Gear B (36 teeth), which in turn drives Output Gear C (12 teeth). What is the rotation direction and rotational speed of Gear C?",
    subDomain: "dat_mechanical",
    options: {
      A: "Clockwise (CW), 200 RPM",
      B: "Counter-Clockwise (CCW), 200 RPM",
      C: "Clockwise (CW), 50 RPM",
      D: "Counter-Clockwise (CCW), 50 RPM"
    },
    correctAnswer: "A",
    explanation: "1. Gear A (24T) meshes with Gear B, so Gear B rotates Counter-Clockwise (CCW).\n2. Gear B (36T) meshes with Gear C (12T), so Gear C rotates Clockwise (CW) - the idler gear preserves the direction of the driver.\n3. The speed is determined strictly by the ratio of driver teeth to driven teeth, ignoring the intermediate idler: RPM_C = RPM_A * (Teeth_A / Teeth_C) = 100 * (24 / 12) = 200 RPM.",
    datArtifact: {
      type: "mechanical",
      mechanical: {
        gears: [
          { id: "A", teeth: 24, dir: "CW" },
          { id: "B", teeth: 36, dir: "CCW" },
          { id: "C", teeth: 12, dir: "CW" }
        ],
        driverId: "A",
        driverDir: "CW"
      }
    }
  },
  {
    id: 3,
    prompt: "A load is suspended by a two-pulley block-and-tackle system. If the cable is wound around the crank-wheel as illustrated, which crank rotation direction is required to lift the load, and what is the mechanical advantage (MA) of this setup?",
    subDomain: "dat_mechanical",
    options: {
      A: "Clockwise (CW), Mechanical Advantage = 2",
      B: "Clockwise (CW), Mechanical Advantage = 4",
      C: "Counter-Clockwise (CCW), Mechanical Advantage = 2",
      D: "Counter-Clockwise (CCW), Mechanical Advantage = 4"
    },
    correctAnswer: "A",
    explanation: "1. Rotating the crank clockwise (CW) winds the cable onto the spool, pulling the cable and raising the lower moving block.\n2. In a simple two-pulley system where one pulley is fixed and one is movable with two supporting cable segments, the mechanical advantage (MA) is exactly 2, meaning the input effort required is halved.",
    datArtifact: {
      type: "mechanical",
      mechanical: {
        pulleys: [
          { id: "Fixed Pulley 1", size: "medium", connection: "belt_straight" },
          { id: "Movable Pulley 2", size: "medium", connection: "belt_straight" }
        ],
        driverId: "Crank",
        driverDir: "CW"
      }
    }
  },

  // ==========================================
  // SECTION 2: CLERICAL SPEED & ACCURACY (Q4 - Q6)
  // ==========================================
  {
    id: 4,
    prompt: "Compare the target code below against the four options. Find the choice that is an EXACT character-for-character match in casing, symbols, and order.",
    subDomain: "dat_clerical",
    options: {
      A: "7429-8A2-Xp",
      B: "7492-8A2-Xp",
      C: "7492-842-Xp",
      D: "7492-8A2-xp"
    },
    correctAnswer: "B",
    explanation: "The target code is '7492-8A2-Xp'. Option A replaces '92' with '29'. Option C replaces 'A' with '4'. Option D uses lowercase 'x' instead of 'X'. Only Option B is an exact match.",
    datArtifact: {
      type: "clerical",
      clerical: {
        target: "7492-8A2-Xp",
        options: ["7429-8A2-Xp", "7492-8A2-Xp", "7492-842-Xp", "7492-8A2-xp"]
      }
    }
  },
  {
    id: 5,
    prompt: "Find the exact matching string for the given target alphanumeric identifier in the left reference panel.",
    subDomain: "dat_clerical",
    options: {
      A: "Srn_9281-mk_q",
      B: "Srn_9218-mK_q",
      C: "Srn_9281-mK_q",
      D: "Srn-9281-mK_q"
    },
    correctAnswer: "C",
    explanation: "The target code is 'Srn_9281-mK_q'. Option A uses a lowercase 'k'. Option B swaps the digits '81' to '18'. Option D uses a hyphen '-' instead of an underscore '_'. Option C is correct.",
    datArtifact: {
      type: "clerical",
      clerical: {
        target: "Srn_9281-mK_q",
        options: ["Srn_9281-mk_q", "Srn_9218-mK_q", "Srn_9281-mK_q", "Srn-9281-mK_q"]
      }
    }
  },
  {
    id: 6,
    prompt: "Scan the options rapidly to find the perfect character match for the highly complex target key below.",
    subDomain: "dat_clerical",
    options: {
      A: "9032-441-ZXYw-9",
      B: "9023-441-ZXYw-9",
      C: "9032-414-ZXYw-9",
      D: "9032-441-ZXYW-9"
    },
    correctAnswer: "A",
    explanation: "The target is '9032-441-ZXYw-9'. Option B swaps '32' to '23'. Option C swaps '41' to '14'. Option D capitalizes the letter 'w' to 'W'. Option A is the precise match.",
    datArtifact: {
      type: "clerical",
      clerical: {
        target: "9032-441-ZXYw-9",
        options: ["9032-441-ZXYw-9", "9023-441-ZXYw-9", "9032-414-ZXYw-9", "9032-441-ZXYW-9"]
      }
    }
  },

  // ==========================================
  // SECTION 3: SPACE RELATIONS (Q7 - Q9)
  // ==========================================
  {
    id: 7,
    prompt: "The flat 2D folding pattern on the left can be folded into a 3D cube. The pattern consists of shaded (S), blank (W), dot (D), and cross (C) faces. Which of the 3D options A-D shows the correctly folded cube?",
    subDomain: "dat_spatial",
    options: {
      A: "Top: Shaded [S], Front: Dot [D], Right: Cross [C]",
      B: "Top: Dot [D], Front: Blank [W], Right: Blank [W]",
      C: "Top: Shaded [S], Front: Cross [C], Right: Blank [W]",
      D: "Top: Dot [D], Front: Shaded [S], Right: Cross [C]"
    },
    correctAnswer: "B",
    explanation: "In the 2D layout, the Shaded [S] face and the Cross [C] face are opposite each other when folded around the Dot [D] face. Opposite faces can never be adjacent or visible at the same time in a 3D view. Options A, C, and D all show both Shaded [S] and Cross [C] visible, which is impossible. Option B shows the Dot [D] face adjacent to two Blank [W] faces, which is a geometrically valid configuration.",
    datArtifact: {
      type: "spatial",
      spatial: {
        flatPattern: [
          [" ", "S", " "],
          ["W", "D", "W", "W"],
          [" ", "C", " "]
        ],
        faceOptions: {
          A: ["Shaded [S]", "Dot [D]", "Cross [C]"],
          B: ["Dot [D]", "Blank [W]", "Blank [W]"],
          C: ["Shaded [S]", "Cross [C]", "Blank [W]"],
          D: ["Dot [D]", "Shaded [S]", "Cross [C]"]
        }
      }
    }
  },
  {
    id: 8,
    prompt: "Examine the 2D folding template on the left, which has two shaded adjacent panels. When folded fully into a solid 3D box, what is the correct arrangement of the shaded and blank sides?",
    subDomain: "dat_spatial",
    options: {
      A: "A cube with 3 adjacent shaded faces",
      B: "A cube with 2 opposite shaded faces",
      C: "A cube with 2 adjacent shaded faces and 4 blank faces",
      D: "A cube with 2 opposite shaded faces and 4 blank faces"
    },
    correctAnswer: "C",
    explanation: "The template has exactly two shaded panels (marked with 'S') sharing a common edge. When folded, these two panels will remain adjacent, sharing an edge on the 3D cube. There are exactly 4 remaining blank panels. Therefore, it forms a cube with 2 adjacent shaded faces and 4 blank faces.",
    datArtifact: {
      type: "spatial",
      spatial: {
        flatPattern: [
          [" ", "S", " "],
          ["W", "S", "W"],
          [" ", "W", " "],
          [" ", "W", " "]
        ],
        faceOptions: {
          A: ["Shaded [S]", "Shaded [S]", "Shaded [S]"],
          B: ["Shaded [S]", "Blank [W]", "Shaded [S] (Opposite)"],
          C: ["Shaded [S]", "Shaded [S]", "Blank [W]"],
          D: ["Shaded [S]", "Blank [W]", "Blank [W]"]
        }
      }
    }
  },
  {
    id: 9,
    prompt: "The flat pattern contains an arrow (↑) pointing upwards on one face and a dot (•) on another adjacent face as shown. When folded into a 3D box, which direction does the arrow point relative to the dot's face?",
    subDomain: "dat_spatial",
    options: {
      A: "The arrow points directly towards the dot's shared edge",
      B: "The arrow points directly away from the dot's shared edge",
      C: "The arrow points parallel to the dot's shared edge",
      D: "The arrow and dot end up on opposite parallel faces"
    },
    correctAnswer: "A",
    explanation: "The face with the arrow (↑) is positioned directly below the face with the dot (•), with the arrow pointing upwards. When folded, the face with the arrow rotates up 90 degrees, and the arrow points directly towards the crease/shared edge that leads to the dot's face.",
    datArtifact: {
      type: "spatial",
      spatial: {
        flatPattern: [
          [" ", "•", " "],
          [" ", "↑", " "],
          ["W", "W", "W"],
          [" ", "W", " "]
        ],
        faceOptions: {
          A: ["Arrow towards Dot"],
          B: ["Arrow away from Dot"],
          C: ["Arrow parallel to Dot"],
          D: ["Arrow opposite Dot"]
        }
      }
    }
  }
];
