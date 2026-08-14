# Canonical ZIP Draft

This is the starting point for the customer campaign package structure.

```text
campaign/
  README.md
  campaign.json
  campaign.db

  intake/
    normalized-brief.md
    assumptions.md
    open-questions.md

  strategy/
    campaign-goal.md
    audience.md
    positioning.md
    channel-plan.md

  calendar/
    campaign-calendar.csv
    campaign-calendar.ics

  content/
    linkedin/
      draft/
      published/
    x/
      draft/
      published/
    reddit/
      draft/
      published/
    blog/
      draft/
      published/
    newsletter/
      draft/
      published/

  scripts/
    today
    week
    mark-published
    reschedule
    report

  reports/
    campaign-summary.md
    launch-plan.md
    weekly-review.md
```

## Notes

- `campaign.db` is the operational source of truth.
- Markdown files are the customer-readable content surface.
- Calendar exports are interoperability surfaces, not the source of truth.
- Scripts are the primary no-GUI interface for humans and agents.
- The structure should stay zip-friendly and runnable from a local folder.
