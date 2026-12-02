# Acceptance brief: gqm\-npm\-upgrade

## Slices

### S1

##### Covers

P1

```text
A maintainer runs the package tests in the generator project.
```

```text
The list of packages the project declares, with the version named for each one, equals the agreed current list: nothing is declared at an older version, and no package is declared without an agreed version for it.
```

```text
The maintainer is told which declared package still names an older version than the one agreed as current, and which declared package has no agreed version at all.
```

##### Disposition

Tested

scripts\/gqm\_gen\/deps\.test\.ts \:\: every package the project declares names its agreed current version

```text
The declared list names the agreed current versions while the recorded install still pins older ones, so a clean checkout installs the old packages.
```

###### Obligations

None.

##### Covers

P1

```text
A maintainer runs the package tests in the generator project.
```

```text
Every version written in the recorded install, at every position it appears, is one the project declares, and every declared package has a recorded install, so a clean checkout receives the agreed current packages.
```

```text
The maintainer is told exactly which recorded position holds a version outside the declared range, and how many of the declared packages have no recorded install.
```

##### Disposition

Tested

scripts\/gqm\_gen\/deps\.test\.ts \:\: the recorded install agrees with every version the project declares

```text
The declared and recorded versions agree with each other while the registry has since published a newer release, so the project is self-consistent but no longer current.
```

###### Obligations

None.

##### Covers

P1

```text
A maintainer runs the package tests in the generator project, before the generator writes anything.
```

```text
The diagram built from the goal, question and metric files the repository records is the same text, character for character, as the diagram block on the published page readers see today, so the upgraded packages change nothing a reader can see. Only recorded source files take part, so a file left lying in a working copy cannot decide the comparison.
```

```text
The maintainer sees whether the upgrade moved any goal, question, metric or link in the diagram readers read, and is pointed at that difference rather than at a stray file nobody published.
```

##### Disposition

Tested

scripts\/gqm\_gen\/deps\.test\.ts \:\: the published diagram page matches the recorded goals\, questions and metrics

```text
An unrecorded markdown file sits in the source directories: a real run would put it on the page, while this comparison, which reads only recorded files, still passes. The declared verification covers that run by checking the page is unchanged after it.
```

###### Obligations

None.

##### Covers

P1

```text
A maintainer adds a second goal to a set of goal, question and metric sources and generates the diagram again.
```

```text
The new diagram names both goals and differs from the earlier one, so the diagram is built from the sources on every run instead of reprinting an older copy.
```

```text
A maintainer who adds or edits a goal sees that goal in the next diagram; if the run reprints an older copy, the maintainer is told that the diagram did not move.
```

##### Disposition

Tested

scripts\/gqm\_gen\/deps\.test\.ts \:\: a goal added to the sources appears in the regenerated diagram

```text
A run reflects an added file but ignores an edited link inside a file, so a new node appears while a changed link does not.
```

###### Obligations

None.

##### Covers

P1

```text
A maintainer installs the packages and runs the generator in the generator project, as the declared verification does.
```

```text
The install, the tests and the generator all finish successfully, with no crash, no unresolved module and no version-incompatibility error, and the published diagram page the generator then writes is identical to the one already recorded.
```

```text
The maintainer can still generate the GQM diagram with the upgraded packages from a clean install, and readers keep the page they had.
```

##### Disposition

Tested

declared verification command\: install\, the package tests\, the generator start script\, then the unchanged\-page check on the published diagram

```text
The generator writes the same page while a test file compiled beside it is never executed, so a dropped observation stays invisible; the design requires every compiled test file to run.
```

###### Obligations

None.

##### Covers

P1

```text
A maintainer asks the registry which declared packages are out of date.
```

```text
The registry answers that none of the declared packages is out of date, and names for each declared package and pinned override the same version the project declares.
```

```text
The maintainer knows the declared versions were the newest the registry published at the moment it was read for this delivery, with the reader and the time of that read recorded; no later run of the permanent suite will tell the maintainer when a newer release has made them stale.
```

##### Disposition

NotTested

```text
The answer exists only in the live registry, so a permanent test would need a network query whose result changes with every new release, while this oracle stays deterministic and offline and the declared verification command queries no registry. The check is therefore not absent but placed outside the permanent suite, as the host-run completion obligation published in architecture.md ### S1: one live outdated check with empty output plus one live registry read per declared package and pinned override, with operator and timestamp recorded. The host has discharged it on the final candidate.
```

host running the completion obligation published in architecture\.md \#\#\# S1

## Expectations

### Rows

#### E1

##### Promises

P1

```text
A user who asks npm in scripts/gqm_gen which declared packages are out of date is told that none are: every dependency and devDependency the project declares resolves to the newest version published on the registry.
```

```text
The check sees only the versions published at the moment it runs and only the packages this project declares by name; it cannot see a release published afterwards, a nested or transitive package it does not list, or a package deliberately held back for a reason the user is never shown.
```

