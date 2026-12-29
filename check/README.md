# BDS Check

Run checks from the project directory. The examples below use `bds-check` as shorthand for `node /path/to/bds-check/cli.mjs`. Requires Node 24+. The separate checker archive includes locked libraries, not browser executables. In a source checkout, install the verified checker lock with `npm ci --prefix checker --ignore-scripts`. Keep it outside the web root. Never import the checker into your app.

## Start without changing the project

For optional agent integration, get the single `SKILL.md` identified by the trusted agent manifest’s `checker.skill` field. Review and verify it before copying to the consuming project’s `.agents/skills/bds-check/` directory. This is guidance for using the existing CLI, not a second installer or a runtime asset.

```sh
bds-check version
bds-check list
bds-check explain bds/rail-target
bds-check run html --path public/index.html
bds-check run layout --url http://127.0.0.1:8000/
bds-check run layout --url http://127.0.0.1:8000/reports/ --ready 'main[data-ready]' --wait-hidden '.spinner'
bds-check init
```

`init` prints a starter configuration. `init --write` creates but never replaces bds-check.json. Run from its directory or a subdirectory. Pass `--config FILE` to select another file. Paths below each project are relative to its root. For multiple projects, name one with `--project NAME` or pass `--all-projects`. A named profile replaces entire keys, including arrays, rather than merging lists. Run `schema` for the JSON Schema.

For direct URLs use either or both readiness flags. In browser targets use `ready.selector`, `ready.hidden` and optional `ready.byRoute` overrides. See the browser guide for exact matching, timeouts and caller-controlled Playwright assertions.

## Pin your release

Download the versioned kit through Get BDS. Verify its SHA-256 against trusted release metadata before extraction. Record the matching agent manifest’s **kitManifestSHA256** separately in version control as `bds.sha256`: this is the digest of the extracted kit-manifest.json, not of the ZIP. Do not bootstrap trust from an unverified copy. Pin CSS and any JS from that kit together. BDS checks require the whole kit, not the BDS source directory. The checker is versioned separately.

```json
{
  "schemaVersion": 1,
  "projects": {
    "manual": {
      "root": ".",
      "bds": {
        "kit": "vendor/bds",
        "sha256": "REPLACE_WITH_TRUSTED_MANIFEST_SHA256",
        "version": "0.10.2",
        "checker": "0.1.3"
      },
      "checks": ["html", "links", "components", "composition", "tokens", "assets"],
      "targets": {
        "built": {
          "kind": "output",
          "root": "public",
          "mount": "/manual/",
          "html": ["**/*.html"],
          "css": ["styles/site.css"],
          "assets": { "css": "assets/bds.css" }
        }
      },
      "profiles": {
        "quick": { "checks": ["html", "components"] }
      }
    }
  }
}
```

Build first with your own tools (Pandoc, a static site generator, etc.). Inspect emitted HTML, not source Markdown, JSX or incomplete templates. To inspect authored HTML instead, use `kind: "source"`; for a partial declare `scope: "fragment"`. Each input glob must match. Local URLs are resolved relative to the document or base URL, with directory indexes; map other prefixes using `mounts`, for example `{"/assets/":"shared/assets"}` relative to your project. Links to other sites are not fetched.

For renamed assets provide their real paths in `assets.css` and `assets.js`. For a verified transformed build, add `assets.provenance` with `file` and a separately trusted `sha256` for a JSON build record keyed by css/js, each containing the original `input` and transformed `output` SHA-256 digests. This proves correspondence with that record, not byte equality. Use `enhancement: "bundle"` for app-managed module imports; live tests are still required.

## Select evidence

Running `assets` alone verifies the declared bytes. Combine it with `html` or `composition` on full documents to check that BDS pages link the verified local stylesheet, and that enhanced widgets load the verified module. The checker resolves mounts and byte-identical aliases. Declare both files when using enhancements. For application-managed bundles, identify the actual entry file and supply trusted provenance. A fragment alone cannot prove what its host loads. Static references cannot establish that a controller successfully ran.

To add local constraints, put `"extensions":[{"class":"shop-price","requiredClasses":["bds-panel"],"requiredAttributes":["aria-label"],"example":"samples/price.html"}]` on the project. The example must include a valid instance of the namespaced class. These constraints run with `components` and cannot redefine BDS classes. The checker does not load extensions as code.

```sh
bds-check compatibility
bds-check --plan
bds-check --profile quick
bds-check run html components --target built --json
bds-check --ci
```

