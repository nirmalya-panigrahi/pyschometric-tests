import { QUESTIONS } from './src/data/questions';
import { CCAT_QUESTIONS } from './src/data/ccat_questions';
import { RAVENS_QUESTIONS } from './src/data/ravens_questions';
import { CFIT_QUESTIONS } from './src/data/cfit_questions';
import { PICA_QUESTIONS } from './src/data/pica_questions';
import { ARCTIC_QUESTIONS } from './src/data/arctic_questions';
import { SHL_QUESTIONS_TREE } from './src/data/shl_questions';
import { SAVILLE_QUESTIONS } from './src/data/saville_questions';

console.log("🚦 Starting Psychometric Test Suite for all 8 Assessment Pools...");

let failures = 0;

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    failures++;
  } else {
    console.log(`✅ PASSED: ${message}`);
  }
}

// ==========================================
// 1. Validate WPT-R (Wonderlic) Pool
// ==========================================
console.log("\n--- Validating WPT-R (Wonderlic) Questions ---");
assert(QUESTIONS.length === 50, `Expected exactly 50 Wonderlic questions, found ${QUESTIONS.length}`);
const mathCount = QUESTIONS.filter(q => q.subDomain === 'math').length;
const vocabCount = QUESTIONS.filter(q => q.subDomain === 'vocabulary').length;
const logicCount = QUESTIONS.filter(q => q.subDomain === 'logic').length;
assert(mathCount === 17, `Expected exactly 17 Math questions, found ${mathCount}`);
assert(vocabCount === 17, `Expected exactly 17 Vocabulary questions, found ${vocabCount}`);
assert(logicCount === 16, `Expected exactly 16 Logic questions, found ${logicCount}`);

QUESTIONS.forEach((q, index) => {
  const expectedId = index + 1;
  assert(q.id === expectedId, `WPT Question should have ID ${expectedId}, found ${q.id}`);
  assert(q.prompt.length > 5, `WPT Question ${q.id} prompt too short`);
  assert(!!q.options.A && !!q.options.B && !!q.options.C && !!q.options.D && !!q.options.E, `WPT Question ${q.id} must have options A-E`);
  const validAnswers = ['A', 'B', 'C', 'D', 'E'];
  assert(validAnswers.includes(q.correctAnswer), `WPT Question ${q.id} correct answer must be A-E`);
});

// ==========================================
// 2. Validate CCAT Pool
// ==========================================
console.log("\n--- Validating CCAT Questions ---");
assert(CCAT_QUESTIONS.length === 50, `Expected exactly 50 CCAT questions, found ${CCAT_QUESTIONS.length}`);
const ccatMath = CCAT_QUESTIONS.filter(q => q.subDomain === 'math_logic_ccat').length;
const ccatVerbal = CCAT_QUESTIONS.filter(q => q.subDomain === 'verbal_ccat').length;
const ccatSpatial = CCAT_QUESTIONS.filter(q => q.subDomain === 'spatial_ccat').length;
assert(ccatMath === 17, `Expected exactly 17 CCAT Math, found ${ccatMath}`);
assert(ccatVerbal === 17, `Expected exactly 17 CCAT Verbal, found ${ccatVerbal}`);
assert(ccatSpatial === 16, `Expected exactly 16 CCAT Spatial, found ${ccatSpatial}`);

CCAT_QUESTIONS.forEach((q, index) => {
  const expectedId = index + 1;
  assert(q.id === expectedId, `CCAT Question should have ID ${expectedId}, found ${q.id}`);
  assert(q.prompt.length > 5, `CCAT Question ${q.id} prompt too short`);
  assert(!!q.options.A && !!q.options.B && !!q.options.C && !!q.options.D && !!q.options.E, `CCAT Question ${q.id} must have options A-E`);
  const validAnswers = ['A', 'B', 'C', 'D', 'E'];
  assert(validAnswers.includes(q.correctAnswer), `CCAT Question ${q.id} correct answer must be A-E`);
});

