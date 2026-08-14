# AGENTS.md - Distribo Lab

This project defines the future paid Distribo campaign deliverable.

Treat this folder as a product lab, not as a marketing content vault. The goal is to design a portable ZIP package that customers receive after completing intake and payment.

## Working Model

- The deliverable is generated from intake data.
- The deliverable is downloaded as a ZIP.
- The MVP deliverable has no GUI by design.
- Customers access the campaign through readable files and local scripts.
- Distribo handles generation and scheduling, not direct publishing.
- The customer or their agent copies/pastes content into platforms and marks items as published.

## Canonical Pattern

Use the Career Crafting `.ops` workflow as prior art, but do not copy it blindly. Extract the strongest patterns:

- SQLite-first operational truth
- markdown/content files for human-readable assets
- daily report command
- weekly report command
- publish-state reconciliation
- scheduled vs published status tracking
- warnings for missing metadata or stale files

Improve the shape for a paid deliverable:

- fewer incidental tools
- clearer script names
- cleaner schema
- stronger README guidance
- zip-friendly paths
- stable generated manifests
- explicit handoff instructions

## Boundaries

This lab may contain sample campaign outputs and prototype scripts. It should not contain Distribo's active marketing drafts.

Use `Distribo Marketing` for promoting Distribo itself.
Use `/Volumes/Dati/coding/projects/distribo` for production app code.

## Preferred Deliverable Shape

Start from this conceptual package:

```text
campaign.zip
  README.md
  campaign.db
  campaign.json
  calendar/
    campaign-calendar.csv
    campaign-calendar.ics
  content/
    linkedin/
    x/
    reddit/
    blog/
    newsletter/
  scripts/
    today
    week
    mark-published
    reschedule
    report
  reports/
    campaign-brief.md
    launch-plan.md
    weekly-review.md
```

## Agent Behavior

When working in this project:

- preserve the distinction between lab prototypes and production app code
- make the ZIP structure explicit before implementing scripts
- prefer small, inspectable files over opaque generators
- document assumptions and unresolved product decisions
- keep customer-facing artifacts separate from internal notes
- avoid adding a GUI unless the user explicitly changes the MVP scope
