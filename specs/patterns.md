# Native-first patterns — refinement acceptance contract

This extends `reference.md` without adding library JavaScript. The additions are experimental, not visually approved.

- Actions: seven tones (primary, secondary, quiet, accent, success, warning, danger), three sizes and native enabled/disabled states on canvas and inverse surfaces. Busy submission is app state: native disabled, `aria-busy`, retained action name and optional decorative spinner. Warning is caution; danger is destructive intent.
- Feedback: info/success/warning/danger banners contain a visible title and supporting copy. Static examples are not assertive live regions or pretend dismissible notifications. Recovery compositions explain empty/no-results/error/permission states and offer real destinations.
- Cards: semantic article with body, optional media and footer. The card owns padding and boundaries; parents own outside gaps. Independent title/action links are not nested inside a whole-card link.
- Collections: simple, metadata and action rows wrap without losing title/copy/status/action distinctions. Task lists spell out completed, available and unavailable states; unavailable tasks are not dead links.
- Steps: horizontal and vertical ordered processes include complete/current/upcoming text, `aria-current=step`, and genuine links only where navigation is available. This is not a wizard controller.
- Switch: labelled native checkbox with `role=switch`, checked and disabled combinations, visible focus and a square track. No JavaScript mirror. Form submission/update policy belongs to the app.
- Forms: described hint/success/warning/error text, required/disabled/readonly/invalid textarea, required/multiple/disabled file input, required/hinted select and selected-disabled choices. Warning/success do not imply invalidity; file `accept` is not content validation.
- Summary lists: optional third action slot, contextual Change names and container-driven stacking below 32rem.
- Joined fields: keep the unit in the label and decorative spans in DOM order. Below 14rem of group width stack the pieces with single shared boundaries. Test actual input width and keyboard editing, not only the outer field box.
- Connected actions: inside .bds-input-group, one or two buttons stretch to an input, a button centres beside a textarea with a gap of --bds-space-3, or a wrapping .bds-toolbar with named .bds-button-group controls sits above the editor. Side actions stack below 11rem. Preserve labels, shared edges, action names, keyboard focus and RTL order. Business behaviour belongs to the app.
- Prose/media: inset aside, start/end floats contained by prose and reset to normal flow below a 36rem prose container; square crops with explicit object position. Essential meaning must not depend on a crop.
- Disclosure: native summary accepts text and inline metadata; the chevron is independently positioned at the logical end, with reserved inline space and centred vertically. Long summaries wrap without overlapping the indicator. Verify plain text, text plus a span, narrow/enlarged text, RTL and keyboard toggling.
- Loading: visible text, optional CSS spinner, static decorative skeleton and application-owned busy state. Reduced motion stops rotation; no shimmer or fake progress.
- Split downloads: a real primary download and native popover of ordinary links, named close, Escape and browser download behaviour. Do not add ARIA menu roles without the corresponding widget behaviour.

Every supported state has canonical registry markup in `reference/examples.mjs` / `reference/patterns.mjs`, a generated preview, runnable source and inventory entry. Check narrow/large-root/long-copy layouts, meaningful native keyboard interactions, reduced motion, forced colours, no-script semantics and all three available browser engines. Demos should consume these contracts rather than duplicating component chrome.
