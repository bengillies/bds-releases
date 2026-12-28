# BDS refinement tracker — updated 12 December 2026

## 12 December — demo diversity, focus and consumer upgrades

- R09 implemented: only Common demonstrates primary sidebar navigation. Fieldnotes uses horizontal document links with no scripts; Relay and Elsewhere use horizontal section links and app-owned URL-current-state handling. All retain local routes, native wrapping links and Back to demos. Reference keeps its full-height secondary sidebar.
- F01 implemented: `[tabindex]` no longer indiscriminately gives page/reading containers a perimeter. Interactive native controls/links, editors and keyboard-scrollable code/table regions retain visible rings; `.bds-focusable[tabindex]` explicitly supports custom interactions. Focus delivery remains intact. The reported external site's autofocus logic is separate and was not changed here.
- U01 implemented: consumer Upgrades index and one page per version, generated HTML/JSON/Markdown from a canonical transition registry and included offline in the kit. Guides cover affected apps, actions, names/semantics, pitfalls, checks, rollback and historical supersession. Agent discovery points to the current guide and hashes.
- U02 implemented: AGENTS.md requires a guide for every release, including patch/documentation-only versions, with a repo-local release-writing skill. Build validation rejects version gaps, changelog drift, discontinuous predecessors and empty/placeholder fields. Negative tests exercise the guard. Automated structure does not replace reviewing migration accuracy.
- Verification: the navigation/focus checkpoint passed 157 tests / two existing skips; focused upgrade/navigation checks passed 36 combinations across three engines. Final combined verification and inspected captures are recorded in EVALUATION.md. Ben's visual approval remains open; the separate header-intro proposal is not applied.

## 8 December — full-height sidebar default

- R08 implemented: Ben rejected the below-header secondary sidebar. Removed its special sticky/grid placement; primary and secondary enhanced sidebars use the same fixed viewport-top-to-bottom default. Move the site header into the main column beside navigation so hide/reopen updates header and page together. No header measurement, extra JS, token or dependency.
- Updated canonical secondary markup, DESIGN, navigation/reference specs, visible guide, repository/kit agent instructions and migration notes. The separate header-intro proposal remains unapplied.
- Evidence: the new regression first failed at sidebar Y76 instead of Y0; after the correction all 18 focused combinations and full regression pass (148 passed, two existing browser-specific skips / 150 combinations). See EVALUATION.md for geometry, browser versions, captures and remaining review limits. Human visual approval remains open.

## 5 December — Reference secondary navigation; header review next

- R01–R06 implemented: restore the existing horizontal documentation menu on every Reference page; centre the mobile invoker; keep only show/hide and Close; restrict the tree to reference contents; meet the indent marker with the selected highlight; make the scroll viewport flush with the sidebar edge; title it Reference without a subtitle.
- R07 implemented: Common demonstrates grouped, sidebar-only primary app navigation, with no horizontal site menu inside the app. Advanced rail/fullscreen patterns remain explicit opt-in reference examples.
- Evidence: build/static checks and full three-engine regression pass (142 passed, two existing browser-specific touch-injection skips / 144 combinations); desktop/mobile captures inspected. See EVALUATION.md. Visual approval remains Ben's.
- H01 review complete, redesign not implemented: after implementation commit `df20ae7`, inspected all 27 non-demo site pages at desktop/mobile widths. `docs/HEADER-CONSISTENCY-PROPOSAL.md` records every page's diagnosis, common intro/tools recipe, individual fixes, design-system/agent-guideline changes and acceptance plan. Await Ben's direction before applying it. The four intentionally distinct demo apps were excluded; the site's Demos directory was included.

## 4 December — navigation consistency

