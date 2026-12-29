# BDS consumer upgrade handbook

Current release: 0.10.2. Generated from reference/upgrades.mjs. Hosted index: /upgrades/.

## Upgrade procedure
1. Identify the exact BDS version your app currently loads, including copied source files and any local overrides. Do not infer it from the live documentation site.
2. Keep a rollback snapshot of your app and the old matched CSS/optional JS. On a branch, fetch the target kit named by the current agent manifest and verify its SHA-256 before use. Pin the exact version rather than hotlinking mutable hosted CSS.
3. Review every transition after your installed version through the target, in ascending order. Apply their cumulative changes without deploying superseded intermediate layouts. Replace CSS and optional JS together; native-only apps need not add the module.
4. Migrate affected app markup, selectors, hooks, IDs/ARIA references, semantics and overrides. Use complete target-version examples where the public markup changed.
5. Exercise real app workflows and keyboard/focus, narrow/enlarged text, RTL where relevant, no-script reading, native overlays, forced colours and print in your supported browsers. Record evidence before deployment.
6. Deploy the matched assets with the migrated app. If checks fail, restore the previous app snapshot and matched asset pair; reverting only the stylesheet is not a safe markup migration rollback. App data/services require their own rollback plan.

## 0.1.0 — first adoption

Establish the reading, spacing and native-HTML baseline before adopting later component releases.

Impact: Initial baseline.

Applies to: New consumers or projects without an identified BDS version. This is an adoption baseline, not an upgrade from an invented earlier release.

### Migration steps

- Record the exact source snapshot you adopted; early releases predate the downloadable-kit contract. Do not assume every historical binary is still hosted.
- Use the documented token roles and page/stack/grid primitives. Preserve the 24px nominal Georgia reading role and the browser-default root size.
- Keep application state and services in the app; review every later transition before adopting the current release.

### Names and semantics

- Use native controls and real links. Stacking layers and visual elevation are separate decisions; a larger z-index cannot escape its stacking context.

### Checks before release

- Check real reading content at 320px and wide widths, 200% root text and keyboard navigation.
- Verify native dialogs/popovers/disclosures in your supported browsers; old-browser support is not implied.
- Record your own acceptance baseline rather than treating prototype screenshots as production approval.

### Watch out for

- This prototype was experimental. Current installation/download instructions apply to the current kit, not necessarily this initial snapshot.

## 0.2.0 from 0.1.0

Adopt the self-contained stylesheet, optional module and exact-variant inventory; reconcile changed surfaces and navigation patterns.

Impact: Visual and component migration.

Applies to: Consumers of the initial token/layout prototype, especially those with local overlay, elevation, control or sidebar CSS.

### Migration steps

- Prefer the bundled stylesheet. If importing source CSS instead, copy bds.css, tokens.css and extended.css together with relative imports intact.
- Load the same-version bds.js only for enhanced shells, tabs or selection groups. Native content, links, disclosures and native surface invocation do not need it.
- Revisit cast-shadow and double-border overrides: elevation aliases now resolve to no shadow, and the paired rule is owned by one atomic motif.
- Choose exact markup from components.json and rename IDs plus for/ARIA/fragment/command references when combining examples.

### Names and semantics

- The visual core does not implement dragging, data changes or widget behaviour. Relay dragging is application-owned.
- Use serif .bds-copy / .bds-copy-small for explanations rather than applying .bds-ui to every sentence.
- Modal dialogs and non-modal popovers have different focus/modality contracts.

### Checks before release

- Exercise tabs with keyboard and without the optional module.
- Check overlay surface/boundary consistency, inset select arrows and contiguous accordion boundaries.
- Verify script-free reading and downloads; adjust root-relative assets for subpath deployment.

### Watch out for

- Do not mix old CSS with the new module. Loading only source bds.css without its imported files is incomplete.
- Historical markup is superseded by 0.4.0 semantic classes; follow that later transition before using current examples.

## 0.3.0 from 0.2.0

Reconcile close controls, form explanations, states and shared chrome while retaining application-owned behaviour.

Impact: Additions with markup review.

Applies to: Apps with hand-built close glyphs, mobile navigation, inverse controls, forms or local card/status patterns.

### Migration steps

- Replace text close glyphs with an empty .bds-close button and a contextual aria-label; keep real native close wiring and type=button.
- Use .bds-field-message for short hints/status/errors, and .bds-copy-small for explanatory copy. Keep real labels and described-by relationships.
- Reuse the new card, collection, feedback, switch, process and recovery patterns rather than duplicating their geometry.
- Keep sidebar invokers reachable while scrolling and preserve safe-area spacing; later releases refine the exact chrome.

### Names and semantics

- Static banners are not automatic live alerts. Switches remain labelled native checkboxes; process steps do not implement a wizard.
- Success, warning and danger tones communicate different intent; retain visible action/status words.
- Busy states, filter recovery and keyboard drag alternatives are owned by app scripts.

### Checks before release

- Check Close/Escape and return focus after dialogs and rerenders.
- Test disabled/inverse hover, narrow/short navigation, RTL and print.
- Exercise actual filter recovery, invalid forms and success outcomes rather than testing appearance alone.

### Watch out for

- Do not insert a visible × into the CSS close control.
- Do not infer routing, persistence or notification queues from newly available visual patterns.

### Before / after (migration illustration)

Before:

```html
<button type="button">×</button>
```

After:

