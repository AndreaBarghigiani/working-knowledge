---
type: Note
status: Draft
related_to: "[[campaign-deliverable]]"
---

# Campaign Builder Intake Fields

This maps the current Distribo campaign intake fields from `/Volumes/Dati/coding/projects/distribo`. It should stay aligned with the product code, not invented from marketing assumptions.

Checked: 2026-07-07

## Steps

### Project Basics

Purpose: source, stage, and the action this campaign should create.

Fields:

- Stage: idea, prototype, private beta, public beta, launched, growing.
- Product name.
- Product URL.
- One-sentence description.
- Primary action: join waitlist, try demo, book call, start trial, install app, contact sales, or custom.

### Audience And Pain

Purpose: who the campaign is for and what they already do instead.

Fields:

- Target audience.
- Current alternatives.
- Painful problem.
- Audiences to avoid.

### Positioning And Proof

Purpose: why this should win attention, and what claims are off-limits.

Fields:

- Value proposition.
- Differentiators.
- Known competitors.
- Proof points.
- Claims to avoid.

### Campaign Goal

Purpose: timing, channels, and the shape of the distribution push.

Fields:

- Campaign goal: currently derived from the primary action selected in Project basics.
- Start date.
- Campaign length: 3 days, 7 days, 14 days, 30 days, or custom. Custom is bounded in the current UI between 1 and 180 days.
- Preferred channels: currently X and LinkedIn are active; Reddit and Blog are marked coming soon in the UI.
- Channels to avoid.

The underlying schema also includes waitlist, launch, feedback, first users, paid conversions, SEO content, community validation, and custom goals; plus broader channel options such as Reddit, Indie Hackers, Product Hunt, email, newsletter, blog, Dev.to, Hashnode, Peerlist, and custom. The live UI is narrower than the schema.

### Voice And Outputs

Purpose: voice constraints and the markdown pack formats to generate.

Fields:

- Tone: founder-led, technical, educational, direct, playful, polished, community-first.
- Content formats: social posts, threads, community posts, newsletter, longform article, launch copy, checklists.
- Must mention.
- Do not mention.
- Pack size: small, standard, expanded.

## Product Notes

- The field-based form is the first implementation path.
- An AI interview route is deferred, but should eventually fill the same internal campaign intake object.
- Each step can run focused AI review and produce suggestions, missing information, contradictions, and follow-up questions.
- The sidebar summary should track product summary, target audience, problem and value proposition, campaign goal, selected channels, channels to avoid, known competitors, constraints, proof points, open questions, and weak assumptions.

## Marketing Implications

- Public copy can safely describe the form as guided and reviewable.
- Do not imply every channel is available in the live MVP until the UI supports it.
- Do not imply fixed 30-day campaigns.
- The strongest promise remains: enter a project, review the strategy, download an agent-ready campaign package.