Ben rejected the 0.6 universal sticky bar/right-hand mobile menu and the instruction to combine it with an app sidebar. N01/N02 below record that earlier implementation, **not approved guidance**. The 0.7 correction chooses a primary pattern by task: traditional in-flow header links, or a hierarchical sidebar for rich apps/content-heavy sites. The reference owns site/family navigation inside one sidebar; demos keep local sidebar views and one return link. Native independent/exclusive groups and real parent/subpages are in the shared library, fixtures and reference, with separate bare no-JS examples. Current ancestry opens on direct loads; rail/mobile/maximise retain the same navigation DOM. Implementation checkpoint `6131c8c`; final regression: 130 passed, two existing browser-specific skips / 132 combinations, with 18 focused navigation combinations. Build/static/formatting and kit verification pass; details are in EVALUATION.md. Ben's visual approval and physical-device/assistive-technology review remain open.

N01: discovered different masthead menus, optional shell shortcuts/sidebar-footer resources and scattered demo-return links, without a reliable site-wide current location. Implemented one canonical destination registry/top bar across every full site page, a Demos landing page, exact/parent current states and page breadcrumbs. Local sidebars retain only local destinations; contents use one shared native disclosure. Added live navigation/contents examples and removed obsolete catalogue-only navigation CSS.

N02: contracts in DESIGN.md, `specs/navigation.md`, visible guide, agent quickstart and repository/kit instructions explain navigation levels, semantic current states, source ownership, application-specific routes and offline/standalone boundaries. Focused global/local/no-script/RTL/history/accessibility checks pass 12/12 combinations across Chromium, Firefox and WebKit. Final regression: 124 passed, two existing browser-specific skips / 126 combinations; build/static/formatting pass. Implementation checkpoint `620fb4f`; final release/visual evidence is in EVALUATION.md. Ben's visual approval and real-device/assistive-technology review remain open.

This is the working gap/consistency audit requested by Ben. Items are closed with source, reference and test evidence, not just a visual mock. The intentional Georgia reading size, whitespace, square geometry and paper/ink/blue stay intact. Review is against the actual component registry, CSS, four demos and narrow/browser workflows. Visual approval remains Ben's.

## 2 December 2026 — sidebar and tabs follow-up

These are Ben's reported issues, implemented in this pass after the network investigation was handed to a separate conversation. Implementation and browser checks do not establish visual approval. Earlier verification claims remain historical where these reports exposed insufficient coverage. The intentional large Georgia reading text and whitespace remain; fixes live in shared components and composition rules rather than reference-page-only overrides.

### Application sidebar

- **D01 — Responsive default visibility (implemented; visual review pending).** Show the sidebar automatically when the viewport is wide enough, while retaining an explicit way to hide and reopen it. Check initial wide/narrow loads, resizing, manual hiding and restored access at any scroll position.
- **D02 — Application navigation trigger (implemented; visual review pending).** Replace the large “Menu” button with an appropriate sidebar icon control. This is application chrome; traditional pages can provide their own navigation. Preserve an accessible name, clear expanded state, consistent target geometry and keyboard/focus behaviour.
- **D03 — Maximise control (implemented; visual review pending).** Replace the confusing icon and rethink its placement within the sidebar. Repeated activation must alternate between full width and normal width, not full width and hidden. Keep hide/close and maximise/restore as distinct actions with clear names and states. Check placement, alignment, keyboard operation and both transitions.
- **D04 — Navigation scroll allocation (implemented; visual review pending).** The scrollable sidebar content is currently too small. Treat it as the primary region and give it the available viewport space; constrain supporting chrome instead. Check short screens, long navigation, narrow layouts and large text without clipping essential controls.

### Tabs reference page and shared composition

Sidebar checkpoint `70e67e9`: D01–D04 have 21/21 focused Chromium/Firefox/WebKit workflow checks passing; wide/narrow screenshots inspected. They remain pending Ben's visual review. The canonical shell updates the reference and all four demos through the same generator.