```html
<button class="bds-close" type="button" aria-label="Close invoice" commandfor="invoice-dialog" command="close"></button>
```

## 0.4.0 from 0.3.0

Replace unregistered BDS tags with semantic HTML and prefixed classes, updating app selectors at the same time.

Impact: Breaking markup migration.

Applies to: Every app using bds-page, bds-stack, bds-panel or other legacy BDS tag names, including locally copied examples.

### Migration steps

- Inventory bds-* tag selectors in HTML, CSS, templates, tests and querySelector calls. Replace layout-only tags with div plus the identically named class.
- Choose main/article/nav/aside/form/section where the element genuinely has that meaning; do not turn every wrapper into a section.
- Retain data attributes, IDs and every reference to them. Update tag selectors to class selectors in app CSS/scripts.
- Keep CSS container names unchanged: bds-page is still a container name, not .bds-page.
- Recheck code-surface overrides: block code no longer applies inline-code scaling twice. Adopt the visible composition guide and complete recipes.

### Names and semantics

- Classes supply presentation, not semantics, registration, lifecycle or Shadow DOM. No custom-element runtime is introduced.
- A panel can be an article or a layout div depending on content; the class alone never establishes a landmark.

### Checks before release

- Search rendered output for remaining bds-* tags, not just source templates.
- Retest main landmarks, heading hierarchy, labels and all optional module hooks.
- Check code sizing, shared insets, sidebar motion and no-script content in the independently extracted kit.

### Watch out for

- Old tag selectors are not compatibility aliases. A CSS-only swap without changing markup is insufficient.
- Assistant-specific examples introduced around this release are removed by 0.5.0; do not adopt them when targeting current BDS.

### Before / after (migration illustration)

Before:

```html
<bds-page><bds-panel>Reading content</bds-panel></bds-page>
```

After:

```html
<main class="bds-page"><article class="bds-panel">Reading content</article></main>
```

## 0.5.0 from 0.4.0

Replace assistant-shaped shared APIs with generic floating actions and drawer/layout primitives.

Impact: Removed experimental API.

Applies to: Apps that copied the experimental assistant-specific styles, token or reference IDs from the 0.4 kit.

### Migration steps

- Search the pinned 0.4 source and your app for assistant-specific classes and width overrides; remove that experimental shared API rather than relying on current CSS to style it.
- Compose .bds-floating-actions, ordinary buttons, .bds-drawer, --bds-drawer-width, .bds-overlay-heading, .bds-close and existing stacks/fields/actions.
- Update copied reference IDs from floating-assistant-end/start to floating-drawer-end/start where those examples were used.
- Keep domain content, authentication, privacy, requests and services in app-owned code.

### Names and semantics

- Native surface opening/closing is not a native implementation of an AI/chat service.
- Choose a modal dialog or non-modal popover intentionally; a drawer shape does not imply modality.
- Common illustrates placement and composition, not a working assistant backend.

### Checks before release

- Test lower-edge placement, safe areas, body-bottom clearance and controls after scrolling.
- Test keyboard opening, Close/Escape, focus return and RTL logical edges.
- Confirm no fake conversation or inert composer is presented as a working feature.

### Watch out for

- Do not rename an AI controller and assume BDS now supplies its behaviour.
- Keep your own domain namespace; generic reusable chrome does not justify moving app-specific features into BDS.

## 0.5.1 from 0.5.0

Adopt clearer sidebar controls, serif utility copy and single-owner section boundaries; then apply the vertical-tab correction.

Impact: Control and composition migration.

Applies to: Enhanced-shell users and apps with small mono instructions, oversized action links or competing section borders.

Historical correction: review 0.5.2 and subsequent transitions. Do not apply superseded patterns to a current app.

### Migration steps

- Replace the text Menu invoker with .bds-icon-button[data-bds-shell-open] and a clear accessible name. From 60rem the sidebar is shown by default; data-sidebar-state=hidden is an explicit preference.
- Group controls in .bds-sidebar-tools inside .bds-sidebar-heading. Keep main show/hide separate from rail collapse and maximise/restore.
- Use .bds-utility for short supporting actions/instructions: 1.125rem Georgia. Use --bds-type-code for 1.125rem block mono; keep 24px reading and 20px explanations.
- After an already bounded component, use a parent section gap and .bds-section[data-boundary=space], not a second nearby rule.
- Apply 0.5.2 before shipping vertical tabs: this release’s stacked narrow fallback was rejected.

### Names and semantics

- Mobile Restore returns to normal drawer width without dismissing; Close/Escape dismisses and restores the original invoker.
- Metadata is not the role for instructions; supporting action rows are not sustained prose.
- Hidden state is session-local, not storage or cross-page persistence.

### Checks before release

- Check automatic wide visibility, explicit hiding across resizes and reachable narrow invokers.
- Check full/normal mobile restore separately from dismissal and verify focus.
- Compare prose, utility and code sizes; verify no doubled section rules or internal code scaling.

### Watch out for

- Do not keep the rejected stacked vertical-tab geometry. Use 0.5.2’s side-by-side contract.
- The legacy --bds-app-sidebar-max token remains available but no longer constrains maximised navigation to a centred narrow column.

## 0.5.2 from 0.5.1

Remove narrow tab-stacking overrides and verify actual side-by-side geometry, including embedded parents.

Impact: CSS geometry correction.

Applies to: Any app using enhanced vertical tabs, especially inside panels, reference iframes or narrow workspaces.

### Migration steps

