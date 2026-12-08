# Build log

Newest entries at the bottom. Times come from the terminal prompt.
`GAP:` marks anything skipped, done by hand, or not verified. The README's known-gaps section is built from these lines.
`OPEN:` marks a question that is waiting for evidence.

## Phase 0: environment
- Tue Dec 08 11:01: created ~/Projects/servicenow_demo
- Tue Dec 08 11:07: inventory. Directory empty, not a git repo. node v24.22.3, npm 11.19.1, git 2.56.1, git identity set. chromium present, google-chrome-stable absent. No secret service running.
- GAP: Chrome split view not verified on Chromium
- GAP: SDK keychain login not verified on this machine (no secret service)
- Tue Dec 08 11:14: `npx @servicenow/sdk --version` is 4.14.4 on node v24.22.3. `init --help` matches the Brazil docs.
- GAP: SDK dependencies print deprecation warnings (glob, eslint, crypto-js, prebuild-install). Not fixable from this project.

## Phase 1: tooling
- Tue Dec 08 11:17: `init` with --appName "Demo Sidebar" --packageName demo_sidebar --scopeName x_snc_demo_sidebar --template javascript.basic. Succeeded without credentials.
- Tue Dec 08 11:20: scaffold read in full (9 files). src/fluent/example.now.ts defines a client script and a business rule on the incident table, so it must be removed before the first install. Server code in src/server uses ES module syntax.
- OPEN: does the instance accept the scope prefix x_snc? (first install)
- OPEN: is the PDI build Brazil? (stats.do)
- OPEN: PDI admin password rotation (exposed in chat on Dec 08)
- OPEN: can Node run src/server modules in tests, given import/export syntax and no "type" in package.json?
- Tue Dec 08 11:30: style follows the scaffold (4 spaces, no semicolons, single quotes). Names follow snake_case with full words. No .editorconfig.
