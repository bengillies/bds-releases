# Use BDS in an application

Upgrading an existing site? Start at hosted `../upgrades/` or the kit's `UPGRADING.md` and `upgrades/index.html`. Identify your installed version and review every intervening transition before replacing assets. `upgrades.json` contains the same scope, steps, names/semantics, pitfalls and checks; the agent manifest points to the current guide and hashes. Keep the old matched assets/app snapshot for rollback, migrate actual app selectors/markup and verify its workflows. A repository changelog alone is not an upgrade plan.

Read the hosted `../guide/` first for visible composition instructions and complete page recipes; the kit includes a local `guide/index.html`. Use semantic HTML with BDS classes and divs only for layout wrappers. No custom-tag registration is needed. See `docs/MIGRATION.md` for the 0.4 markup change.

1. Fetch `../llms.txt`, `../agent-manifest.json` and `../DESIGN.md` from the hosted BDS root. They link to the same version's reference, tokens, asset hashes, extension guide and kit.
2. Download the versioned ZIP linked by the manifest. Verify its separately listed SHA-256 hash. Extract into your application/vendor directory. No npm install, framework or build is needed in the consuming app.
3. Start from `starter.html`. Link local `bds.css`. Only load local `bds.js` if using enhanced tabs, app sidebars, multi-pane workspaces or selected button groups. Keep CSS and JS from the same version. Serve via HTTP for module scripts; `file://` may block them.
4. Choose examples from `components.json` or the reference. Every entry includes `html`, a complete runnable hosted `code` download, a hosted `preview`, a local `kitExample` path, `requires`, and a use-case summary. Rename IDs when composing examples. Include the optional module for entries that require it. Kit snippets use root-relative `../assets/` and `../media/` paths: place the included directories at your web root or adjust those URLs. Replace sample branding and documentation navigation URLs with your application’s actual destinations.
5. Use shared tokens and layouts. Page owns gutters, stack/grid owns gaps, panel/lane owns inside padding. Preserve large Georgia reading text, whitespace, square controls, ink/paper/blue, canonical links and close buttons. Avoid application-wide type shrinking, arbitrary padding and raw z-index numbers.
6. For BDS Check, upgrade older kits to at least 0.10.0 first using every intervening guide. Read `EXTENDING.md` before creating a new pattern. App scripts own state, fetching and drag interactions; BDS owns visual contracts and optional tiny UI controllers.
7. Run your own responsive, keyboard, accessibility, browser and task-flow tests. BDS's fixture demos are examples, not a backend or a guarantee about your content.
8. Optionally use BDS Check in development. Read hosted `../check/` or the kit’s `CHECK.md` and `CHECK-BROWSER.md`. For published releases, verify the exact kit, checker and index against their separate immutable tags in github.com/bengillies/bds-releases before extraction (see CHECK.md). Pin the trusted checker independently and the manifest’s `kitManifestSHA256` alongside the BDS version. Preview `--plan`, check generated HTML after building, and inspect live states in your existing browser tests. For dynamic URLs, choose a real view marker with `--ready`, optionally `--wait-hidden` for loaders, or `ready.byRoute` in config. In Playwright, wait for the intended state yourself. Report the selection, incomplete evidence and remaining manual checks. Never deploy the tool with an app.

Choose type by role: reading stays 24px nominal Georgia, supporting explanations 20px, and `.bds-utility` gives supporting actions/short instructions an 18px serif voice. A wrapping `.bds-cluster.bds-utility` supplies utility-link targets without turning them into prose or button-looking navigation. Block source uses the shared 18px mono code role, inherited once by `pre > code`; metadata is for secondary dates/IDs, not whole instructions.

Give a transition one boundary. After a bordered disclosure/card, use `.bds-section[data-boundary=space]` in a section-spaced parent stack rather than adding another nearby rule. The app shell defaults open from 60rem, has an always-reachable labelled pane icon for hiding/reopening, and uses a modal below that threshold. Its maximise control restores normal width without dismissing mobile navigation. Vertical tabs keep their rail beside the panel at every width, with wrapped labels and adaptable insets—not a list stacked above the content. Up/Down keyboard semantics remain vertical; print and no-script section links retain ordinary reading flow.

