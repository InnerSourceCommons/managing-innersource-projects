# Architecture brief: gqm\-npm\-upgrade

## Paradigm

functional

## Shared records

None.

## Slices

### S1

#### Targets

scripts\/gqm\_gen\/package\.json

Extend

None.

scripts\/gqm\_gen\/package\-lock\.json

Extend

None.

\.gitignore

Extend

None.

scripts\/gqm\_gen\/deps\.test\.ts

#### Verification

```text
npm --prefix scripts/gqm_gen install && npm --prefix scripts/gqm_gen test && npm --prefix scripts/gqm_gen run start && git diff --exit-code -- measuring/use_gqm.md
```

#### Supports

None.

#### Public oracle

```text
npm test and npm run start executed in scripts/gqm_gen
```

```text
deps.test asserts the manifest declares the agreed latest versions (@types/node ^26.6.11, tsx ^4.23.15, overrides glob 15.0.0, minimatch 11.0.10; the five already-latest packages fixed by the registry read of 2026-12-01: commonmark ^0.31.2, @types/commonmark ^0.27.10, nyc ^18.0.0, typescript ^7.0.2, js-yaml ^5.5.0) and passes; all compiled test files execute; npm run start exits 0 and after it git diff --exit-code on measuring/use_gqm.md shows the published diagram unchanged. Completion obligation, host-run on the candidate, not in the permanent suite, scope restated because npm outdated reports direct declarations only and cannot see override pins: one live npm outdated in scripts/gqm_gen with empty output PLUS one live npm view <pkg> version for each of the nine declared packages and override pins matching the declared versions, each with operator and timestamp
```

```text
package.json still declares an older version than the agreed latest, or npm run start exits non-zero, or the generated diagram differs
```

##### Promises

P1

#### Prefactoring

None.

#### Records

None.

## ADRs

None.
