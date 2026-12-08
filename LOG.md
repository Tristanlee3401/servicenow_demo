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
- Tue Dec 08 11:44: npm view shows @servicenow/sdk latest is 4.14.4 and @servicenow/glide latest is 27.0.5, equal to our pins. No newer SDK exists.
- Tue Dec 08 11:59: npm ls shows every deprecated package is transitive, via sdk-api, sdk-build-plugins and libxmljs2. None come from our code.
- Tue Dec 08 12:04: @swc/core, libxmljs2 and @parcel/watcher all load. The 3 install scripts are not needed on this machine. Nothing approved or denied.
- Tue Dec 08 12:05: npm audit reports 21 vulnerabilities (11 moderate, 10 high) in fast-xml-parser, glob, joi, minimatch, tar, undici and zod. Only tar has a non-breaking fix.
- GAP: every other advisory can only be fixed with `npm audit fix --force`, which installs @servicenow/sdk@4.12.2 (older than the pinned 4.14.4). Rejected.
- GAP: undici (high) is inside @servicenow/sdk-cli. Inferred: the CLI uses it to reach the instance. Run install only from a trusted network and rotate the admin password after submission.
- Tue Dec 08 12:05: src/fluent/generated/keys.ts holds 5 Now.ID mappings, including the example's br0 and cs0. Committed.
- OPEN: clean-clone test (npm ci and npm run build) to prove the skipped install scripts do not matter elsewhere
- Tue Dec 08 12:12: npm audit fix --dry-run changed nothing, so the tar fix reported by npm audit is not applicable. tar is pinned inside node-gyp (via libxmljs2), so npm cannot move it. All 21 advisories are unfixable from this project. No dependency changed.
- GAP: 21 npm advisories (11 moderate, 10 high) in the SDK tree, all unfixable here. The only fix offered is npm audit fix --force, which installs SDK 4.12.2 (older than the pin).
- PDI instance URL: https://dev509982.service-now.com/
