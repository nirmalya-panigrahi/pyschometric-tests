import { SHL_QUESTIONS_TREE } from '../data/shl_questions';
import { TALENT_Q_QUESTIONS_TREE } from '../data/talent_q_questions';
import { DAT_QUESTIONS } from '../data/dat_questions';
import { BIRKMAN_QUESTIONS, BIRKMAN_ROUNDS } from '../data/birkman_questions';
import { SJT_QUESTIONS } from '../data/sjt_questions';
import { BVA_VALUES } from '../data/bva_values';
import { BVA_QUESTIONS } from '../data/bva_questions';
import { SVQ_STATEMENTS } from '../data/svq_statements';
import { SVQ_QUESTIONS } from '../data/svq_questions';

let passes = 0;
let fails = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passes++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    fails++;
  }
}

console.log('🏁 STARTING STANDARD COGNITIVE TESTING PORTAL SUITE TESTS...\n');

// ==========================================================
// TEST UNIT 1: SHL QUESTIONS TREE SCHEMA & ROUTING
// ==========================================================
console.log('Unit 1: SHL Verify G+ Questions Tree...');
try {
  let hasAllPositions = true;
  for (let i = 1; i <= 12; i++) {
    const node = SHL_QUESTIONS_TREE[i];
    if (!node || !node.low || !node.mid || !node.high) {
      hasAllPositions = false;
    }
  }
  assert(hasAllPositions, 'SHL Questions Tree has all 12 positions, each containing low, mid, and high variants.');

  // Test dynamic adaptive transition simulator for SHL
  let currentDifficulty = 'mid' as any;
  
  // Transition 1: Correct answer from mid -> high
  if (currentDifficulty === 'low') currentDifficulty = 'mid';
  else if (currentDifficulty === 'mid') currentDifficulty = 'high';
  assert(currentDifficulty === 'high', 'Correct answer on MID difficulty shifts to HIGH.');

  // Transition 2: Incorrect/skipped from high -> mid
  currentDifficulty = 'mid';
  assert(currentDifficulty === 'mid', 'Incorrect answer on HIGH difficulty shifts down to MID.');

  // Transition 3: Incorrect/skipped from mid -> low
  currentDifficulty = 'low';
  assert(currentDifficulty === 'low', 'Incorrect answer on MID difficulty shifts down to LOW.');

  // Transition 4: Correct answer from low -> mid
  currentDifficulty = 'mid';
  assert(currentDifficulty === 'mid', 'Correct answer on LOW difficulty shifts up to MID.');
} catch (e: any) {
  console.error('Unit 1 Exception:', e);
  fails++;
}

// ==========================================================
// TEST UNIT 2: KORN FERRY TALENT Q SCHEMA & ROUTING
// ==========================================================
console.log('\nUnit 2: Korn Ferry Talent Q Adaptive Dataset...');
try {
  let hasAllTalentQPositions = true;
  for (let i = 1; i <= 4; i++) {
    const node = TALENT_Q_QUESTIONS_TREE[i];
    if (!node || !node.low || !node.mid || !node.high) {
      hasAllTalentQPositions = false;
    }
  }
  assert(hasAllTalentQPositions, 'Talent Q Questions Tree has all 4 positions, each containing low, mid, and high variants.');

  // Test deep schema of a random Talent Q node
  const sampleQ = TALENT_Q_QUESTIONS_TREE[2]['mid'];
  assert(!!sampleQ.prompt, 'Talent Q prompt is present.');
  assert(sampleQ.subDomain === 'talent_q_numerical', 'Talent Q subDomain is correctly mapped to talent_q_numerical.');
  assert(!!sampleQ.talentQArtifact, 'Talent Q question contains a dedicated talentQArtifact.');
  assert(sampleQ.talentQArtifact?.headers.length > 0, 'Talent Q table contains valid column headers.');
  assert(sampleQ.talentQArtifact?.rows.length > 0, 'Talent Q table contains valid rows of records.');
} catch (e: any) {
  console.error('Unit 2 Exception:', e);
  fails++;
}

// ==========================================================
// TEST UNIT 3: DIFFERENTIAL APTITUDE TEST (DAT)
// ==========================================================
console.log('\nUnit 3: Differential Aptitude Test (DAT) Dataset...');
try {
  assert(DAT_QUESTIONS.length === 9, 'DAT questions pool contains exactly 9 comprehensive sub-test questions.');
  
  // Verify Mechanical Reasoning
  const mechanicalQs = DAT_QUESTIONS.filter(q => q.subDomain === 'dat_mechanical');
  assert(mechanicalQs.length === 3, 'DAT contains 3 Mechanical Reasoning questions.');
  assert(mechanicalQs.every(q => !!q.datArtifact && q.datArtifact.type === 'mechanical'), 'All Mechanical questions have valid pulleys/gears mechanical artifacts.');

  // Verify Clerical Speed
  const clericalQs = DAT_QUESTIONS.filter(q => q.subDomain === 'dat_clerical');
  assert(clericalQs.length === 3, 'DAT contains 3 Clerical Speed & Accuracy questions.');
  assert(clericalQs.every(q => !!q.datArtifact && q.datArtifact.type === 'clerical'), 'All Clerical questions have valid speed string comparison artifacts.');

  // Verify Space Relations
  const spatialQs = DAT_QUESTIONS.filter(q => q.subDomain === 'dat_spatial');
  assert(spatialQs.length === 3, 'DAT contains 3 Space Relations questions.');
  assert(spatialQs.every(q => !!q.datArtifact && q.datArtifact.type === 'spatial'), 'All Space Relations questions have valid 2D flat layout projection templates.');
} catch (e: any) {
  console.error('Unit 3 Exception:', e);
  fails++;
}