The hosted `../getting-started/` page has direct downloads. The CSS is self-contained (no remote fonts, imports, scripts or other network dependencies); media illustration is optional. The ZIP includes the license, canonical docs, tokens and reference snippets. There is no runtime CDN requirement or telemetry.

The contract also has a browser-tested no-JS starter, an exact pattern-selection table and enhancement hooks. Floating actions and generic drawers compose with existing controls/layouts. Native opening/closing needs no BDS script; the feature inside can need substantial application JavaScript and a backend. BDS has no AI component, assistant-specific API or service. Common's Ask AI illustration belongs to the demo app only. Read the consumption section before copying a complex shell. `tokens.json.version` is the inventory format, while `release` identifies BDS. Review `docs/AUDIT.md`, `docs/EVALUATION.md` and the included `specs/` for known limits and acceptance evidence. Never treat mutable hosted asset paths as a version pin.

## Choose the scrolling model first

Keep named scroll areas keyboard-accessible. Never outline a page, pane, frame or container merely because it takes focus or scrolls. Use native controls for actions and keep their focus rings. A custom interactive widget needs semantics and keyboard behaviour, not just `.bds-focusable` or `tabindex`.

Use `.bds-cluster[data-align="end"]` for one or more labelled inputs or single selects alongside separate actions. Give each control its own `.bds-field` with a label above it. Place fields and default-size `.bds-button` elements as direct siblings in reading order. Single-line controls share the token minimum height. Wrapped button text can grow. Each wrapped line aligns bottom edges. Keep hints above the control or outside the row, since a trailing message becomes the alignment edge. Use `.bds-toolbar` for growing fields and `.bds-input-group` for connected controls.

Use `.bds-input-group` for connected field actions: flank an input with buttons, follow a textarea with one action or precede it with a `.bds-toolbar` containing named `.bds-button-group` actions. Keep labels outside the group; the app implements the actions. See the Forms examples in the kit.

- For a reading page or form, let the document scroll. An occasional tool can use a native drawer with no BDS JS.
- For one navigation tree beside a page, copy `examples/composition-workspace.html` (single-sidebar shell). Its rail replaces the expanded tree.
- For rich, interactive web applications with complex workflows, read `specs/workspace.md` and copy `examples/composition-multi-pane.html`. The rail sits **beside** the contextual links. Use a header, one scroller and optional footer per pane. Navigation docks from 60rem. The full-height end tool reserves its width down to an 18rem main column, overlaps only as needed and stays non-modal from 30rem. Below 30rem it uses a full-screen modal. Do not recreate these decisions in app CSS. Keep the launcher outside the scroller, pair the buttons and pane IDs, and test focus return and draft retention on resize. Do not nest shells or duplicate mobile markup. BDS does not switch application data or send drafts.

See the workspace chooser at `../guide/#pane-layout` or `guide/index.html#pane-layout` in the kit. In `components.json`, choose `workspace-rail`, `workspace-start-pane` or `workspace-end-pane` for a single part. Combine areas and files with `workspace-rail-sidebar`, areas and notes with `workspace-rail-tool`, or both sidebars with `workspace-sidebars`. Use `composition-multi-pane` for all three. Without a start pane the rail stays visible even at compact widths. With one, both move into the navigation dialog below 60rem.

In a mixed rail, use a named `button type="button" hidden aria-controls="list-id"` to show a list, never a dual-purpose anchor. The target ID belongs on a visible group of links in the start scroller. Put the landing page first. Selecting a category keeps the drawer open and does not navigate. For a direct destination, use a plain named `a[href]` without the hook. The module owns button selection; the app owns routes. Test Enter, Space, Escape, Back/Forward and no-script links. Copy `examples/workspace-review.html` with either mixed example or substitute your own direct page.

