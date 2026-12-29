# BDS — design and implementation contract

Status: working 0.10.2 prototype. The four demos, system page, visible composition guide and complete component reference are the proving ground. Review their appearance with Ben before declaring visual decisions final. `docs/AUDIT.md` tracks consistency findings and the deliberately deferred backlog. See `docs/MIGRATION.md` for the native-class migration and generic feature boundary.

## Intent and visual direction

BDS gives independent applications a shared look, vocabulary, and implementation approach. It favours semantic HTML, modern CSS, large readable type, clear actions, and generous space. The visual core has no JavaScript or runtime dependencies. Optional `src/bds.js` enhances application sidebars, multi-pane workspaces, tabs and exclusive button groups; applications own their data and drag interactions.

The visual references are [bengillies.net](https://bengillies.net/) and [bengillies.net/old](https://bengillies.net/old). Preserve the intentional 24px reading text, readable line length, padding, serif/sans/mono pairing, warm paper, dark olive ink, electric blue, plain links, square buttons, and hard rules. Their legacy selectors and layout mechanisms are not architectural dependencies.

Do not silently make the entire application small and dense. Body and `.bds-copy` are 1.5rem Georgia; `.bds-copy-small` is 1.25rem Georgia for explanatory UI copy. `.bds-utility` is 1.125rem Georgia for supporting actions, download/permalink links and short operational explanations—not sustained prose. Controls/navigation retain explicit sans-serif roles; actual metadata uses mono. `.bds-ui` is for operational UI, not every sentence inside an app. The reference offers a comparison; the mixed approach awaits Ben's review.

Use 1rem Georgia for `.bds-field-message`, choice descriptions and field errors: these are short explanations beside 1rem sans-serif controls, not secondary metadata. `.bds-meta`, `.bds-label` and tags are 0.875rem nominal. Headings keep their sans-serif hierarchy. Do not shrink controls or labels at a mobile breakpoint to make a fixed composition fit; change the composition instead. Elsewhere's narrow destination grid demonstrates this.

## Consuming BDS: shortest useful route

Start with **[Using BDS: how to compose a page](guide/index.html)** at the hosted `./guide/` route. It makes the usage rules visible: when to choose reading/form/workspace structures, when not to add a surface, who owns spacing, and complete canonical page recipes. `./catalog/` demonstrates relationships; `./reference/` lists exact variants; this contract specifies implementation rules. The extracted kit also includes `guide/index.html` with local recipe links.

For an application, start at `./getting-started/` or `./llms.txt`, read this contract, then download the ZIP named by `./agent-manifest.json`. Pin that version and verify its SHA-256 digest. Extract it into your project; link its local `bds.css`. No framework, npm install or build is needed in the consuming app. Do not hotlink the mutable hosted CSS as though it were an immutable pinned release.

For an existing consumer, start at **[Upgrades](upgrades/index.html)**. Each `./upgrades/<version>.html` page describes the transition from its immediate predecessor: scope, ordered migration, names/semantics, pitfalls, checks and rollback. Review every intervening transition in ascending order; do not copy superseded intermediate patterns into a current app. `upgrades.json` and generated `docs/UPGRADING.md` carry the same content; offline HTML/JSON/handbook are in the kit. Before changing pinned assets, preserve the previous app snapshot and matched CSS/optional module. Validate hashes, migrate affected app markup/selectors/semantics and verify your own workflows before deploying. A stylesheet-only rollback is insufficient after a markup change. Read `specs/upgrades.md` when maintaining a release: add the version's entry to `reference/upgrades.mjs`, not only a repository changelog bullet.

Choose a recipe by use case:

| Need                         | Start with                                                         | Behaviour owner                                                  |
| ---------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------- |
| Document / ordinary website  | `.bds-page`, `.bds-prose`, native HTML/media and document contents | Browser; optional enhanced app shell                             |
| Dashboard / bounded records  | Metrics, card/collection/table, intrinsic grids, feedback          | App owns filters/data; CSS owns geometry                         |
| Single-sidebar application   | `.bds-app-shell`, one navigation tree and a scrolling page         | Optional BDS shell controller                                    |
| Multi-pane workspace         | `.bds-workspace`, area rail, independent panes, on-demand tool     | Optional BDS pane controller; app owns routes, content and state |
| Preference / multi-step task | Native form controls/switch, task list/steps, validation messages  | Browser semantics; app owns saves/routing/permissions            |
| Missing rich widget          | Closest semantic composition + a new acceptance spec               | App first; do not fake combobox/menu/grid semantics              |

Look up the exact family in `./reference/` or `components.json`, not a screenshot approximation. Copy its `html` and honour `requires`; the `code` URL is a complete hosted document, `preview` is its rendered twin, and `kitExample` names the local kit example. Rename IDs **and every reference to them**: `for`, fragments, `aria-labelledby`, `aria-describedby`, `commandfor`, `popovertarget`. Use independent `details name` values per accordion. Replace sample branding, documentation links, labels and fixtures with real application content.

The source-import route is different from the bundled route: copy all three `src/bds.css`, `src/tokens.css` and `src/extended.css` with relative paths intact, or prefer the single bundled stylesheet. Never copy only source `bds.css`. The ZIP starter links `./bds.css`; other examples use `./assets/` and `./media/`. Put those included directories at your HTTP root or rewrite the paths. A subpath deployment needs the same URL adjustment. `tokens.json.version` describes its inventory format; `release` is the BDS release. Do not treat the inventory as a ready-made DTCG theme file.

### Runnable no-JS starter

Save beside the bundled `bds.css` and serve over HTTP. This is a real native help dialog, not a pretend save operation. The complete reference/downloads remain the source for richer compositions.

```html
<!-- BDS runnable starter -->
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Project workspace</title>
    <link rel="stylesheet" href="./bds.css" />
  </head>
  <body>
    <a class="bds-skip bds-button" href="#main">Skip to content</a>
    <div class="bds-page">
      <main id="main">
        <div class="bds-stack" data-space="section">
          <header class="bds-masthead"><h1>Room to think.</h1></header>
          <article class="bds-card">
            <div class="bds-card-body">
              <h2>A useful starting point.</h2>
              <p class="bds-copy-small">The card owns its inset; the stack owns the gap.</p>
              <div>
                <button
                  class="bds-button"
                  type="button"
                  commandfor="workspace-help"
                  command="show-modal"
                >
                  About this workspace
                </button>
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>
    <dialog id="workspace-help" aria-labelledby="workspace-help-title">
      <div class="bds-stack">
        <div class="bds-overlay-heading">
          <h2 class="bds-dialog-title" id="workspace-help-title">A little context.</h2>
          <button
            class="bds-close"
            type="button"
            commandfor="workspace-help"
            command="close"
            aria-label="Close workspace help"
          ></button>
        </div>
        <p class="bds-copy-small">
          Native HTML opens and closes this dialog. Add application state only when the task needs
          it.
        </p>
      </div>
    </dialog>
  </body>
</html>
```

## Delivery and source of truth

- `src/tokens.css` is the canonical token source.
- `src/bds.css` contains reset, base, layouts, components, and utilities, with explicit layer ordering.
- `src/extended.css` contains native-element, rich-workspace and optional-enhancement visual contracts in the `bds.extended` layer.
- `reference/examples.mjs`, `reference/patterns.mjs`, `reference/compositions.mjs` and `reference/floating.mjs` are canonical for variant markup and metadata. The build formats each component once; that same string generates isolated live previews, runnable downloads, reference code and `components.json`. The guide uses those same complete page recipes. Do not hand-maintain a second snippet library.
- `assets/bds.css` in the generated site is the self-contained distribution file. Optional `assets/bds.js` has no dependencies.
- `demos/demo.css` contains domain graphics and application compositions. It consumes BDS tokens and does not redefine shared component padding, type roles, or colours.
- `scripts/build.mjs` produces static pages, token documentation, and a CSS-native JSON token inventory from the same source.
- `catalog/` is the living catalogue, generated with a small Node build. It has zero client JavaScript. This replaces the earlier Eleventy proposal: at this scale the shared page and fixture generation fits in one build script without another dependency. Revisit Eleventy when documentation warrants it.
- `guide/` is visible composition guidance. `catalog/catalog.css` styles documentation frames only; it is not required by consuming apps. Its recipe frames and resizable labs are explanatory chrome, not extra wrappers to copy into applications.
- `specs/` contains acceptance contracts, including `reference.md` and `patterns.md`. `docs/EVALUATION.md` records evidence and remaining review work; `docs/AUDIT.md` retains gaps, decisions and completion evidence.
- `dist/` is generated and ignored. Never edit it directly.

Cascade order is `bds.reset → bds.tokens → bds.base → bds.layouts → bds.components → bds.extended → bds.utilities → app`. Put application overrides in `@layer app`; unlayered author CSS outranks normal layered rules and can accidentally erase shared contracts. Avoid `!important` overrides. Important layer precedence is reversed, which is why print's explicit tab-panel exception lives with the reset's important `[hidden]` rule rather than relying on a later layer.

CSS is deliberately the token authoring format for this web-only prototype. It keeps `clamp()`, `var()`, `ch`, `em`, viewport lengths, and CSS-native shadows straightforward. `dist/tokens.json` is an automatically generated inventory, **not a DTCG-compliant file**. Add a one-way DTCG importer/exporter if external design tooling needs it; never maintain two hand-edited token sources. [DTCG 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/) defines an exchange format and is a Community Group report, not a W3C Recommendation.

## Units: choose by purpose

| Purpose                                    | Unit                      | Contract                                                       |
| ------------------------------------------ | ------------------------- | -------------------------------------------------------------- |
| Font sizes                                 | rem                       | Respect the user's default root size; root remains 100%        |
| Shared spacing, practical component widths | rem                       | One stable scale across nested components                      |
| Button padding, inline icons, tracking     | em                        | Follow the local control's type size                           |
| Line height                                | unitless                  | Inherited ratio follows each text role                         |
| Local line-relative offsets                | lh                        | Use if exactly one line of local text is the intended distance |
| Prose measure                              | ch                        | Starting estimate, verified against actual Georgia text        |
| Thin borders, outlines                     | px                        | Stable fine strokes; still scale under browser zoom            |
| Pointer target floor                       | px with max(rem, px)      | At least 44 CSS px even if the default root size is smaller    |
| Flexible tracks and available space        | fr, %, minmax()           | Content adapts instead of relying on fixed widths              |
| Fluid gutters/display type                 | clamp(rem, rem + vi, rem) | Keep rem bounds and a meaningful rem term                      |
| Overlay viewport constraints               | dvh and %                 | Fit available visible viewport; overflow inside overlay        |
| Print                                      | pt and page layout        | Defined separately from screen units                           |

Do not set a 10px or 62.5% root for arithmetic convenience. A 16px root is typical, not guaranteed. Rem does not make a fixed-height clipped control accessible; use minimum heights and wrapping. A CSS pixel is not necessarily a device pixel. Pure viewport-unit typography can resist zoom; retain a font-relative term and test large text. [MDN lengths](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length).

## Token architecture

Three levels: reference (`--bds-ref-*`), semantic (`--bds-color-*`, `--bds-type-*`, layout roles), component (`--bds-button-*`, etc.). Prefer semantic roles in component and application styles. Reference values are allowed when a semantic mapping is not meaningful; add a semantic role if the decision recurs.

Inventory is generated in the catalogue, with all exact names and values. Families:

- Palette: paper/ink/white, ten neutral steps, six blue steps, status green/amber/red/purple pairs.
- Colour: canvas/surface/subtle/inset/raised/inverse/selected, text/muted/inverse/placeholder, borders, actions, links, focus, selection, disabled, status pairs, backdrop, chart series.
- Typography: three stacks, fourteen sizes (12–128px nominal), four weights, six leading ratios, tracking, body/supporting-copy/utility/code/UI/label/meta/lead/title/display/section/metric roles.
- Space: twenty-five steps, from 0 to 16rem, including 2px and 6px nominal increments.
- Layout: page maximum/gutter/vertical padding, section/layout/panel/stack/cluster gaps, grid minimums, sidebars, reading/short/wide/form/dialog measures.
- Responsive metadata: 30/48/64/80rem reference thresholds. These document the vocabulary; CSS custom properties cannot be used as media/container query condition values. Content-specific thresholds are documented next to their layout.
- Geometry: stroke widths 1/2/4/8px, square/round shape, focus width/offset, target minimum, control minimum and padding, four local icon sizes, three avatar sizes.
- Motion: four durations, three easing curves; reduced-motion override.
- Elevation: flat/edge/lift/floating; eleven stacking roles.
- Component hooks: button foreground/background and semantic hover colours, input surface/border, cards/dialogs/navigation, table padding, chart height, board minimum and gaps; app-strip size/padding, scroll offset and safe-area insets; card/collection/banner spacing, step minimum, switch geometry and spinner size/duration.

Do not create an override token for every declaration. Add one when it represents a reusable decision or a plausible public customization point. A larger inventory is valuable only if its roles are clear.

## Layout system: who owns the whitespace?

1. A page owns outside gutters and vertical page space.
2. A section or stack owns the distance between meaningful groups.
3. A panel owns its inside padding.
4. A grid or cluster owns the gaps between its immediate children.
5. Components do not add arbitrary external margins.
6. Prose uses adjacent-sibling reading rhythm; documented media alignment/float separation and the masthead's internal rule spacing are intentional exceptions. Do not copy those exceptions onto unrelated controls.

This is an intrinsic grid system with a few named editorial compositions. It avoids a twelve-column span API until real compositions demonstrate a need. Components are the unit of layout; users should not calculate 8/12 + 4/12 and compensate for gutters.

| Primitive          | Contract                                                                                                                              | Narrow behaviour                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `.bds-page`        | Centred 104rem max, fluid gutters and vertical page space; establishes named page container                                           | Gutters bottom out at 1.25rem                                   |
| `.bds-stack`       | Vertical flex with default 1.5rem gap; `data-space=xs/sm/lg/section`; `data-align=start/center/end` opts out of cross-axis stretching | Always wraps content naturally                                  |
| `.bds-cluster`     | Horizontal wrap, 0.75rem gap; `data-align=between/start/end`                                                                              | Wraps while preserving DOM order                                |
| `.bds-grid`        | auto-fit/minmax, default 18rem item minimum; `metrics` 12rem, `cards` 20rem; `pairs` limits the composition to two columns            | Minimum is capped at 100%; pairs becomes one column below 48rem |
| `.bds-columns`     | Main/aside 2:1; `data-ratio=equal` for 1:1                                                                                            | One column below 55rem of local width                           |
| `.bds-sidebar`     | 15rem navigation + flexible 34rem minimum content                                                                                     | Flex-wrap moves content below navigation                        |
| `.bds-document`    | Library, contents, article; becomes two tracks at 60rem, three at 80rem                                                               | Library then contents then article in source order              |
| `.bds-panel`       | Responsive inside padding, 1px border; inset/inverse variants                                                                         | Padding remains at least 1.25rem                                |
| `.bds-prose`       | 64ch max, 24px nominal reading text, intentional vertical rhythm                                                                      | Fits available width, wraps long strings                        |
| `.bds-section`     | Strong rule and named section space; `data-boundary=space` omits both when a parent owns the gap                                      | Same relationship at every width                                |
| `.bds-field`       | Label/control/hint group with 0.5rem gap                                                                                              | Control grows to available width                                |
| `.bds-layer-group` | Explicit isolated local stacking context                                                                                              | Does not change layout                                          |

### Choosing grid tracks

For repeated peers use one direct child per item. The default grid fits as many minimum-width tracks as it can, accounting for `--bds-layout-gap` between them, then shares remaining width equally. Empty tracks collapse, not empty cells on the final row. Two cards need 40rem plus one gap. Below 20rem a single card still fits because its minimum is capped at 100%. Set `--bds-grid-min` on a particular auto-fit grid in `@layer app` for a different minimum; the token inherits, so set it explicitly for a nested collection with different needs. Do not apply it to pairs or columns.

Pairs, columns and documents measure **their own content box**, after parent gutters, padding and sidebar space. Keep `.bds-page` for outer rhythm, not to enable these layouts. Give each region an element wrapper; do not place loose text nodes beside grid children. Use a stack for always-vertical items. Use a cluster for varying-width actions and wrapping navigation. Keep text and its inline accent inside one brand link, not separate flex items. See [Choosing a grid](guide/index.html#grids) for examples.

Test actual child widths in a narrow parent on a wide page, at 200% text, in RTL and after toggling the sidebar. A page can have no horizontal overflow while a track is too narrow to read. Avoid applying fixed widths, forced nowrap or overflow clipping to compensate.

Typical page composition (schematic; use the runnable starter above for a complete document):

```html
<div class="bds-page">
  <div class="bds-stack" data-space="section">
    <header>…</header>
    <div class="bds-columns">
      <div class="bds-stack"><div class="bds-panel">…</div></div>
      <aside>…</aside>
    </div>
    <footer>…</footer>
  </div>
</div>
```

Use these defaults before changing gap tokens. Application styles may choose relationships unique to their domain, such as Kanban lanes or a spatial diagram. They still use BDS spacing tokens. If repeated composition CSS appears in a second application, move it into BDS with a documented contract.

Use `.bds-form-region` for a coherent input task bounded by `--bds-measure-form`. Do not use page-wide intrinsic card grids to distribute unrelated form fields. Use semantic elements with these classes when they convey a role, and divs only for layout-only wrappers. A component's visual class never replaces document semantics.

Block code uses `--bds-type-code` (1.125rem mono) and prose leading; `pre > code` inherits that size rather than applying inline-code's 0.9em scale a second time. Inline code follows its surrounding sentence; do not give every code fragment a fixed small size. Supporting utility copy and code blocks share the same nominal size but retain appropriate serif/mono typefaces. Metadata's smaller mono role is for dates, IDs and short labels, not dependency instructions or utility links. Code and panels share inside-padding tokens and fine boundaries. Give code a keyboard-scrollable container; long source can scroll internally without widening the page. When labelling a scrollable block use `<pre role="group" tabindex="0" aria-label="Example source"><code>…</code></pre>`; a plain `pre` cannot take an accessible name.

One boundary per transition: use a `.bds-stack[data-space=section]` to separate peer sections. If a disclosure, table or card already supplies an edge, the next `.bds-section[data-boundary=space]` should rely on that parent gap instead of adding another rule and another inset. Use the default ruled section only when a new rule communicates a real grouping change without competing with a neighbouring component boundary. Do not fix duplicated rules with negative margins. The reference and full-page guide recipes demonstrate this whitespace-boundary composition.

For a row of supporting links use `.bds-cluster.bds-utility`, with ordinary `.bds-link` anchors. The cluster owns wrapping/gaps and its direct links keep 44px minimum targets. A sentence with an inline link remains a paragraph, not a toolbar. Use `.bds-copy-small` for a fuller explanation, `.bds-utility` for supporting actions/short instructions, and `.bds-meta` only for secondary facts; do not select a role merely because it looks smaller in one screenshot.

`.bds-document[data-layout=reader]` contains supplementary contents and a real `main`./article, without an extra library column. It works with horizontal document navigation (Fieldnotes) or a separate primary shell. It is one column below 60rem of its own content width, then reader + 12rem contents. Contents becomes sticky below the shared scroll offset; print returns to a single reading column. Do not add the default document's extra library column inside this reader layout.

## Responsiveness

### Navigation: choose a consistent primary pattern and optional local scope

Read `specs/navigation.md`. **Choose among three established compositions:** horizontal primary navigation for shallow sites; one primary sidebar for a self-contained deep application; and a shared horizontal primary menu plus an optional section-local sidebar for sites with both shallow and deep routes. Prefer the mixed composition when distinct top-level areas include some deep sections but others do not need a sidebar. Choose by the task and information architecture, not a universal style rule or viewport width. A large prose library can need a sidebar; a small reading site does not need app chrome.

For a traditional site, use an ordinary in-flow page header and wrapping `nav.bds-nav`. Keep links visible on narrow screens and let the header scroll away. Do not turn it into a persistent floating bar or hide it behind an obscure right-hand mobile control.

For a self-contained deep app or uniformly deep site, use **one primary sidebar**, with grouped/indented destinations and native `details.bds-nav-group` disclosures. Nested `ul.bds-side-nav` expresses subpages. Independent groups are the default; shared native `name` makes sibling groups exclusive. A real parent page stays an anchor with a nested list; a group summary only expands/collapses. Put an Overview link inside a group when it needs a landing page—never a link inside summary. Direct page loads open the current leaf's ancestor groups. Current-branch styling belongs to those summaries, without pretending they are current pages.

The optional shell provides fixed/rail/mobile/maximise behaviour. A rail group expands the same sidebar before exposing its children; mobile/maximise moves that same DOM and preserves disclosure state. Native group expansion requires no BDS JS. Expansion persistence across page loads is app-owned, not provided. This is link navigation, **not** an ARIA tree/menu widget.

For a site with a mix of shallow and deep pages, keep navigation **scope** explicit. BDS documentation, including every reference page, retains the same in-flow horizontal site menu. Reference adds a secondary sidebar titled Reference with only its category/subpage tree—not Home/System/Demos or another brand/subtitle. This supplements rather than replaces site navigation. **Enhanced shell sidebars are full viewport height by default**, fixed at the logical start edge from top to bottom, for both primary and secondary navigation. Put any site header inside `.bds-app-main`, beside the sidebar, not above the shell. The header and page share the main offset and expand together when the sidebar hides; the header remains in flow and scrolls away. `data-sidebar-layout=section` identifies secondary scope, not a shorter or header-offset geometry. No measured header height, local offset override or extra JavaScript is needed. Common instead demonstrates a standalone app whose Finance/Studio grouped sidebar is its primary navigation, with no horizontal menu inside the demo and one return link.

Basic sidebar controls are the reachable main-page show/hide icon and a Close cross (also usable on desktop). This is the default `data-sidebar-controls=basic` pattern. Rail and fullscreen are opt-in advanced examples, not extra reference-page controls. Use `sidebarTitle`, suppress duplicate subtitles, and keep the scroll viewport at the outer sidebar edge with content padding inside it. Nested markers and selection borders share an inline origin; do not pad a visible gap between them. The invoker's pane icon is absolutely centered independently of flex/grid display.

The demos deliberately vary: **only Common uses primary sidebar navigation**. Fieldnotes has horizontal document links and no script; Relay and Elsewhere have visible/wrapping horizontal section links and their own tiny fragment-current-state enhancement. They do not load the BDS module. All use their own destinations and a Back to demos link. Do not infer that every rich app must use a sidebar merely because BDS provides one.

Use `aria-current="page"` for an exact page and `aria-current="location"` for a local URL-fragment destination; use `aria-current="true"` on an ancestor section in the global menu when the exact page is marked in its own secondary sidebar. Omit inactive attributes. The optional shell tracks fragments on load/Back/Forward and opens their ancestors, not scrollspy. A breadcrumb can help deep hierarchies but is supplementary, not mandatory chrome. “On this page” contents remain separate section jumps after the introduction.

Preserve ordinary browser history and scroll restoration for real page links. If an app owns routing in one document, store the scroll position per history entry, not per route URL; restore it after rendering Back/Forward (and any disclosure state needed to recreate layout). Scroll to the top only for genuine new page visits as appropriate. Route focus must not undo history restoration: restore the previous interactive control where appropriate with preventScroll, rather than focusing a reading container or jumping to the top. Test a round trip from a deep position and repeated visits to the same URL.

Consuming apps use their **own** routes/branding. `siteHeader`, `navigationMarkup` and `shellMarkup` are repository build helpers, not runtime packages. Copy canonical HTML and honour enhancement requirements. The reference has in-flow document navigation, a mixed-site route journey (ordinary page and section-local sidebar pages sharing the same global header), and independent-group, exclusive-accordion and parent/subpage sidebar examples. The 0.6 universal sticky bar/right-hand menu/combined sidebar pattern was rejected; it is not approved guidance.

Use container queries for component/layout decisions and viewport queries for page/viewport concerns. Prefer intrinsic wrapping wherever it suffices. Query values are literal documented rem values. Elements never rearrange keyboard order through CSS `order`.

Flowing editorial sidebars remain available. The optional `.bds-app-shell` shows fixed navigation automatically at viewport widths of 60rem or more. Its persistent app-bar sidebar icon hides/reopens the whole sidebar; the separate Collapse/Expand control retains the optional labelled icon rail. Below 60rem the app-bar icon opens a native modal drawer. Hiding is a session-local user choice, preserved through viewport changes, not saved across page loads. Maximise/restore moves the same DOM, not a duplicate navigation tree: on narrow screens it alternates full-width and normal-width **without dismissing** the drawer; desktop Restore returns navigation to its dock. Close/Escape is a separate dismissal action. Without the module, navigation remains visible in flow. Plain navigation links wrap. Kanban becomes two lanes then one. Tables and code have named internal scroll regions; the document itself must not overflow horizontally. Short viewports and dynamic mobile browser chrome must not hide dialog actions; dialogs scroll internally. Avoid fixed-height text containers. Chart information also appears as text. Default root enlargement must preserve reading text and produce sensible reflow.

The `.bds-app-bar` is an optional sticky shell-control strip on the navigation layer, with the labelled sidebar icon and navigation-sized `.bds-app-context`. It does not contain a horizontal primary menu. Keep full context in its title and actual page heading; do not copy this strip into traditional sites. The compact `.bds-sidebar-heading` groups branding and collapse/maximise/close controls. Give the primary sidebar navigation most of the available height and independent scrolling. In a sidebar container shorter than 36em of its UI font, the whole sidebar scrolls instead, with a sticky branding/control row. Only enhanced, definite-height sidebars establish that size container; the no-JS baseline remains content-sized. Never hide the only route to a sidebar when the page is scrolled.

Content tools such as playback, filtering and selection controls belong in normal document flow by default. Make a local tool strip sticky only when continuous availability is worth losing reading space. Use the actual unobstructed viewport for scroll-following, reserve clearance for genuinely sticky elements, and check short/wide viewports and enlarged or wrapping controls. Keep the compact shell invoker reachable, but do not pin an entire content-control stack over a long score or document.

Use `--bds-safe-top`, `--bds-safe-right`, `--bds-safe-bottom` and `--bds-safe-left` for viewport-edge chrome; defaults read the corresponding browser environment inset (which may be zero). The app strip/sidebar and drawer padding use these hooks. `--bds-scroll-offset` includes nominal strip height, safe top and section clearance. If an application adds taller/wrapping sticky chrome, it must adjust that hook and test anchor destinations. The shared module restores the invoker with `preventScroll` and the document scroll offset on Escape/Close. Choosing a navigation link deliberately skips dismissal restoration: native navigation owns the next position. Root scrollbar-gutter reservation limits layout shifts; an edge drawer aligns to the root's layout edge, excluding a reserved scrollbar gutter.

In a modal sidebar narrower than 12em of its UI font, omit decorative navigation icons and use the compact brand mark, retaining a full accessible home-link name. Keep the branding/Close row on one line and reserve scroll clearance for it. Verify actual sidebar link hit targets, not similarly named background links; a visible rectangle alone does not prove a sticky heading is not covering the control.

### Multi-pane workspace: a separate layout, not a shell option

Choose the **single-sidebar shell** for navigation plus a scrolling page. Its collapsed rail replaces the tree. Choose a **multi-pane workspace** for rich, interactive web applications with complex workflows. Users can switch views, inspect records and keep drafts available without losing context. The pattern works with either server-rendered pages or client-side routing. An occasional modal tool belongs in a native drawer instead. Do not put one shell inside another, add a second site header above the workspace or convert a document to a viewport tool just to get an icon bar.

Start from the [multi-pane recipe](guide/index.html#page-multi-pane), inventory ID `composition-multi-pane`. The single-sidebar recipe retains ID `composition-workspace`. See [the rail and sidebar chooser](guide/index.html#pane-layout) for live examples and code. See [the workspace contract](specs/workspace.md). Common demonstrates both layouts on separate routes.

Choose the smallest matching inventory example. Each ID maps to `examples/<id>.html` in the kit and to its exact source and preview in `components.json`.

- `workspace-rail`: named icon links only. The rail stays visible on small screens when there is no start sidebar.
- `workspace-start-pane`: one scrollable navigation sidebar. `workspace-end-pane`: one on-demand tool sidebar.
- `workspace-rail-sidebar`: persistent area icons plus a contextual list. Below 60rem open both together with the start toggle.
- `workspace-rail-tool`: icons plus a tool, without a list. `workspace-sidebars`: both sidebars without icons.
- `composition-multi-pane`: all three. Common keeps a local Ask draft while the user changes area, edits invoices or updates projects. These actions are app code, not a BDS service.

1. Use one full-page `.bds-workspace[data-bds-workspace]` with direct children in reading order: optional `nav.bds-rail`, optional `aside.bds-pane[data-side=start]`, exactly one `main.bds-pane`, optional `aside.bds-pane[data-side=end]`. A rail can mix list selectors with direct links. The selected list need not match the current page. Label each landmark and icon. The app owns routing, current states and the list contents.
2. In each pane use a concise `.bds-pane-header`, one `.bds-scroll-region` and optional `.bds-pane-footer`. These own padding. Keep toolbars that may wrap inside the scroller. Use a stack inside it, a metrics grid for peer figures and a chart as the next stack child, not an extra grid cell. Name keyboard-scrollable non-interactive regions and add `role="region" tabindex="0" class="bds-scroll-region bds-focusable"`. In short windows the entire side pane can scroll to keep the footer reachable.
3. In the main header put a labelled `.bds-icon-button.bds-pane-toggle` for start navigation. Place an end tool’s `.bds-button.bds-pane-launcher` after the main scroller, **outside** its scrolling content. Each button’s `data-bds-pane-toggle` is the matching unique pane ID without a hash. Inside each named aside’s header put one labelled `button.bds-close[data-bds-pane-close]`. Use real buttons with `type="button"`.
4. With matched CSS and module, start opens by default at **60rem** of available workspace width. Hiding it leaves the area rail in place. Below 60rem navigation opens in a modal. The end tool starts closed. At **30rem and above** it stays full height and non-modal: reserve its width until the main area reaches `--bds-pane-main-min` (18rem), then overlap just the shortfall. Keep exposed content interactive, with no backdrop or outside-click dismissal. **Below 30rem** it fills the viewport in a native modal, so focus cannot move behind it. Use the same elements at every size. Close and Escape return focus; a dock does not trap it. Without enhancement the content reads in flow, with pane controls suppressed. Print prioritises main content.
5. Size using `--bds-rail-width`, `--bds-pane-start-width`, `--bds-pane-end-width` and `--bds-pane-inset`. These dimensions set the available room, not the 30rem and 60rem mode switches. Check remaining **main** width with both panes open, short screens, keyboard scroll, enlarged text, RTL and resize while editing. Avoid parent-dependent app selectors: panes move into dialogs. Local drafts, chart rendering, data and any AI service are outside BDS.

### Rail buttons choose lists. Rail links navigate.

Decide which action each icon performs. Do not navigate as a side effect of revealing choices. Use `workspace-rail-sidebar` for the complete markup and `workspace-review` for a direct destination without a sidebar.

```html
<!-- Inside nav.bds-rail. Use named icons in a narrow rail. -->
<button
  type="button"
  class="bds-icon-button"
  aria-label="Projects"
  title="Projects"
  hidden
  aria-controls="project-links"
>
  P
</button>
<a class="bds-icon-button" href="./review.html" aria-label="Review" title="Review">R</a>

<!-- Inside the start sidebar’s nav.bds-scroll-region. -->
<ul class="bds-side-nav" id="project-links">
  <li><a href="#projects">All projects</a></li>
  <li><a href="#brief">Brief</a></li>
</ul>
```

- Each category has one button and one uniquely identified group. Put its index first. Leave all groups in flow; the module reveals the buttons, reads `aria-controls` and sets `aria-pressed`, and shows one list. No script means ordinary links and no dead buttons.
- Enter, Space or a tap selects the list without changing the main work, URL or history. A hidden dock reopens. A compact drawer stays open, including on repeated presses. Escape or Close dismisses it. Keep native keyboard order; this is not a tablist, application menu or tree.
- A link goes directly to its destination and dismisses compact navigation. For separate pages mark the exact current link with `aria-current="page"`. A router owns its current route and data. The selected list can differ from the displayed page. Test direct entry, Back/Forward and the paired example in a narrow frame. Keep linked documents together in the kit.

### Patterns used in the demos

- Use `.bds-title-display` (`type-display`) for a short opening title like Elsewhere’s, not every heading. Use `.bds-rule` (`layouts-rule`) for a strong section break with its own top padding, not directly after another edge.
- For a return link after a scrolling navigation tree use `.bds-sidebar-footer` (`app-shell-footer`) as the last child of `.bds-app-sidebar`. A workspace uses `.bds-pane-footer` instead.
- Common uses a table for comparing columns and `data-summary-actions` for acting on individual records in a narrow pane. Keep the amount, status and named actions with their record. A dashboard’s period figures need not change when an all-period register changes; make the scope explicit.
- Relay uses `.bds-lane` and `.bds-work-card` for boundaries and records. Supply an accessible move control alongside `.bds-drag-handle`; pointer handling, order and counts belong to the application.

## Stacking and elevation

`data-layer` is the public API. It sets a positioned element's z-index. Values leave room for internal implementation changes:

| Name             | Value         | Purpose                                |
| ---------------- | ------------- | -------------------------------------- |
| inset            | 0             | diagrams/background elements           |
| content          | 10            | ordinary explicitly layered content    |
| raised           | 20            | local raised cards/selections          |
| sticky           | 30            | local sticky tools/table headers       |
| navigation       | 40            | application navigation                 |
| scrim            | 50            | non-modal dimming surface              |
| drawer           | 60            | non-modal inspector/drawer             |
| overlay          | 70            | custom non-modal floating surface      |
| notice           | 80            | status notice                          |
| tooltip          | 90            | non-native hint inside its group       |
| critical         | 100           | skip links/essential document controls |
| native top layer | browser-owned | modal dialogs, popovers, fullscreen    |

There are no cast shadows. `data-elevation=flat/edge/lift/floating` and the old shadow tokens remain compatibility aliases but all resolve to `none`; they do not imply z-index. Quiet borders, spacing, surface roles and the native top layer define boundaries. Dialogs and popovers share `--bds-surface-floating` and `--bds-surface-boundary`; a modal backdrop is deliberately separate from the surface fill.

The paired title rule is one atomic gradient: 2px thin rule, 0.15rem paper gap (2.4px at the normal root), 4px thick rule. `.bds-masthead::after` or standalone `.bds-title-rule` owns the entire motif; do not combine independent header and body borders. Forced colours uses two borders on that same piece. This reproduces the original site's unequal strokes without the old cross-element coupling.

Rules that make the API reliable:

- Levels compare only within a shared stacking context. A large child z-index cannot escape a lower ancestor context.
- Use a `.bds-layer-group` for a local widget (map, board selection, layered preview). Its children use the same named levels locally.
- Keep global app chrome, non-modal drawers, and global notices as siblings under one root. Avoid an unnecessary context on the entire main area that traps an overlay.
- Transforms, opacity, isolation, filters, containment, and some positioning create contexts. Do not add these casually to global ancestors. `data-layer` itself creates a positioned context.
- `data-layer` sets relative positioning as a default, not sticky/fixed placement. Apply the desired placement in the app layer; the named order remains intact.
- Modal surfaces use `<dialog>` plus `commandfor`/`showModal()`. A popover is non-modal unless the browser modality is supplied by a modal dialog; popover alone is not a substitute.
- Top-layer order is opening order, not our z-index scale. Use nested invoker relationships for popovers inside a dialog. Do not promise that a notice at 80 will cover a native modal.
- The `tooltip` layer does not implement a tooltip's semantics or keyboard behaviour.
- Use `position:fixed` or a dialog when needed, not arbitrary numbers such as 999999.

The live catalogue proves source-order-independent overlap and native top-layer precedence. [MDN stacking contexts](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context).

### Floating actions and generic drawers

Place `.bds-floating-actions` as a global sibling of application content, not inside a transformed ancestor or local `.bds-layer-group`. It uses the overlay layer, logical lower-end placement and safe-area hooks. The group owns its gap; buttons retain square geometry and the minimum target even with `data-size=small`. An actual destination is an anchor, not a command button. Keep the group small and do not cover critical page actions.

`--bds-floating-offset` sets edge clearance. Body bottom padding reserves `--bds-floating-clearance` when a group exists, so the last content can scroll above it. If an app adds multiple rows or longer labels, increase that clearance and test actual overlap at narrow/enlarged sizes. Fixed tools can cover intermediate content while scrolling; this is not an automatic collision-avoidance or docking engine.

Compose a normal `.bds-button` with a generic `.bds-drawer`, `.bds-overlay-heading`, `.bds-close` and the existing layout/form primitives. The default logical end is right in LTR; `data-side=start` reverses it. The existing `--bds-drawer-width` sets width, bounded by the viewport. A command-invoked dialog is **modal**, blocking background interaction; an `aside[popover]` uses the existing non-modal drawer recipe. Choose modality to suit the task. A persistent resizable dock needs its own layout/behaviour spec.

There is no BDS AI/chat component, assistant-specific style/token API, controller or service. An application can compose an Ask AI sidebar, inspector, activity feed or help panel from these same pieces. It owns content, application JavaScript, requests, state, authentication, privacy and backend integration. Native opening/closing of a generic surface does not make the feature itself native or script-free.

The reference contains generic floating-action/start-drawer/end-drawer recipes. Common's Ask AI label is an **application composition illustration**, implemented under `demos/common/`, not a shared feature. It shows where app-owned content could go, without a fake conversation or non-functional composer. Do not promote domain-specific features into BDS merely because their chrome is reusable.

### Motion

Use the fast (60ms), normal (80ms) and slow (100ms) tokens for UI state changes. Keep transitions within 100ms, never use `transition: all`, and preserve immediate reduced-motion and keyboard operation. This limit is not the loop speed of an indeterminate spinner. Desktop sidebar width, padding and main offset move together over the slow duration. The app-bar pane icon stays geometrically stable; its accessible name and expanded state explain the action. The separate rail chevron reverses direction on collapse, so these different actions do not share identical icons. Initial enhancement and the narrow-screen switch do not animate the entire content from an incorrect starting offset. Shell motion is armed on a real toggle, not on first page render.

Workspace navigation slides with the centre column. End panes reveal from the logical end as main space adjusts. Closed panes are inert immediately. Switch thumbs, tab content, ordinary dialogs and popovers use short transitions. Native edge drawers slide from their logical edge, with opacity/backdrop transitions. `@starting-style` supplies entry states; discrete display/overlay transitions preserve the top layer during exit when supported. The shell keeps its single sidebar DOM in the exiting dialog until its animations finish, then restores it and the invoker. New opens invalidate stale close cleanups. Unsupported engines remain functional with immediate transitions. Reduced-motion settings suppress nonessential effects. Do not put transforms on `.bds-app-main` to animate layout: that would change the containing block for fixed tools.

Reference: [MDN dialog animation](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog#animating_dialogs) and [starting styles](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@starting-style). Test intermediate geometry and final focus, not just the presence of transition declarations.

## Modern CSS and light DOM

The library uses cascade layers, custom properties, intrinsic grids, logical properties, container queries, nesting, `@scope`, native form controls, and native overlays. Class selectors remain prefixed. `@scope` limits disclosure descendants; it is not isolation from inherited properties or external selectors. Keep the API simple and use explicit scope roots.

BDS uses ordinary HTML with prefixed CSS classes, not custom tags or registered Web Components. Use semantic `main`, `article`, `nav`, `aside`, `form`, `details`, `dialog` and headings where they convey meaning. Use `div` for layout-only wrappers. Classes such as `.bds-stack` and `.bds-panel` do not create semantics or behaviour. No Custom Elements registration or Shadow DOM is required.

Target current stable Chromium, Firefox, and Safari; `@scope`, container queries, and invoker commands require a modern browser. Native command support is a release requirement for the no-JS catalogue; do not imply that opening a modal works in every legacy browser. Use `popovertarget` for simple popovers. Supported test-engine versions and any compatibility limit belong in the evaluation.

The base experience uses immediate details open/close. Optional size interpolation is feature-queried; unsupported browsers remain functional without animation. Reduced motion removes nonessential transition effects. Do not use checkbox hacks to imitate tabs, menus, or modal behaviour.

## Component accessibility contracts

- Buttons perform actions; links have destinations. Every button has a clear name and explicit type where useful.
- Use visible labels, field hints, native constraints, and input-specific autocomplete. Whitespace-only names are invalid too.
- Do not convey status with colour alone. Tags include meaningful text.
- Keep focus visible on paper and inverse backgrounds. Test forced colours.
- Focus rings belong to interactive elements only. Buttons, links with destinations, form controls, summaries, native media controls, editors and focusable ARIA widgets receive the shared `:focus-visible` ring. A `tabindex`, `.bds-focusable` or scrolling behaviour alone does not make an element interactive. Keep named page destinations, iframes, code blocks, tables and workspace scroll regions free of perimeter outlines. Preserve focus delivery and keyboard scrolling without adding any visual focus cue to these destinations. Prefer native controls; a custom widget needs the correct role, accessible name and keyboard behaviour. Do not blur a destination, remove its tabindex, or autofocus an entire page to work around styling.
- Dialogs have visible names and close/cancel actions. Browser opening is native; mutation occurs only on explicit submission. Restore focus after rerendering removes an invoker.
- Search and filter result counts use polite announcements. Important task outcomes have status regions.
- Charts have data text. Spatial controls have equivalent form options.
- Expose a skip link. Label multiple navigation landmarks distinctly.
- Single selects use CSS gradients for an inset indicator without image requests. Forced colours use native arrows. Keep multiple and listbox controls native.
- Buttons and text/select/file controls have a minimum 44 CSS px block size. Native checkbox/radio marks remain smaller inside labelled `.bds-choice` or `.bds-switch` targets with a 44px minimum; do not claim the mark itself is 44px. Inline prose links remain ordinary links.
- Native details use a real summary. Sharing `name` creates exclusivity; names must be unique per independent accordion instance. Do not hide mandatory content in a disclosure. The summary accepts bare text and inline phrasing content, including metadata; the indicator stays at the logical end and does not become a separate grid item. Do not add interactive controls inside a summary.
- Canonical close controls are empty `.bds-close` buttons with contextual `aria-label`, explicit type and native close wiring. The cross is centred CSS geometry; do not insert an × glyph or invent local icon padding. Shell collapse/maximise controls also use shared geometry and accessible names. All retain visible focus and at least 44px targets.
- Use `.bds-overlay-heading` to centre a title and close target on the same row; the title may wrap and the close target must not shrink. Dialogs and popovers share the same quiet fill/boundary, never decorative cast shadows.

## Scope and component inventory

Implemented variants and their exact markup are in `./reference/` and `components.json`. Coverage includes native prose, all heading levels, media size/alignment/fit, common native form inputs and meaningful states, error summary, radio/checkbox groups, links, seven button variants in three sizes, canonical close/icon controls, native segments and enhanced exclusive groups, horizontal/vertical tabs in three styles, page tabs, fixed application shell, drawers, panels/callouts, bordered workspace lanes/cards, general cards/collections, tasks/steps, tables/summary lists, data/status, native disclosures/accordions, overlays, feedback/loading/recovery and layout primitives. The generated reference is the exhaustive list of supported combinations, not an invitation to assume every possible nesting or rich-widget behaviour is implemented.

### Actions and grouped controls

`.bds-button` defaults to primary dark ink/light text. `data-variant=secondary/quiet/accent/success/warning/danger` adds outline, quiet, blue, confirmation, caution or destructive emphasis. `data-size=small/default/large` changes padding/type while preserving the target floor. Each tone/size has enabled/disabled reference examples on both canvas and inverse panels. The inverse foreground and disabled rules are shared; do not apply a separate app colour filter. Disabled controls do not gain an enabled hover colour. Labels explain the action; success/danger colour alone does not communicate the consequence.

Busy submission uses native `disabled`, `aria-busy=true`, retained text such as “Saving draft…” and optional decorative `.bds-spinner`. The application owns the pending state and eventual success/error. Do not ship a permanently spinning pretend interaction. A `.bds-button-group` is a labelled group of independent actions; native segments and enhanced exclusive groups are different recipes. Joined input prefixes/suffixes use `.bds-input-group`; its single-stroke boundaries and focused child stacking are shared, not local border offsets. Below 14rem of group width the pieces stack in DOM order to leave the input usable. Prefix/suffix text does not replace a complete input label.

Use `.bds-cluster[data-align="end"]` for one or more labelled inputs or single selects alongside separate actions. Give each control its own `.bds-field` with a label above it. Place fields and default-size `.bds-button` elements as direct siblings in reading order. Single-line controls share the token minimum height. Wrapped button text can grow. Each wrapped line aligns bottom edges. Keep hints above the control or outside the row, since a trailing message becomes the alignment edge. Use `.bds-toolbar` for growing fields and `.bds-input-group` for connected controls.

For actions on **one field**, put the label and hint outside `.bds-input-group` inside `.bds-field`. Choose one arrangement (direct children, in reading order):

- Short `.bds-button` before and/or after an input: equal-height joined edges for adjustments or lookup.
- Textarea then `.bds-button`: a centred action such as Send separated by `--bds-space-3`. The gap remains when stacked.
- `.bds-toolbar` then textarea: join related commands in a named `.bds-button-group` (`role="group"`) inside the toolbar. It fits its contents at the start edge of the textarea. Give every letter or icon button an `aria-label` and a matching `title`.

Side actions stack below 11rem of group width. Keep buttons separate from labels, use explicit types and meaningful names, and let the application handle adjustments, editing and submission. Don't hard-code heights or negative margins. Whole-form actions belong outside the group.

### Native-first application patterns

| Pattern           | Public recipe / useful variants                                                     | Contract                                                                                                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Notification      | `.bds-banner`, `data-tone=info/success/warning/danger`                              | Visible heading, supporting copy, optional real link. A static banner is not an alert or fake dismissible toast.                                                             |
| General card      | `article.bds-card`, `.bds-card-body`, optional media and `.bds-card-footer`         | Card owns border/inset; parent owns outside gaps. Title/action links stay independent; no nested whole-card interactive wrapper.                                             |
| Collection        | `ul.bds-collection > li.bds-collection-row`                                         | Main text block, optional metadata/tag and action; flex wrapping preserves usable copy and controls.                                                                         |
| Task list         | `ol.bds-task-list`                                                                  | Completed/available/unavailable words and hints; only available destinations are links. No fake unavailable anchors.                                                         |
| Process steps     | `ol.bds-steps`, `data-orientation=vertical` or default horizontal                   | Ordered complete/current/upcoming states, `data-state=complete`, `aria-current=step`; app owns routing/state. Horizontal steps wrap intrinsically.                           |
| Preference switch | `label.bds-switch`, native `input[type=checkbox][role=switch]`, `.bds-switch-track` | Checked/disabled combinations and native keyboard semantics. Track is decorative. Form submission or immediate save policy is app-owned.                                     |
| Field message     | `.bds-field-message`, optional `data-tone=success/warning/error`                    | Meaningful visible prefix/text, `aria-describedby`, and `aria-invalid` only for a genuine error. Existing `.bds-field-error` remains supported.                              |
| Summary actions   | `dl.bds-summary-list[data-actions] > .bds-summary-row`                              | Term/value/contextually named action. Stacks within a container below 32rem.                                                                                                 |
| Inset prose       | `.bds-inset` inside `.bds-prose`                                                    | Supplementary reading content, not a status banner. Retains prose rhythm.                                                                                                    |
| Floating media    | `.bds-media[data-float=start/end]`                                                  | Contained by the prose; below a 36rem prose container it returns to normal flow. Square crops use `data-ratio=square` and `--bds-media-position`.                            |
| Loading           | `.bds-loading`, `.bds-spinner`, `.bds-skeleton`                                     | Text explains real pending work. Spinner is decorative, stops under reduced motion; skeleton is static and hidden from assistive technology. App owns `aria-busy` lifecycle. |
| Recovery          | `.bds-empty` + centred `.bds-stack`                                                 | Empty/no-results/error/permission explanations and genuine recovery destinations/actions, not just an illustration.                                                          |
| Split download    | `.bds-button-group` + native popover + `.bds-action-list`                           | Real downloads, labelled invoker/close, ordinary links. This is not a keyboard-menu widget.                                                                                  |

Required, disabled, readonly and invalid states are meaningful per native control, not universally interchangeable. Textarea and file states, required/hinted selects and selected-disabled choices are explicit in the reference. File `accept` is a picker hint, not server/content validation. A switch is not a submit button; task/step styling is not workflow enforcement; permission-state styling is not authorization.

Use `role=status` for a suitable application-updated outcome, with a persistent region where possible. Static banners should not announce on every page load. Do not make all pending placeholders live regions; expose one useful loading message and suppress duplicate decorative content. Round spinner geometry is an indicator exception, not permission to round controls.

Tabs use real section links before enhancement; the module adds roles, roving focus, automatic activation, orientation-aware arrow keys, Home/End, disabled skipping and labelled panels. **Vertical tabs stay beside their panel**, including in narrow embedded examples. Use a two-column grid: the tab rail is at most 30% of the component and capped by `--bds-tabs-rail-max` (12rem); the panel takes the rest. Labels and panel content wrap within their own columns. The column gap and inline insets breathe with available component width rather than stacking the rail above the content, hiding labels, or shrinking the reading type. The list retains vertical ARIA semantics and Up/Down keys. Print and the no-script section-link baseline use ordinary reading flow so all panels remain readable, not overlapped in one grid cell. The 0.5.1 stacked fallback was rejected in review and is not an approved vertical-tab composition. Page tabs remain links. Selection groups and native radio segments are distinct from action groups. Every icon-only close uses `.bds-close` with a contextual accessible name. Use `.bds-link` for prose/utility links; navigation uses the documented navigation recipes, and action-like navigation uses an anchor with `.bds-button`.

### Optional module: exact hooks and limits

Load the module over HTTP once, or import `enhance(root)` for new markup. The root itself and matching descendants are enhanced; repeated calls are safe. It is not a destroy/reconfigure API for an already initialised widget: replace that widget when changing its structure. Supply unique IDs, including when composing multiple snippets.

- Workspace root: `.bds-workspace[data-bds-workspace]`. Use the multi-pane contract above. The controller owns docking, generated dialogs, focus, and the pane toggles’ `aria-controls` and `aria-expanded`. Supply `aria-controls` yourself on rail category buttons. Do not author `hidden` on panes or duplicate their contents for mobile.
- Shell root: `.bds-app-shell[data-bds-shell]`, direct `.bds-app-sidebar` and `.bds-app-main`. Buttons use `data-bds-shell-toggle/open/maximize/close` as separate literal attributes, e.g. `data-bds-shell-open`. The app-bar `open` icon toggles hidden/expanded on desktop and opens the modal below 60rem; `toggle` changes expanded/rail mode. The controller owns generated modal/state/expanded attributes, accessible names/titles and maximise pressed state; do not fake `data-enhanced`. `data-sidebar-state=expanded/collapsed/hidden` is a supported initial preference, not persistence. Group the sidebar controls in `.bds-sidebar-tools` inside `.bds-sidebar-heading`. Keep the invoker outside the sidebar so hidden navigation can always reopen.
- Tabs: `.bds-tabs[data-bds-tabs]`, `.bds-tab-list` links to local `[data-tab-panel]` IDs. Orientations are horizontal/vertical; styles are underline/buttons/boxed. Optional link attributes: `data-selected=true`, `data-disabled=true`. `bds:tab-change` bubbles with `detail.panel` (ID). Disabled panel content remains available before enhancement and in print.
- Exclusive group: `[data-bds-selection]` containing enabled buttons with explicit `aria-pressed` and optional `data-value`; `data-orientation=vertical` changes arrow keys. `bds:selection-change` bubbles with `detail.value`. This is selection, not a command toolbar or multi-select widget.
- No controller is supplied for charts, loading, validation, file uploads, workflow steps, authorization, fixture mutation, persistence or dragging. Native command buttons/popovers/disclosures do not need `bds.js`, and the module does not polyfill old browsers' missing invoker support.

Accordions own contiguous shared boundaries in `.bds-accordion`; no stack gaps between their sections. Native `details name` provides exclusivity. Size/opacity transitions are progressive; unsupported engines open immediately. Workspace lanes use `.bds-lane`, `.bds-lane-header` and `.bds-lane-body`; cards use `.bds-work-card`. Relay demonstrates app-owned native and pointer/touch dragging plus visible Move/reorder alternatives. Do not imply the CSS library implements data mutation.

Relay's drag handle also activates the native Move disclosure with Enter/Space and focuses the lane select. Cancellation must not mutate fixture state; moving/rerendering returns focus to the corresponding card action. The narrow board stacks lanes instead of creating a page-wide horizontal trap. The dashboard, document library and expedition use the same shell/control/feedback contracts, not local approximations. Name the button for its action and item; use an `aria-hidden="true"` SVG grip instead of a text glyph.

Defer custom comboboxes, rich menus, virtualised/sortable grids, rich date pickers, tree views, toast queues, command palettes, resizable docking and persistence. See `docs/COVERAGE.md` for the explicit comparison and backlog.

## Extension and distribution

Follow `docs/EXTENDING.md`: specify the use case and states, compose existing primitives, use semantic tokens, namespace domain styles with `@scope`, preserve native semantics, test real interactions, register live reference variants, and promote patterns only with evidence. Charts require meaningful titles, units, a text summary and exact data table/list; use series tokens plus labels/patterns, not colour alone. Keep data/fetching and feature-rich behaviour in the app.

Point consuming agents at `./getting-started/` or `./llms.txt`. `./agent-manifest.json` names the versioned ZIP, assets, audit/evaluation and SHA-256 hashes. `./llms-full.txt` combines the contract/quickstart/extension/coverage docs. The kit includes self-contained CSS, optional module, starter, tokens, component inventory, runnable snippets, canonical source, acceptance specs, audit/evaluation, changelog and license. No framework, npm install or build is required by a consuming app. Serve module examples via HTTP and keep IDs unique. Pin kit versions; keep old versioned releases on the host. Publish the whole `dist/` at a site root; root-relative reference assets assume that deployment layout. The build derives release metadata from `package.json`; do not hardcode a second version in snippets or manifests.

## Checking a consuming application

The optional **BDS Check** development tool is versioned separately. For a first pass use hosted `./check/` for markup only, or run `bds-check run html --path public/index.html` locally. See `./check/README.md` and `./check/BROWSER.md` (offline: `CHECK.md`, `CHECK-BROWSER.md`). Pin the complete trusted kit, its manifest digest and a compatible checker in the app’s `bds-check.json`. The kit’s `contracts.json` binds supported variants to its inventories. BDS Check refuses versions below 0.10.0 even on generic selections. Follow every intervening upgrade guide first. Never substitute the latest contract for an older kit.

Use source checks on authored HTML and CSS, output checks on generated pages, and live checks on server responses and hydrated states. Review `--plan` before running. Leave formatting off unless the project deliberately opts in. Use a borrowed Playwright page for signed-in states; don’t put credentials in config or reports. Fix findings, repeat checks and record the tested builds, routes, states, engines and limitations. A partial run, unresolved contrast or missing prerequisite is not approval.

## Maintenance and agent instructions

Read this document and the relevant spec before changing UI. Use the existing token and layout contracts. Add a reusable component before duplicating shared chrome across demos. Never edit generated output. Avoid arbitrary outside margins. Do not add a runtime dependency or BDS JavaScript without an explicit requirement. App-specific JavaScript is allowed for fixture interactions.

Maintainers: follow `docs/DEPENDENCIES.md` before installing. Commands: `node scripts/admission.mjs`, `npm ci --ignore-scripts`, `npm ci --prefix checker --ignore-scripts`, `npm run build`, `npm run dev`, `npm run test:static`, `npm test`. Browser test dependencies are development-only. Use `npx playwright install chromium firefox webkit` if the matching engines are missing.

A change updates canonical CSS, reference registry and relevant catalogue examples, specs if behaviour changed, distribution metadata, and evaluation evidence. Run browser suites sequentially: simultaneous Playwright processes share their output directory and can invalidate trace artifacts. A component is experimental until it has a real use, useful narrow behaviour, accessible semantics, tested interactions, and visual review. Do not call this prototype production-ready based only on screenshots or automated accessibility checks.

Lifecycle: proposed → experimental → stable → deprecated. After 1.0, use a semver major for removed tokens, incompatible markup, changed browser floor, or a new runtime requirement. During the 0.x prototype, an approved breaking change bumps the minor version and needs explicit migration notes; 0.4's native-class migration is such a change. Deprecate renamed tokens with aliases for a migration period where appropriate. Changes to brand anchors, body reading size, measure, or whitespace require an explicit recorded design decision.

Before handing off an application, check real content at 320px and wide widths, 200% root text, long labels, keyboard/focus and no-script reading. Open overlays after scrolling; test Close/Escape separately from following a navigation destination. Exercise loading, success, empty, invalid, disabled and failure states that actually apply. Verify contrast/focus again after any token override. Record the exact browsers/versions and limitations; automated axe/overflow checks do not replace visual or assistive-technology review. If a needed pattern remains absent, add it to the audit with a use case/spec rather than claiming an unimplemented widget is supported.

## Research references

- [CSS lengths and relative units](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length)
- [Stacking contexts](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context)
- [CSS grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout)
- [Native invoker commands](https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API)
- [Details and name groups](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details)
- [DTCG token format](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/)
