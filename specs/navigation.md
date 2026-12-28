# Navigation: choose the pattern for the task

## Primary decision

For a dedicated full-viewport tool with independently scrolling areas, see [the multi-pane contract](workspace.md). An optional area rail can coexist with a contextual start pane. This is not the collapsed rail of the single-sidebar shell below. Keep the main working region central and use the end pane for optional tools, not duplicate navigation. Common shows both choices on separate routes; do not nest them.

Consistency means predictable destinations, labels, order, current states and controls **within the chosen navigation pattern**. It does not mean horizontal navigation everywhere. Ben rejected 0.6's universal sticky global bar, particularly its combination with the reference sidebar and its obscure right-hand mobile disclosure.

| Use case                                                                | Primary navigation                                                                                                     | Narrow behaviour                                                                                                            |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Few separate pages; a shallow traditional document site                 | In-flow page-header `nav.bds-nav`                                                                                      | Keep real links visible and wrap them; do not move them into an obscure right-hand menu                                     |
| Rich, complex application; many pages, groups or deep content hierarchy | `.bds-app-shell` with one primary sidebar                                                                              | The same sidebar becomes a labelled, invoker-controlled modal; do not add a second horizontal primary menu                  |
| Site with shallow pages and selected deep sections                      | Same in-flow horizontal site header on every route; section-local full-height sidebar only where that section needs it | Global links remain visible and wrap; local sidebar becomes a labelled modal. Ordinary pages do not acquire an empty shell. |
| Long article or document                                                | Either primary pattern as appropriate, plus supplementary contents                                                     | In-page disclosure or reading contents aside, not another primary menu                                                      |

Choose by task and information architecture, not viewport width alone. A document library with many subpages can merit a sidebar even though its content is prose. A small site does not need app chrome just because BDS supports it. A narrow app keeps the sidebar pattern; a narrow traditional site keeps its visible wrapping page links.

Distinguish **scope**, not just orientation: an existing site's deep documentation section keeps the site's primary menu and adds a secondary section tree. Do not turn that secondary sidebar into the global menu. Reference uses this combination; adopt it as the default for mixed-route consumer sites, not merely for documentation. Common is the separate primary-sidebar app demonstration. Share the same primary destination list, ordering, label, wordmark and header styling between route templates; add the secondary shell only to its deep routes. Its local tree uses section routes, not other site destinations. Keep direct entry and Back/Forward meaningful.

## BDS website application

In a workspace, rail buttons choose which sidebar list to browse; rail links go directly to destinations with no list. Do not use one control for both jobs. Put the landing page first in its list. Keep compact navigation open until a destination, Close or Escape is chosen. On desktop reveal the list even if the start pane was hidden. The selected list and the current page can differ.

