# BDS — reference, application patterns, and distribution

## Scope

Implement the November review: one atomic 2px/gap/4px title rule, shadow-free shared overlay surfaces, inset select indicators, contiguous animated accordions, serif explanatory copy, complete native HTML/media/forms coverage, fixed application sidebars, bordered workspace lanes, draggable Kanban cards, tabs, button groups, and consistent links/close controls.

The shared visual library remains CSS-only. An optional, dependency-free `bds.js` progressively enhances application shells, multi-pane workspaces, tabs, and selected button groups. It must not be needed for reading content, ordinary links, native disclosures, dialogs, or popovers. Application data and dragging belong in the demo application. No Shadow DOM.

## Reference contract

- Cross-check demo markup against the reference. Cover a standalone area rail, start sidebar, end tool, all three pairs, and all three together; link the combinations from the catalogue, usage guide, design contract and agent quickstart. Show both category buttons and a direct page link in the paired and full workspace recipes. Test the extracted examples and the paired rail/sidebar at both widths. Keep app data and business workflows outside BDS.

- Follow `navigation.md`: retain the same in-flow horizontal site menu on every reference page. Its separate Reference sidebar is secondary, contains only reference categories/subpages, and has no duplicated site destinations/brand/subtitle. Use basic show/hide and Close, not rail/fullscreen controls. Include native groups, primary-app/basic/advanced and secondary-section examples with exact source/preview identity.

- `../reference/` uses the default full-height shell: sidebar visible from 60rem, fixed from viewport top to bottom immediately on load and while scrolling, with the same sidebar DOM in the full-height mobile modal. Put the ordinary site header inside `.bds-app-main`, beside the sidebar, never above the shell. The centered main-page icon toggles it; Close hides/dismisses it. The title is Reference and the nav has no repeated subtitle. The nav scroll viewport reaches the sidebar edge; current borders meet the indentation marker without a padding gap. Advanced rail/maximise remain opt-in component examples, not reference-page controls. `data-sidebar-layout=section` marks scope only; it must not opt out of full-height geometry. Without enhancement, retain readable in-flow navigation/content.
- Every supported variant has a live example, exact standalone markup, a short use-case description, dependency information, and a stable fragment URL. Public combinations (for example six tab orientation/style combinations) are generated from the component inventory rather than left implicit.
- Cover native prose elements, images/figures and fitting/alignment/measure, every common native form control and meaningful state, layout primitives, surfaces, all actions and links, navigation, overlays, accordions, workspace lanes, tabs, button groups, and chart extension examples.
- Each source snippet renders a dedicated isolated preview document and is downloadable. Preview IDs must not collide with reference navigation or other examples. Source and rendered markup come from the same string.
- Core examples work without scripts. Enhanced examples disclose the optional module, and their no-script baseline retains content.
- Use ordinary semantic HTML with BDS classes, not custom tags. Full-page recipes have one real main landmark and meaningful navigation destinations. Complete reading/form/single-sidebar/multi-pane compositions and their when/avoid guidance appear at /guide/ from the same registry.
- Floating actions and generic logical-edge drawers use native command buttons/dialogs without the optional module. No AI-specific component, styling API or controller is provided. Applications compose domain features from the generic primitives and own their data, services and backends. Motion respects reduced-motion settings. See floating-actions.md and catalogue.md.
- A generated matrix lists all documented variant IDs, use cases, and links. Tests require every inventory variant to appear in the reference and have a working preview and code download.

## Interaction contract

