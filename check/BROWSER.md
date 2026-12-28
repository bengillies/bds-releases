# BDS Check: rendered pages and journeys

### Verify hash routes alongside static links

Use these sibling targets with project checks `["links", "layout"]` for a static SPA shell. Use a selector specific to the rendered destination, not a permanently visible wrapper.

```json
{
  "files": { "kind": "output", "root": "public", "html": ["index.html"], "hashRouter": "app" },
  "app": {
    "kind": "browser",
    "baseURL": "http://127.0.0.1:8000",
    "routes": ["/#invoices"],
    "hashRoutes": { "#invoices": "main h1[data-invoices]" }
  }
}
```

The browser must finish its matrix, land on the exact same-origin route without a query, show one matching view and have a visible matching current link (`aria-current="page"`, `"location"` or `"true"`). Only literal fragment anchors in the matching document without a base override qualify. The response must match the local HTML bytes and mount path (directory URLs map to index.html). See `verifiedLinks` on the file target and the matching opaque `routeKey` on live observations. The report omits the fragment. Other missing IDs still fail.

Select both targets together. For static-only checks omit the binding and expect missing IDs to fail. For authenticated or transformed pages test navigation in your own session; this evidence does not establish keyboard operation or correct history restoration.

### Choosing a browser runner

Use the managed runner for declared, read-only HTTP(S) routes. Use the Playwright API for authenticated pages, SPA state changes, drafts, logged-in routers or interactions that need test data. The application owns login, the server, fixture reset and its own actions. No browser adapter belongs in application code.

The checker uses the browser binaries matching its pinned Playwright dependency. In a trusted, installed checker directory, install those binaries explicitly with `node node_modules/playwright/cli.js install chromium firefox webkit` after the dependency preflight. An ordinary static run neither installs nor starts browsers.

## Managed target

Use `motion` to inspect the effective CSS transition and animation durations on visible elements and pseudo-elements (100ms maximum; no motion with reduced motion). Managed `interaction` or `keyboard` checks with action permission also inspect the settled states they visit. The rule does not sample playback, JavaScript effects or frame rate. Use the static `css` check for authored rules, including states not visited here.

### When is the app ready?

For a direct URL, pass either or both conditions:

```sh
bds-check run layout accessibility --url http://127.0.0.1:8000/reports/ --ready 'main[data-ready]' --wait-hidden '.spinner'
```

Use CSS selectors, not JavaScript. At least one `--ready` match must be visible and **no** `--wait-hidden` match may be visible. Removed loaders count as hidden. A loader that has not appeared yet is also absent: prefer a positive marker that only appears after data has rendered, including legitimate empty and error states. A permanent shell is not such a marker.

In a configured browser target use `ready.selector` and `ready.hidden`. Each optional `byRoute` key must match an exact `routes` entry, including any hash. A route overrides only the fields it specifies; other defaults remain in force. For example, both routes below wait for all spinners to disappear, but the report waits for its own heading instead of the generic marker:

```json
{
  "kind": "browser",
  "baseURL": "http://127.0.0.1:8000",
  "routes": ["/", "/reports/"],
  "ready": {
    "selector": "main[data-ready]",
    "hidden": ".spinner",
    "byRoute": { "/reports/": { "selector": "h1[data-report-loaded]" } },
    "timeoutMs": 10000
  }
}
```

The runner checks both conditions together with content, fonts, finite animations and stable geometry across rendering frames. No-script contexts use bounded host polling. A timeout (default 10 seconds per wait) or invalid selector means incomplete evidence, not a pass. No fixed sleep or network-idle signal can prove application readiness.

With an existing Playwright session, **you own readiness**. Wait for your application state before `checkPage()` or `inspectPage()`. Both inspect the state you hand them, including intentional loading or error states. For example:

```js
await expect(page.getByRole('heading', { name: 'Reports' })).toBeVisible();
await expect(page.locator('main')).toHaveAttribute('aria-busy', 'false');
await checkPage(page, { state: 'reports', checks: ['layout', 'accessibility'] });
```

