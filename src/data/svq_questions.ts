import { Question } from '../types';

export const SVQ_QUESTIONS: Question[] = [
  {
    id: 1,
    prompt: `Schwartz Values Questionnaire (SVQ): Assess 57 self-direction and value-alignment statements tracking universal human behavioral motivators.`,
    subDomain: 'svq_values',
    options: {
      A: 'Complete Assessment',
      B: 'Review Allocations',
      C: 'Clear and Start Over',
      D: 'Simulate Response Profile'
    },
    correctAnswer: 'A',
    explanation: `Schwartz Values Questionnaire (SVQ): Analyzes standard behavioral motivators including Self-Direction, Stimulation, Hedonism, Achievement, Power, Security, Conformity, Tradition, Benevolence, and Universalism.`
  }
];
