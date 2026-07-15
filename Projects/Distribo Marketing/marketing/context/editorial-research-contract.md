---
type: Note
status: Draft
related_to: "[[distribb-article-pipeline]]"
---

# Editorial Research Contract

This contract defines the recurring research process for Distribo Marketing's long-form editorial strategy. It is separate from the Distribo product, which currently generates social-first campaign deliverables for solo builders and founders.

## Purpose

Identify recent product-launch patterns and turn them into specific, evidence-backed opportunities for long-form articles about distribution, marketing, and customer learning.

The process is not intended to generate articles automatically. It produces reviewed opportunities that a later article-generation workflow can research and develop.

## Research modes

### 1. Monthly trend discovery

Purpose: identify what solo founders and small teams are launching, which product categories are becoming active, and which verticals or workflows are recurring.

Cadence: once per month, covering the complete previous calendar month.

Comparison: compare the completed month with previous months when enough historical data exists. A comparison window may be three to six months, but it must not replace full-month collection.

Primary sources:

- Product Hunt.
- Peerlist Launchpad.
- BetaList.
- Uneed, StartupBase, and comparable launch directories when relevant.
- Hacker News for technical products and launch discussions when relevant.

Source-specific collection guidance:

- Product Hunt: use the monthly `/leaderboard/monthly/YYYY/M/all` archive. Chrome-rendered scrolling is acceptable when static fetches miss the list. Treat it as ranked visible archive coverage unless full pagination is verified; do not use the maximum visible rank as a monthly launch count.
- Peerlist Launchpad: use ISO week routes covering the month, such as `/launchpad/YYYY/week/NN`. Fully contained weeks can count as month coverage. Overlap weeks must be marked as overlap evidence unless product-level dates are visible.
- Uneed: use `/monthly?date=YYYY-MM`. Chrome rendering may be required; exclude non-product CTA slots from launch counts.
- BetaList: use chronological `?page=` pagination and rediscover page boundaries each run. Record the page range and collection date because pagination shifts.
- StartupBase: use `/launches/monthly/YYYY/M` and scroll until unique product links stabilize.
- Hacker News: keep as a separate technical launch/discussion signal rather than a directly comparable launch-directory denominator.
- Microlaunch: out of scope for the recurring monthly scan unless a stable monthly archive is explicitly reintroduced.

Coverage labels:

- `verified-full-month`: stable monthly archive or defensible complete-month collection.
- `browser-rendered-ranked`: Chrome/rendered ranked archive coverage without a verified complete denominator.
- `browser-rendered-snapshot`: Chrome/rendered snapshot with page bounds that may shift.
- `overlap-window`: weekly or date-window source that overlaps the target month.
- `inaccessible-or-out-of-scope`: unavailable, blocked, or removed from the recurring source set.

Secondary context sources:

- Public founder discussions on Reddit and other relevant communities.

Outputs:

- Monthly trend report.
- Normalized launch and product observations.
- Repeated categories, verticals, workflows, and problems.
- Evidence-backed editorial opportunities.

The trend-discovery mode stops at opportunities. It does not produce article drafts, article research packs, or social content.

### 2. Vertical content research

Purpose: support one selected editorial opportunity with current, experience-based evidence.

Trigger: a trend-discovery opportunity is selected for article development.

Sources may include:

- Articles and case studies.
- Founder posts and launch retrospectives.
- Indie Hackers discussions and build logs.
- Podcasts and founder interviews.
- Newsletters.
- Community threads.
- Documented customer-discovery and distribution experiments.

Research questions:

- How are people in this vertical finding and reaching customers?
- Which channels appear repeatedly in real founder accounts?
- What did founders try that failed or produced weak results?
- What language do founders and customers use to describe the problem?
- Which tactics are specific to the vertical rather than generic startup advice?
- What evidence can support the article's claims?

Outputs:

- Evidence notes with source URLs and dates.
- Reusable quotes or paraphrases with attribution where appropriate.
- Observed distribution patterns.
- Contradictions, limitations, and unanswered questions.
- An article brief or research handoff for the separate content workflow.

## Source roles

Every source must be classified by its role:

- `launch_signal`: a product or launch listing used for trend discovery.
- `founder_experience`: a founder's account of building, launching, distributing, or learning.
- `market_context`: an article, report, interview, newsletter, or discussion that explains a category or market.
- `evidence`: a source selected to support a specific article claim.

A source may have more than one role, but the role used for a particular observation must be explicit.

## Opportunity contract

Every editorial opportunity should contain:

- Specific vertical or product category.
- Target founder or builder profile.
- Customer/problem context.
- Observed distribution or marketing question.
- Why the topic is timely now.
- Supporting launch signals.
- Likely evidence sources for the second research phase.
- Proposed article angle.
- Possible format, such as analysis, teardown, playbook, case-study synthesis, or campaign design.
- Confidence level: low, medium, or high.
- Status: `new`, `reviewed`, `selected`, `handed_off`, or `rejected`.

An opportunity is not an article title alone. It must describe a specific market situation that can support useful research and a defensible point of view.

## Quality rules

- Do not infer a trend from a single visible launch.
- Keep launch counts and evidence counts separate.
- Deduplicate products that appear across multiple platforms.
- Record the collection month and source date.
- Separate product-category popularity from content opportunity.
- Prefer repeated evidence and specific founder experience over generic marketing claims.
- Treat directory rankings, launch votes, and engagement as signals, not proof of business success.
- Do not turn an observed category into a recommendation without enough supporting evidence.
- Do not generate content during trend discovery.
- Do not publish, syndicate, submit, or promote research without explicit approval.
- Do not merge browser-rendered ranked coverage, shifting snapshots, or overlap windows into one exact cross-source denominator without method caveats.

## Handoff to article generation

The handoff occurs only after an opportunity is selected.

1. Freeze the opportunity and its supporting launch evidence.
2. Run vertical content research for articles, posts, podcasts, newsletters, interviews, and relevant discussions.
3. Create the article brief using the evidence and the product-marketing context.
4. Draft and review the article under [[distribb-article-pipeline]].
5. Only after review may the article enter the publishing or distribution workflows.

The editorial research system stores its durable outputs as Markdown files in the vault. It does not require a database, API, or separate research UI.

## Automation

The runnable loop is maintained as the Codex automation `distribo-monthly-launch-trend-discovery`.

- Cadence: monthly on the 2nd at 07:00 local time.
- Scope: the complete previous calendar month.
- Writes: one monthly trend report and one opportunity handoff under `marketing/longform/research/launch-trends/YYYY-MM/`.
- Does not do: article generation, vertical content research, social generation, publishing, or product-repository changes.
- Kill switch: disable the automation in Codex.

## Monthly report shape

Each report should include:

1. Collection scope and source coverage.
2. Launch volume and deduplication notes.
3. Category and vertical distribution.
4. New or accelerating patterns.
5. Founder-experience themes.
6. Notable contradictions or weak signals.
7. Five to ten editorial opportunities.
8. Recommended opportunities for vertical content research.
