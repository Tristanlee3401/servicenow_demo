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
- Tue Dec 08 12:13: clean-clone test (git clone, npm ci, npm run build) exited 0 with no install scripts approved. git status in the clone was empty, so the build reproduces src/fluent/generated/keys.ts byte for byte.
- CLOSED: install scripts are not needed to build. keys.ts is reproducible, so committing it was right.
- Tue Dec 08 12:15: read SDK 4.14.4 docs with `now-sdk explain` (needs no credentials). Widget server scripts cannot import modules. Pattern documented by the SDK: ES module + thin Script Include that calls require(). SPTheme header and footer are optional. SPPage takes a roles list. Now.attach() attaches images at build time.
- GAP: portal, page and widget identifiers must start with the app scope per the SDK guide, so the sidebar link is long.
- OPEN: where does the build put server modules in dist/, and what require() path does the bridge need?
- OPEN: does a theme with no header render a bare page?
- OPEN: does /x_snc_demo_sidebar?demo=<sys_id> load the home page without an id parameter?
- Tue Dec 08 12:28: PDI build name is Brazil (reported by Tristan from stats.do).
- CLOSED: PDI build is Brazil.
- Tue Dec 08 12:28: dist/ holds only 6 XML files and no modules folder. The module script.js is a sys_module record, so the bridge require() path must come from that record, not from the doc example.
- Tue Dec 08 12:29: `auth --help` on 4.14.4 says credentials are encrypted, location set by SN_SDK_CREDENTIALS_DIR. This contradicts the Brazil docs (OS keychain). `auth --add` has --username and --password-stdin for non-interactive use. `install` defaults: --async true, --demoData true.
- CLOSED: the no-secret-service concern is probably moot. Superseded by the OPEN below.
- OPEN: where does the SDK store credentials by default, and how is the key protected?
- Tue Dec 08 12:33: the sys_module record for src/server/script.js holds the raw ES source, path x_snc_demo_sidebar/demo_sidebar/0.0.1/src/server/script.js.
- Tue Dec 08 12:36: auth saved as alias pdi_admin (basic, user admin) in ~/.now-sdk/credentials.enc. Query on sys_properties returned ok with no records.
- Sandbox check (Node 22.23.5, not this machine): ES-module .js and import-based tests run with no "type" in package.json. `node --test test/` fails; bare `node --test` works.
- OPEN: re-run the node --test check on Node 24 in Phase 4.
- GAP: icon names are listed in two places (field hint and parser map).
- GAP: allowWebServiceAccess is on so now-sdk query can verify access. ACLs are the gate.
- OPEN: does accessibleFrom package_private block attaching our own business rule?
- Tue Dec 08 15:56: amended the example-removal commit message (now 8533135) because the original claimed keys.ts no longer lists the example.
- Tue Dec 08 15:59: keys.ts keeps the 3 example entries under explicit, each flagged deleted: true. The SDK docs show a separate deleted block, but 4.14.4 flags per entry. Evidence wins over docs.
- Tue Dec 08 15:59: persona_card is in dist/app/author_elective_update/sys_choice_x_snc_demo_sidebar_demo_layout.xml and dist/app/dictionary/x_snc_demo_sidebar_demo.xml. The earlier "choices missing" worry was my error: the uniq command searched only dist/app/update. CLOSED.
- Tue Dec 08 16:00: build writes 3 files for the deleted example records into dist/app/author_elective_update. Contents not yet read.
- OPEN: sys_choice_set and ua_table_licensing_config are listed in keys.ts but no file was found for them.
- NOTE: Role API uses containsRoles (camelCase). Role $id is deprecated, ids derive from name. My earlier contains_roles sketch was wrong.
- Tue Dec 08 16:03: layout choice file read. sys_choice_set for layout holds 2 sys_choice records, persona_card (Persona card) and scenario_flow (Scenario flow), exactly the values the widget will compare against. The sys_choice_set OPEN is closed.
- Tue Dec 08 16:03: the sys_script file in author_elective_update has action="DELETE" for the exact example sys_id. It is a delete marker for a record never installed.
- GAP: the delete markers for the three example records ship in the app and will appear in the reviewer's update set. Expected harmless, to be confirmed by the first install output.
- DECISION: keys.ts is not regenerated to drop the markers. Deleting it is not documented, and it is the file that fixes record identity.
- Tue Dec 08 NAMING: our names are spelled out in full (no sys, acl, c). Platform-owned names stay: sys_id, $id, $sp, api, GlideRecordSecure, getValue, the x_snc scope prefix, SDK function names. Renamed demo_sys_id, SYS_ID_PATTERN, acl_demo_* keys and the c controller alias.
- Tue Dec 08 NESTING: never-nester standard. Scratch build (SDK 4.14.4, Node 22) showed a flattened portal gives byte-identical dist and keys.ts. Fluent rejects shorthand properties (TS304). Flat consts need SDK types (SPInstance, SPColumn, SPRow, SPContainer) or size widens to number. Measured max indent depth: portal 1, security 1, server script 1, table 2.
- Tue Dec 08 SECURITY: widget server script denies by default (error set first, one-line guards, cleared only on success). Logic tested against a stub in Node, not on the platform.
- GAP: the SDK sends telemetry to sdk-a.service-now.com unless NO_TELEMETRY=1 is set. What it sends was not read. Reviewers building the repo should set it too.
- RULE: after the first install, keys.ts must never be regenerated and keys must never be renamed. Before it, regenerating is free.
- GAP: the PDI alias pdi_admin is an abbreviation. It lives only in the local credentials file, not in the repo.
- Tue Dec 08 AUDIT: measured every file. Before: zero comments, longest line 203 columns. After: why-comments in all Fluent files and the widget script, longest line 122 (two column lines in table.now.ts, kept one-per-line for consistency).
- Tue Dec 08 AUDIT: Fluent files are declarative only. The compiler rejected a helper function (TS243), a union type (TS192), shorthand properties (TS304) and string concatenation (TS226).
- Tue Dec 08 AUDIT: a typo in the ACL table name BUILT SUCCESSFULLY. Nothing checks that spelling. Interim check: grep -L on the ACL files. To do: a Phase 4 test that the name is spelled the same in the table, the ACLs and the widget.
- Tue Dec 08 AUDIT: a .now.ts file outside src/fluent is silently ignored (build exit 0, record missing from dist). Count the built records after every build.
- Tue Dec 08 AUDIT: the scaffold editor files (src/jsconfig*.json, .vscode) are not needed by the build. dist was identical without them.
- GAP: the platform only shows if top-level functions in a widget server script work once installed.
- Tue Dec 08 AUDIT: measured every file. Before: zero comments, longest line 203 columns. After: why-comments in all Fluent files and the widget script, longest line 122 (two column lines in table.now.ts, kept one-per-line for consistency).
- Tue Dec 08 AUDIT: Fluent files are declarative only. The compiler rejected a helper function (TS243), a union type (TS192), shorthand properties (TS304) and string concatenation (TS226).
- Tue Dec 08 AUDIT: a typo in the ACL table name BUILT SUCCESSFULLY. Nothing checks that spelling. Interim check: grep -L on the ACL files. To do: a Phase 4 test that the name is spelled the same in the table, the ACLs and the widget.
- Tue Dec 08 AUDIT: a .now.ts file outside src/fluent is silently ignored (build exit 0, record missing from dist). Count the built records after every build.
- Tue Dec 08 AUDIT: the scaffold editor files (src/jsconfig*.json, .vscode) are not needed by the build. dist was identical without them.
- GAP: the platform only shows if top-level functions in a widget server script work once installed.
- Tue Dec 08 FLUENT RULE: .now.ts files are declarative only. Tested in a scratch project: let, if, for, function declarations, ternaries and object spread are rejected by the compiler. A const string or object and a template literal without substitutions work.
- Tue Dec 08 FLUENT RULE: an arrow function called inside a column compiled with exit 0 but its value was missing from every built file. Not inspected further. Exit 0 is not proof: after every build, count the built records and spot-check one value.
- NOTE: logic stays outside Fluent files: the widget server script (procedural) and the parser (pure function). The scaffold example showed the seam: a declarative BusinessRule({...}) with script: pointing at a module function.