// ==========================================
// 3. Validate Raven's Advanced Matrices Pool
// ==========================================
console.log("\n--- Validating Raven’s Advanced Progressive Matrices ---");
assert(RAVENS_QUESTIONS.length === 12, `Expected exactly 12 Raven matrices items, found ${RAVENS_QUESTIONS.length}`);
RAVENS_QUESTIONS.forEach((q, index) => {
  const expectedId = index + 1;
  assert(q.id === expectedId, `Raven item should have ID ${expectedId}, found ${q.id}`);
  assert(q.subDomain === 'abstract_ravens', `Raven question ${q.id} must have 'abstract_ravens' subdomain`);
  assert(!!q.ravenMatrix && q.ravenMatrix.length === 9, `Raven item ${q.id} must have a 3x3 matrix (9 items)`);
  assert(!!q.ravenOptions && Object.keys(q.ravenOptions).length === 6, `Raven item ${q.id} must have exactly 6 visual choices`);
  const validAnswers = ['A', 'B', 'C', 'D', 'E', 'F'];
  assert(validAnswers.includes(q.correctAnswer), `Raven item ${q.id} correct answer must be A-F`);
});

// ==========================================
// 4. Validate Cattell Culture Fair (CFIT) Pool
// ==========================================
console.log("\n--- Validating Cattell Culture Fair (CFIT) Questions ---");
assert(CFIT_QUESTIONS.length === 16, `Expected exactly 16 CFIT non-verbal items, found ${CFIT_QUESTIONS.length}`);
const cfitSeries = CFIT_QUESTIONS.filter(q => q.subDomain === 'cfit_series').length;
const cfitClass = CFIT_QUESTIONS.filter(q => q.subDomain === 'cfit_classification').length;
const cfitMatrix = CFIT_QUESTIONS.filter(q => q.subDomain === 'cfit_matrix').length;
const cfitTopo = CFIT_QUESTIONS.filter(q => q.subDomain === 'cfit_topological').length;

assert(cfitSeries === 4, `Expected exactly 4 CFIT series, found ${cfitSeries}`);
assert(cfitClass === 4, `Expected exactly 4 CFIT classifications, found ${cfitClass}`);
assert(cfitMatrix === 4, `Expected exactly 4 CFIT matrices, found ${cfitMatrix}`);
assert(cfitTopo === 4, `Expected exactly 4 CFIT topological, found ${cfitTopo}`);

CFIT_QUESTIONS.forEach((q, index) => {
  const expectedId = index + 1;
  assert(q.id === expectedId, `CFIT item should have ID ${expectedId}, found ${q.id}`);
  assert(!!q.cfitFormat, `CFIT item ${q.id} must specify cfitFormat`);
});

// ==========================================
// 5. Validate Predictive Index Cognitive (PICA) Pool
// ==========================================
console.log("\n--- Validating Predictive Index Cog (PICA) ---");
assert(PICA_QUESTIONS.length === 50, `Expected exactly 50 rapid-fire PICA questions, found ${PICA_QUESTIONS.length}`);
const picaAbstract = PICA_QUESTIONS.filter(q => q.subDomain === 'pica_abstract').length;
const picaVerbal = PICA_QUESTIONS.filter(q => q.subDomain === 'pica_verbal').length;
const picaMath = PICA_QUESTIONS.filter(q => q.subDomain === 'pica_math').length;
assert(picaAbstract > 0, `PICA abstract question bank empty`);
assert(picaVerbal > 0, `PICA verbal question bank empty`);
assert(picaMath > 0, `PICA math question bank empty`);

PICA_QUESTIONS.forEach((q, index) => {
  const expectedId = index + 1;
  assert(q.id === expectedId, `PICA Question ID mismatch, expected ${expectedId}, found ${q.id}`);
  assert(!!q.options.A && !!q.options.B && !!q.options.C && !!q.options.D, `PICA Question ${q.id} must have options A-D`);
  const validAnswers = ['A', 'B', 'C', 'D'];
  assert(validAnswers.includes(q.correctAnswer), `PICA Question ${q.id} correct answer must be A-D, found: ${q.correctAnswer}`);
});

// ==========================================
// 6. Validate Arctic Shores / HireVue GBA Pool
// ==========================================
console.log("\n--- Validating Arctic Shores / HireVue GBA ---");
assert(ARCTIC_QUESTIONS.length === 10, `Expected exactly 10 rapid BART balloon items, found ${ARCTIC_QUESTIONS.length}`);
ARCTIC_QUESTIONS.forEach((q, index) => {
  const expectedId = index + 1;
  assert(q.id === expectedId, `GBA Item ID mismatch, expected ${expectedId}, found ${q.id}`);
  assert(q.subDomain === 'arctic_shores', `GBA Item ${q.id} must belong to 'arctic_shores'`);
  assert(!!q.options.A && !!q.options.B && !!q.options.C && !!q.options.D, `GBA Item ${q.id} must support GBA options`);
});

