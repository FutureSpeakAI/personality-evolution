/**
 * personality-evolution — Trait-driven visual identity and psychological profiling for AI agents.
 *
 * Two systems:
 * 1. Personality Evolution — Maps traits to visual parameters that evolve over sessions
 * 2. Psychological Profile — "Her"-inspired intake that profiles users via attachment theory
 *
 * @module personality-evolution
 * @see https://github.com/FutureSpeakAI/personality-evolution
 */

// Personality Evolution — Visual identity from traits
export {
  computeEvolution,
  getMaturityFactor,
  getTraitHueMap,
  getTraitEnergyMap,
  getTraitComplexityMap,
  getTraitWarmthMap,
} from './personality-evolution';

export type { PersonalityEvolutionState } from './personality-evolution';

// Psychological Profile — Attachment-theory-based user profiling
export {
  generatePsychologicalProfile,
  buildProfilePrompt,
  ANALYSIS_PROMPT,
} from './psychological-profile';

export type {
  IntakeResponses,
  PsychologicalProfile,
  ProfileAnalyzerFn,
} from './psychological-profile';