None.

None.

None.

#### E2

##### Promises

P1

```text
A user who runs npm run start in scripts/gqm_gen after the upgrade sees it finish successfully, with no crash, no unresolved-module or version-incompatibility error, and no new warning that asks the user to act.
```

```text
A successful finish and a silent console say nothing about what was written: the command can exit cleanly and still leave the diagram empty, truncated or unchanged from an earlier run.
```

None.

None.

None.

#### E3

##### Promises

P1

```text
After that run the GQM diagram page holds a complete Mermaid graph whose goals, questions and metrics still match the goal, question and metric files, with the same nodes and links a reader saw before the upgrade.
```

```text
Comparing the generated text with the previous file cannot show that the graph renders correctly in the published book, and an identical file does not prove the generator still reacts to a changed source file rather than reprinting stale output.
```

None.

None.

None.

#### E4

##### Promises

P1

```text
A user who adds or edits a goal, question or metric file and then runs npm run start sees that change appear in the regenerated diagram, so the command still generates the graph from the sources instead of reprinting an older copy.
```

```text
The oracle sees one edit of one kind; it does not show which source changes the generator ignores, and a changed diagram does not prove the change was placed correctly for every node and link type.
```

None.

None.

None.

#### E5

##### Promises

P1

```text
A user who starts from a clean checkout can install the upgraded packages and run the generator without editing anything by hand: the recorded dependency list and lock file agree, and the install reports no unmet requirement for the Node version the project already asks for.
```

```text
An install on one machine with one Node version and a warm registry cannot show that the same install works offline, on another operating system, or on the Node version used by the published build.
```

None.

None.

None.

## Charter

None.

## Examination

### E1

met

#### Observations

```text
npm outdated in /var/tmp/nwex-gqm/scripts/gqm_gen produced exit code 0 and zero bytes of output (outdated-exit=0, outdated-stdout-bytes=0): npm reports no declared package as out of date.
```

```text
Declared versions read through the npm CLI (npm pkg get dependencies devDependencies overrides engines): dependencies commonmark ^0.31.2; devDependencies @types/commonmark ^0.27.10, @types/node ^26.6.11, nyc ^18.0.0, tsx ^4.23.15, typescript ^7.0.2; overrides js-yaml ^5.5.0, glob 15.0.0, minimatch 11.0.10. The manifest declares no engines field, so the project states no Node version requirement that an install could report as unmet.
```

```text
Live registry read, operator nw-user-examiner, 2026-12-02T01:51:26Z, npm view <pkg> version for each of the nine declared packages: commonmark 0.31.2, @types/commonmark 0.27.10, @types/node 26.6.11, tsx 4.23.15, nyc 18.0.0, typescript 7.0.2, js-yaml 5.5.0, glob 15.0.0, minimatch 11.0.10. Each equals the declared range target or the exact override pin. npm ls js-yaml --all shows js-yaml@5.5.0 under nyc@18.0.0 > @istanbuljs/load-nyc-config@1.1.0, and npm ls glob minimatch --all shows glob@15.0.0 'overridden' and minimatch@11.0.10 'overridden' under nyc, rimraf@6.1.4 and test-exclude@8.0.0, so the three override pins are live in the installed tree and are at registry latest.
```

```text
Clean install from the committed lockfile, 2026-12-02T01:49:45Z in /var/tmp/nwex-gqm/scripts/gqm_gen: npm ci exit 0, 'added 149 packages, and audited 150 packages in 941ms', '23 packages are looking for funding', 'found 0 vulnerabilities'. No EBADENGINE, no unmet peer dependency, no deprecation notice asking the user to act. npm ls --depth=0 then reported installed versions equal to the declared ones: @types/commonmark@0.27.10, @types/node@26.6.11, commonmark@0.31.2, nyc@18.0.0, tsx@4.23.15, typescript@7.0.2. No hand edit of any file was needed between extraction, install and generation.
```

### E2

met

#### Observations

```text
npm run start in the clean subject exited 0. Its complete output was the npm script banner (tsc && node --experimental-specifier-resolution=node dist/index.js), the generated mermaid graph echoed to stdout, and the final line 'Successfully updated GQM diagram at ../../measuring/use_gqm.md'. No crash, no unresolved-module error, no TypeScript or version-incompatibility error, and no warning asking the user to act.
```

```text
Clean install from the committed lockfile, 2026-12-02T01:49:45Z in /var/tmp/nwex-gqm/scripts/gqm_gen: npm ci exit 0, 'added 149 packages, and audited 150 packages in 941ms', '23 packages are looking for funding', 'found 0 vulnerabilities'. No EBADENGINE, no unmet peer dependency, no deprecation notice asking the user to act. npm ls --depth=0 then reported installed versions equal to the declared ones: @types/commonmark@0.27.10, @types/node@26.6.11, commonmark@0.31.2, nyc@18.0.0, tsx@4.23.15, typescript@7.0.2. No hand edit of any file was needed between extraction, install and generation.
```

