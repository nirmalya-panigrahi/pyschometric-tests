# Standardized Psychometric Testing Portal (WPT, CCAT, Raven's, CFIT, PICA, GBA)

A professional-grade, high-fidelity standardized testing suite simulating the **Wonderlic Personnel Test Revised (WPT-R)**, the **Criteria Cognitive Aptitude Test (CCAT)**, **Raven’s Advanced Progressive Matrices**, **Cattell Culture Fair Intelligence Test (CFIT)**, the **Predictive Index Cognitive Assessment (PICA)**, and the **Arctic Shores / HireVue GBA Balloon Analogue Risk Task (BART)**. It measures general mental capability, quantitative analysis, fluid abstract logic, visual sequence reasoning, word analogies, 2D/3D spatial intelligence, and behavioral risk-taking profiling.

## 🌟 Key Application Architecture & Intent

This application translates strict psychometric proctor limits into an elegant, high-performance web experience. Designed with responsive negative spacing, elegant slate-charcoal layouts, and fluid micro-transitions, it provides secure testing modes on any device:

### 🔬 Core Assessments

#### 1. Wonderlic Standard (WPT-R)
- **Time Limit**: Exactly **12 minutes (720 seconds)**.
- **Paced Matrix Layout (`<PacedMatrix/>`)**: Displays a grid index representing current, answered, skipped, and flagged questions under high pacing constraints (average of 14 seconds per question).
- **One-Way Routing Guard**: Blocks backwards navigation using direct index state tracking (`backtrackingAllowed="false"`). Once a question tile is committed or skipped, previous question tiles are locked and cannot be edited.

#### 2. Criteria Aptitude Test (CCAT)
- **Time Limit**: Exactly **15 minutes (900 seconds)**.
- **2D Spatial Block display matrix**: Renders micro 2D spatial arrays to test mental rotations, reflections, and translation logic visually on the fly.
- **Active Keypad Interceptor**: Actively listens to the keystroke buffer on the window, intercepting and blocking mathematical operational symbols (`+`, `-`, `*`, `/`) to guarantee mental-only calculation. Telemetry attempts are logged into the audit list.

#### 3. Raven’s Advanced Progressive Matrices (RAPM)
- **Time Limit**: **45 seconds per item** (Item-paced loop).
- **Layout Variant**: `visual_pattern_grid`
- **Pattern Rendering**: Center-staged 3x3 graphic matrix where the bottom-right block is missing. The user must analyze rotation, spatial addition, and color inversion rules to select from 6 floating visual choice blocks arrayed beneath.

#### 4. Cattell Culture Fair Test (CFIT)
- **Time Limit**: **12 minutes (720 seconds)**.
- **Layout Variant**: `non_verbal_shapes`
- **Shapes Rendering**: Renders purely non-verbal and culture-free items across four layouts: series completion, classification (spotting the odd shape), matrix completion, and topological dot-placement rules. Includes a silent telemetry coordinate-tracking layer logging cursor target offsets.

#### 5. Predictive Index Cognitive Assessment (PICA)
- **Time Limit**: **12 minutes (720 seconds)**.
- **Layout Variant**: `keyboard_speed_optimized`
- **Frictionless Input**: Rapid-fire sorting of 50 items mixing abstract shape sequences, verbal classification strings, and simple arithmetic balancing equations. Binds row numerical keys `1–4` to options `A–D`, and binds the `Spacebar` key to the item-skip function.

#### 6. Arctic Shores / HireVue GBA Balloon Analogue Risk Task (BART)
- **Time Limit**: **3 minutes (180 seconds)**.
- **Layout Variant**: `canvas_physics` simulation of a Balloon Risk task.
- **Game-Based Assessment Interaction**: Users click/tap to pump an interactive 2D canvas balloon. Each click doubles the point multiplier (factor of 2) but scales up the randomized explosive pressure threshold. Saving points secures multipliers; popping the balloon results in a total loss for the round. Records clicks, latency intervals, and max risk limits.

