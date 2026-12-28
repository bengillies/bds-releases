# Elsewhere — Bureau of Impossible Journeys

## Purpose

A playful expedition control room for dispatching a research vessel to impossible places. Stress BDS with a spatial diagram, simulation, inventory, mission configuration, alerts, and an event log while keeping the same typography and palette.

## Required structure

- Bureau identity and dispatch number; generous typographic hero.
- A schematic of five destinations with accessible selectable controls and a corresponding text itinerary.
- Selected destination dossier, conditions, supplies, and route summary.
- Mission form: destination, crew size, and expedition length.
- Budget, food, energy, and risk estimates derived from mission configuration.
- Launch confirmation dialog, simulation controls, progress, and a chronological journal.

## Behaviour and acceptance

- Destination selection from diagram or form stays synchronized and changes the dossier and estimates.
- Crew and duration change estimates; insufficient supply blocks launch with an explanatory message.
- Launch requires confirmation and locks the configuration during a mission.
- Advance day changes progress and supplies and appends an event. Pause/resume and reset have meaningful behaviour.
- A mission finishes in a clear completed state; reset restores the planning state.
- No timers or animation needed to use the simulation; no external APIs.
- Diagram has a compact mobile composition and equivalent text information.
- Shared horizontal, visible/wrapping masthead navigation links to destinations, planning and journal, plus Back to demos. No application sidebar or BDS shell module; native links work without scripts. App-owned fragment selection updates aria-current on deep links and Back/Forward without focusing page containers. The dossier uses a shared card; preflight feedback has explicit success/warning/info words and tone. Shared process steps track planning/exploring/return; current and completed states stay synchronized with the simulation.