### E3

met

#### Observations

```text
Diagram unchanged by the upgraded toolchain: md5 of measuring/use_gqm.md was cefd6eaf57857764ba1844b2332fb503 before npm run start and cefd6eaf57857764ba1844b2332fb503 after, 97 lines, so the regenerated page is byte-identical to the committed published page. Content is a complete graph: one mermaid fence, 17 arrow lines, and a node label, a click link and a legend class entry for every non-template source file (goals 3: find-projects, index, reduce-duplication; questions 4: adoption-trend, index, who-contributes, who-uses; metrics 5: code-contributions, contribution-distance, index, number-of-innersource-repositories, usage-count), with edges such as find-projects.md-->who-uses.md and who-contributes.md-->code-contributions.md.
```

```text
npm run start in the clean subject exited 0. Its complete output was the npm script banner (tsc && node --experimental-specifier-resolution=node dist/index.js), the generated mermaid graph echoed to stdout, and the final line 'Successfully updated GQM diagram at ../../measuring/use_gqm.md'. No crash, no unresolved-module error, no TypeScript or version-incompatibility error, and no warning asking the user to act.
```

### E4

met

#### Observations

```text
Source-change discriminator on an examiner fixture (/var/tmp/nwex-fix, a copy of the subject). Editing the first heading of measuring/goals/find-projects.md from '# **Goal:** Find InnerSource Projects' to '# EXAMINERPROBE Goal Title' and rerunning npm run start gave exit 0 and the regenerated page then contained 'find-projects.md[EXAMINERPROBE Goal Title]' at line 33 and the matching click line 63, so the generator reads the sources rather than reprinting stale output. Deleting measuring/metrics/code-contributions.md and rerunning gave exit 0 and dropped that node from the node list and metrics class list; two edge references to it remained because the question file that links to it was left untouched by the examiner, i.e. a fixture-induced dangling edge, not an observed product defect.
```

```text
Package test suite, observed twice. In the plain git-archive copy (no .git) npm test exited 1 with 9 of 10 passing; the single failure, 'the published diagram page matches the recorded goals, questions and metrics' at dist/deps.test.js:156, was 'Command failed: git rev-parse --show-toplevel / fatal: not a git repository', an artifact of the examiner's export, not product behavior. After git init plus git add -A in the same copy, npm test exited 0 with 10 of 10 passing, including 'every package the project declares names its agreed current version', 'the recorded install agrees with every version the project declares', 'the published diagram page matches the recorded goals, questions and metrics' and 'a goal added to the sources appears in the regenerated diagram'. The suite therefore requires a git repository root to run.
```

### E5

met

#### Observations

```text
Clean install from the committed lockfile, 2026-12-02T01:49:45Z in /var/tmp/nwex-gqm/scripts/gqm_gen: npm ci exit 0, 'added 149 packages, and audited 150 packages in 941ms', '23 packages are looking for funding', 'found 0 vulnerabilities'. No EBADENGINE, no unmet peer dependency, no deprecation notice asking the user to act. npm ls --depth=0 then reported installed versions equal to the declared ones: @types/commonmark@0.27.10, @types/node@26.6.11, commonmark@0.31.2, nyc@18.0.0, tsx@4.23.15, typescript@7.0.2. No hand edit of any file was needed between extraction, install and generation.
```

```text
Declared versions read through the npm CLI (npm pkg get dependencies devDependencies overrides engines): dependencies commonmark ^0.31.2; devDependencies @types/commonmark ^0.27.10, @types/node ^26.6.11, nyc ^18.0.0, tsx ^4.23.15, typescript ^7.0.2; overrides js-yaml ^5.5.0, glob 15.0.0, minimatch 11.0.10. The manifest declares no engines field, so the project states no Node version requirement that an install could report as unmet.
```

```text
npm run start in the clean subject exited 0. Its complete output was the npm script banner (tsc && node --experimental-specifier-resolution=node dist/index.js), the generated mermaid graph echoed to stdout, and the final line 'Successfully updated GQM diagram at ../../measuring/use_gqm.md'. No crash, no unresolved-module error, no TypeScript or version-incompatibility error, and no warning asking the user to act.
```

```text
Limits of these captures: one machine and one operating system (NixOS aarch64 VM local-dev), one Node version (v24.22.1, npm 11.19.1) and a warm online registry, so nothing is shown about an offline install, another operating system, or the Node version used by the published build; the manifest declares no engines field at all. The registry comparison holds only for the moment 2026-12-02T01:51:26Z and only for the nine named packages, not for other transitive packages or for a release published afterwards. Nothing was observed about how the mermaid graph renders in the published book. One pre-existing shape note, identical before and after the upgrade: the three index.md pages of goals, questions and metrics all use the node id index.md and that single id is listed in all three legend classes.
```
