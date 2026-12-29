# BDS migration notes

For consumer-facing, per-version actions and verification, use the hosted `../upgrades/` section or the kit's `UPGRADING.md` and offline `upgrades/index.html`. This file retains the repository migration history; generated guides distinguish historical/superseded patterns from current recommendations.

## 0.10.2 — Compact form rows

No required markup changes. Single selects now draw the inset arrow with CSS gradients, so a self-only image policy can stay in place. Add `data-align="end"` to a cluster of individually labelled fields and default-size buttons to align their controls on each line. Other clusters retain their alignment. Check native date inputs on narrow screens and keyboard focus in open disclosures.

## 0.10.1: interactive focus only

No markup migration for native controls or standard panes. The 0.10.1 policy supersedes the earlier scroll-region exception: neither scrolling nor `.bds-focusable[tabindex]` alone grants a focus ring. Keep skip targets and named keyboard scroll regions focusable. Prefer a real button or link for actions; audit custom widgets for the right role and complete keyboard handling. Retest with BDS Check 0.1.1.

Optional: `.bds-input-group` now joins adjacent buttons to a field and accepts a toolbar before a textarea. Remove local layout overrides and verify narrow widths if you already used these combinations. Unit prefixes and suffixes need no changes.

## 0.10.0: versioned contracts

Tab examples now put the accessible name on `nav.bds-tab-list`. The controller preserves its `aria-label` or `aria-labelledby` when promoting it to a tablist. A wrapper label remains a fallback; move that name to the navigation to support the unenhanced page as well.

No checker installation or runtime migration is required. To adopt BDS Check, retain the complete verified kit, pin its manifest digest separately and select checks for the available evidence. Do not apply 0.10.0 contracts to older assets. The checker and BDS have separate version numbers and update paths.

For copied examples, use `role="group"` on a labelled scrollable `pre`. Put the action and item name on the drag button and replace the grip character with a decorative SVG. No class names changed.

## 0.9.3: mixed workspace rails

No change for ordinary destination links or single-sidebar shells. Replace each dual-purpose rail anchor with a named hidden button carrying `aria-controls="list-id"`. Put the old URL first in the matching sidebar list. Keep lists in flow without JS. Remove competing click handlers and test the new button separately from the destination. See the 0.9.3 guide for markup and rollback.

## 0.9.2: Common workflows and workspace examples

No consumer changes required. The single-sidebar demo no longer includes its local Help dialog; the generic floating-action and drawer patterns remain available. Invoice actions and project history are demo code, not BDS module hooks. Use the rail and sidebar examples in the workspace reference when choosing how to combine panes.

## 0.9.1: tools alongside the work

No markup migration required. Stop assuming the end tool becomes modal below 80rem. From 30rem it is non-modal and uses available space beside the main column. Below 30rem it occupies the entire viewport. Test keyboard focus and exposed page controls with the tool open. Match CSS and module versions. Standard UI durations are now 60/80/100ms.

## 0.9.0: optional multi-pane workspace

No existing app needs markup changes. Keep the single-sidebar shell and its original example ID. Only for a route that needs separate scrolling work areas, use the new `composition-multi-pane` recipe with matched CSS and module. Replace the layout on that route; do not nest the controllers. Test focus, resized drawers and state retention. See the 0.9.0 consumer guide for the complete steps and rollback.

## 0.8.4: layout width belongs to the component

No required markup changes. Pairs, columns and documents use local width, including outside a page wrapper. Remove obsolete page-wide overrides after checking your app. Keep the input label complete: joined fields stack below 14rem. Check long links, keyboard operation and actual content widths at enlarged text. See the 0.8.4 upgrade guide for thresholds and checks.

## 0.8.3: wordmarks, disclosures and mixed sites

Keep inline accents in the brand and inline metadata in the native summary. Review local sizing workarounds. A site with shallow and deep routes can share one in-flow site header and add a full-height section sidebar only to deep routes. App-owned sticky tools and history still need separate review.

## 0.8.2: demo diversity and interactive-only focus rings

Only Common remains the primary-sidebar demo; Fieldnotes, Relay and Elsewhere now show horizontal product navigation. This is not a mandate to remove sidebars from consuming apps. The shared shell API and Reference's full-height secondary sidebar are unchanged. Fieldnotes is script-free; Relay/Elsewhere update fragment-current states in app-owned code, not a new BDS controller.