This follows the distinction between categories and destinations in [Fluent navigation](https://fluent2.microsoft.design/components/web/react/core/nav/usage) and between controls and links in [WAI’s mixed navigation example](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation-hybrid/). BDS selects one adjacent list rather than expanding an inline disclosure, so it uses a pressed button for the list and reserves current state for the destination.

`scripts/navigation.mjs` owns shared destinations, not a universal placement mandate. Home, System, Using BDS, the Demos index and Get BDS use the same ordinary page-header menu. It is in document flow, scrolls away, needs no JS and has no hidden mobile menu.

| Label     | URL                 |
| --------- | ------------------- |
| Home      | `/`                 |
| System    | `../catalog/`         |
| Using BDS | `../guide/`           |
| Reference | `../reference/`       |
| Demos     | `../demos/`           |
| Upgrades  | `../upgrades/`        |
| Check     | `../check/`           |
| Get BDS   | `../getting-started/` |

The reference **retains that same horizontal site menu**. Its secondary sidebar is titled Reference and contains only All components and native Foundations / Components / App patterns groups—no site destinations, outer Reference group, duplicate brand or subtitle. This is a different scope, not a competing primary menu. Each family is a real subpage; current leaves align with the indentation marker. **The enhanced sidebar must fill the viewport from top to bottom by default**, on initial load and while scrolling. Place the site header inside `.bds-app-main`, beside the sidebar rather than above it, so header and page share the sidebar offset. Hiding the sidebar expands both. `data-sidebar-layout="section"` expresses secondary scope only; it must not shorten or offset the sidebar. Do not measure header heights or add page-specific geometry overrides. Mobile uses the same full-height modal sidebar; the no-JS baseline remains readable in flow.

The demos intentionally demonstrate different compositions, not one universal app shell. **Only Common uses sidebar primary navigation**, with Finance and Studio groups, Overview, Invoices, Projects and Activity destinations, URL-history selection and a Common title. Fieldnotes uses horizontal document links; Relay and Elsewhere use horizontal section links. These three menus are native `ul.bds-nav` links in each product's masthead, visible and wrapping on mobile, with no sidebar controls or BDS module. Relay/Elsewhere's own small fragment-state enhancement updates aria-current on direct loads and Back/Forward without scrolling or focusing containers. Fieldnotes is entirely script-free. Supplementary document contents are not primary navigation. All four demos use their own routes and a Back to demos link, not BDS's site-wide menu. Common's small app strip keeps its sidebar invoker reachable while scrolling; it is not another primary menu.

Basic controls are a main-page show/hide toggle and a sidebar Close cross, including desktop Close. `data-sidebar-controls="basic"` is the default in generated shell examples. Do not add rail and fullscreen buttons unless a use case needs them: explicit advanced examples use `data-sidebar-controls="advanced"`. `shellMarkup` accepts `controls`, `sidebarTitle`, `subtitle`, `layout` and optional `header` markup; a section navigator uses `controls: 'basic', sidebarTitle: 'Reference', subtitle: false, layout: 'section', header: siteHeader(...)`. The header slot renders at the start of `.bds-app-main`; ordinary consumers copy that semantic HTML, not the build helper. Both app and section scopes use identical full-height placement by default. A scroll viewport owns the full sidebar width; content inset belongs inside it, so its scrollbar is at the outer edge. Indentation markers and current-state borders share the same inline origin, not separate padded edges.

## Hierarchical sidebar markup and behaviour

- `ul.bds-side-nav` expresses navigation lists. Nested lists express parent/child pages. Indentation and a quiet logical-side rule show hierarchy.
- A real parent page is an `a[href]` followed by a nested list. Parent and child remain separate destinations. Do not invent a parent URL for a purely organisational group.
- `details.bds-nav-group > summary` labels an expandable organisational group; its nested `ul.bds-side-nav` contains links or deeper groups. A summary toggles; a link navigates. **Do not put a link or another button inside summary.** If a group has an overview page, put an “Overview” link inside its list.
- Groups are independent by default. Give sibling groups the same native `name` for exclusive accordion behaviour; unique names separate unrelated instances. Both work with no JS. A deeper branch may use its own independent/exclusive group.
- Build/router output marks the exact current leaf and initially opens **all its ancestor groups**, including on a direct/deep-link load. The shared branch style highlights a summary containing the current leaf without falsely declaring the summary to be the current page. Users can close that branch deliberately.
- A collapsed rail shows top-level destinations/group icons, not cramped indented subpages. Activating a group in enhanced rail mode expands the **same** sidebar and opens that group. The native details keep their open state across shell maximise/mobile moves; do not duplicate or flatten navigation for mobile.
- The optional shell controller opens ancestors of the selected fragment during URL-history changes. Native group expansion is not a JS dependency. Remembering expansion across separate page loads is application-owned; no storage is provided.
- Use native Tab/Shift-Tab and Enter/Space for summaries; real links keep ordinary browser navigation. This is **not** an ARIA tree/menu widget and does not imply tree-style arrow-key behaviour. Targets stay at least 44px and labels wrap rather than shrinking.

`navigationMarkup` / `shellMarkup` are repository build helpers, not consuming-app runtime dependencies. Their tree data supports `{ title, href, children }` for linked parent pages and `{ title, children, open?, accordion? }` for disclosure groups. The latter's `accordion` is the native name string; rendering opens current ancestry. Copy the canonical reference HTML/CSS and replace destinations/IDs/names for your application. The paired Mixed site examples under Navigation and Application sidebars use linked ordinary and section pages; use that composition when your own site contains both route types.

## Current location and supporting navigation

Use `aria-current="page"` for an exact page link and `aria-current="location"` for a same-document destination. On a deep section route, an ancestor global-menu destination can use `aria-current="true"` to mark the active section rather than the exact current page; the local link uses `page`. Each nav has at most one current item. Omit inactive attributes rather than `false`, because visual rules match presence. The optional shell tracks URL-fragment selection on load and Back/Forward, **not scrolling**. Without JS, the authored current state remains while native links still navigate.

A breadcrumb may help explain a deep page hierarchy, but it is supplementary and not mandatory on every small page. Linked ancestors must have real destinations. Do not add a breadcrumb merely to fill an app bar. In-page sections use a separately labelled “On this page” disclosure after the introduction, or a reading contents aside. These do not compete with primary navigation. Page links are not interactive tab widgets.

Let native cross-document links retain browser scroll restoration. A client-side router that replaces content owns history-entry scroll/disclosure restoration after rendering Back/Forward; do not unconditionally scroll to the top on every hashchange/popstate or focus a container in a way that scrolls.

Use your product's route list, not BDS's documentation URLs. Keep names/order stable within that product and choose one primary navigation composition. Labels and current states must describe real destinations. Retain a skip link and distinct landmark names.

Standalone examples/starter downloads omit the host's chrome. The extracted guide links to local kit resources, not host-only routes. The rejected `.bds-site-menu` / `data-site-shell` combined pattern and measured global-bar offset are removed in 0.7; do not recommend them.

## Acceptance

Verify site links stay visible at 320/390/960/1440px, 200% root text and without JS; the header scrolls away. Reference keeps this menu plus its narrowly scoped section sidebar. Common is the only sidebar demo; Fieldnotes, Relay and Elsewhere use visible/wrapping horizontal product navigation with correct routes/current state and no BDS module. Assert sidebar top = viewport top and bottom = viewport bottom on initial wide loads and after scrolling, with the header beside it; hide/reopen must update the header and content offsets together. Test the default primary and secondary recipes, not just a page-specific fix. Check centered invoker geometry, show/hide/Close/Escape focus, no extra basic controls, sidebar title/no subtitle, indentation-marker alignment and edge-aligned scrollbars. Exercise native groups/subpages, current ancestry, keyboard, explicit advanced rail/fullscreen examples, short/enlarged navigation, RTL, print and route/history journeys. Test the kit independently; keep automated evidence separate from Ben's visual approval.
