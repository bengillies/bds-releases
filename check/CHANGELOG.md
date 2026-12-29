# BDS Check release notes

## 0.1.3 — BDS 0.10.2 kit compatibility

The release index pairs this checker with the new kit digest and its cluster alignment modifier. No engine, rule or dependency changes. For projects adopting 0.10.2, verify the new index and archive, install 0.1.3, update the project pins and rerun checks. Existing 0.10.1 projects can stay on 0.1.2. Restore that verified pair and its pins together for rollback if still supported.

## 0.1.2 — licence metadata

BDS Check's package and lockfile now identify the BSD 3-Clause licence already included in the archive. The earlier MIT label was incorrect. The BDS kit and checker licence texts are unchanged. Third-party dependencies retain their own licences.

Verify the 0.1.2 index and archive, install the checker and update the checker pin to 0.1.2. Keep your existing BDS 0.10.1 kit and manifest digest. No application, rule, CLI or dependency changes are required. Check the installed version and rerun your project checks. If necessary, restore the verified 0.1.1 checker and previous pin if not withdrawn; its package metadata still has the incorrect label.

## 0.1.1 — interactive focus

Use this patch with BDS 0.10.1. The keyboard probe no longer demands a ring or shadow on a reading or scrolling destination. It reports a perimeter outline there as `keyboard/landmark`, even with `.bds-focusable`. Native controls, editors and focusable ARIA widgets still need a visible indicator (`keyboard/focus`); obscured focus is checked independently. Earlier BDS 0.10.0 markup can now surface scroll outlines: upgrade the assets rather than suppressing the finding.

Verify the new index and archive before installation. Update the checker pin to 0.1.1 and, when upgrading BDS, its separate kit version and manifest digest. No CLI options, dependencies, configuration keys or runtime APIs changed. Verify both a focused pane and a button inside it. To roll back, restore the verified 0.1.0 installation and matching 0.10.0 application pins if neither is withdrawn.

## 0.1.0 — first independent release

Managed browser checks now wait across rendering frames. Optionally specify a visible selector (`--ready`), an absent or hidden selector (`--wait-hidden`), or both with `--url`. Configured targets accept `ready.selector`, `ready.hidden` and exact `ready.byRoute` overrides. Existing Playwright callers still choose when to inspect. Motion checks use CSS declarations in the selected states, not sampled JavaScript playback. No runtime or project changes are required.

Use Node 24 or newer. The initial compatibility target is the BDS 0.10.0 kit with schema 1. Upgrade earlier kits before any configured checks. Do not copy a contract between kits. No runtime changes or formatter are required.

Qualification changes: verified hash navigation can satisfy same-document link checks. Grouped diagnostics preserve every occurrence in JSON.

Verify the exact archive and kit before first use. Test a failing fixture and a corrected one using your project profile. Inspect the returned plan and browser evidence before making the run a merge requirement. Keep previous project pins and the old verified installation when replacing a checker. Roll back only to a compatible, non-withdrawn build. An unsigned local preview is not an authenticated update.

Explicit `update --github VERSION` verifies the local release index with GitHub CLI against the public immutable release. Offline consumers can use independently authenticated index pins. No production signing key or GitHub access is required for normal project checks.