- Sidebar controls have consistent 44px targets, clear accessible names, updated expanded state, Escape dismissal for modal views, and focus return. Collapsed links retain accessible names. Narrow views do not obscure the document. Existing navigation is moved, not duplicated, when opened modally.
- Put collapse/maximise/close at the trailing edge of a compact sidebar heading, not in a separate toolbar row. Use a pane icon for the app-bar trigger and full-screen/restore icon pair for maximisation. Keep supporting resource links compact: at a normal 1000px-tall viewport primary navigation receives at least 75% of sidebar height. At short/enlarged sizes all destinations and Close remain reachable.
- On narrow screens maximise alternates normal/full width without closing the drawer. Close/Escape must return focus to the original app-bar invoker even after maximise/restore. On desktop restore returns to the dock. Explicit desktop hiding survives viewport changes until the user reopens it; it is not persisted across navigation.
- Escape/Close restores the invoker and previous document scroll; choosing a navigation destination does not restore the previous scroll over the link's target. Short/enlarged sidebars scroll as a whole when independent navigation would have no usable height, retaining a sticky Close/brand row.
- Tabs use native links before enhancement. The optional module adds tab semantics, selected state, roving tabindex, horizontal/vertical arrow keys, Home/End, disabled-tab skipping, and labelled panels. Page-navigation tabs remain actual links, never ARIA widgets.
- Vertical enhanced tabs keep their rail **beside**, never above, the selected panel at every viewport/container width. The rail is capped at 30% and `--bds-tabs-rail-max`; the panel takes the remaining track. Labels/content wrap and inline insets adapt without reducing reading type. Test explicit side-by-side/top-aligned geometry for every style at 320/390px, in a constrained wide-page parent, at 200% root, with long labels and RTL, and inside the actual reference embeds at 320/390/960/1100/1440px. Up/Down semantics remain correct. Print/no-script panels retain non-overlapping ordinary reading flow.
- Reference utility actions and dependency/source instructions use the shared 1.125rem serif `.bds-utility` role, not body prose or small mono metadata. Block code uses the shared 1.125rem code role; inline code follows surrounding text. A whitespace-boundary section follows an already-bordered disclosure without adding another rule.
- Button groups distinguish independent actions from mutually exclusive selections. Selection groups use pressed state and arrow-key navigation with the optional module; native radio groups remain available without it.
- Relay has four bordered BDS workspace lanes. Cards can move between lanes and reorder within a lane using desktop native dragging and pointer/touch drag handles. Visible move/reorder controls provide the keyboard/touch alternative. Counts and points update after every change. Cancellation leaves state unchanged.
- One `.bds-close` control recipe is used on dialogs, popovers, drawers and sidebars. Link roles distinguish prose, muted/utility, navigation, and button-like navigation consistently.
- Focus styling targets interactive controls/links, editors and keyboard-scrollable code/table regions, not arbitrary tabindex landmarks/reading destinations. `.bds-focusable[tabindex]` is an explicit custom-widget/scroll-region opt-in, not behaviour or semantics. Verify keyboard focus, native dialog return, skip targets and forced colours without a page-wide ring; never blur the page as a workaround.

## Distribution and extension contract

- `../getting-started/` gives humans and agents a runnable copy/paste starter and download links.
- Publish a single bundled `assets/bds.css`, optional `assets/bds.js`, standalone starter, token inventory, component/variant inventory, usage guide, extension guide, `llms.txt`, `llms-full.txt`, and an asset manifest with version and SHA-256 digests.
- A versioned ZIP and stable ZIP alias contain everything needed to start offline, including docs, examples and license. Consuming applications need no framework, package installation or build step.
- Extension guidance exists in `DESIGN.md`, the system page, reference, and a standalone guide: token reuse, scoped styling, chart/data accessibility, optional behaviour, naming, documentation, registration, and promotion criteria.
- Output remains a portable static site. Hosting is a separate deployment step; no hosting credentials are needed to build or download assets.

## Verification

Build, static validation, existing workflows, reference inventory completeness, all meaningful enhancements, drag/reorder, modal/keyboard focus, narrow and enlarged-font layouts, reduced motion and forced colours. Run available Chromium/Firefox/WebKit engines, inspect screenshots, and record exact evidence and limitations in `docs/EVALUATION.md`.
