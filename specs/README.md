# BDS demo acceptance specifications

These four applications test one shared design system. Fixtures are fictional. State lives in memory and resets on reload. No authentication, backend, external service, framework, runtime dependency, or persistence is required. The BDS visual core is CSS-only. An optional dependency-free module enhances application shells, [multi-pane workspaces](workspace.md), tabs and selected button groups. Application scripts own data, state and dragging. [reference.md](reference.md) covers the full public reference, application patterns and downloadable agent kit.

[patterns.md](patterns.md) specifies the native-first 0.3 additions: cards/collections/tasks/steps, notifications/recovery/loading, switches, field states, summary actions and richer prose/media. The discovery and verification trail is in `docs/AUDIT.md`.

## Shared acceptance contract

[navigation.md](navigation.md) defines when to choose in-flow document navigation or a primary app/content sidebar, including native disclosure/accordion groups, parent/subpages and current states. Do not combine both as competing primary menus.

The 0.4 follow-up is specified in [catalogue.md](catalogue.md) and [floating-actions.md](floating-actions.md): visible composition guidance, ordinary HTML/classes, consistent documentation framing, floating contextual tools and progressive sidebar/drawer motion.

- Warm paper #faf9f5, olive ink #333322, blue #3050ff; serif reading, sans headings, mono metadata; square corners and strong rules.
- Default reading size 1.5rem (24px with a 16px browser default). UI roles are explicit, not a global reduction of body text.
- Use shared tokens and BDS layouts for all page gutters, panel padding, and component gaps. App CSS owns domain graphics and composition only.
- At 320, 390, 768, and 1440 CSS pixels, the document has no accidental horizontal overflow. Only named code/table/board regions may scroll internally.
- Native links, buttons, forms, details, dialog, and popover semantics. Keyboard focus remains visible. Dialogs have names, explicit close controls, and restored focus.
- Search/filter empty states are informative. Fixture data is identified. Controls either perform their stated action or are informational text.
- Reduced motion, forced colours, enlarged root font, and narrow containers remain usable.
- Automated checks cover real workflows, accessibility, layout overflow, spacing/token contracts, and the layer demonstration. Screenshots support visual review.
- Assess the applications against their specification in docs/EVALUATION.md; distinguish automated checks from human visual preference.

See each application specification for behaviour and acceptance criteria.