- Replace CSS and optional JS as a matched release; no new tab markup/controller is required for this correction.
- Remove local rules that stack a vertical rail above its panel. The rail is capped at 30% and --bds-tabs-rail-max (12rem); the panel takes the remaining column.
- Keep long labels/content wrapping within their own columns and let component-relative insets adapt.

### Names and semantics

- Vertical tabs retain vertical orientation and Up/Down keyboard behaviour even on narrow screens.
- No-script and print content remain ordinary full reading flow; hidden enhanced panels must not overlap in a shared grid cell.

### Checks before release

- Assert rail and panel have the same top and the rail is beside the panel, not merely that the page has no overflow.
- Check all styles at 320/390px, constrained wide-page parents, 200% root text, long labels and RTL.
- Check selected state, arrow keys, no-script and non-overlapping print content.

### Watch out for

- A vertically rendered list above the content is not a correct vertical-tab fallback.
- Do not shrink reading type or hide labels to force a layout.

## 0.6.0 from 0.5.2

Understand whether you adopted the combined global-bar experiment before removing it in subsequent transitions.

Impact: Historical, superseded pattern.

Applies to: Apps copied from the 0.6 documentation/app-shell composition, not all BDS consumers.

Historical correction: review 0.7.0 and subsequent transitions. Do not apply superseded patterns to a current app.

### Migration steps

- Identify any .bds-site-menu, data-site-shell and --bds-shell-bar-height usage introduced by this release.
- Record global, local-page and in-page destinations separately; keep aria-current=page for pages and location for fragments.
- If upgrading to current BDS, follow 0.7.0 and later entries rather than implementing this historical sticky global bar.
- Retain meaningful Back/Forward behaviour and offline resource routes while replacing obsolete chrome.

### Names and semantics

- The historical controller measured the preceding header for docking. That combined pattern and measurement API are removed in 0.7.0.
- Fragment tracking selects URL destinations, not the section currently visible during scrolling.

### Checks before release

- Search actual deployed markup and compiled CSS for the three retired names.
- Test global → local → return journeys, direct/deep links and current-location scope.
- Verify offline kit navigation does not depend on host-only routes.

### Watch out for

- Do not copy this release’s universal sticky bar, right-hand mobile menu or header-offset API into a current app.
- This page preserves migration history; it does not recommend a superseded layout.

## 0.7.0 from 0.6.0

Remove the combined sticky-menu API and choose navigation by scope, with native groups and real subpages.

Impact: Removed navigation experiment.

Applies to: Apps using the 0.6 global-bar experiment or needing grouped/parent-child navigation.

Historical correction: review 0.8.0 and subsequent transitions. Do not apply superseded patterns to a current app.

### Migration steps

- Remove .bds-site-menu, data-site-shell and --bds-shell-bar-height references and their measured-header workarounds.
- Use visible, wrapping in-flow horizontal links for a shallow traditional site; use a primary sidebar when the app’s hierarchy warrants it. Do not mandate the same pattern for every app.
- Use details.bds-nav-group with nested ul.bds-side-nav. Summaries toggle groups; real anchors navigate. Put Overview inside a group instead of nesting a link in summary.
- Open current leaf ancestry on direct loads and preserve the same navigation DOM across modal/rail changes.
- For a documentation section nested in an existing site, apply 0.8.0’s restored site-primary/section-secondary scope.

### Names and semantics

- This is native link/disclosure navigation, not an ARIA tree/menu widget or disclosure-persistence service.
- A current group branch is not a current page; mark the actual leaf.
- The current .bds-site-header is in flow and scrolls away.

### Checks before release

- Check named exclusive and independent groups with keyboard and without JS.
- Check deep links, current ancestors, fragment history, RTL, large text and print.
- Verify old global-menu selectors/tokens are gone and titles remain in print.

### Watch out for

- Do not replace an existing site’s global menu with a secondary contents tree; the 0.7 Reference arrangement was corrected in 0.8.0.
- A small app is not required to have a sidebar just because it is interactive.

## 0.8.0 from 0.7.0

Separate global site navigation from section-local contents and default to a simple show/hide plus Close shell.

Impact: Navigation scope and basic controls.

Applies to: Consumers copying Reference chrome or generating shells without explicitly selecting advanced controls.

Historical correction: review 0.8.1 and subsequent transitions. Do not apply superseded patterns to a current app.

### Migration steps

- Keep the site’s horizontal primary menu on documentation pages. Limit a secondary sidebar to that section’s own destinations; do not duplicate global links.
- Default to data-sidebar-controls=basic: main show/hide and Close. Opt in to advanced rail/fullscreen controls only when required.
- Use a section title and omit repeated branding/subtitles; keep scrollbar insets inside the scrolling viewport and selected borders aligned with nested markers.
- If using repository build helpers, review controls, sidebarTitle and subtitle options. They are not runtime dependencies for your consuming app.
- Apply 0.8.1’s full-height correction rather than retaining the original below-header secondary layout.

### Names and semantics

- Primary and secondary describe destination scope, not simply horizontal versus vertical orientation.
- Close hides a docked basic sidebar on desktop; in a modal view it dismisses the drawer and restores focus.
- Common is the primary-sidebar app example; Reference is a documentation section.

### Checks before release

- Check mobile pane-icon centring, Close/Escape focus, no unintended advanced buttons and exactly one set of global destinations.
- Check nested current highlights meet the indent line and the scrollbar reaches the outer edge.
- Check the secondary sidebar title, no repeated subtitle and native accordion grouping.

