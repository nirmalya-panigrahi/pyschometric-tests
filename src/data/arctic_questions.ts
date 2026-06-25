import { Question } from '../types';

export const ARCTIC_QUESTIONS: Question[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  prompt: `Balloon Inflation Task - Round ${i + 1}. Maximize your banked multiplier by pumping the balloon without bursting it.`,
  subDomain: 'arctic_shores',
  options: {
    A: 'Pump Balloon (Double Point Multiplier)',
    B: 'Collect & Save Points (Bank Multiplier)',
    C: 'Acknowledge Pop',
    D: 'Skip Round'
  },
  correctAnswer: 'A',
  explanation: `Round ${i + 1}: High-performance Game-Based Assessment (GBA) analyzing risk tolerance, cognitive processing speed, and response latency.`
}));