For manual reviews, supply a non-secret immutable `build` identifier on the target or in the borrowed-page options **before** collecting fingerprints. Change it whenever the tested output changes, including image replacements at stable URLs. Without a build ID the checker still reports inconclusive measurements but will not accept a review. The caller is responsible for the identity of the complete build.

Place this **target** in a project's `targets` map in `bds-check.json`. Start your site first. For this example select `layout`, `responsive`, `accessibility`, `contrast` and `motion` on the project. Add `components` and `composition` only with a verified BDS kit.

```json
{
  "kind": "browser",
  "baseURL": "http://127.0.0.1:8000",
  "routes": ["/", "/invoices/"],
  "ready": { "selector": "main[data-ready]", "timeoutMs": 10000 },
  "engines": ["chromium", "firefox", "webkit"],
  "widths": [320, 390, 768, 1024, 1440],
  "height": 900,
  "preferences": [{}, { "rootPercent": 200, "reducedMotion": "reduce" }],
  "expected": ["main"]
}
```

- Every engine × URL × width × preference set must run. Defaults: Chromium, the exact base URL, 1440 × 900, default browser preferences. `responsive` requires two distinct widths. Other preferences: `direction` (rtl/ltr), `forcedColors` (active/none), `javaScriptEnabled` (false for a separate baseline). Root scaling is a text-size probe, not browser zoom.
- The Node API accepts the same five preference keys as the CLI. It does not pass arbitrary context options to Playwright: use a borrowed session for private storage or other caller-owned context settings. For `components`, the live scan includes the project's declared extension classes and their required classes and attributes, including hydrated elements. Additional attributes are tested for presence only.
- Use an application-specific ready selector that means hydration and initial data loading finished. Without it the default checks for nonempty content and stable layout, not business readiness. `expected` entries are visible CSS matches. `scope` is one unique CSS selector; document coverage must be checked separately. Add `response: true` and select `html` to check the original server response in addition to live observations.
- Use canonical, non-redirecting URLs and trusted test servers. Managed requests are limited to GET/HEAD on the base origin and explicit `allowedOrigins`. Redirects, WebSockets and unapproved requests fail this run. Use an existing test session for unsupported network patterns. Never place credentials in the target. Reports omit query strings and fragments; use non-sensitive path segments and state names.
- `interaction` and `keyboard` require explicit `--allow-actions` with disposable data. Managed probes operate BDS workspace toggles, category buttons and tab arrows, not arbitrary links or forms. The scope must be unique and expected elements visible before the first action; the scope must remain unique throughout. Missing supported actions are execution errors. For other journeys use the API.

## Starting an owned test service

Server startup is an explicit Node API capability, never a shell command in configuration. The host's trusted helper must start **only its own fixture**, respect the abort signal during startup, wait for a listening address, return a handle with `baseURL` and an asynchronous `stop()`, and clean up partial starts. For an existing service, omit `server`: the runner will not stop it.

```js
import { runBrowser } from 'bds-check/browser';
import { startFixture } from './test-server.mjs';

const result = await runBrowser({
  project: 'ledger',
  checks: ['html', 'layout'],
  target: {
    baseURL: 'http://127.0.0.1:0',
    routes: ['/studio/'],
    response: true,
    ready: { selector: '#ledger li', timeoutMs: 5000 },
  },
  server: { timeoutMs: 10000, start: ({ signal }) => startFixture({ signal }) },
});
if (result.findings.length) throw Error(result.findings.map(({ rule }) => rule).join(', '));
```

An explicit port `0` on loopback allows an ephemeral port. Otherwise the returned origin must match the declared one exactly. The target's path remains authoritative. Startup and shutdown each get a finite deadline (default 10 seconds), separate from browser readiness. A failure is an execution finding. The runner invokes the returned stop callback even if a page fails; it cannot terminate an arbitrary process belonging to a misbehaving helper.

## Existing Playwright session

Import from the installed checker's `browser/index.mjs` (package export `bds-check/browser`). Use `checkPage` as an assertion. It throws on failure with `error.report`; `inspectPage` returns the report without throwing. Neither API navigates or closes the page. Do not pass private data in labels. For contract checks pass the verified resolver's `contract` as an option.

