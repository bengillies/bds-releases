# Fieldnotes — document library

## Purpose

A calm, long-form reference website for a handbook about the open web. Test three simultaneous information levels: library navigation, document reading, and local section navigation.

## Required structure

- Masthead, breadcrumb, document title, summary, version/date metadata.
- Horizontal primary document navigation with three real links: Principles, Accessible interfaces and Design tokens. The current document is identified with aria-current=page. No application sidebar, mobile menu toggle or BDS module.
- A real table of contents linking to document section IDs, on the right at wide widths and in flow on small screens.
- Large Georgia prose, sensible reading measure, generous gutters, strong heading hierarchy.
- Rich document content: lists, a quotation, a callout, a native details disclosure, a table, code, and previous/next document links.
- A native reading-options disclosure explains type and no-JavaScript behaviour.
- Use shared wrapping `ul.bds-nav` links inside the masthead; keep the same links visible on mobile. A separate Back to demos utility link returns to the demo directory. Use the shared reader layout for article and supplementary section contents, not a second library column.

## Behaviour and acceptance

- All three documents are distinct static URLs with genuine body content, not placeholders.
- Every table-of-contents link resolves to a heading and works without JavaScript.
- At narrow sizes document links wrap horizontally in flow; contents precede the article. At wide sizes supplementary contents may sit beside the article without becoming primary sidebar navigation.
- Print hides chrome and retains the article.
- Document reading and navigation work without JavaScript; no scripts are loaded by this demo.
- Retain a real main landmark containing the article. Prose examples include shared inset/captioned media; previous/next destinations use shared collection rows and ordinary links.