With no subcommand, run the configured selection. `run` replaces it. The complete `static`, `browser` and `all` groups are strict: do not use all when your project cannot provide all the inputs. Use a profile or name the checks you need. Browser-only projects work without a local build. See the browser guide (BROWSER.md in the tool; CHECK-BROWSER.md in the kit). Visual and performance checks need approved baselines or budgets and explicit selection. `unused` requires markup, CSS and a declared complete usage inventory, for example `"usage":{"closed":true,"scripts":["js/**/*.js"],"names":["dynamic-class"]}`. It can find orphaned hooks, not prove every CSS combination reachable. It never deletes CSS.

On mixed projects restrict inputs with `--target` or assign `checks` per target. The selected checks must cover every selected target. Automatic configuration discovery stops at a repository boundary and does not read home-directory configuration. Use `--config` to deliberately select another configuration. Exclude dependencies and vendor copies from your source globs.

**Minimum BDS: 0.10.0** (this checker supports 0.10.x). Every configured BDS pin is verified before any run, even HTML, planning or formatting. For older versions, stop and follow every intervening guide at `../upgrades/`. Upgrade the kit and runtime files together, verify the new digest and update the pin. Never bypass this by removing a pin. Generic standalone inputs with no BDS declaration have no verified BDS identity.

Repeated diagnostics show one example and a count. JSON retains the complete `findings` array; each `groups[].occurrences` lists zero-based indices into it. Grouping does not merge approvals or turn an unresolved review into a pass. Use the exported `groupFindings(findings)` to summarise a series of borrowed-page results.

For hash-based navigation, connect file checks to a live browser target as shown in the browser guide. A string allowlist is not evidence of navigation.

Formatting defaults to off. Declare `"format":{"mode":"check","include":["src/**/*.html","src/**/*.css"]}` on a source project for read-only verification. Listing `format` in the configured checks also defaults to verification; combining that selection with mode `off` is a configuration error. Only mode `write` or an explicit `format` command, `run format` or `--format` authorises writes. Use `format --check` to compare and `--no-format` to omit the optional formatting step. CI only compares.

JSON Prettier options and ignores are supported. To use your own trusted formatter, explicitly pass `--formatter /absolute/executable` with `format`: it receives a relative filename as its argument, source on stdin, and must return formatted text on stdout. Do not point this at an untrusted project command. Rebuild after formatting. Generated trees, vendor files and baselines are not formatting inputs.

Exit 0 means the selected checks completed successfully, 1 means findings or outstanding reviews, 2 means execution was incomplete. A plan is not validation. JSON mode writes one document to stdout and diagnostics to stderr. A result applies only to its recorded build, routes, states and browser environments. Confirm visual intent and assistive technology behaviour separately. No check silently updates the tool.

## Verify releases before use

The public release channel is [bengillies/bds-releases](https://github.com/bengillies/bds-releases/releases). Use only a published immutable release. A development preview or a manifest with `archive: null` is not a download. The example below assumes the indicated version has been released. Never use “latest”: BDS and its checker have independent tags.

For first use, start in a new empty directory with a trusted GitHub CLI, **before** running any downloaded code. Stop on any error. Check the latest checker advisories for withdrawals even if installing an older pin.

```sh
gh release download bds-check-v0.1.3 -R github.com/bengillies/bds-releases -p index.json -p bds-check-0.1.3.tgz
gh release verify-asset bds-check-v0.1.3 index.json -R github.com/bengillies/bds-releases
gh release verify-asset bds-check-v0.1.3 bds-check-0.1.3.tgz -R github.com/bengillies/bds-releases
```

Check the version, supported kit digest, advisory snapshot and archive SHA-256 against the verified index. Extract the verified archive into an empty tool directory. For a BDS kit use its own tag, e.g. `gh release verify-asset bds-v0.10.2 bds-0.10.2.zip -R github.com/bengillies/bds-releases`. Do not use GitHub’s generated source archives.

For updates, use a previously trusted checker. `bds-check update --github 0.1.3 --index index.json --check` explicitly contacts GitHub to verify the local index and its archive identity. It does not fetch the archive or determine the newest version. Replace `--check` with `--install /dedicated/tool --version 0.1.3` for an authorised install, or `--install /dedicated/tool --rollback` with the newest trusted index for safe recovery. Use the returned entry. Project pins do not change automatically.

Offline, replace `--github 0.1.3` with `--pins /trusted/pins.json`. This is an independently authenticated JSON object mapping exact versions to the corresponding verified `indexSHA256` values from online checks. Include current, previous and newest advisory versions as needed. Never trust pins supplied by the download itself. A snapshot cannot prove current safety.