#### 7. SHL Verify G+ Suite Abilities (NEW)
- **Time Limit**: **60 seconds per item** (Item-paced adaptive loop).
- **Layout Variant**: `visual_pattern_grid`
- **Multi-Tiered Adaptive Routing**: Simulates corporate cognitive assessment criteria. Integrates a real-time difficulty router (`adaptiveRouting="true"`). Answering correctly escalates the next question to **HIGH** difficulty, while incorrect selections or timeouts drop the next question to **LOW** difficulty.
- **Modular Tracks**:
  - **Verbal Logic**: Read complex text premises and evaluate logical truth values (True, False, Cannot Say).
  - **Numerical Deduction**: Analyze energy production, regional margins, or financial table structures to compute values and percentage increases.
  - **Inductive Flowcharts**: Track shape lists and coordinate positions through flowchart operator nodes and conditional branching gates.

#### 8. Saville Swift Series
- **Time Limit**: Exactly **4 minutes (240 seconds)**.
- **Layout Variant**: `split_pane`
- **Frozen Split-Pane Reference Layout**: Splits the screen vertically on desktop. The scrollable left panel freezes the master reference data (financial/energy tables or verbal work policies) in view, while the right panel renders the individual questions and multiple-choice options.
- **Sub-question Clustering**: Bundles 4 separate sub-questions to query different variables of the same primary data reference, testing rapid corporate data digestion.

#### 9. Differential Aptitude Test (DAT) (NEW)
- **Time Limit**: Exactly **7 minutes 30 seconds (450 seconds)**.
- **Timer Mode**: `global` (with intermediate section rest screens).
- **Specialized Fields**:
  - **Mechanical Reasoning**: Visual assemblies containing pulleys, gears, and block-and-tackle mechanics.
  - **Clerical Speed**: High-velocity character identification matching complex targets against alphanumeric options.
  - **Space Relations**: 3D geometric folds projecting flat 2D layout patterns into solid cubes and boxes.

#### 10. Korn Ferry Talent Q (NEW)
- **Time Limit**: **60 seconds per item** (Item-paced adaptive loop).
- **Layout Variant**: `split_pane`
- **Multi-Tiered Adaptive Routing**: Answering correctly scales up the next question's table dimensions and depth, while incorrect answers or item timeouts dynamically scale down the complexity and table metrics.
- **Interactive Data Matrix**: Implements a high-density table interface inside a frozen split-pane. Users can live-sort, search-filter columns, and highlight specific grid cells or rows to eliminate irrelevant parameters and cross-reference variables under extreme pressure.

#### 11. Birkman Cognitive Sandbox (NEW)
- **Time Limit**: **10 minutes (600 seconds)**.
- **Layout Variant**: `data_dashboard`
- **Interactive Multi-Chart SVG Dashboard**: Implements three live-rendered SVG vector charts (Customer Funnel progression, Churn/Retention bars, and Financial Overhead lines) bound to live JSON corporate metadata.
- **Precision Coordinate Targeting**: Operates as a gamified cognitive test where the candidate must hover and click precise pixel-coordinates within charts to target and isolate algebraic logical contradictions, zero-division values, and value overflows (e.g., Conversion Rate > 100%). Correct detections award +300 points; misclicks subtract -50 points.

#### 12. Custom SJTs (Attitudes / Behave) (NEW)
- **Time Limit**: **7.5 minutes (450 seconds)**.
- **Layout Variant**: `split_pane`
- **Mock Enterprise Chat Stream Layout**: Simulates modern workspace pressure inside a Slack/Teams-style workspace stream. Prompts detail inter-personal team disputes, operational budget shortages, and ethical compliance issues with detailed characters, roles, and message threads.
- **Clickable Message-Card Reply Blocks**: Response drafts are structured as clickable message reply cards in a split-pane interface. Clicking a card logs telemetric click coordinates and dispatches the selection with an immediate single-click submission.

