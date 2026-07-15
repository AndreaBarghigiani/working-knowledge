---
type: Note
status: Draft
related_to: "[[marketing-skills-and-distribb-boundary]]"
---

# Distribb Article Pipeline

Use this note as the operating contract for Distribo's internal article and SEO pipeline.

Distribb owns search-led article inputs and the draft calendar. Astro MDX in `/Volumes/Dati/coding/projects/distribo/apps/site` owns public article publishing. Marketing Skills own voice, positioning, review, social repurposing, launch copy, directory ideas, free-tool ideas, and recurring loops after an article is reviewed.

## Current Setup Status

- Vault workflow: defined.
- Distribb skill/API: installed locally at `.agents/skills/distribb/`.
- Distribb API key: stored in local `.env`, ignored by git, file mode `600`.
- Distribb project: verified on 2026-07-07.
  - Project id: `1296`.
  - Business name: Distribo.
  - Website: `https://getdistribo.com`.
  - Status: Active.
  - Language: English (US).
- Distribb publishing settings: Save as Drafts.
- Social media publishing settings: Save as Drafts.
- Google Search Console connection: connected as `sc-domain:getdistribo.com`; 90-day query/page data returned zero impressions on 2026-07-08.
- CMS/blog integration: intentionally not the current publishing path. Public articles should be published as Astro MDX in the Distribo codebase.
- Live site discovery checked on 2026-07-07:
  - `https://getdistribo.com` returns 200.
  - `https://getdistribo.com/blog` returns 404.
  - `https://getdistribo.com/sitemap.xml` returns 404.
  - `https://getdistribo.com/robots.txt` returns 404.
- Backlink network: enabled in Distribb; do not insert network backlinks without explicit approval.
- Publishing and backlink activity: disabled until Andrea explicitly approves it.

## Distribb Prerequisites

Before running live Distribb article work:

1. Create or confirm the Distribb project for Distribo. Done.
2. Complete Distribb onboarding for the primary Distribo website. Done.
3. Connect Google Search Console in Distribb. Done.
4. Add or confirm a discoverable Astro blog route and sitemap in `/Volumes/Dati/coding/projects/distribo/apps/site`.
5. Confirm the Astro MDX destination path and frontmatter contract before moving approved drafts into code.
6. Set Distribb to save articles as drafts, not publish immediately. Done.
7. Export `DISTRIBB_API_KEY` in the shell session that runs API checks, or load it from the local `.env`.

The public Distribb skill currently documents installation as:

```bash
npx skills add Bomx/distribb-skill
```

The API can also be used directly with `curl` and `jq`; local installation is optional.

## Guardrails

- Do not auto-publish.
- Do not start backlink exchange, directory submission, syndication, Microworkers, or outreach without explicit approval.
- Use Distribb content-calendar items as draft tracking only; do not treat Distribb as the public publishing destination.
- Do not frame Distribo as generic content automation.
- Keep the CTA as: join the private beta.
- Use sentence case for article titles and headings; capitalize proper nouns normally.
- Treat every article as a reviewed source asset before deriving social content.

## Storage Model

Store article pipeline material in these locations:

| Stage | Location | Notes |
| --- | --- | --- |
| Distribb setup and workflow notes | `marketing/context/` | Durable decisions and operating rules. |
| SEO audit and keyword research | `marketing/longform/research/distribb/` | GSC audit summaries, keyword exports, internal-link notes, and search opportunity evidence. |
| Article briefs | `marketing/longform/briefs/` | One brief per target article. |
| Distribb draft calendar | Distribb article Draft | Remote draft record keyed by keyword and article id. |
| Draft articles | `marketing/longform/draft/<slug>/index.md` | Local reviewable article draft before approval. |
| Approved articles | `marketing/longform/approved/<slug>/index.md` | Approved source asset, ready for Astro MDX conversion. |
| Published articles | `marketing/longform/published/<slug>/index.md` | Canonical vault record after site publication. |
| Public site article | `/Volumes/Dati/coding/projects/distribo/apps/site` | Astro MDX implementation committed through branch/PR against `dev`. |
| Article derivatives | `marketing/social/drafts/` and `marketing/newsletter/draft/` | Generated only after an article passes review. |

## Article Flow

1. Run Distribb setup checks.
2. Run a GSC-led audit before writing.
3. Save audit findings and keyword opportunities under `marketing/longform/research/distribb/`.
4. Select one article opportunity for the week.
5. Create an article brief under `marketing/longform/briefs/`.
6. Draft the article under `marketing/longform/draft/<slug>/index.md`.
7. Store or update the same draft in Distribb as a Draft content-calendar item.
8. Review for positioning, evidence, voice, and publishing risk.
9. Move approved source assets to `marketing/longform/approved/<slug>/index.md`.
10. Publish through [[astro-mdx-article-publishing-workflow]]: create a branch in `/Volumes/Dati/coding/projects/distribo`, add the article as Astro MDX under `apps/site`, open a PR against `dev`, then merge/promote to `main` when ready to publish.
11. After approval, use [[article-to-distribution-workflow]] to create derivatives.

## First Live Checks

After `DISTRIBB_API_KEY` is available, run read-only setup checks first:

```bash
curl -s -H "Authorization: Bearer $DISTRIBB_API_KEY" \
  https://distribb.io/api/v1/projects | jq .
```

Then, using the project id:

```bash
curl -s -H "Authorization: Bearer $DISTRIBB_API_KEY" \
  "https://distribb.io/api/v1/business-context?project_id=PROJECT_ID" | jq .

curl -s -H "Authorization: Bearer $DISTRIBB_API_KEY" \
  "https://distribb.io/api/v1/integrations?project_id=PROJECT_ID" | jq .

curl -s -H "Authorization: Bearer $DISTRIBB_API_KEY" \
  "https://distribb.io/api/v1/search-console?project_id=PROJECT_ID&days=90&limit=100" | jq .
```

If Search Console is not connected, stop and connect it before keyword or article work.

## Weekly Operating Target

- Minimum article cadence: 1 article per week.
- The weekly article is a durable source asset for downstream distribution.
- LinkedIn and X drafts come after approval through Marketing Skills, not directly from raw Distribb output.
