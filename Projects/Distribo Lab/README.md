# Distribo Lab

Distribo Lab is the design and prototyping workspace for the paid Distribo campaign deliverable.

This project is separate from `Distribo Marketing`. The marketing vault is for promoting Distribo itself. This lab is for defining the customer-facing package that Distribo generates after a user completes intake and purchases a campaign.

## Scope

The paid deliverable is a portable campaign workspace delivered as a ZIP file. It is produced from a multi-step intake form that captures project details, campaign goals, duration, start date, audience, offer, channels, constraints, and any supporting assets.

The MVP intentionally does not include a GUI inside the downloaded package. Instead, the ZIP should provide:

- human-readable campaign files
- generated platform-specific content
- a campaign schedule
- SQLite as the operational schedule and status source
- scripts that let the user or an agent ask what to publish today
- scripts to mark items as published, reschedule items, and produce reports

Distribo does not publish or schedule directly for the customer in the MVP. Distribo generates the schedule and content. The customer copies and pastes into each platform, then updates the local package state.

## Product Boundary

Use this lab for:

- designing the canonical ZIP structure
- defining the SQLite schema
- prototyping daily and weekly campaign scripts
- selecting which Career Crafting `.ops` patterns should be reused
- designing Distribo-specific agent skills
- creating sample campaign packages
- documenting the generation flow from intake to ZIP

Do not use this lab for:

- Distribo's own marketing calendar
- longform/social drafts promoting Distribo
- production application code
- payment, auth, or web app implementation

Those belong in `Distribo Marketing` or `/Volumes/Dati/coding/projects/distribo`.

## Core Principle

Markdown is the content surface. SQLite is the operational truth. Scripts are the interface.

The downloadable campaign should be useful to a human opening the files directly and to an agent operating the campaign through scripts.
