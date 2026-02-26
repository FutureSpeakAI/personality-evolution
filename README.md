# personality-evolution

**Trait-driven visual identity evolution and psychological profiling for AI agents.**

> Extracted from [Agent Friday](https://github.com/FutureSpeakAI/Agent-Friday) — the AGI OS by [FutureSpeak.AI](https://futurespeak.ai)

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

This system was built as part of [Agent Friday](https://github.com/FutureSpeakAI/Agent-Friday), the world's first AGI OS, by [FutureSpeak.AI](https://futurespeak.ai) in Austin, Texas.

The core insight — that an AI agent's personality should be *visible* and *evolving*, not just textual — emerged from building a personal AI assistant that needed to feel like a unique individual, not a generic chatbot. The psychological profiling system was inspired by the intake scene in the film "Her" (2013), where the OS asks probing questions to understand who its user really is.

## License

MIT — see [LICENSE](./LICENSE)

---

**Built with conviction by [FutureSpeak.AI](https://futurespeak.ai)**