#### 13. Barrett Values Assessment (BVA) (NEW)
- **Time Limit**: Exactly **10 minutes (600 seconds)**.
- **Allocation Mode**: `kanban_card_sort` implemented inside `<ForcedChoice/>`.
- **Kanban Card Drag-and-Drop sorting**: Users sort a randomized deck of 100 professional core values words (e.g. Accountability, Innovation, Velocity, Autonomy, Synergy) across three vertical tracks: "Core to Me", "Desirable", and "Irrelevant".
- **Dynamic Limit Engine Overlay**: Includes active validation restricting the "Core to Me" track to a maximum limit of **5 cards**, preventing further drops and displaying custom overlay warnings.
- **Visual Definition Metadata**: Displays 4-word professional explanatory tooltips directly on values blocks when hovered.

#### 14. Schwartz Values Questionnaire (SVQ) (NEW)
- **Time Limit**: Exactly **10 minutes (600 seconds)**.
- **Allocation Mode**: Discrete radio-toggle rating matrix inside `<LinearScaler/>` configured with `scaleSteps="9"`.
- **Asymmetric 9-Step Linear Scaler**: Users rate 57 distinct self-direction and behavioral statements across a non-linear 9-point scale ranging explicitly from -1 (Opposed to my values) to 0 (Not important) up to 7 (Of supreme importance).
- **Universal Drivers Matrix**: Real-time aggregation showing average scores across 10 distinct basic human motivational dimensions (Self-Direction, Stimulation, Hedonism, Achievement, Power, Security, Conformity, Tradition, Benevolence, and Universalism).
- **Asymmetric Styling & Audio Feedback**: Positive, neutral, and opposing ratings are uniquely color-coded and trigger specialized Web Audio click responses.

---

## 📂 Project Content Sub-Domains

The workspace provides validated items for each exam:

### WPT-R Pool
1. **Basic Math Word Problems (17 Items)**: Percentages, speed/distance ratios, fractional capacities, pattern predictions, and simple compound deductions.
2. **Vocabulary Word Analogies (17 Items)**: Contrast pairs, raw-material conversions, word categorization, and precise synonyms or antonyms.
3. **Logic & Scrambled Sentences (16 Items)**: Re-arranging letter patterns, unscrambling phrases to verify absolute natural facts, linear height alignments, and syllogisms.

### CCAT Pool
1. **Math & Logic (17 Items)**: Complex numerical progressions, percentage analysis indices, and resource/worker rates solved without long division.
2. **Verbal Ability (17 Items)**: Analogies, word classifications, and advanced word completion prompts.
3. **Spatial Reasoning (16 Items)**: Clockwise/counter-clockwise block rotations, top-to-bottom and left-to-right mirroring, and slide coordinate translation tracking.

### Raven’s Advanced Progressive Matrices Pool
1. **Abstract Sequences (12 Items)**: Paced sequence matrices featuring progressive additions, rotations, and color inversions.

### Cattell Culture Fair (CFIT) Pool
1. **Non-Verbal Geometry (16 Items)**: Formats spanning 4 series, 4 classifications, 4 matrices, and 4 topological dot placement grids.

### Predictive Index Cognitive (PICA) Pool
1. **Frictionless Sort (50 Items)**: High-tempo sequence of 50 items combining logic, verbal classification, and mathematical balancing equations.

### Arctic Shores GBA Pool
1. **Balloon Analogue Risk Task (10 Rounds)**: Sequential behavioral rounds testing optimal balance curves under increasing explosive thresholds.

### SHL Verify G+ Adaptive Pool
1. **Multi-Tiered Item Tree (36 Total Items)**: Covers 12 progressive positions. Each position is loaded with three standalone, difficulty-paired questions (**Low**, **Mid**, and **High**) mapped across **Verbal Logic**, **Numerical Deduction**, and **Inductive Flowchart** tracks.

### Saville Swift Series Pool
1. **Compact Shared Asset Pools (8 Questions)**: Includes two core master assets: one detailed carbon & regional energy production table, and one long-form corporate operations compliance guideline directive. Each master asset is queried by 4 individual sub-questions evaluating details in the split pane.

