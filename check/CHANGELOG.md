# BDS Check release notes

## 0.1.0 — first independent release

Managed browser checks now wait across rendering frames. Optionally specify a visible selector (`--ready`), an absent or hidden selector (`--wait-hidden`), or both with `--url`. Configured targets accept `ready.selector`, `ready.hidden` and exact `ready.byRoute` overrides. Existing Playwright callers still choose when to inspect. Motion checks use CSS declarations in the selected states, not sampled JavaScript playback. No runtime or project changes are required.

Use Node 24 or newer. The initial compatibility target is the BDS 0.10.0 kit with schema 1. Upgrade earlier kits before any configured checks. Do not copy a contract between kits. No runtime changes or formatter are required.

Qualification changes: verified hash navigation can satisfy same-document link checks. Grouped diagnostics preserve every occurrence in JSON.

Verify the exact archive and kit before first use. Test a failing fixture and a corrected one using your project profile. Inspect the returned plan and browser evidence before making the run a merge requirement. Keep previous project pins and the old verified installation when replacing a checker. Roll back only to a compatible, non-withdrawn build. An unsigned local preview is not an authenticated update.

Explicit `update --github VERSION` verifies the local release index with GitHub CLI against the public immutable release. Offline consumers can use independently authenticated index pins. No production signing key or GitHub access is required for normal project checks.