### Watch out for

- data-sidebar-layout=section initially imposed below-header geometry; 0.8.1 removes that exception.
- Do not infer that every demo/app must copy Common’s primary-sidebar composition.

## 0.8.1 from 0.8.0

Place the site header beside full-height navigation, not above a shortened or offset secondary sidebar.

Impact: Secondary-shell placement correction.

Applies to: Secondary-shell consumers who placed a site header before the shell or added section-specific sticky/grid offsets.

### Migration steps

- Move any site header into the beginning of .bds-app-main so header and page content share the same sidebar offset.
- Remove secondary-only grid/sticky/header-height workarounds. Both primary and secondary enhanced sidebars use the existing fixed viewport-top-to-bottom default.
- Retain data-sidebar-layout=section only as scope metadata; it no longer changes sidebar height or docking.
- Use the optional header slot when using the repository’s shellMarkup helper; ordinary consumers copy the resulting semantic HTML.

### Names and semantics

- Navigation scope and basic/advanced control contracts are unchanged. The site header remains in flow and scrolls away.
- The mobile modal contains the same full-height sidebar DOM. Without enhancement, reading/navigation stays in natural flow.

### Checks before release

- At initial desktop load and after scrolling, assert sidebar top=0 and bottom=viewport bottom.
- Hide/reopen navigation and verify site header and page offsets change together.
- Check RTL docking, 960px wide behaviour, short/enlarged navigation, modal Close/Escape and no-script content.

### Watch out for

- Do not reintroduce a measured header-height token or JS observer.
- This correction does not implement the separate proposed page-intro/header redesign.

### Before / after (migration illustration)

Before:

```html
<header class="bds-site-header"><!-- Site links --></header>
<div class="bds-app-shell" data-bds-shell>
  <aside class="bds-app-sidebar"><!-- Local links --></aside>
  <div class="bds-app-main"><!-- Page --></div>
</div>
```

After:

```html
<div class="bds-app-shell" data-bds-shell>
  <aside class="bds-app-sidebar"><!-- Local links --></aside>
  <div class="bds-app-main">
    <header class="bds-site-header"><!-- Site links --></header>
    <!-- Page and reachable sidebar invoker -->
  </div>
</div>
```

## 0.8.2 from 0.8.1

Audit focusable custom elements and keep navigation choice intentional; use the new per-version upgrade guides.

Impact: Focus-policy review; additive upgrade docs.

Applies to: All CSS consumers, especially custom keyboard controls/scroll regions that relied on a generic tabindex focus ring.

### Migration steps

- Replace the pinned stylesheet and same-version optional module together. The BDS module has no new controller; no runtime dependency is introduced.
- Find tabindex usage in your app. Native controls, links with destinations, summaries, editors and keyboard-scrollable pre/table regions retain shared rings. Reading/layout targets no longer get a perimeter just because they are focusable.
- For a genuine custom keyboard interaction, prefer native HTML; otherwise explicitly add .bds-focusable[tabindex] and retain its accessible name, semantics and complete keyboard behaviour. Do not opt an entire page into a ring.
- Retain tabindex=-1 where skip-link, validation or assistive-technology focus needs it. Fix unintended autofocus in your app separately; do not blur targets or globally suppress outlines.
- Review copied demo wrappers: only Common demonstrates primary-sidebar navigation now; Fieldnotes, Relay and Elsewhere use visible/wrapping horizontal product links. Existing consuming apps are not required to remove their sidebars.
- Use this upgrade section and upgrades.json when updating a pinned version; archive the old matched assets and record your own acceptance evidence.

### Names and semantics

- .bds-focusable is explicit focus styling, not a custom-widget implementation. It does not add a role, keyboard handler, tabindex or focus call.
- Keyboard-scrolling code/table regions are interactions; page landmarks and validation reading targets are not controls.
- Fieldnotes is script-free. Relay/Elsewhere’s tiny fragment-current-state helper belongs to the demos, not to bds.js.
- Reference’s full-height secondary sidebar and the existing primary app-shell API are unchanged.

### Checks before release

- Tab through links, buttons, checkbox/radio/switch controls, text/select/file inputs, summaries and custom widgets. Verify visible focus on paper/inverse surfaces and forced colours.
- Focus a skip/validation reading target and verify focus delivery without a page-wide ring. Open/close a native dialog and verify return focus remains visible on its invoker.
- Check long brands and horizontal links at 320px, 200% root text and RTL; do not shrink reading/control type.
- For custom scroll areas, test actual keyboard scrolling and a visible ring, not merely tabindex presence.
- Verify the current kit hash, independent extracted guide links and your application-specific routes/history before release.

### Watch out for

- A custom control using tabindex alone may lose its old generic ring: explicitly migrate it, do not silently accept invisible keyboard focus.
- Do not copy every app into a shell, add a horizontal menu to Common or remove the Reference tree.
- Upgrading BDS does not fix a domain app’s autofocus logic, backend, routing or data persistence.

### Before / after (migration illustration)

Before:

```html
<div tabindex="0" role="region" aria-label="Scrollable results" style="overflow:auto;max-block-size:12rem">
  <!-- App-owned scrollable results -->
</div>
```

After:

```html
<div class="bds-focusable" tabindex="0" role="region" aria-label="Scrollable results" style="overflow:auto;max-block-size:12rem">
  <!-- App-owned scrollable results; keyboard scrolling stays available -->
</div>
```

