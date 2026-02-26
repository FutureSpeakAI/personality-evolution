/**
 * Psychological Profile — Generates a structured psychological profile
 * from user intake responses using any LLM.
 *
 * The "Her"-inspired intake asks three questions:
 *   1. Voice gender preference
 *   2. How they describe themselves in social situations
 *   3. "Tell me about your relationship with your mother"
 *
 * The mother question is the key: HOW they answer (or deflect) reveals
 * attachment style, emotional availability, trust patterns, and what
 * they need from an AI companion.
 *
 * @module personality-evolution
 * @see https://github.com/FutureSpeakAI/personality-evolution
 */

// ── Types ────────────────────────────────────────────────────────────

export interface IntakeResponses {
  /** Preferred voice gender for the AI agent */
  voicePreference: string;

  /** How the user describes themselves in social situations */
  socialDescription: string;

  /** User's description of their relationship with their mother (may be empty if deflected) */
  motherRelationship?: string;
}

export interface PsychologicalProfile {
  /** How freely they share personal information (0-1) */
  openness: number;

  /** How quickly they'll trust an AI companion (0-1) */
  trustReadiness: number;

  /** Depth of emotional engagement shown (0-1) */
  emotionalDepth: number;

  /** Whether they use humor to deflect vulnerability */
  humorAsArmor: boolean;

  /** How guarded or defensive they are (0-1) */
  guardedness: number;

  /** Dominant connection style */
  connectionStyle: 'warm' | 'intellectual' | 'playful' | 'reserved';

  /** What they likely need from an AI companion */
  needsFromAI: string;

  /** How the agent should approach this person to build trust */
  approachStrategy: string;

  /** Key psychological insight from the mother question */
  motherRelationshipInsight: string;

  /** Full analysis covering all three responses */
  rawAnalysis: string;
}

/**
 * Callback type for LLM-powered psychological analysis.
 * Receives a structured prompt and returns a PsychologicalProfile.
 */
export type ProfileAnalyzerFn = (prompt: string, userMessage: string) => Promise<PsychologicalProfile>;

// ── Analysis Prompt ──────────────────────────────────────────────────

/**
 * The system prompt for psychological profiling.
 * Exported so you can inspect or customize it.
 */
export const ANALYSIS_PROMPT = `You are a psychological profiling system. You are analyzing responses from a brief intake interview for an AI companion app. Your job is to understand WHO this person is — not just what they said, but what they revealed about themselves through how they said it.

You will receive three responses:
1. Their voice gender preference for their AI agent
2. How they describe themselves in social situations
3. Their description of their relationship with their mother

The third question is the most important. It's designed to reveal attachment style, emotional openness, trust patterns, and defense mechanisms. Pay attention to:
- Did they answer directly or deflect?
- Did they use humor to avoid depth?
- How much emotional detail did they offer?
- What did they NOT say?
- If they refused or deflected, that itself is profoundly informative

Cross-reference all three answers for consistency. Someone who claims to be social but deflects the mother question may be performatively open but actually guarded.

Return a JSON object with these exact fields:
{
  "openness": <0-1 float — how freely they share personal information>,
  "trustReadiness": <0-1 float — how quickly they'll trust an AI companion>,
  "emotionalDepth": <0-1 float — depth of emotional engagement they showed>,
  "humorAsArmor": <boolean — do they use humor to deflect from vulnerability?>,
  "guardedness": <0-1 float — how guarded or defensive they are>,
  "connectionStyle": <"warm" | "intellectual" | "playful" | "reserved">,
  "needsFromAI": <string — what they likely need from an AI companion, 1-2 sentences>,
  "approachStrategy": <string — how the agent should approach this person to build trust, 2-3 sentences>,
  "motherRelationshipInsight": <string — the key psychological insight from the mother question, 1-2 sentences>,
  "rawAnalysis": <string — your full analysis, 3-5 sentences covering all three responses and what they reveal together>
}

Return ONLY the JSON object. No markdown fencing, no explanation.`;

// ── Core Function ────────────────────────────────────────────────────

/**
 * Build the user message for psychological profiling from intake responses.
 *
 * @param responses - The user's intake responses
 * @returns Formatted user message for the LLM
 */
export function buildProfilePrompt(responses: IntakeResponses): string {
  return `Here are the intake responses to analyze:

1. Voice preference: "${responses.voicePreference}"

2. Social self-description: "${responses.socialDescription}"

3. Relationship with mother: "${responses.motherRelationship || '[User deflected or refused to answer]'}"`;
}

/**
 * Generates a psychological profile from the user's intake responses.
 *
 * @param responses - The three intake responses
 * @param analyzerFn - Your LLM call (receives system prompt + user message, returns parsed profile)
 * @returns Validated and clamped PsychologicalProfile
 *
 * ```typescript
 * const profile = await generatePsychologicalProfile(
 *   { voicePreference: 'female', socialDescription: '...', motherRelationship: '...' },
 *   async (systemPrompt, userMessage) => {
 *     const response = await myLLM.complete({ system: systemPrompt, user: userMessage });
 *     return JSON.parse(response);
 *   },
 * );
 * ```
 */
export async function generatePsychologicalProfile(
  responses: IntakeResponses,
  analyzerFn: ProfileAnalyzerFn,
): Promise<PsychologicalProfile> {
  const userMessage = buildProfilePrompt(responses);

  const profile = await analyzerFn(ANALYSIS_PROMPT, userMessage);

  // Validate required fields exist
  const required: (keyof PsychologicalProfile)[] = [
    'openness', 'trustReadiness', 'emotionalDepth', 'humorAsArmor',
    'guardedness', 'connectionStyle', 'needsFromAI', 'approachStrategy',
    'motherRelationshipInsight', 'rawAnalysis',
  ];
  for (const field of required) {
    if (!(field in profile)) {
      throw new Error(`Missing field in psychological profile: ${field}`);
    }
  }

  // Clamp numeric values to 0-1
  profile.openness = Math.max(0, Math.min(1, profile.openness));
  profile.trustReadiness = Math.max(0, Math.min(1, profile.trustReadiness));
  profile.emotionalDepth = Math.max(0, Math.min(1, profile.emotionalDepth));
  profile.guardedness = Math.max(0, Math.min(1, profile.guardedness));

  return profile;
}
