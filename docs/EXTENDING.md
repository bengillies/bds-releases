# Extending BDS

Start with the smallest semantic composition. The reference is a supported API, not a catalogue of every possible application feature.

1. Read `DESIGN.md` and find the closest example in `components.json` or `../reference/`. Reuse a panel, lane, table, stack, grid, native control or drawer before inventing an equivalent.
2. Write a short use-case and acceptance spec, including empty/error/loading states, keyboard operation, narrow layout, zoom, no-script baseline and print where relevant.
3. Use semantic BDS tokens. Do not redefine the root font, invent arbitrary z-index values, add cast shadows, round controls, or compress the reading text. Add a semantic token only for a genuinely new recurring decision.
4. Keep domain-specific markup and styles in the application. Namespace with a named wrapper and `@scope`; do not use Shadow DOM or global element overrides. Use ordinary semantic HTML with BDS classes; layout-only wrappers are divs, not custom tags. Use `../guide/` for composition choices before adding a new surface or layout pattern.
5. Add JavaScript only for behaviour HTML cannot provide. Prefer `details`, `dialog`, `popover`, `commandfor`, real links and native inputs. Keep data fetching/state out of BDS. If using `bds.js`, wire application state through the documented events rather than duplicating its controller.
6. Add live examples to `reference/examples.mjs` or its `reference/patterns.mjs` registration when proposing a shared component. Include each meaningful public variant, exact markup, usage, enhancement requirements and valid combinations. The build formats one canonical string for previews, downloads and JSON together. Duplicate family/variant IDs fail static validation.
7. Test in Chromium, Firefox and WebKit, with keyboard, pointer/touch, 320px width, 200% root size, reduced motion and forced colours. Check focus return and top-layer behaviour. Automated accessibility checks are useful, not sufficient.
8. Promote a pattern into the shared library when it appears in two genuinely different applications, or is clearly a foundational primitive. Include tokens, state contract, reference examples, tests and migration notes. Ben reviews visual changes before they become settled design direction.

## Chart recipe

Use a semantic `figure`, an informative title and summary, an exact adjacent table or description list, units and time period. A small CSS/SVG chart can be an application extension; complex charting is not a reason to change the whole system. Use `--bds-color-chart-*`, grid/text/border tokens and labels or patterns—not colour alone. Label actual data rather than decorative geometry. Hide duplicate decorative bars from assistive technology. Chart controls are ordinary labelled inputs; scripts update the chart and its accessible data together. Honour reduced motion. Interactive point inspection needs keyboard access and a non-hover alternative.

```css
@layer app {
  @scope (.weather-chart) {
    :scope {
      --chart-series: var(--bds-color-chart-1);
    }
    .bar {
      background: var(--chart-series);
    }
  }
}
```

## Optional module contract

Load `<script type="module" src="./bds.js"></script>` after linking CSS. The module automatically enhances existing `[data-bds-shell]`, `[data-bds-workspace]`, `[data-bds-tabs]` and `[data-bds-selection]` elements. Import `enhance(root)` to initialise dynamically inserted markup; repeated calls are safe. No persistence, dependencies or app state are included.

- Tabs emit bubbling `bds:tab-change` with `detail.panel` (panel ID). Automatic activation is appropriate for local, instantly available panels; use ordinary page links for expensive navigation.
- Exclusive button groups emit `bds:selection-change` with `detail.value` from `data-value` or button text. Native radio segments are a no-JS alternative.
- Workspaces use one optional area rail, a start navigation sidebar and/or an end tool around the main pane. Match each data-bds-pane-toggle to its aside ID. Pair each hidden category button’s `aria-controls` with a visible link group in the start scroller. Use plain anchors for direct destinations. The module switches lists without navigation and moves the same nodes at compact widths. Application code owns the active destination, filters and drafts. See [workspace examples](../guide/index.html#pane-layout).
- Shell state lives in `data-sidebar-state="expanded|collapsed"`. Mobile and maximised views move the same sidebar into a native modal dialog. Resize restores it; Escape/Close restores the invoker and old scroll position. Following a navigation link does not override its destination with the old position. Short/enlarged sidebars use whole-sidebar scrolling with a sticky Close row. Do not create a second copy of controls. `enhance(root)` includes the root and is idempotent, not a reconfiguration API for an already enhanced widget.

## Releases and maintenance

Edit `src/`, not `dist/`. Bump the package version, add changelog and migration notes, run build/static/browser tests, record evidence in `docs/EVALUATION.md`, then publish the whole `dist/` folder at a site root. Keep old versioned kits available when publishing a new version; the stable ZIP alias is only for discovery. Agents should pin a version and verify manifest hashes. A breaking selector/token or behaviour change warrants a new major version once BDS reaches 1.0.