## 0.8.3 from 0.8.2

Correct horizontal wordmark and native summary layout; make shared horizontal navigation plus optional section sidebars an explicit supported composition.

Impact: Visual fixes and additive composition examples.

Applies to: Consumers using masthead/site-header brands, native disclosures with inline metadata, or routes with and without section sidebars. Existing primary-sidebar apps are unaffected.

### Migration steps

- Replace pinned CSS and same-version optional JS together after verifying the version and hashes. There are no required markup or controller migrations for existing valid examples.
- Remove redundant app-only workarounds for a split brand and chevron only after checking the same markup with the new CSS; retain legitimate custom constraints. Text plus an inline accent remains valid inside .bds-brand in a .bds-masthead or .bds-site-header. Sidebar brand icons/labels retain flex layout.
- Keep summary phrasing content in a real details.bds-disclosure > summary. Bare text and inline spans are supported; an existing single wrapper span can remain. No custom toggler or indicator is needed.
- For mixed-route sites, copy the linked Mixed site examples: share one in-flow horizontal global header across all routes; add .bds-app-shell with data-sidebar-layout=section only for deep sections. Put the header inside .bds-app-main and keep the secondary tree section-local. No empty shell on shallow routes.
- Review app-specific sticky controls for long documents or scores. Default to normal flow, keep the compact shell invoker reachable, and update auto-scroll logic if removing a sticky obstruction. BDS does not automatically change app-owned toolbars. Preserve native Back/Forward scroll behaviour; single-document routers must restore per history entry after rendering and avoid focus-induced scroll.

### Names and semantics

- Brand accents now flow within a horizontal wordmark instead of flexing independently. The sidebar brand styling is unchanged.
- Disclosure indicators are decorative and independently positioned at the logical end. Native summary remains the interactive element; open/name, keyboard and no-JS behavior are unchanged.
- The mixed header plus local sidebar uses the existing shell API; a global current-section link is not an exact current page unless it is that route.

### Checks before release

- Check wordmarks and accent at desktop, narrow width and 200% text; nav wraps without a lone character breaking off when the wordmark fits.
- Check plain and metadata-rich summary at normal and enlarged text, RTL, open/closed, Enter/Space and reduced motion; the chevron must not occupy a separate row or overlap content.
- Follow the mixed route journey, deep-link to a local page, use Back/Forward, hide/reopen the full-height sidebar, test mobile modal and no-script reading. Check linked kit examples independently.
- For app-specific toolbar changes, exercise actual scrolling, short viewports, selected content and keyboard controls, including count-ins or other time-critical UI where relevant.

### Watch out for

- Do not apply an unconditional nowrap rule to oversized brands at extreme zoom or to icon/label sidebar brands.
- Do not duplicate global destinations in a local sidebar or add a below-header offset. A standalone deep application can still choose primary sidebar only.
- Do not remove intentional compact shell navigation controls while correcting app-local sticky content tools.

## 0.8.4 from 0.8.3

Nested columns, pairs and documents now use their own width. Long text and narrow controls stay inside their surfaces.

Impact: CSS reflow correction.

Applies to: Check nested or standalone layouts, long links, panels and forms. Ordinary auto-fit grids, the shell breakpoint and the 0.8.3 wordmark fix are unchanged. No markup migration is required.

### Migration steps

- Update the pinned CSS and any optional module together. Keep existing classes, data attributes and DOM order. No tokens, selectors or controller hooks were renamed.
- Review page-width overrides on .bds-grid[data-layout=pairs], .bds-columns and .bds-document. Remove forced columns and fixed minimums once the local layout works. Keep .bds-page for outer spacing, not as a prerequisite for these layouts.
- Check .bds-input-group prefixes and suffixes below 14rem. Allow multiple rows and keep the unit in the visible label. Remove fixed field heights or forced single-line action labels that clip text.

### Names and semantics

- The layout’s own content width now decides when items sit beside each other: 48rem for pairs, 55rem for columns, 60rem for reader and library documents, and 80rem for three-part library documents.
- Only visual placement changes. Native controls, labels, landmarks, keyboard order and optional JavaScript behaviour are unchanged.

### Checks before release

- Put each layout in a 320px panel on a wide page. Verify full-width stacked children, then widen through each threshold and check the main text has room beside the supporting region. Repeat in RTL and at 200% text.
- Test long addresses and action labels, file selection, range movement, reset and editing joined fields. Check focus and text inside each panel, not just the page scrollbar.
- Check no-script document reading order, wide contents links and print. Open and close any app sidebar while watching the available width.

### Watch out for

- Wide layouts outside .bds-page can now split. Do not rely on the absence of that ancestor to force a stack; use .bds-stack for an always-vertical sequence.
- Size containers need available width. Give a shrink-to-fit host a real width or let it stretch. Review custom grid-column rules and unnamed container queries. Do not hide overflow to make a test pass.

## 0.9.0 from 0.8.4

Dock contextual navigation and tools beside a working view. Existing BDS pages and single-sidebar applications require no migration.

Impact: Optional new layout and controller.

Applies to: Only apps adopting the new viewport layout need markup changes. Keep .bds-app-shell for a single sidebar, .bds-page for ordinary reading and .bds-drawer for temporary overlays.

### Migration steps