- **D05 — Competing horizontal boundaries (implemented; visual review pending).** The bottom border of details followed by the next section's top border produces adjacent rules with an awkward gap. Fix the shared rules for composing disclosure/example/section boundaries and spacing, not just one screenshot. Review other reference families and document when a container owns a boundary.
- **D06 — Typography consistency (implemented; visual review pending).** Prose and monospace have wildly different apparent sizes. Audit inline code, block code, previews, supporting copy and surrounding headings. Establish intentional role-based sizing without shrinking the large reading-text contract or applying a blanket sans-serif UI treatment.
- **D07 — Supporting action typography (implemented; visual review pending).** “Open example at full width”, “Download runnable HTML” and “Permalink” are utility actions, not reading prose. They should use a smaller **serif** text role consistently. Define/reuse that shared role and document its use so agents compose equivalent actions correctly throughout the system.
- **D08 — Narrow vertical tabs (0.5.1 correction rejected; 0.5.2 replacement implemented and tested; visual review pending).** Ben clarified that vertical tabs must remain beside the content, not merely keep a vertical list above it. Replaced the stacked fallback with a two-column layout; verified actual side-by-side/top-aligned placement in standalone and embedded reference examples, labels/content wrapping, active state, keyboard navigation, large text, RTL, no-script/print flow and no unintended horizontal page overflow. The previous tests asserted the wrong layout and did not establish acceptance. The replacement passes 12 focused browser/workflow combinations and the full 112-pass / 2-existing-skip regression; evidence is recorded in EVALUATION.md. Human visual approval remains separate.

Follow-through: read DESIGN.md and relevant specs; refine shared tokens/primitives and enhancement behaviour as needed; update the reference, all affected demos and composition guidance together. Run build/static checks and meaningful browser workflows, record evidence in EVALUATION.md, and commit changes incrementally. Keep human visual approval separate from automated verification.

Typography/tabs checkpoint `8b5a583`: D05–D08 have shared implementations, canonical examples and usage guidance. The 15 focused combinations and initial full 109-pass / 2-existing-skip regression are recorded in EVALUATION.md. Final 0.5.1 evidence covers the demo-role reconciliation, release/kit metadata and two documentation review passes. Visual approval remains open.

## 0.5 scope correction

Ben rejected an AI-specific BDS component: provide generic primitives for application agents to compose instead. Removed assistant-specific shared styles/token and AI-shaped reference API. The reference now demonstrates generic floating-action/start/end drawer compositions; Common's Ask AI label is an app-only illustration with no conversation, composer or AI functionality. Native opening/closing is a surface capability, not a script-free application feature. Updated active contract, guide, quickstart, coverage and specs; historical 0.4 records below describe the superseded prototype. Build/static pass; final browser evidence is recorded in EVALUATION.md.

Implementation checkpoint: `de27cbd`. Final regression: 94 passed, two existing Chromium-only touch skips / 96 combinations. Shared CSS/reference API absence and stale generated URL removal are asserted; native behaviour, four demos and extracted kit pass in all three engines. No change to the optional BDS module and no new runtime dependency or backend. Visual/mobile review remains Ben's.

## 0.4 follow-up: catalogue, composition and native classes

| ID  | Finding / requirement                                                    | Implementation and verification target                                                                                                                                                       |
| --- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| B01 | Mixed masthead navigation roles and inconsistent section rhythm          | One resource navigation role, separate native on-page contents, shared section headings/intros; catalogue geometry tests and desktop/mobile captures                                         |
| B02 | Big ideas section mixes unexplained type sizes and unrelated columns     | Reading sample followed by four labelled role demonstrations; guide explains type by job                                                                                                     |
| B03 | Block code scales inline code twice; inset/code/example geometry differs | 1rem block mono with inherited code size; shared padding/boundaries, aligned recipe slots and identical rendered/source grid labs                                                            |
| B04 | Composition instructions are buried                                      | Visible /guide/ linked from catalogue, reference, shell resources, getting-started and agent discovery; complete canonical document/form/workspace recipes and local kit guide               |
| B05 | CSS-only custom tags are misleading and unnecessary                      | Approved migration to semantic HTML and prefixed classes across library, demos, docs and registry; static guard rejects generated custom tags; no-script semantics/layout tests              |
| B06 | Sidebar needs clearer motion                                             | Coordinated width/padding/main offset, no initial or narrow-layout slide, logical drawer/backdrop transitions and single-DOM exit cleanup; intermediate geometry and reduced-motion checks   |
| B07 | Missing global floating tools / contextual assistant                     | Native floating Ask AI action, logical-edge modal assistant, safe-area offsets and bottom clearance; explicit fixture/disabled composer; Common integration and no-script scroll/focus tests |
| B08 | Distribution and docs must describe the new contracts                    | 0.4 migration notes, guide/recipes/specs in kit, manifest guide link, DESIGN updates and follow-up review; full regression and extracted-kit checks before handoff                           |

