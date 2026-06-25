import { Question } from '../types';

export const BVA_QUESTIONS: Question[] = [
  {
    id: 1,
    prompt: `Barrett Values Assessment: Select and refine your top 5 professional pillars from a curated 100-value dictionary inside a validated Kanban sorting sandbox.`,
    subDomain: 'bva_values',
    options: {
      A: 'Complete Assessment',
      B: 'Review Allocations',
      C: 'Clear and Start Over',
      D: 'Simulate Response Profile'
    },
    correctAnswer: 'A',
    explanation: `Barrett Values Assessment (BVA): Analyzing workplace cultural alignment, personal core drivers, priority metrics, and organizational behaviors alignment.`
  }
];