- Pin the 0.9.0 bundle. Use matching bds.css and bds.js for pane controls. No existing classes, tokens, events or controller hooks were removed or renamed.
- For a dedicated tool route copy the multi-pane recipe. Use .bds-workspace[data-bds-workspace] instead of wrapping or nesting an existing shell. Put .bds-rail, .bds-pane[data-side=start], main.bds-pane and .bds-pane[data-side=end] in reading order.
- Use .bds-pane-header, one .bds-scroll-region and optional .bds-pane-footer. Set unique pane IDs, outside data-bds-pane-toggle values matching those IDs and named .bds-close[data-bds-pane-close] buttons. Use .bds-pane-launcher for an on-demand tool.
- Keep routing, rail selection, drafts and services in your app. Common’s second view is an example, not a required redesign.

### Names and semantics

- The enhanced workspace owns viewport height. Each region scrolls independently. Without the module content remains in ordinary source order; dock controls are omitted visually.
- Start navigation docks from 60rem; the initially closed end tool docks from 80rem. Below those workspace widths the same nodes open in named native modal dialogs. Docked panes are not modal.

### Checks before release

- Open, type, close and reopen the end tool. Check Close, Escape, keyboard focus return and continued interaction with the main view while docked.
- Resize with a pane open, check the original field value, toggle navigation, test RTL, 320px, short screens, enlarged text, reduced motion, print and no-script reading. Check scroll position in each pane, not just the page.
- Check existing shell navigation and verify the downloaded composition-multi-pane example over HTTP with the matched assets.

### Watch out for

- Do not mix data-bds-shell controls with pane toggles. Keep each sidebar’s Close outside its scroller. Prefer the original page layout when the whole document should scroll.
- Do not duplicate drawers, rely on fixed DOM parentage inside the workspace or treat a local draft as a connected AI service. When rolling back, restore the previous layout and matching assets together.

## 0.9.1 from 0.9.0

The end tool no longer blocks the report on tablets. Phones get a full-screen tool. Common now offers two independent demos. Existing BDS markup needs no migration.

Impact: Non-modal end pane and shorter motion.

Applies to: Review workspaces that assume modal end tools or fixed breakpoints, and custom transitions timed to BDS tokens. Ordinary pages, single-sidebar navigation and standalone modal drawers keep their interaction model.

### Migration steps

- Pin the matching 0.9.1 CSS and module. Keep the same pane IDs, buttons and data-side values. No public hooks were renamed.
- Remove dialog:modal, generated-wrapper or 80rem assumptions for end tools. Target the labelled aside directly and read aria-expanded on its toggle. If a task must block the page, use a separate dialog opened with show-modal instead.
- Review --bds-pane-main-min (18rem by default) with your actual content. Remove timers that depend on the old 120/200/320ms durations. Use transition completion or immediate state changes instead.

### Names and semantics

- Navigation is modal below 60rem. End tools are full-screen modals only below 30rem. Otherwise they do not trap focus, dim the page or dismiss on outside interaction. Closed docked panes use inert rather than hidden during motion.
- Generated shell examples use divs rather than additional header landmarks for .bds-sidebar-heading and .bds-app-bar. The app bar is a named region. If copying older templates, check for duplicate banners and use the class instead of header-specific selectors.
- The tool reserves its width where possible. On narrow screens it can overlap the report. Fast, normal and slow durations are now 60, 80 and 100ms respectively. Reduced motion remains supported.

### Checks before release

- Open a tool, change a report control, scroll and edit a draft, then resize across the navigation threshold. Check Close, Escape inside the pane, focus return, RTL, 200% text and reduced motion.
- Verify the extracted composition-multi-pane example with matching assets and check that compact navigation still behaves as a modal. Without scripts all content remains in flow.

### Watch out for

- A non-modal tool is not a confirmation barrier. Do not rely on background inertness, a backdrop, or a generated end dialog. Demo links are not application routes.
- On rollback restore the 0.9.0 assets and app snapshot together. Recheck the earlier modal behaviour on small screens.

## 0.9.2 from 0.9.1

No application migration is required. Common now demonstrates invoice and project workflows in a multi-pane workspace. The single-sidebar dashboard drops its floating Help button.

Impact: Demo and documentation changes only.

Applies to: Existing sites, including those with native drawers or enhanced workspaces, keep their markup. Review only local copies of Common and links to its former Help dialog.

### Migration steps

- Keep your current classes, tokens, IDs and controller hooks. If refreshing the kit, take the matching 0.9.2 CSS and optional module together.
- For copies of the single-sidebar demo, remove the commandfor="common-help" launcher and dialog#common-help together if not needed. Keep your own help feature if it serves a real task.
- For a persistent navigation rail and contextual list, start with examples/workspace-rail-sidebar.html. Choose examples/composition-multi-pane.html to add a separate end tool.

### Names and semantics

- The icon rail links to application areas. The start sidebar lists destinations within an area. Neither is the collapsed state of a single-sidebar shell.
- No library semantics changed. The optional module controls panes and focus, not filters, record editing, history, routing or persistence. Common edits and drafts reset on reload.

### Checks before release

- Verify compact navigation opens the combined rail and list. On desktop hide the list and check the rail remains usable. Test Escape and return focus in the tool and native dialogs.
- If copying Common, try a filtered-out invoice link, edit a payment and inspect the balance and activity. Disable scripts and check the initial report and register are readable.

### Watch out for

- Do not remove .bds-floating-actions or .bds-drawer from unrelated applications. The demo-only #common-help has no replacement ID.
- To roll back, restore the previous application snapshot and matched 0.9.1 assets. No library data migration is involved.