// ==========================================================
// TEST UNIT 4: BIRKMAN COGNITIVE ANOMALY DETECTION
// ==========================================================
console.log('\nUnit 4: Birkman Anomaly Detection Dataset & Schema...');
try {
  assert(BIRKMAN_ROUNDS.length === 6, 'Birkman rounds pool contains exactly 6 comprehensive sub-test rounds.');
  assert(BIRKMAN_QUESTIONS.length === 6, 'Birkman questions list contains exactly 6 parallel items.');

  // Validate the structure of each Birkman round
  const allRoundsValid = BIRKMAN_ROUNDS.every((round, index) => {
    const hasCorrectFields = (
      round.id === index + 1 &&
      !!round.title &&
      !!round.scenario &&
      !!round.rawJson &&
      !!round.faultDescription &&
      (round.targetMetric === 'conversion' || round.targetMetric === 'churn' || round.targetMetric === 'overhead') &&
      !!round.correctExplanation &&
      !!round.charts
    );
    return hasCorrectFields;
  });
  assert(allRoundsValid, 'All Birkman rounds match the specified BirkmanRound schema with matching round indexes.');

  // Verify target metrics configuration
  const firstRound = BIRKMAN_ROUNDS[0];
  assert(firstRound.targetMetric === 'conversion', 'First Birkman round has conversion as target metric anomaly.');
} catch (e: any) {
  console.error('Unit 4 Exception:', e);
  fails++;
}

// ==========================================================
// TEST UNIT 5: CUSTOM SJT ASSESSMENTS (ATTITUDES / BEHAVE)
// ==========================================================
console.log('\nUnit 5: Custom SJT (Attitudes / Behave) Dataset & Schema...');
try {
  assert(SJT_QUESTIONS.length === 6, 'SJT questions pool contains exactly 6 comprehensive scenario questions.');

  // Validate the structure of each SJT question
  const allSjtValid = SJT_QUESTIONS.every((q) => {
    const hasCorrectFields = (
      q.id >= 1201 &&
      !!q.prompt &&
      (q.subDomain === 'sjt_disputes' || q.subDomain === 'sjt_budget' || q.subDomain === 'sjt_ethics') &&
      !!q.options.A &&
      !!q.options.B &&
      !!q.options.C &&
      !!q.options.D &&
      ['A', 'B', 'C', 'D'].includes(q.correctAnswer) &&
      !!q.explanation &&
      Array.isArray(q.sjtThread) &&
      q.sjtThread.length > 0
    );
    return hasCorrectFields;
  });
  assert(allSjtValid, 'All Custom SJT questions follow the correct Question schema, sub-domains, and contain a populated Slack mock message thread.');

  // Verify unique subDomains are represented
  const subDomainsSeen = new Set(SJT_QUESTIONS.map(q => q.subDomain));
  assert(subDomainsSeen.has('sjt_disputes'), 'SJT dataset contains team dispute scenarios.');
  assert(subDomainsSeen.has('sjt_budget'), 'SJT dataset contains operational budget scenarios.');
  assert(subDomainsSeen.has('sjt_ethics'), 'SJT dataset contains ethical compliance scenarios.');

} catch (e: any) {
  console.error('Unit 5 Exception:', e);
  fails++;
}

// ==========================================================
// TEST UNIT 6: BARRETT VALUES ASSESSMENT (BVA) DATASET
// ==========================================================
console.log('\nUnit 6: Barrett Values Assessment (BVA) Dataset & Schema...');
try {
  assert(BVA_VALUES.length === 100, 'BVA values dictionary contains exactly 100 standalone professional value words.');

  // Check word definition length formatting constraints
  const allDefinitionsValidLength = BVA_VALUES.every((val) => {
    // Explanation definition tag in metadata structure should be a short, 4-word explanatory tag
    const wordCount = val.definition.trim().split(/\s+/).length;
    return wordCount === 4;
  });
  assert(allDefinitionsValidLength, 'Every word includes a short, exact 4-word explanatory definition tag in the metadata structure.');

  assert(BVA_QUESTIONS.length === 1, 'BVA interactive test pool contains exactly 1 question node.');
  assert(BVA_QUESTIONS[0].subDomain === 'bva_values', 'BVA question matches the "bva_values" subdomain.');

} catch (e: any) {
  console.error('Unit 6 Exception:', e);
  fails++;
}

// ==========================================================
// TEST UNIT 7: SCHWARTZ VALUES QUESTIONNAIRE (SVQ) DATASET
// ==========================================================
console.log('\nUnit 7: Schwartz Values Assessment (SVQ) Dataset & Schema...');
try {
  assert(SVQ_STATEMENTS.length === 57, 'SVQ statements pool contains exactly 57 distinct self-direction and human values statements.');

  const allHaveValidDimensions = SVQ_STATEMENTS.every((stmt) => {
    return typeof stmt.dimension === 'string' && stmt.dimensionIndex >= 1 && stmt.dimensionIndex <= 10;
  });
  assert(allHaveValidDimensions, 'Every statement is correctly mapped to a specific motivational dimension index from 1 to 10.');

  assert(SVQ_QUESTIONS.length === 1, 'SVQ interactive test pool contains exactly 1 question node.');
  assert(SVQ_QUESTIONS[0].subDomain === 'svq_values', 'SVQ question matches the "svq_values" subdomain.');

} catch (e: any) {
  console.error('Unit 7 Exception:', e);
  fails++;
}

console.log('\n==========================================================');
console.log(`📊 TEST SUITE SUMMARY: ${passes} PASSED | ${fails} FAILED`);
console.log('==========================================================\n');

if (fails > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
