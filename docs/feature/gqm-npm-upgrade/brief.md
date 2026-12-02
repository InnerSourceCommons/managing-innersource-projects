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

## Decisions

None.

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
