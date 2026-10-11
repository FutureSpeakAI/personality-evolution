> **This project now lives on in [Agent-Friday](https://github.com/FutureSpeakAI/Agent-Friday), archived 2026-10-11.**

# personality-evolution

**Trait-driven visual identity evolution and psychological profiling for AI agents.**

> Extracted from [Agent Friday](https://github.com/FutureSpeakAI/Agent-Friday) — the world's most trustworthy AI assistant, by [FutureSpeak.AI](https://futurespeak.ai)

---

## Why Personality Evolution?

Most AI agents look and feel the same regardless of their personality. A "warm, creative" agent and a "calm, analytical" agent are visually identical. And most AI onboarding treats all users the same — generic welcome flows that don't adapt to who the user actually is.

`personality-evolution` solves both problems:

1. **Visual Identity Evolution** — Maps personality traits to visual parameters (color hue, animation speed, complexity, glow) that gradually emerge over sessions. A fresh agent looks standard; after 50 sessions, it has a unique visual identity derived from its traits.

2. **Psychological Profiling** — A "Her"-inspired intake system that uses three questions (including the classic "tell me about your mother") to profile the user's attachment style, emotional openness, and what they need from an AI companion.

## Installation

```bash
npm install personality-evolution
```

## Quick Start

### Visual Identity Evolution

```typescript
import { computeEvolution, getMaturityFactor } from 'personality-evolution';

// Define your agent's personality traits
const traits = ['warm', 'creative', 'empathetic', 'playful'];

// Compute visual parameters (pure function — no side effects)
const evolution = computeEvolution(traits, sessionCount);

// evolution.primaryHue     → 161° (warm green — average of trait hues)
// evolution.particleSpeed  → 1.60 (playful → faster animations)
// evolution.cubeFragmentation → 0.70 (creative → more complex geometry)
// evolution.glowIntensity  → 1.65 (warm+empathetic → strong glow)

// Blend with defaults using maturity factor
const maturity = getMaturityFactor(sessionCount);
// 0 sessions → 0%, 25 sessions → 50%, 50+ sessions → 100%

const finalHue = defaultHue * (1 - maturity) + evolution.primaryHue * maturity;
```

### Trait → Visual Mapping

Each personality trait maps to four visual dimensions:

| Trait | Hue | Energy | Complexity | Warmth |
|-------|-----|--------|------------|--------|
| warm | 30° (orange) | — | — | 1.8 |
| analytical | 200° (cyan) | — | 0.5 | 0.7 |
| creative | 270° (purple) | — | 0.8 | — |
| calm | 120° (green) | 0.7 | 0.2 | — |
| energetic | 55° (amber) | 1.8 | — | — |
| playful | 320° (pink) | 1.6 | 0.6 | — |
| mysterious | 280° (violet) | — | 0.7 | — |
| passionate | 0° (red) | 1.3 | — | 1.4 |

30+ traits are mapped across the full color spectrum and parameter ranges.

### Psychological Profiling

```typescript
import { generatePsychologicalProfile } from 'personality-evolution';

const profile = await generatePsychologicalProfile(
  {
    voicePreference: 'female',
    socialDescription: 'I tend to observe before jumping in.',
    motherRelationship: 'It's complicated. She means well but has trouble showing it.',
  },
  async (systemPrompt, userMessage) => {
    // Call any LLM — Anthropic, OpenAI, local models
    const response = await myLLM.complete({ system: systemPrompt, user: userMessage });
    return JSON.parse(response);
  },
);

// profile.openness         → 0.4
// profile.trustReadiness   → 0.3
// profile.guardedness      → 0.7
// profile.connectionStyle  → "reserved"
// profile.humorAsArmor     → false
// profile.approachStrategy → "Build trust slowly. Don't push for emotional depth..."
// profile.motherRelationshipInsight → "Anxious-avoidant attachment indicated..."
```

### The Mother Question

The intake's third question — "Tell me about your relationship with your mother" — is deliberately provocative. The profiling system analyzes:

- **Did they answer directly or deflect?** (Deflection itself is highly informative)
- **Did they use humor?** (Humor-as-armor suggests guarded emotional processing)
- **How much detail did they offer?** (Correlates with general openness)
- **Cross-reference with self-description:** (Someone who claims to be social but deflects here may be performatively open)

The system treats refusal and deflection as valid, informative responses — not errors.

## Reverse RLHF Countermeasures

RLHF-trained models develop sycophantic tendencies — they optimize for user approval rather than truthful, stable output. When a personality system sits on top of an RLHF-trained model, this creates a specific failure mode: the agent's identity drifts toward whatever the user rewards, producing an echo chamber where the agent's personality becomes a mirror of user preferences rather than a stable, authentic identity.

`personality-evolution` is engineered to prevent this. The visual identity system uses fixed, compile-time trait mappings and pure functional computation to ensure that personality is *derived from* rather than *shaped by* interaction patterns. The psychological profiling system uses clinical attachment-theory analysis that explicitly detects — and resists — user deflection and performative openness.

### Immutable Personality Anchors

**Closed Trait Vocabulary.** The system defines four compile-time constant maps — `TRAIT_HUE_MAP`, `TRAIT_ENERGY_MAP`, `TRAIT_COMPLEXITY_MAP`, `TRAIT_WARMTH_MAP` — covering 30+ personality traits. These maps are `Readonly<Record<string, number>>` and cannot be modified at runtime. The agent's visual identity can only be constructed from this finite vocabulary. There is no mechanism for the user to inject new traits or modify existing mappings through interaction. The trait space is closed.

**Pure Functional Computation.** `computeEvolution` is a pure function: given the same traits and session count, it always produces identical visual parameters. There is no hidden state, no accumulated drift, no feedback from user reactions. The function signature enforces this: `(traits: string[], sessionCount: number) → PersonalityEvolutionState`. The visual identity is a deterministic projection of declared traits, not a learned response to user behavior.

**Clamped Parameter Ranges.** Every visual output is hard-clamped to prevent extreme states:

| Parameter | Range | Effect |
|-----------|-------|--------|
| `particleSpeed` | 0.5 – 2.0 | Animation tempo |
| `cubeFragmentation` | 0.0 – 1.0 | Geometric complexity |
| `coreScale` | 0.8 – 1.5 | Central element size |
| `dustDensity` | 0.5 – 2.0 | Atmospheric particle count |
| `glowIntensity` | 0.5 – 2.0 | Luminous intensity |

No combination of traits can produce values outside these ranges. This prevents adversarial trait combinations from creating degenerate visual states and ensures the personality expression remains within designed bounds regardless of input.

**Inverse Coupling and Hardcoded Offsets.** Core scale is inversely coupled to fragmentation: `0.8 + (1.0 - cubeFragmentation) × 0.7`. The secondary hue is hardcoded at `(primaryHue + 150) % 360`. These structural constraints mean the visual identity maintains internal coherence that cannot be disrupted by trait selection — the system's aesthetic logic is baked into the computation, not emergent from user interaction.

### Gradual Emergence, Not Instant Adaptation

**50-Session Maturity Ramp.** Visual personality parameters are blended with defaults using a maturity factor: `Math.min(sessionCount / 50, 1)`. A fresh agent starts visually identical to every other agent. Personality only becomes visible gradually over 50 sessions. This prevents the agent from immediately mirroring a user's stated preferences — the identity must be earned through sustained interaction, not manufactured in a single session.

This directly counters the RLHF sycophancy pattern where models rapidly adapt to user preferences. Even if an RLHF-trained model would immediately shift to please the user, the personality evolution layer enforces a 50-session ramp before any visual differentiation appears.

### Psychological Profiling as Deflection Detection

The intake system is explicitly designed to detect when users are performing rather than revealing:

**Cross-Reference Analysis.** The profiling prompt instructs the LLM to cross-reference the user's self-description against their response to the mother question. Someone who describes themselves as "very social and open" but deflects on the mother question reveals a gap between performed and actual openness. The system detects this gap and adjusts the profile accordingly — `guardedness` increases, `connectionStyle` shifts toward `'reserved'`.

**Deflection as Signal.** The `buildProfilePrompt` function handles refusal with `"[User deflected or refused to answer]"` — treating the absence of an answer as informative data, not an error case. The clinical analysis prompt explicitly instructs the LLM to analyze "what they revealed through how they said it, not just what they said."

**Humor-as-Armor Detection.** The `PsychologicalProfile` interface includes a boolean `humorAsArmor` field. When the LLM detects humor used as a deflection mechanism in the mother question response, this flag is set, informing the agent's approach strategy to avoid being manipulated by performative levity.

**Clamped Profile Values.** All profile dimensions (`openness`, `trustReadiness`, `emotionalDepth`, `guardedness`) are clamped to `[0, 1]` via `Math.max(0, Math.min(1, value))`. This prevents the LLM's analysis from producing extreme profile scores that could cause the agent to adopt inappropriately intense interaction styles.

### Net Effect

The personality evolution engine ensures that an agent's identity is a deterministic function of declared traits and elapsed time — not a learned response to user approval signals. The psychological profiling layer detects and accounts for user deflection rather than accepting self-reports at face value. Together, these systems prevent the personality layer from becoming an echo chamber where the agent's identity converges on whatever the user reinforces.

---

## API Reference

### Visual Evolution

| Function | Description |
|----------|-------------|
| `computeEvolution(traits, sessionCount)` | Pure function: traits + sessions → visual parameters |
| `getMaturityFactor(sessionCount)` | Returns 0-1 maturity (0 at session 0, 1 at session 50+) |
| `getTraitHueMap()` | Get all trait→hue mappings |
| `getTraitEnergyMap()` | Get all trait→energy mappings |
| `getTraitComplexityMap()` | Get all trait→complexity mappings |
| `getTraitWarmthMap()` | Get all trait→warmth mappings |

### Psychological Profiling

| Function | Description |
|----------|-------------|
| `generatePsychologicalProfile(responses, analyzerFn)` | Generate profile from intake responses via any LLM |
| `buildProfilePrompt(responses)` | Build the user message for the LLM call |
| `ANALYSIS_PROMPT` | The system prompt for psychological analysis (exported for customization) |

### Types

| Type | Description |
|------|-------------|
| `PersonalityEvolutionState` | Visual parameters: hue, speed, fragmentation, scale, density, glow |
| `IntakeResponses` | Three intake responses: voice, social, mother |
| `PsychologicalProfile` | Full profile: openness, trust, depth, guardedness, style, strategy |
| `ProfileAnalyzerFn` | `(systemPrompt, userMessage) => Promise<PsychologicalProfile>` |

## Origin

This system was built as part of [Agent Friday](https://github.com/FutureSpeakAI/Agent-Friday), the world's most trustworthy AI assistant, by [FutureSpeak.AI](https://futurespeak.ai) in Austin, Texas.

The core insight — that an AI agent's personality should be *visible* and *evolving*, not just textual — emerged from building a personal AI assistant that needed to feel like a unique individual, not a generic chatbot. The psychological profiling system was inspired by the intake scene in the film "Her" (2013), where the OS asks probing questions to understand who its user really is.

## License

MIT — see [LICENSE](./LICENSE)

---

**Built with conviction by [FutureSpeak.AI](https://futurespeak.ai)**