// ==========================================
// 7. Validate SHL Verify G+ Suite Pool
// ==========================================
console.log("\n--- Validating SHL Verify G+ Suite Adaptive Trees ---");
const shlPositions = Object.keys(SHL_QUESTIONS_TREE).map(Number);
assert(shlPositions.length === 12, `Expected exactly 12 items in SHL tree, found ${shlPositions.length}`);

shlPositions.forEach((pos) => {
  const levels = ['low', 'mid', 'high'] as const;
  levels.forEach((level) => {
    const q = SHL_QUESTIONS_TREE[pos][level];
    assert(!!q, `Expected question to exist at Position ${pos} [${level}]`);
    assert(q.id === pos, `Expected question ID ${pos}, found ${q.id} at level ${level}`);
    
    // Check track subdomains and constraints
    if (q.subDomain === 'shl_verbal') {
      assert(!!q.passage, `Verbal item at position ${pos} [${level}] must contain a reading passage`);
    } else if (q.subDomain === 'shl_numerical') {
      assert(!!q.tableData, `Numerical item at position ${pos} [${level}] must contain table data`);
      assert(!!q.tableData.headers && q.tableData.headers.length > 0, `Numerical item at position ${pos} [${level}] table headers empty`);
      assert(!!q.tableData.rows && q.tableData.rows.length > 0, `Numerical item at position ${pos} [${level}] table rows empty`);
    } else if (q.subDomain === 'shl_inductive') {
      assert(!!q.flowchartNodes && q.flowchartNodes.length > 0, `Inductive item at position ${pos} [${level}] flowchart nodes empty`);
    }

    // Validate correct answer matches options
    assert(q.correctAnswer in q.options, `Correct answer ${q.correctAnswer} must exist in options for item ${pos} [${level}]`);
  });
});

// ==========================================
// 8. Validate Saville Swift Series Pool
// ==========================================
console.log("\n--- Validating Saville Swift Series Questions ---");
assert(SAVILLE_QUESTIONS.length === 8, `Expected exactly 8 Saville questions, found ${SAVILLE_QUESTIONS.length}`);
const savilleVerbal = SAVILLE_QUESTIONS.filter(q => q.subDomain === 'saville_verbal').length;
const savilleNumerical = SAVILLE_QUESTIONS.filter(q => q.subDomain === 'saville_numerical').length;
assert(savilleVerbal === 4, `Expected exactly 4 Saville Verbal questions, found ${savilleVerbal}`);
assert(savilleNumerical === 4, `Expected exactly 4 Saville Numerical questions, found ${savilleNumerical}`);

SAVILLE_QUESTIONS.forEach((q, index) => {
  const expectedId = index + 1;
  assert(q.id === expectedId, `Saville Question should have ID ${expectedId}, found ${q.id}`);
  assert(q.prompt.length > 5, `Saville Question ${q.id} prompt too short`);
  assert(!!q.options.A && !!q.options.B && !!q.options.C && !!q.options.D, `Saville Question ${q.id} must have options A-D`);
  const validAnswers = ['A', 'B', 'C', 'D'];
  assert(validAnswers.includes(q.correctAnswer), `Saville Question ${q.id} correct answer must be A-D`);
  
  assert(!!q.savilleArtifact, `Saville Question ${q.id} must have a savilleArtifact defined`);
  if (q.savilleArtifact) {
    assert(q.savilleArtifact.type === 'text' || q.savilleArtifact.type === 'table', `Saville Question ${q.id} artifact type must be 'text' or 'table'`);
    assert(q.savilleArtifact.title.length > 5, `Saville Question ${q.id} artifact title must be descriptive`);
    if (q.savilleArtifact.type === 'text') {
      assert(!!q.savilleArtifact.content && q.savilleArtifact.content.length > 10, `Saville Question ${q.id} text content empty or too short`);
    } else {
      assert(!!q.savilleArtifact.tableData, `Saville Question ${q.id} tableData must be defined`);
      if (q.savilleArtifact.tableData) {
        assert(q.savilleArtifact.tableData.headers.length > 0, `Saville Question ${q.id} table headers empty`);
        assert(q.savilleArtifact.tableData.rows.length > 0, `Saville Question ${q.id} table rows empty`);
      }
    }
  }
});

console.log("\n--- ALL TESTS CONCLUSION ---");
if (failures === 0) {
  console.log("🎉 SUCCESS: All 8 Cognitive Assessment Pools (including SHL & Saville Swift) validated with 100% data and structure integrity!");
  process.exit(0);
} else {
  console.error(`💥 FAILURE: ${failures} assertions failed inside test-suite validation.`);
  process.exit(1);
}