The broad `[tabindex]:focus-visible` rule is replaced by interactive-target styling. Native controls/links, summaries, editors and keyboard-scrollable code/table regions retain rings. Audit custom controls that previously depended on tabindex alone: use a real native control where possible, or opt in with `.bds-focusable[tabindex]` plus correct semantics, naming and keyboard handling. Layout/reading targets should not opt in. Keep tabindex=-1 where skip/validation focus needs it; do not blur targets or suppress control outlines globally. Test keyboard, pointer, native dialog return, enlarged text and forced colours.

## 0.8.1: full-height sidebars by default

The 0.8.0 below-header secondary layout was rejected. Primary and secondary enhanced shell sidebars now use the same fixed viewport-top-to-bottom geometry. Move an existing site header from before the shell to the start of `.bds-app-main`; it then sits beside navigation and shares the content's hide/reopen offset. The repository helper's optional `header` argument emits this placement. Remove local sticky/grid/header-offset workarounds. `data-sidebar-layout=section` can remain as scope metadata, but no longer changes height/placement. Mobile modal and no-script reading behaviour are unchanged. No new module behaviour or dependency is required. This correction does not implement the pending header-intro redesign.

## 0.8.0: primary site menu versus secondary reference contents

Reference retains the same horizontal site menu as the other documentation pages. Its sidebar contains only reference categories/subpages, is titled Reference and has no brand/subtitle. The original 0.8.0 below-header `data-sidebar-layout=section` geometry is superseded by 0.8.1's full-height default above.

The default generated shell is `data-sidebar-controls=basic`: main show/hide and Close, including desktop Close. Rail/fullscreen remain available only through explicit `controls: 'advanced'` examples. The helper also accepts `sidebarTitle` and `subtitle: false`. Close now hides a docked basic sidebar and restores the main invoker; modal Close/Escape retain the existing focus contract. Shared padding/marker ownership fixes scrollbar-edge and current-border alignment; pane-icon centering no longer depends on inline-flex layout.

Common is the explicit sidebar-only app example with Finance/Studio groups and Activity. Primary app navigation and secondary site-section navigation are distinct scopes, not a prohibition on combining site navigation with local contents. A later header-normalisation proposal is not an implemented design contract.

## 0.7.0: choose document navigation or a hierarchical sidebar

Ben rejected 0.6's universal sticky horizontal bar and its hidden right-hand mobile menu, especially beside a reference sidebar. That design is superseded, not a default to imitate. Small traditional sites now use visible wrapping header links in normal document flow. Rich apps and the content-heavy reference use one primary sidebar; their compact sidebar-control/context strip is not another primary menu.

`details.bds-nav-group` adds native independent/exclusive accordion groups; nested `ul.bds-side-nav` expresses subpages. A linked parent is an anchor followed by a nested list. Pure groups use summaries, optionally with an Overview link inside. The renderer opens current ancestors; rail group activation expands the same sidebar. Native group expansion needs no JS; existing shell/mobile/maximise remains optional enhancement. Read `specs/navigation.md` and use your app's real URLs.

The rejected `.bds-site-menu`, `data-site-shell` combined layout and `--bds-shell-bar-height` token are removed. `.bds-site-header` now means a non-sticky traditional header; do not combine it with `.bds-app-bar`. Ordinary shell markup remains; no new runtime dependency. Print retains actual masthead page titles while omitting navigation chrome. Keep CSS/JS from the same release.

## 0.6.0: earlier proposal — superseded after Ben's review

Use `specs/navigation.md` for the new global/local/in-page composition contract. BDS's own site now has one global registry/bar everywhere and a `../demos/` parent route; the original home demo section and existing app/reference URLs still work. Global current states distinguish exact pages from parent sections. Local page links use `page`, same-document sidebar links use `location`, and the optional shell follows URL fragments/Back/Forward without pretending to implement scrollspy.

The ordinary app-shell markup remains supported. The additive `data-site-shell` variant puts a `.bds-site-header` before sidebar/main siblings; its controller measures that header into `--bds-shell-bar-height` for desktop docking. Keep CSS/JS from the same release. A native `.bds-site-menu` needs no module, and `.bds-page-contents` standardises local contents. Use your application's routes/branding, not BDS site URLs. Standalone examples do not inherit host chrome; the offline guide uses kit-only navigation.

