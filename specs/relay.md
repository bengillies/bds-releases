# Relay — agile Kanban workspace

## Purpose

A working sprint board for a small product team. Test dense information, repeating cards, horizontal workspace layout, forms, status and assignee filters, and real state changes.

## Required structure

- Project identity, sprint dates and goal; board statistics.
- Horizontal, visible/wrapping primary navigation for Sprint board and Sprint goal plus Back to demos. No application sidebar or BDS shell module. Native links work without scripts; app-owned fragment selection updates aria-current on deep links and Back/Forward without focusing page containers.
- Four columns: Backlog, Ready, In progress, Done, with live counts.
- At least twelve fixture issues with ID, title, type, priority, assignee, points, and description.
- Search, assignee filter, and an obvious add-issue action.
- Issue-detail dialog: editable title, description, status, owner, and priority; save and cancel.
- Create-issue dialog with required title, type, points, and assignee.

## Behaviour and acceptance

- Search and assignee filters combine and counts represent visible issues; a global empty state explains how to recover.
- Open a card with pointer or keyboard, change its status and title, save, and see it in the correct column.
- A valid new issue appears in Backlog; board totals update. Cancellation does not mutate data.
- Every lane is a bordered BDS workspace region with a labelled header, count and padded card area.
- Cards support cross-lane movement and within-lane ordering through native desktop dragging and pointer/touch handles. Move/reorder controls remain available to keyboard and touch users. Counts and sprint totals update after every mutation.
- At mobile width lanes stack vertically, avoiding a page-wide horizontal scroll trap.
- No persistence or multi-user coordination. A small notice states that reload resets the board.
- Enter/Space on a drag handle opens the native Move controls and focuses the lane select. The no-result recovery action clears filters and returns focus to search. Card chrome belongs to BDS, not duplicate application CSS.