Implementation checkpoint: `ff85e61`. Focused cross-engine run: 27 passed. Initial full regression: 94 passed, two existing Chromium-only touch skips in Firefox/WebKit. Final follow-up review/results are recorded in docs/EVALUATION.md. Subjective layout, typography and motion approval remains open for Ben; non-modal resizable AI docking and live AI requests remain out of scope.

0.4 DESIGN review A — technical: cross-checked the new class API, native-vs-enhanced requirements, drawer modality/motion/focus cleanup, token meanings and kit links against implementation. Clarified pre-1.0 breaking-version policy. The review found two standalone shell examples without main landmarks or meaningful project destinations; corrected them and added an assertion for every full-page recipe. Retained the shared 64ch prose measure in the guide rather than a documentation-only override. Added independent extracted-kit guide/recipe navigation and rapid sidebar reopen coverage.

0.4 DESIGN review B — agent onboarding: followed the hosted start → guide → recipe → exact markup/requirements → download route, then exercised the extracted kit independently. Confirmed that classes are not component runtimes, native assistant invocation needs no BDS module, enhanced-shell requirements remain explicit, root-relative app assets still need normal deployment/path handling, and the fixture composer cannot imply a working AI service. Reconciled README, quickstart, extension/coverage/spec links, manifest and migration/version guidance.

Final 0.4 verification: 94 passed, two explicit Chromium-only touch skips, out of 96 combinations; 261 tokens, 361 examples / 21 families, 395 HTML pages. B01–B08 have source/reference/automated evidence. Human visual/motion approval and real-device/assistive-technology review remain open, not silently marked complete.

## Pass sequence and commits

1. Checkpoint the existing 0.2 implementation (`8ece995`).
2. Add the missing success action and its complete size/state examples.
3. Discovery pass: record missing components and consistency failures below (this file).
4. Existing-component consistency/mobile/accessibility pass, then verify and commit.
5. Implement the native-first missing components, then perform the same consistency/state/browser checks and commit.
6. Update all four demos to exercise the refined contracts and new patterns; verify and commit.
7. Update `DESIGN.md` to reflect implementation; commit.
8. DESIGN review A: technical cross-check against selectors, tokens, behaviour and distribution; commit corrections.
9. DESIGN review B: agent-consumption/readability review, examples, defaults, omissions and unsupported claims; commit corrections.
10. Final full suite, screenshots, release/kit checks and evidence reconciliation — complete; current results below.

Committed checkpoints: success `5196841`; discovery `c3060c6`; consistency `dd9ffc2`; native patterns `76333b0`; demos `1e0a993`; kit `bc9402e`; initial DESIGN `278154d`; technical review A `0e43e74`; usability review B `74377a1`. Additional real-navigation/short-sidebar refinements were committed separately (`dd020ef`, `15630c4`), not left as documentation-only findings.

## Existing component gaps and defects