## 0.9.3 from 0.9.2

Replace rail links that also switch sidebar lists with category buttons. A rail control now either shows a list or navigates directly, never both.

Impact: Required markup change for dual-purpose rail links.

Applies to: Multi-pane workspaces with a rail and a contextual start sidebar. Direct rail links, single-sidebar shells, stand-alone drawers and end tools keep their existing roles.

### Migration steps

- Pin the matching 0.9.3 CSS and optional bds.js. Keep the existing data-bds-workspace root, start pane, toggle and Close. Do not nest shells.
- For a category only, replace the rail anchor with a named button of type button, initially hidden. Set aria-controls to the unique ID of a link group in the start scroller, without a hash. Put the old landing URL first inside that group.
- Leave every group visible in the source. Remove app handlers that navigate on category selection or hide competing lists. Keep destination routing and data in the app. A direct page stays an ordinary a[href] with no panel hook.

### Names and semantics

- The module reads aria-controls, reveals valid buttons and sets aria-pressed. Selecting a list does not change the page, URL, history or current link. Repeating a selection leaves it open.
- A sidebar or direct rail link follows its destination and dismisses compact navigation. Use aria-current on actual destinations. No tablist or menu roles are needed.

### Checks before release

- In workspace-rail-sidebar.html switch lists with Enter and Space. At phone width confirm the drawer stays open; Escape returns focus. Reopen it, pick a destination and verify Back/Forward. At wide widths close Files then select a category to reopen it.
- Follow Review to workspace-review.html in the extracted kit. Keep that file beside both mixed examples. Disable scripts: direct links and every sidebar list remain available with no dead category buttons.

### Watch out for

- Do not use a pane toggle for a category, suppress native anchor navigation or use the selected category as the current page. Replace example routes with your own.
- To roll back, restore the previous rail anchors, application handlers and matched 0.9.2 assets together. No stored-data changes are needed.

### Before / after (migration illustration)

Before:

```html
<a class="bds-icon-button" href="#projects" aria-label="Projects">P</a>
```

After:

```html
<!-- In .bds-rail -->
<button class="bds-icon-button" type="button" hidden aria-controls="project-links" aria-label="Projects">P</button>
<a class="bds-icon-button" href="./review.html" aria-label="Review">R</a>
<!-- In the start pane’s navigation scroller -->
<ul class="bds-side-nav" id="project-links"><li><a href="#projects">All projects</a></li><li><a href="#brief">Brief</a></li></ul>
```

## 0.10.0 from 0.9.3

No application migration is required to keep using BDS. Adopt the new contracts.json only if you want to validate a project against this release.

Impact: Optional development tooling.

Applies to: Consumers of CSS and the optional module may keep their existing integration. Projects adopting BDS Check need a complete, verified kit and a compatible checker, not just the stylesheet.

### Migration steps

- Keep the matched CSS and optional JavaScript together. No classes, tokens or data hooks were renamed for the checker.
- For validation, verify the kit ZIP against the trusted release digest. Pin its kit-manifest.json digest in your project. Keep contracts.json, components.json and tokens.json with that manifest.
- Use a separate checker installation. Select file checks for authored or generated output, then exercise live states through browser tests. Formatting is opt-in.
- Move aria-label from div.bds-tabs to nav.bds-tab-list, or use aria-labelledby on the nav to reference a visible heading. Preserve link and panel IDs. The controller uses the wrapper aria-label only as a fallback.
- If you copied the form examples, use role="region" on a named error summary and choose autocomplete="current-password" for sign-in or "new-password" for password creation. The chart example now uses SVG; you can keep your own graphic with its text equivalent.

### Names and semantics

- The contract describes valid components before and after enhancement. It does not add behaviour to HTML. The checker version, contract schema number and BDS release are independent.
- Use tokens.json release for product identity; its version is an inventory format number.
- A labelled tab list starts as native navigation and becomes a tablist when enhanced. Its links and panel targets do not change.

### Checks before release

- Check compatibility offline. Verify your app uses the bytes you pinned, and confirm a deliberately invalid modifier fails before relying on the result.
- Retest your application with and without enhancement, at narrow and wide widths, with the keyboard and across the browsers you support. Treat incomplete evidence as unresolved.
- Verify tab navigation names with and without scripts. Check arrow keys, focus and selected panels after enhancement.
- If you copied named code blocks, give pre[aria-label] role="group" and keep tabindex="0" for keyboard scrolling. For icon-only drag handles replace text glyphs with an aria-hidden SVG and keep the action and item name on the button. Check the announced names.

### Watch out for

- Do not copy contracts.json into an older kit, install development tooling in your site or infer a successful interactive workflow from a static check.
- To roll back, restore the matched 0.9.3 kit, app and prior validation configuration together. 0.9.3 has no embedded machine contract. No data rollback is needed.

### Before / after (migration illustration)

Before:

```html
<div class="bds-tabs" data-bds-tabs aria-label="Project details">
  <nav class="bds-tab-list"><a href="#overview">Overview</a></nav>
  <section id="overview" data-tab-panel>Project overview</section>
</div>
```

After:

```html
<div class="bds-tabs" data-bds-tabs>
  <nav class="bds-tab-list" aria-label="Project details"><a href="#overview">Overview</a></nav>
  <section id="overview" data-tab-panel>Project overview</section>
</div>
```

## 0.10.1 from 0.10.0

