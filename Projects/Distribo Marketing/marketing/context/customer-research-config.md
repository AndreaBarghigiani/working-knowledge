---
type: Note
status: Draft
related_to: "[[product-marketing-context]]"
---

# Customer Research Config

Use this with the installed `customer-research` skill.

## Current Mode

Start in mixed mode:

- Analyze existing vault and product notes first.
- Then gather external language from public communities and competitor reviews when needed.

Do not invent personas from fewer than five independent data points for a segment.

## Initial Research Questions

1. What words do indie builders use when they describe being stuck on distribution?
2. What do they try before they look for campaign planning help?
3. What makes them distrust AI marketing tools?
4. What triggers a move from "I should market this" to "I need a campaign now"?
5. What do they consider a useful marketing outcome before they have large traffic numbers?
6. Which alternatives do they compare: SEO tools, social schedulers, ChatGPT prompts, Notion docs, consultants, or doing nothing?

## Extraction Fields

For every useful research source, capture:

| Field | Notes |
| --- | --- |
| Source | URL, file path, interview, review, or community |
| Date | Date read or source date |
| Segment signal | Indie builder, technical founder, solo founder, small team, marketer |
| Verbatim quote | Exact words only |
| Theme | Pain, trigger, outcome, objection, alternative, vocabulary |
| Confidence | High, medium, or low |
| Implication | What this changes for positioning, copy, product, or content |

## Confidence Rules

- High: 3+ independent sources, unprompted, consistent across similar segments.
- Medium: 2 sources, prompted, or limited to one segment.
- Low: single source or interesting but not yet validated.

## First Synthesis Output

Create:

- Top 5 pain themes.
- Top 5 trigger events.
- Top 5 objections.
- Top 10 exact phrases to reuse.
- Top 10 phrases to avoid.
- 3 candidate personas only if the evidence is strong enough.

## Storage

Store synthesis under:

- `marketing/research/customer/`

Store raw source notes under:

- `marketing/research/customer/raw/`