| ID  | Finding / required correction                                                                                                   | Status   | Verification target                                                                                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------ |
| A01 | Success action missing; include small/default/large, enabled/disabled and inverse surface                                       | Verified | `success action` workflow; contrast and state matrix                                                         |
| A02 | App header is in document flow, so mobile Menu disappears after scrolling                                                       | Verified | Sticky chrome; open/close at top/middle/bottom; restored scroll/focus                                        |
| A03 | Header links inherit 24px reading type; narrow wrapping and generic header context are inconsistent                             | Verified | Explicit navigation role, compact mobile strip, retained utility destinations, safe-area padding             |
| A04 | Close uses a font glyph whose ink is not reliably centred; other shell glyphs vary by font                                      | Verified | Font-independent centred geometry, consistent square targets and focus outline                               |
| A05 | Inverse disabled/action/link combinations are not all demonstrated; disabled inverse text can inherit light ink on a light fill | Verified | All button sizes/states on canvas/inverse; hover/focus/active/disabled; no colour-only meaning               |
| A06 | Tags/avatars/button groups inherit inconsistent line-box/height behaviour; joined controls can obscure focus                    | Verified | Centring, no accidental stretch, equal targets, wrapping, visible focused boundary                           |
| A07 | Grouped input borders double; prefixes/suffixes and choice labels need alignment/state coverage                                 | Verified | Joined single stroke, equal control heights, 320px and 200% root, disabled/invalid states                    |
| A08 | Overlay headings align at start rather than centre; nonmodal drawer logical edges/safe areas not specified                      | Verified | Close/title alignment, short viewports, LTR/RTL, modal/popover keyboard closure                              |
| A09 | Layout stack stretches standalone inline controls by default without a documented opt-out                                       | Verified | Explicit stack cross-axis alignment variants and examples; no ad-hoc margins                                 |
| A10 | Duplicate superseded base/extended rules obscure the actual visual contract; old shadow/dialog hooks are misleading             | Verified | Remove dead overrides, preserve named compatibility aliases, verify token usage                              |
| A11 | Drag-handle button has no useful keyboard activation; visible Move controls exist separately                                    | Verified | Enter/Space on handle reveals and focuses native move controls; preserve real drag/cancel                    |
| A12 | Reference completeness is implicit; exceptional examples/agent metadata and source formatting need review                       | Verified | Every canonical variant linked, preview/download identity, interaction dependency labels, valid local assets |
| A13 | Demo-local typography/chrome can override shared contracts and old decorative arrow links remain                                | Verified | Four-demo pass; shared roles/actions, no redundant app navigation, consistent statuses, no dead controls     |

## Missing native-first components to implement in this pass

| ID  | Component / variants                                                                    | Status   | Purpose and contract                                                                                  |
| --- | --------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------- |
| C01 | Warning action; busy/disabled action and complete inverse examples                      | Verified | Intentional semantic action tones; loading remains app state, native disabled + meaningful text       |
| C02 | Notification/banner (info/success/warning/danger)                                       | Verified | Page-level feedback with title, copy and optional real action; no fake dismiss control or toast queue |
| C03 | Cards with body/media/footer/action compositions                                        | Verified | Shared bounded content asset; no nested interactive controls or invented shadows                      |
| C04 | Collections/list rows with supporting copy, metadata and actions                        | Verified | Reusable lists for documents, projects and related records; long/narrow content wraps                 |
| C05 | Task list with available/completed/unavailable states                                   | Verified | Genuine links or non-interactive unavailable text; explicit status and hints                          |
| C06 | Step indicator, horizontal/vertical, complete/current/upcoming                          | Verified | Ordered process, `aria-current=step`; no fake routing or hidden mandatory content                     |
| C07 | Native checkbox switch and disabled/checked variants                                    | Verified | Real labelled checkbox/keyboard semantics; no JS state mirror                                         |
| C08 | Field help/success/warning/error messages; missing textarea/file/required choice states | Verified | Label/hint/error associations, native constraints, no colour-only validation                          |
| C09 | Summary-list actions and narrow layout                                                  | Verified | Real contextual Change links in a third slot that stacks at narrow widths                             |
| C10 | Inset prose, floating media start/end, square/object-position examples                  | Verified | Rich document content with clear wrap/containment rules and mobile fallback                           |
| C11 | Loading status/spinner, static skeleton and busy region                                 | Verified | CSS-only indicator + accessible text; reduced motion; application owns actual progress/state          |
| C12 | Native popover action list and split download action                                    | Verified | Ordinary links/buttons with native popover, not an unimplemented ARIA menu widget                     |
| C13 | Empty/error/permission/no-results compositions with recovery actions                    | Verified | Consistent shared padding, text roles and meaningful recovery links/actions                           |