```js
import { checkPage, createCollector, observeTransition } from 'bds-check/browser';

const journey = createCollector([{ state: 'report' }, { state: 'files' }]);
journey.add(await checkPage(page, { state: 'report', checks: ['layout', 'motion'] }));

// On a phone, first open Files with the app's existing test helper.
await page.getByRole('button', { name: 'Toggle files' }).click();
const control = '.bds-rail button[aria-controls="resource-links"]';
const step = await observeTransition(page, { kind: 'rail', control, keyboard: true }, async () => {
  await page.locator(control).press('Space');
  await page.locator('#resource-links').waitFor({ state: 'visible' });
});
journey.add(
  await checkPage(page, {
    state: 'files',
    checks: ['layout', 'keyboard', 'interaction'],
    transitions: [step],
  }),
);
journey.finish();
```

The action callback belongs to the caller; wait for the state under test before returning. Use the same unique control and scope across both snapshots. Supported comparisons: `rail`, `open`, `close`, `nextTab`, `previousTab`, `focus`, `navigate`, `restore`. Use `captureState` and `assertTransition(before, after, kind)` for a separate comparison. Keyboard evidence is for actual keyboard actions; a passive snapshot alone is insufficient.

Check each transition in its resulting document, URL (including query and fragment), scope and viewport. Do this before navigating, reloading or resizing. The checker rejects a stale record even if supplied alongside fresh evidence. Use the collector to combine completed checks across routes and sizes.

## Evidence and limitations

The qualification matrix exercises the real BDS workspace and vertical tabs at 320, 390, 768, 1024 and 1440 CSS pixels in Chromium, Firefox and WebKit. Additional Chromium fixtures cover server-rendered Python pages, delayed SPA routes, authenticated dialogs, no-script content, forced colours, RTL, enlarged text, resize with a draft, compact destinations and Back. This is not a claim that every combination or consumer interaction was exercised.

- Layout probes measure overflow, the bounds of BDS headers and actions, icon targets and centring, tab columns and workspace pane modes. A local scroller does not count as page overflow. Keyboard probes inspect the current focus location, centre-point occlusion and computed outline or shadow. Motion inspects computed CSS durations on visible elements and generated pseudo-elements. These probes cannot prove that every focus treatment is visible, that an animation looks right, or that all state changes are accessible. Managed actions revisit geometry, focus and motion when requested. For app-specific changes check each named state, including hover and open overlays, in your own session.

The keyboard probe distinguishes an interactive target from a focus destination. Native controls, links, editors and focusable ARIA widgets need a visible focus indicator. A focusable page, frame or scrolling region must not get an outline just for taking focus. Keep skip links and keyboard scrolling working. A `tabindex`, `role="region"` or `.bds-focusable` alone is not a control. Check the focused element inside an embedded document separately.

- Contrast and accessibility use axe-core on the main document or chosen region. Inspect separate frames independently. An unresolved measurement blocks success with `kind: "review-required"`. A review must identify its exact `rule`, `fingerprint`, `reviewer`, `rationale`, `evidence` and `decision: "verified"`. Keep evidence outside logs. Review records cannot suppress confirmed violations or missing observations. Recheck after changing content, theme or state. Neither a pass nor a review is accessibility certification.
- `visual`: declare `visual.masks` (CSS locators) and `visual.baselines`, keyed by route index, engine, width × height and preference index, e.g. `0:chromium:390x900:0`. Generate a candidate digest only on an independently reviewed page with `await visualDigest(page, masks)`. Pin the browser version, OS, fonts, data and viewport. Exact masked viewport PNGs are compared by digest, not perceptually. No screenshot is persisted or silently accepted.
- `performance`: declare e.g. `{"samples":3,"budgets":{"loadMs":1500,"resources":40}}` under `performance`. The runner opens fresh contexts and compares the upper median of at least three navigation samples to each budget. Also supports `domContentLoadedMs` and `transferBytes`. Browser timing and transfer sizes are environment-dependent, not field measurements. Select a reproducible server and runner.
