# Product brief: gqm\-npm\-upgrade

## Request

```text
upgrade all the npm packages to the latest version and make sure npm run start works still.
```

## Work

S

```text
gqm_gen dependencies current with a still-working generator
```

### Rework

None.

## Promises

### P1

Outcome

```text
All npm packages in scripts/gqm_gen are at their latest published versions and npm run start still generates the GQM diagram
```

## Scope

None.

```text
The mdBook site build, Vale linting and CI workflow behaviour: the request covers only the scripts/gqm_gen npm packages and the generator still working
```

```text
Installs on other operating systems or Node versions than the project already uses
```

## Decisions

```text
allowScripts install-script grant carried from esbuild@0.28.1 to esbuild@0.28.2: the lock resolves esbuild 0.28.2, the project had already authorized this same package's install script, and the stale pin produced an actionable npm install warning; fsevents@2.3.3 grant unchanged. Decided by the design owner (root); this record is the published authority for the grant (candidate review finding 4).
```

#### Status

Confirmed


```text
The mdBook src is the repo root and the site build copies non-markdown files, so the new docs/feature/gqm-npm-upgrade HTML/JSON delivery records (including runs/craft.S1.json, which carries a local absolute home path) would be published to the public site on the next main deploy. Open for the human: relocate the nwdes feature records outside the published tree, exclude them from the build, or accept publication. Blocks nothing in this delivery; blocks pushing main without a conscious choice (candidate review finding 3).
```

#### Status

Open

Product

## Journey

None.

## Slices

### S1

```text
Running npm outdated in scripts/gqm_gen reports nothing outdated, and npm run start regenerates measuring/use_gqm.md identically to before the upgrade
```

#### Promises

P1

#### Depends on

None.

#### Slice work

None.