### DAT Pool (NEW)
1. **Specialized Aptitude Pool (9 Questions)**: Covers 3 Mechanical Reasoning pulleys & gear layouts, 3 high-speed Clerical match strings, and 3 Space Relations 2D unfolding templates.

### Korn Ferry Talent Q Pool (NEW)
1. **Adaptive Numerical Tree (12 Total Items)**: Mapped across 4 position states. Each position contains low, mid, and high difficulty levels of complex variable nested tables, queried by numerical cross-referencing sub-questions.

### Barrett Values Assessment Pool (NEW)
1. **Standalone Core Values dictionary (100 words)**: Covers 100 professional values keywords, each embedded with an exact 4-word definition tag. Tested via a 1-item interactive sorting interface.

---

## 💡 Technical Implementation Details

The workspace contains modular, type-safe files built with React, TypeScript, and Tailwind CSS:

- `/src/types.ts`: Structured types for questions, telemetry logging records, and phase shifts.
- `/src/data/questions.ts`: High-fidelity database containing WPT-R items.
- `/src/data/bva_values.ts`: Comprehensive dictionary of 100 standalone professional core values with 4-word definitions.
- `/src/data/bva_questions.ts`: Aligned question database node for Barrett Values Assessment.
- `/src/data/svq_statements.ts`: Comprehensive pool of 57 distinct self-direction and universal human value statements.
- `/src/data/svq_questions.ts`: Aligned question database node for Schwartz Values Questionnaire.
- `/src/data/ccat_questions.ts`: High-fidelity database containing CCAT items with 2D spatial coordinate pattern grids.
- `/src/data/ravens_questions.ts`: High-fidelity database containing Raven's Matrices items.
- `/src/data/cfit_questions.ts`: High-fidelity database containing CFIT items.
- `/src/data/pica_questions.ts`: High-fidelity database containing PICA items.
- `/src/data/arctic_questions.ts`: Sequential BART rounds data mapped to test formats.
- `/src/data/shl_questions.ts`: High-fidelity database for the SHL multi-tiered adaptive question tree.
- `/src/data/saville_questions.ts`: High-fidelity database for Saville Swift Series.
- `/src/data/dat_questions.ts`: Aligned database for DAT mechanical, clerical, and spatial relations.
- `/src/data/talent_q_questions.ts`: Fully adaptive tree dataset for Korn Ferry Talent Q.
- `/src/components/TestSelectorHero.tsx`: Landing selection hub with custom badges, indicators, and durations.
- `/src/components/WelcomeScreen.tsx`: Modern briefing portal explaining constraints and test-specific rules.
- `/src/components/TimerBanner.tsx`: Sticky real-time countdown banner with active warn indicators.
- `/src/components/PacedMatrix.tsx`: Standard index tracker supporting dynamic layout variants and paced timers.
- `/src/components/ActiveQuestion.tsx`: Visual option selector supporting visual grid layouts, coordinate click telemetry, standard options, verbal passages, numerical reference tables, Inductive flowchart vector graphs, and interactive Talent Q search/sort tables.
- `/src/components/InteractionSandbox.tsx`: Custom HTML5 canvas physics simulator representing BART inflation risks, complete with particle systems and a telemetry dashboard.
- `/src/components/LinearScaler.tsx`: High-fidelity, multi-tiered interactive 9-point asymmetric rating component with discrete radio-toggle segments, responsive progress matrices, audio feedback, and dimension aggregators.
- `/src/components/RavenGraphicRenderer.tsx`: Direct SVG rendering core supporting geometric primitives, fills, striped/dotted overlays, and topological dot coords.
- `/src/components/TrackingOverlay.tsx`: Telemetric click-detector, copy-grab safeguard, and blur sensor.
- `/src/components/FeedbackScreen.tsx`: Detailed scoring results mapped to specialized cognitive intelligence ranges and telemetry analytics.

---

## 🛠️ Testing & Compilation

All elements of the app compile successfully using Vite and can be bundled with:

```bash
npm run build
```

The custom psychometric integrity and structure test suite can be run directly using:

```bash
npm run test
```
