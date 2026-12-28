# BDS releases

Open the **Website** link in this repository’s About section for the design system, downloads, BDS Check and upgrade guides. Agents can start at `llms.txt` relative to the site root.

GitHub Pages serves the generated site from `gh-pages`. Development and build history stay private.

[Releases](https://github.com/bengillies/bds-releases/releases) is the distribution channel for the Ben Gillies Design System (BDS) and BDS Check. This repository contains no development history. Only published immutable releases count. Do not use GitHub's automatically generated source archives.

| Product | Tag | Attached files |
| --- | --- | --- |
| Design system | `bds-vX.Y.Z` | `bds-X.Y.Z.zip` |
| Optional development checker | `bds-check-vX.Y.Z` | `index.json` and `bds-check-X.Y.Z.tgz` |

Pin each version independently. Do not use "latest" across products. Read the upgrade guide and check the most recent checker advisory index for withdrawn versions before installing or rolling back.

## Verify before extracting or executing anything

Use a trusted [GitHub CLI](https://cli.github.com/) with [release verification](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/verify-release-integrity). Replace X.Y.Z with the exact published version of the relevant product. Stop on any error.

For a BDS kit:

```sh
gh release verify-asset bds-vX.Y.Z bds-X.Y.Z.zip -R github.com/bengillies/bds-releases
```

For BDS Check, verify both files from the same release:

```sh
gh release verify-asset bds-check-vX.Y.Z index.json -R github.com/bengillies/bds-releases
gh release verify-asset bds-check-vX.Y.Z bds-check-X.Y.Z.tgz -R github.com/bengillies/bds-releases
```

Compare the archive digest, version, supported platform and kit manifest with the verified index. Verification establishes a match to the published files, not that a release is current or suitable for your application. No signing key is supplied with the download.
