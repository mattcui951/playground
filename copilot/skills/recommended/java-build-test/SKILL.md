---
name: java-build-test
description: Build and test a Maven Java project on a locked-down work machine where Maven can only reach the internal Nexus mirror. Use when you need to compile, run all tests, run one test class or method, or read why a build or test failed. Covers multi-module builds and Surefire/Failsafe reports.
argument-hint: "What to build or test, e.g. 'run OrderServiceTest' or 'build the api module'"
---

# Build and test with Maven (internal mirror only)

## Hard rules

- Maven reaches artifacts only through the company Nexus mirror that is already set up in `settings.xml`. Never edit `settings.xml`, `~/.m2/settings.xml`, or add `<repositories>`, `<pluginRepositories>` or `<mirrors>` to any `pom.xml`.
- Never add or upgrade a dependency or plugin without asking first. If a build fails because an artifact is missing from the mirror, stop and tell the user which `groupId:artifactId:version` is missing.
- Never pass `-DskipTests` or `-Dmaven.test.skip=true` to make a build "pass".
- Use the Maven wrapper (`mvnw.cmd` on Windows, `./mvnw` elsewhere) when the repo has one; otherwise `mvn`.
- Run commands from the repository root unless the user names a module.

## Step 1: understand the project (read-only)

1. Read the root `pom.xml`. Note `<modules>`, the Java version (`maven.compiler.release` / `source` / `target`), and whether `maven-failsafe-plugin` is configured (integration tests).
2. Check for `mvnw.cmd` / `mvnw` and `.mvn/maven.config` (extra default flags).
3. If the user asked about one class, find which module contains it.

## Step 2: pick the smallest command that answers the question

| Goal | Command |
|---|---|
| Compile only | `mvn -q -o compile` (drop `-o` if offline mode fails because something is not cached yet) |
| One test class | `mvn -q test -Dtest=OrderServiceTest -Dsurefire.failIfNoSpecifiedTests=false` |
| One test method | `mvn -q test -Dtest=OrderServiceTest#rejectsNegativeAmount -Dsurefire.failIfNoSpecifiedTests=false` |
| One module (and what it needs) | `mvn -q test -pl api -am` |
| All unit tests | `mvn -q test` |
| Integration tests | `mvn -q verify` (only if Failsafe is configured; these can be slow or need a database) |

Prefer `-q` so the output is short. Start narrow (one test) and widen only after it passes.

## Step 3: read failures properly

- Compilation errors: read the first `[ERROR]` with a file path and line; later errors are often caused by the first.
- Test failures: open `target/surefire-reports/<TestClass>.txt` (and `-output.txt` for stdout) in the failing module. For integration tests: `target/failsafe-reports/`.
- Report back: the failing test, the assertion or exception, the line in our code (not in the framework) where it starts, and your hypothesis. Do not change code until you have a hypothesis that the evidence supports.

## Step 4: after a fix

Run the same narrow command again, then the module's full test suite. Show the final summary line (`Tests run: X, Failures: 0, Errors: 0`). Do not say "fixed" without that evidence.