A page or scroll area can receive focus without being outlined. No markup migration is needed for native controls or the standard sidebar and workspace recipes.

Impact: Focus corrections and connected fields.

Applies to: Applies to focusable reading targets, embedded documents, keyboard scroll regions and custom widgets. Native controls keep their focus rings. Apps without these containers or custom widgets need no application changes.

### Migration steps

- Pin the verified 0.10.1 kit and replace the stylesheet and any optional module together. The module is unchanged. No classes, IDs, attributes or tokens were renamed.
- Keep skip targets, tabindex, accessible names and scrolling. Remove broad :focus-visible or [tabindex] outlines on structural wrappers. Audit controls that relied on .bds-focusable alone; prefer native HTML.
- Optional: inside .bds-input-group, place .bds-button siblings beside an input, a button after a textarea or a .bds-toolbar above it. Remove manual seam offsets or fixed button heights. Unit spans keep their existing layout. Applications still implement actions.
- If using BDS Check, install the separately verified 0.1.1 release. Update the checker pin, BDS version and kit-manifest.json digest together.

### Names and semantics

- The old scroll-region exception no longer applies. Frames, code, tables and pane scrollers are focus destinations, not controls. They receive no focus decoration.
- Native links, buttons, inputs, summaries, editors and keyboard widgets retain visible focus. If a custom control cannot be native, use an accurate widget role, accessible name and full keyboard support. Do not add a button role to a scroller.

### Checks before release

- Follow a skip link into the work pane. Tab through the sidebar, close button and editor. Only actual controls should be outlined. With a short viewport use Page Down and confirm the focused pane scrolls without any visual focus change.
- For joined fields, tab through each action and edit the value. Check equal heights, compact widths and toolbar wrapping. Use type="button" for non-submit actions.
- Check standalone and embedded pages, narrow and wide widths, zoom, forced colours, RTL and no-script reading. Confirm keyboard access to code and wide tables and verify that print is unaffected.

### Watch out for

- Never blur targets, remove keyboard access or globally suppress outlines. BDS Check 0.1.0 could incorrectly demand an outline on a reading target.
- To roll back, restore the matched 0.10.0 kit, app overrides and previous validation pins. No stored data changes are needed.

### Before / after (migration illustration)

Before:

```html
<div class="bds-focusable" tabindex="0" role="button">Open notes</div>
```

After:

```html
<button type="button" class="bds-button">Open notes</button>
```

## 0.10.2 from 0.10.1

Compact rows align labelled text inputs, dates, single selects and default buttons at a common height. Date fields have an explicit width limit and animated disclosures allow room for focus rings.

Impact: Optional alignment and form sizing fixes.

Applies to: Review buttons and fields wherever they appear, especially compact rows, date editors and disclosures. No markup migration is required for the sizing fixes. Pages without these controls and the optional module are unaffected.

### Migration steps

- Pin the verified 0.10.2 kit and replace the matched assets. No classes, tokens or controller hooks were renamed.
- For one or more labelled controls beside actions, add `data-align="end"` to `.bds-cluster`. Wrap each input or single select in its own `.bds-field` with a visible label above it. Match each label’s for attribute to a unique control ID. Place fields and default-size `.bds-button` actions directly in the cluster in reading order. Remove spacer labels, local heights and alignment margins. Keep `.bds-toolbar` for expanding fields and `.bds-input-group` for joined controls.
- If using BDS Check, verify and install 0.1.3 separately and pin the new kit manifest digest and versions together.

### Names and semantics

- The shared `--bds-control-padding-block` changes from 0.65em to 0.375em. Buttons use `--bds-leading-ui` instead of 1.2. The larger of `--bds-control-min` and `--bds-target-min` sets the minimum. Wrapped buttons can grow. Small and large buttons, textareas and listboxes have their own sizing. The default cluster stays centred. End alignment affects the bottom edge of each wrapped line and preserves reading and tab order. Keep labels and explicit button types. Native date picking and disclosure behaviour remain browser-owned.

### Checks before release

- Check both top and bottom edges of single-line controls on each line, including with a long label wrapping above one field. With your normal image policy, check the inset arrow on single selects in both directions. CSS gradients replace the data URL. Keep native arrows in forced colours. At 320px and desktop widths, check date editing and the picker, action wrapping, RTL and enlarged labels. Open a disclosure with the keyboard and Tab to full-width fields. Check both sides of each ring.

### Watch out for

- A trailing hint or error aligns the button with the message. Put it before the input with aria-describedby or outside the row. Check local overflow rules.
- For rollback restore the 0.10.1 assets, markup and overrides with the prior checker pins. No data migration is needed.

### Reference examples

- [Labelled controls and actions](../reference/layouts.html#layouts-cluster-end)
- [Expanding fields](../reference/layouts.html#layouts-toolbar)
- [Joined input and action](../reference/forms.html#forms-input-group-action)

### Before / after (migration illustration)

Before:

```html
<div class="bds-cluster"><div class="bds-field"><label for="item">Item</label><input id="item"></div><button class="bds-button" type="button">Add</button></div>
```

After:

```html
<div class="bds-cluster" data-align="end">
  <div class="bds-field">
    <label for="item">Item</label>
    <input id="item">
  </div>
  <div class="bds-field">
    <label for="list">List</label>
    <select id="list"><option>Today</option><option>Later</option></select>
  </div>
  <button class="bds-button" type="button">Add</button>
  <button class="bds-button" type="button">Copy list</button>
</div>
```
