/**
 * Basic usage example for personality-evolution
 *
 * Run with: npx ts-node examples/basic-usage.ts
 */

import {
  computeEvolution,
  getMaturityFactor,
  getTraitHueMap,
  generatePsychologicalProfile,
  buildProfilePrompt,
  ANALYSIS_PROMPT,
} from '../src';

async function main() {
  console.log('=== Personality Evolution Demo ===\n');

  // ── 1. Compute Visual Evolution ───────────────────────────────────

  // A warm, creative agent
  const warmCreative = computeEvolution(
    ['warm', 'creative', 'empathetic', 'playful'],
    25,
  );
  console.log('Warm+Creative agent (25 sessions):');
  console.log(`  Primary hue: ${warmCreative.primaryHue.toFixed(0)}° (${hueToColor(warmCreative.primaryHue)})`);
  console.log(`  Secondary hue: ${warmCreative.secondaryHue.toFixed(0)}°`);
  console.log(`  Particle speed: ${warmCreative.particleSpeed.toFixed(2)}`);
  console.log(`  Fragmentation: ${warmCreative.cubeFragmentation.toFixed(2)}`);
  console.log(`  Glow intensity: ${warmCreative.glowIntensity.toFixed(2)}`);
  console.log(`  Maturity: ${(getMaturityFactor(25) * 100).toFixed(0)}%`);
  console.log();

  // A calm, analytical agent
  const calmAnalytical = computeEvolution(
    ['calm', 'analytical', 'precise', 'patient'],
    50,
  );
  console.log('Calm+Analytical agent (50 sessions):');
  console.log(`  Primary hue: ${calmAnalytical.primaryHue.toFixed(0)}° (${hueToColor(calmAnalytical.primaryHue)})`);
  console.log(`  Secondary hue: ${calmAnalytical.secondaryHue.toFixed(0)}°`);
  console.log(`  Particle speed: ${calmAnalytical.particleSpeed.toFixed(2)}`);
  console.log(`  Fragmentation: ${calmAnalytical.cubeFragmentation.toFixed(2)}`);
  console.log(`  Glow intensity: ${calmAnalytical.glowIntensity.toFixed(2)}`);
  console.log(`  Maturity: ${(getMaturityFactor(50) * 100).toFixed(0)}%`);
  console.log();

  // ── 2. Maturity Progression ───────────────────────────────────────

  console.log('Maturity progression:');
  for (const sessions of [0, 5, 10, 25, 50, 100]) {
    const m = getMaturityFactor(sessions);
    console.log(`  ${sessions} sessions → ${(m * 100).toFixed(0)}% evolved`);
  }
  console.log();

  // ── 3. Blending Default → Evolved ─────────────────────────────────

  const defaultHue = 200; // Standard cyan
  const evolution = computeEvolution(['passionate', 'bold', 'energetic'], 30);
  const maturity = getMaturityFactor(30);
  const blendedHue = defaultHue * (1 - maturity) + evolution.primaryHue * maturity;
  console.log(`Blended hue at 30 sessions: ${blendedHue.toFixed(0)}° (default=${defaultHue}°, evolved=${evolution.primaryHue.toFixed(0)}°)\n`);

  // ── 4. Available Trait Mappings ───────────────────────────────────

  const hueMap = getTraitHueMap();
  console.log(`Available traits: ${Object.keys(hueMap).length} mapped to hue values`);
  console.log(`  Examples: warm→${hueMap.warm}°, analytical→${hueMap.analytical}°, creative→${hueMap.creative}°\n`);

  // ── 5. Psychological Profiling (Mock) ─────────────────────────────

  console.log('=== Psychological Profile Demo ===\n');

  // Mock LLM analyzer
  const mockAnalyzer = async (systemPrompt: string, userMessage: string) => {
    console.log(`[Mock LLM] Received ${systemPrompt.length}-char system prompt`);
    console.log(`[Mock LLM] Analyzing: ${userMessage.slice(0, 80)}...`);

    return {
      openness: 0.7,
      trustReadiness: 0.6,
      emotionalDepth: 0.8,
      humorAsArmor: false,
      guardedness: 0.3,
      connectionStyle: 'warm' as const,
      needsFromAI: 'A companion who matches their emotional depth without being overwhelming.',
      approachStrategy: 'Start with genuine warmth. This person is ready for connection but values authenticity — avoid performative friendliness.',
      motherRelationshipInsight: 'Secure attachment indicated — they describe the relationship with nuance, acknowledging both positives and challenges.',
      rawAnalysis: 'This person demonstrates healthy emotional availability. They chose a female voice preference aligned with nurturing instincts. Their social description shows genuine extraversion, and the mother question reveals secure attachment with appropriate boundaries.',
    };
  };

  const profile = await generatePsychologicalProfile(
    {
      voicePreference: 'female',
      socialDescription: 'I love meeting new people. I tend to be the one asking questions.',
      motherRelationship: 'We\'re close. She taught me to be independent but always made sure I knew she was there.',
    },
    mockAnalyzer,
  );

  console.log(`\nProfile results:`);
  console.log(`  Openness: ${profile.openness}`);
  console.log(`  Trust readiness: ${profile.trustReadiness}`);
  console.log(`  Emotional depth: ${profile.emotionalDepth}`);
  console.log(`  Guardedness: ${profile.guardedness}`);
  console.log(`  Connection style: ${profile.connectionStyle}`);
  console.log(`  Humor as armor: ${profile.humorAsArmor}`);
  console.log(`  Needs from AI: ${profile.needsFromAI}`);
  console.log(`  Approach strategy: ${profile.approachStrategy}`);
}

function hueToColor(hue: number): string {
  if (hue < 30) return 'red';
  if (hue < 60) return 'orange';
  if (hue < 90) return 'yellow';
  if (hue < 150) return 'green';
  if (hue < 210) return 'cyan';
  if (hue < 270) return 'blue';
  if (hue < 330) return 'purple';
  return 'red';
}

main().catch(console.error);