## Discovery sources and intentional deferred scope

The pass compares BDS's registered variants with [GOV.UK components](https://design-system.service.gov.uk/components/), [GOV.UK task list](https://design-system.service.gov.uk/components/task-list/), [USWDS components](https://designsystem.digital.gov/components/overview/), and [Bootstrap components](https://getbootstrap.com/docs/5.3/components/). These inform coverage, not copied visual styling or dependencies. Cards/collections, tasks, process steps and page feedback are useful native-first gaps. Existing field/control state combinations also need completing.

Rich comboboxes, virtualised/sortable data grids, custom date-range pickers, rich editors, tree widgets, resizable docking, toast queues, command palettes, persistence, and policy-specific cookie/identity/language workflows remain the explicitly deferred post-MVP work from `docs/COVERAGE.md`. This pass must not present decorative approximations as functioning rich components. Add a real use-case/behaviour spec before promoting those. Charts keep accessible exact data and scoped app-owned drawing/interaction.

## Documentation review record

- Initial DESIGN update: complete. Documents 0.3 source/registry, sticky responsive shell, safe areas, geometry, seven actions and states, thirteen native-first pattern families, demo responsibilities and kit/evidence distribution. Build/static checks pass. Technical review and onboarding review remain separate passes below.
- Review A — implementation/technical accuracy: complete. Compared the full contract with tokens/layout/extended CSS, module hooks, reference registry, pattern spec and distribution. Corrected target-floor exceptions, default vs reader layout, margin exceptions, cascade/important precedence, exact enhancement hooks/events and lifecycle limits. The review also found and fixed section-link restoration and zero-height short navigation (`dd020ef`), with 9/9 focused browser checks. Safe-top is included in the anchor offset. Build/static verification follows each documentation regeneration.
- Review B — agent onboarding/defaults/example quality: complete. Added a shortest-route onboarding section, use-case/behaviour-owner selection table, runnable native no-JS starter, bundled vs three-file source instructions, ID/reference rewiring, subpath/root URL guidance, format-vs-release distinction, local version pinning and a task-level handoff checklist. The starter is extracted from DESIGN.md and exercised in the browser suite rather than maintained as an untested prose sample. Quickstart and extension guidance are reconciled with these contracts.

## Evidence ledger

- Baseline: build/static checks passed; 272 HTML pages / 243 registry examples / 238 tokens. Earlier 45 browser combinations reported 43 passed and two explicit Chromium-only touch skips in other engines.
- Success action: six size/state examples plus inverse example added; focused browser results recorded with its commit in `docs/EVALUATION.md`.
- Final 0.3: build/static/format checks pass; 258 tokens, 351 examples / 19 families, 382 HTML pages. Full suite: 79 passed, 2 explicit Chromium-only CDP touch skips in Firefox/WebKit, out of 81 combinations. Every isolated example is checked in all three engines; updated app, native enhancement and kit workflows pass. See `docs/EVALUATION.md` for detailed evidence, screenshot paths and historical checkpoints.
- Both documentation review passes are complete; the no-JS starter in DESIGN is exercised directly by browser tests. Short navigation tests are scoped to the actual sidebar and follow the destination, not just checking a background rectangle.
- Remaining review: Ben's visual preferences; real-device, retail-browser and assistive-technology checks; consciously deferred richer widgets listed above. “Verified” is implementation/browser evidence, not visual approval.

Open means not yet verified, not approved. This tracker is deliberately retained after completion, including the deferred backlog and remaining human/device checks.
