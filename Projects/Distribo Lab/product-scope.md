# Product Scope

## What The Customer Buys

The customer buys a generated campaign package.

They complete a multi-step form with details such as:

- project description
- campaign goal
- campaign duration
- start date
- target audience
- offer
- channels
- brand voice
- constraints
- existing assets
- publishing capacity

After payment, Distribo generates a ZIP file containing the complete campaign schedule and all generated content.

## What The ZIP Must Do

The ZIP must let the customer answer:

- What is this campaign trying to achieve?
- What should I publish today?
- Where should I publish it?
- What exact copy should I use?
- What supporting notes or assets go with it?
- What has already been published?
- What remains scheduled?
- What changed after I rescheduled or marked something published?

## MVP Non-Goals

The MVP does not need:

- an embedded GUI
- direct platform publishing
- hosted customer dashboards
- real-time collaboration
- automatic social API posting

These can be future layers over the same core package model.

## Operating Loop

```text
User opens ZIP
-> runs today's script or asks an agent
-> sees the exact content due today
-> copies and pastes content into the platform
-> marks the item as published
-> SQLite updates the operational state
-> reports reflect the current schedule
```

## Open Decisions

- Which channels belong in the first deliverable?
- Should the generated package include executable scripts, plain SQL queries, or both?
- Should the package assume Node, Python, or shell-only tooling?
- How much reasoning should be customer-visible?
- What should the SQLite schema guarantee from day one?
- How should a customer reschedule content without breaking the campaign plan?
- How much of Career Crafting `.ops` should be ported versus redesigned?
