---
type: Note
status: Active
related_to: "[[distribb-article-pipeline]]"
---

# Astro MDX Article Publishing Workflow

Use this workflow when an article draft is ready to move from Distribb/vault review into the public Distribo site.

Distribb is the draft-calendar and SEO-context layer. The public publishing source of truth is the Distribo codebase:

`/Volumes/Dati/coding/projects/distribo/apps/site`

## Contract

- Keep the article draft in Distribb as `Draft` while it is being reviewed.
- Keep the reviewable source draft in this vault under `marketing/longform/draft/<slug>/index.md`.
- Move approved source assets to `marketing/longform/approved/<slug>/index.md`.
- Publish only by adding/updating Astro MDX in the Distribo codebase.
- Use a new git branch for each article.
- Open a PR against `dev`.
- Merge/promote to `main` only when the article is ready to go live.

## Inputs

- Distribb article id, keyword, title, slug, and meta description.
- Approved vault draft.
- Source notes and claim checks.
- Astro MDX destination path and frontmatter schema from `apps/site`.
- Any required image or asset path.

## Preflight

Before touching the codebase:

- Confirm the vault draft is approved for publication.
- Confirm the keyword and slug.
- Confirm no backlink-network links are required unless explicitly approved.
- Confirm the article CTA is `join the private beta`.
- Confirm the article does not frame Distribo as generic content automation.
- Inspect the current `apps/site` blog/content structure before choosing the final file path or frontmatter shape.

## Codebase Flow

Run this from `/Volumes/Dati/coding/projects/distribo`:

1. Update from the current base branch.
2. Create a branch, for example `codex/article-saas-prelaunch-marketing`.
3. Inspect the existing `apps/site` article/content pattern.
4. Convert the approved draft to MDX using the existing frontmatter and component conventions.
5. Add the MDX article under the correct `apps/site` content path.
6. Add or reference images/assets only if needed.
7. Run the narrow site checks used by the Distribo repo.
8. Commit the article.
9. Open a PR against `dev`.
10. After review, merge to `dev`.
11. Promote/merge `dev` to `main` when ready to publish.

## After Publication

- Move or copy the vault record to `marketing/longform/published/<slug>/index.md`.
- Add the published URL when available.
- Keep the Distribb article id in frontmatter for traceability.
- Use [[article-to-distribution-workflow]] only after the article is approved or published.

## Do Not

- Do not publish directly from Distribb for now.
- Do not connect CMS publishing as a shortcut around the Astro flow.
- Do not push directly to `main`.
- Do not insert backlink-network URLs unless Andrea explicitly approves them.
- Do not generate social derivatives before the article clears review.
