# Consumer upgrades

## Purpose

`../upgrades/` helps applications using a pinned BDS release move safely to a newer one. It is not merely the repository changelog. Include an initial-adoption baseline and one stable subpage per version transition, including patch releases and a new entry in every future release.

## Content and semantics

- Canonical migration registry: `reference/upgrades.mjs`, oldest first, with exact target/from versions, scope, impact, steps, semantic changes, checks, pitfalls and optional before/after snippets. No invented historical API names or unsupported promise that old binaries remain hosted. Retrospective guidance is grounded in CHANGELOG.md and docs/MIGRATION.md; historical patterns can be superseded, never silently endorsed for a current app.
- `../upgrades/<version>.html` has one H1 and the shared in-flow site menu, target/source version, who is affected, ordered migration work, semantic/name/hook changes, explicit checks, pitfalls, rollback and adjacent transitions. Examples are migration illustrations, not a replacement for complete component recipes. Do not invent missing IDs, services or widget behaviour.
- The index orders latest first but instructs users to review transitions in ascending order from their installed version. Consumers can apply the changes on a branch without shipping superseded intermediate layouts. Distinguish first adoption from an upgrade.
- Common procedure: identify current pinned assets; back up the matched assets and app snapshot; fetch/pin the manifest's exact version; verify SHA-256; replace CSS and optional module together; migrate app markup/selectors/semantics; exercise app workflows, responsive/keyboard/no-script/print/forced-colour requirements; keep a matched rollback rather than mixing releases.
- Semantic names and behaviour contracts must be called out, not buried under visual summaries. Explain when an app is unaffected. Mark historical guidance and later corrections clearly.

## Delivery and discoverability

- Add Upgrades to the same site destination registry used by all documentation pages. Link from Get BDS, README, DESIGN and agent quickstart/discovery.
- Generate hosted pages, `../upgrades.json`, and `docs/UPGRADING.md` from the same registry. Expose current-version and index URLs in the agent manifest with integrity hashes. The JSON contains explicit `from`, `version`, `url` and `kitGuide` fields, not a DTCG/theme API.
- Include offline HTML upgrade pages, JSON and the generated Markdown guide in the ZIP. Rewrite host-only chrome/assets to real kit resources; do not duplicate unrelated live-site primary destinations offline.
- Pages use semantic HTML and shared layout/type/boundary primitives, no client script. Preserve Georgia reading type and whitespace. The pending page-header redesign is not part of this feature.

## Acceptance

Build fails on a missing/current/duplicate/out-of-order transition or drift from the changelog's version list. Verify all guide URLs and next/previous/index links; no-script reading/navigation; 320/390/1440px and enlarged text; real before/after snippets; seven-section migration content; supersession warnings; agent-manifest hashes and complete independently extracted kit links. Do not claim these checklists certify an external application's upgrade: that app owns its testing and data rollback.
