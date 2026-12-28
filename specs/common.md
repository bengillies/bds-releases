# Common — independent studio dashboard

## Purpose

A small studio's operating dashboard. Test metrics, charts, filters, tabular data, an activity feed, and a concise native form within the editorial visual language.

## Alternate view: multi-pane workspace

Use equal, described buttons on the demos index for the single-sidebar dashboard and `../demos/common/workspace.html`. Do not cross-link. Both start from the same fixtures, not shared live mutations. In the [workspace](workspace.md) browse Overview, Invoices, Projects and Activity using the icon rail, then follow a sidebar link; update contextual links and current states on direct entry and Back/Forward. Ask opens a closable local draft pane only, with no AI service or network submission.

- Overview, Invoices, Projects and Activity select sidebar lists without leaving the current view. The first link in each list opens its landing page. Studio guide is a direct link to a separate document with no attached sidebar; it must also work without JavaScript.
- Keep three period-sensitive figures above the full-row chart with text data. Show available hours, outstanding and overdue amounts, current project progress and recent activity. Distinguish historical report figures from the live register.
- Support the dashboard's invoice creation, search, status filter and empty recovery. Use responsive summary rows so payment actions remain visible in a narrow pane. Also sort, edit, record and reverse payments. Keep links stable after sorting and insertion; a direct link reveals a filtered-out record.
- Show each project's phase, delivery, progress and linked invoices. Allow progress updates and invoicing directly from a project. Reflect changes in summaries and a linked activity history without losing the selected period or Ask draft.
- Render useful fixtures without scripting. Keep forms, edits, routes and history in the application, not the BDS controller. Reload resets all changes.

## Required structure — default single-sidebar view

- Studio masthead and section navigation; overview title and reporting-period selector.
- Sidebar-only primary navigation inside this standalone demo: Common title, native Finance (Overview/Invoices) and Studio (Projects/Activity) groups, basic show/hide/Close, and one Back to demos link. No horizontal BDS menu inside the app. Direct fragments and Back/Forward select/open the correct group; native groups still work without enhancement.
- Four metrics, each with a value, comparison, and context.
- Revenue bars, utilisation indicator, invoice table, project summaries, and activity.
- Text equivalents for chart information, not colour-only interpretation.
- Invoice search and status filter with result count and empty state.
- New invoice dialog with client, amount, and due date, accessible validation, and cancel/create actions.

## Behaviour and acceptance

- Changing period updates all metrics and revenue bars consistently from fixtures; relevant labels update.
- Invoice filters combine; clearing them restores the full dataset.
- Creating a valid invoice adds a row, changes the outstanding balance, announces completion, and closes the dialog. Invalid data cannot submit.
- Invoice totals are derived from data; period changes do not lose new invoices during the session.
- Charts fit narrow containers and the table may scroll only inside its labelled region.
- Includes a visible fixture-data note.
- No floating Help button or end drawer. Only the independent workspace has Ask.
- Shared fixed/collapsible/mobile application navigation stays reachable while scrolling. No-result recovery clears both filters and focuses search. Project summaries use shared cards; creation uses the shared success action and notification.