## 0.5.2: vertical means beside the panel

Ben rejected 0.5.1's stacked vertical-tab fallback. Keep CSS/JS assets from the same release, but no markup or module change is needed for this correction. Enhanced vertical tabs now use a persistent two-column grid: rail capped at 30% / `--bds-tabs-rail-max` (12rem), flexible panel, and component-relative inline insets. Labels/content wrap without shrinking reading text or moving the rail above the panel. Print and the no-script section-link baseline remain a normal reading flow. New tests assert actual relative placement, including in reference-page iframes, rather than treating stacking/no-overflow as success.

## 0.5.1: sidebar, typography and composition refinements

- Keep bundled CSS and optional JS at the same version. The shell shows navigation automatically from a 60rem viewport; its sticky app-bar control is now an empty `.bds-icon-button[data-bds-shell-open]` with an accessible name, not a text Menu button. It hides/reopens desktop navigation and opens the modal below that width. Explicit `data-sidebar-state=hidden` joins expanded/collapsed initial preferences.
- Group branding and `.bds-sidebar-tools` within `.bds-sidebar-heading`. Maximise and Restore alternate full/normal width without closing mobile navigation; Close/Escape still dismisses. Keep footer resources compact so primary navigation owns most of the height. The legacy `--bds-app-sidebar-max` token remains available for compatibility but no longer constrains a maximised sidebar to a centred narrow column.
- Use `.bds-utility` for supporting links and short instructions: 1.125rem Georgia. A `.bds-cluster.bds-utility` gives action rows wrapping, gaps and minimum link targets. Do not use small mono metadata for sentences or 24px reading prose for download/permalink tool rows.
- Block code now uses `--bds-type-code` (1.125rem mono); `pre > code` still inherits once. Inline code follows its surrounding size at 0.9em.
- After an already-bordered component, use a parent section gap plus `.bds-section[data-boundary=space]` instead of another nearby rule. The reference and guide use this composition.
- Vertical-tab markup and keyboard contract are unchanged. Its intrinsic flex wrapping now stacks the still-vertical list above a full-width panel when the actual container cannot fit both. No-script panels remain in reading order.

## 0.5 correction: compose generic primitives

BDS supplies no AI/chat component. Remove the experimental assistant-specific classes and width token; use the existing .bds-drawer, --bds-drawer-width, .bds-stack, .bds-field and action primitives instead. Generic floating reference IDs are floating-drawer-end/start. Only native surface invocation is script-free; application features own their JavaScript, state and backends. Common's Ask AI illustration lives under demos/common and is not a shared API. This approved prototype API removal bumps the minor version.

## Moving from 0.3 to 0.4

The 0.4 prototype replaces all unregistered BDS layout tags with ordinary HTML and prefixed classes. Old tag selectors are not retained: update application markup and any local selectors together. This is an intentional pre-1.0 breaking markup change, approved by Ben.

- A layout-only wrapper becomes a div with the identically named class: page, stack, grid, columns, document, sidebar, panel, prose, field, layer-group, accordion, tabs and app-shell.
- Use a semantic element instead when appropriate: a page may be main, a panel may be article or section, navigation remains nav, and an actual complementary region is aside. Do not turn every layout wrapper into a section.
- Preserve data attributes and IDs. Update CSS/query selectors to class selectors, including optional module hooks. Never add a dot to a CSS container name: the named page container is still bds-page.
- No Custom Elements registration, lifecycle method, Shadow DOM or component runtime is involved. The optional script still enhances only shells, tabs and selection groups.
- Code blocks now use 1rem mono consistently instead of scaling inline-code type twice. Application code-surface overrides should not reintroduce nested scaling.
- The new guide is at /guide/ and guide/index.html in the extracted kit. Canonical complete page recipes are in the composition reference family.
- Floating actions can invoke generic native drawers. Start/end are logical directions; the default end is right in LTR. The original assistant-specific example API was removed in 0.5 as described above.

```html
<main class="bds-page">
  <div class="bds-stack" data-space="section">
    <header class="bds-masthead"><h1>A useful page.</h1></header>
    <article class="bds-panel"><p class="bds-copy">Room to think.</p></article>
  </div>
</main>
```
