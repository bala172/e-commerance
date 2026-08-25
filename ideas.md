# AI Health Assistant — Design Direction

## Three stylistic approaches

### Theme Name: Quiet Clinical
Very calm, editorial healthcare design with warm neutrals, sea-glass teal, and generous whitespace. The interface feels trustworthy and human without becoming sterile.
**Probability:** 0.07

### Theme Name: Vital Signal
A high-contrast midnight interface with vivid coral signal accents and expressive data visualizations. It feels like a focused care command center for fast decisions.
**Probability:** 0.03

### Theme Name: Soft Utility
A friendly, rounded wellness companion with pastel surfaces, playful illustrations, and a softer consumer-app sensibility. It prioritizes approachability over clinical authority.
**Probability:** 0.08

## Selected direction: Quiet Clinical

### Design Movement
Contemporary editorial healthcare, borrowing from Swiss information design and Japanese hospitality: disciplined rhythm, calm surfaces, precise typographic hierarchy, and small moments of warmth.

### Core Principles
1. Make safety visible: explain limits, confidence, and next steps without alarmism.
2. Use whitespace as breathing room: keep the consultation flow focused and low-cognitive-load.
3. Balance clinical precision with human warmth through softened geometry and tactile color.
4. Let data feel legible rather than technical: clear labels, gentle progress states, and short guidance blocks.

### Color Philosophy
Use a bone-white canvas as the quiet baseline, ink-blue for trust and legibility, sea-glass teal for active guidance, and a single apricot signal for attention. The palette should feel like daylight through a clinic window: calm enough for uncertainty, distinct enough for action. Avoid purple gradients, generic healthcare blue, and overly glossy surfaces.

### Layout Paradigm
A persistent left rail anchors the product like a care journal, while the main consultation area uses a wide editorial column with a staggered insight rail. On smaller screens the rail collapses into a compact top bar, preserving the same hierarchy without forcing a centered landing-page layout.

### Signature Elements
- A small pulse-line motif used as a brand signature in the wordmark, empty states, and status indicators.
- Soft paper-like surfaces with fine grain, hairline dividers, and offset apricot markers.
- “Care context” modules that pair a plain-language label with a compact structured value.

### Interaction Philosophy
Interactions should reassure and clarify. Buttons respond with a tiny press-in and color shift, assistant messages arrive with a subtle rise, and any non-functional action explains itself in a toast or inline status rather than silently failing.

### Animation
Use short, ease-out transitions under 240ms for hover, focus, tab changes, and message entry. Stagger consultation insight cards by 50ms on first load. Animate only opacity and transform; respect reduced-motion preferences. No decorative looping motion besides a restrained pulse on the live status dot.

### Typography System
Use Fraunces for display moments and section headlines, with DM Sans for interface text, labels, and body copy. Headlines should be sentence case, slightly tight, and never all caps. Metadata uses small DM Sans with increased tracking; primary content uses 15–16px line-height around 1.5.

### Brand Essence
A safety-first health companion for everyday questions, designed for people who want clarity before they decide what to do next.
**Personality:** grounded, observant, reassuring.

### Brand Voice
Headlines are direct and humane. CTAs are specific and calm. Microcopy explains what happens next without promising diagnosis.

Example lines:
- “Let’s make sense of what you’re feeling.”
- “Share the details that would help a clinician understand the context.”

### Wordmark & Logo
A custom lowercase wordmark with a thin pulse line threading through the “a” in aria, paired with a compact abstract mark: two offset arcs meeting a single heartbeat notch. The mark should work without text and remain recognizable at favicon size.

### Signature Brand Color
**Sea-glass teal — `#2F8F83`**. It owns the active-care moment: calm enough to trust, saturated enough to guide.

## Implementation reminder
This is a frontend-only prototype. Consultation replies are local demo responses and should be presented as informational guidance, not diagnosis. The UI is intentionally structured so the REST API layer can later replace the local response function without changing the interaction model.