## Layout: choose by relationship

See `../guide/#grids` on the hosted site or open the kit's `guide/index.html#grids`. For peers use `.bds-grid` (18rem), `data-layout="metrics"` (12rem) or `cards` (20rem). For comparisons use `pairs` (two from 48rem); for a main task with an aside use `.bds-columns` (2:1 from 55rem). Each measures the space available to that layout, not the whole screen. Use element children in reading order. Check the actual width of the main text inside a narrow parent on a large screen, not just the page scrollbar.

## Navigation: choose the pattern, then be consistent

Read `specs/navigation.md` and the visible guide's “Give navigation one home” section. **Small/traditional sites:** use in-flow horizontal page links, visibly wrapping on mobile. **Mixed sites:** when only some sections have deep navigation, share one in-flow horizontal site header across every route and add a full-height secondary shell only to those sections; copy the linked Mixed site examples. **Standalone rich apps or uniformly deep sites:** use one primary hierarchical sidebar, with native disclosure/accordion groups and nested subpages. Do not mandate a sticky top bar, hide small-site navigation in a right-hand menu, or add a horizontal primary menu above an app sidebar.

Keep route labels/order/current states predictable within that pattern. `aria-current="page"` marks an exact page; `location` marks a same-document destination. Omit inactive attributes. Build/router output opens all ancestors of the current page. A `details.bds-nav-group` summary toggles; its list contains destinations. Shared native `name` makes groups exclusive. A real parent link plus nested list expresses parent/subpages. Never put a navigation link inside summary or pretend the list is an ARIA tree/menu.

The optional shell handles rail/mobile/maximise and fragment history, not native disclosure expansion or scrollspy. Activating a rail group expands the same sidebar. Native group state survives moving it into a modal, but cross-page storage/persistence is app-owned. “On this page” contents and optional breadcrumbs are supplementary, not a second primary menu.

Default long-content tools (playback, filters, selection) to in-flow controls. Keep them sticky only when uninterrupted access justifies losing viewport space; verify short screens, 200% text, scroll-following clearance and keyboard access. This does not remove the compact sticky shell invoker.

Keep native browser history/scroll behaviour. If you replace page contents in a single-document router, restore scroll and needed disclosure state per history entry after Back/Forward, not per URL, and prevent focus from undoing restoration.

Use your application's routes, not BDS documentation URLs. Preserve site-level navigation across documentation: Reference retains the normal horizontal menu and adds a **secondary, reference-only** sidebar, titled Reference without duplicate brand/subtitle. The primary-app example is Common: Finance/Studio groups, local links only, no horizontal menu inside the demo. Default sidebar controls are main show/hide and Close; advanced rail/fullscreen are opt-in. Enhanced shell sidebars fill the viewport from top to bottom by default. Put the site header inside `.bds-app-main`, beside the sidebar, so hide/reopen updates both header and content. `data-sidebar-layout=section` marks scope only, not shorter geometry; the renderer accepts `controls`, `sidebarTitle`, `subtitle` and `header`. Do not add header offsets. Content padding must not inset the scrollbar or separate active borders from nesting markers. Test routes, groups, focus, narrow/enlarged/no-script reading and history.

## Minimal starter

```html
<!doctype html>
<html lang="en">
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>My application</title>
  <link rel="stylesheet" href="./bds.css" />
  <body>
    <div class="bds-page">
      <main>
        <div class="bds-stack" data-space="section">
          <header class="bds-masthead"><h1>A thoughtful application.</h1></header>
          <div class="bds-grid" data-layout="pairs">
            <div class="bds-panel">
              <div class="bds-stack">
                <h2>Start here.</h2>
                <p>Large, readable copy and generous space.</p>
              </div>
            </div>
            <div class="bds-panel" data-tone="inset">
              <p>Compose the primitives. Let them own the whitespace.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  </body>
</html>
```
