---
type: Note
status: Active
related_to: "[[content-map]]"
---

# Marketing Skills And Distribb Boundary

Decision date: 2026-07-07

Use Distribb internally as the search-led article and draft-calendar layer for Distribo's own marketing. Use Astro MDX in the Distribo codebase as the publishing path. Use the selected Marketing Skills as the messaging and distribution layer.

## Decision

Distribb owns internally:

- SEO opportunity discovery.
- Keyword and search-intent inputs.
- SEO article briefs and drafts.
- Internal linking recommendations.
- Draft storage in the Distribb content calendar.
- Backlink recommendations, if explicitly approved.
- Search analytics for Distribo's own content operation.

Marketing Skills own:

- Product and brand context.
- Tone of voice.
- Customer and competitor language.
- Copy standards.
- Launch and campaign messaging.
- Social repurposing from approved articles.
- Directory and free-tool ideas.
- Recurring promotion and review loops.

Do not install or use `content-strategy` from Marketing Skills for the first phase. Article strategy for Distribo's own marketing should come from Distribb, then be constrained by Distribo positioning, voice, and review standards.

## First Marketing Skills Set

- `product-marketing`
- `customer-research`
- `competitors`
- `competitor-profiling`
- `copywriting`
- `marketing-psychology`
- `social`
- `launch`
- `marketing-plan`
- `directory-submissions`
- `free-tools`
- `marketing-loops`

## Workflow

1. Build the base Distribo marketing context.
2. Use [[distribb-article-pipeline]] to set up Distribb checks and storage.
3. Use Distribb to propose search opportunities and article drafts.
4. Review and edit articles for positioning, accuracy, and voice.
5. Treat approved articles as source material.
6. Use [[astro-mdx-article-publishing-workflow]] to move approved articles into `apps/site` through a branch and PR against `dev`.
7. Use Marketing Skills to generate social posts, landing snippets, newsletter blurbs, launch copy, directory submissions, and free-tool ideas.
8. Later, use `marketing-loops` to turn the review-and-repurpose workflow into a recurring routine with human approval before anything publishes.

## Guardrails

- No auto-publishing in the first phase.
- No autonomous backlink or directory activity without review.
- No generic content-machine framing. This does not mean Distribo will never support publishing; it means publishing should be framed as downstream execution after strategy, campaign planning, and review.
- Keep strategy-first distribution planning as the core Distribo story.
- Store durable decisions and reviewed assets in this vault.
- Move product-build tasks to `/Volumes/Dati/coding/projects/distribo`, not this vault.
- Publish articles by changing `/Volumes/Dati/coding/projects/distribo/apps/site`, opening a PR against `dev`, and promoting to `main` only after review/merge.
