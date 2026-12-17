# Demo Sidebar

A small scoped ServiceNow app (`x_2342387_sidebar`) on a PDI
(`https://dev509982.service-now.com/`, release Brazil). The admin and viewer
logins are sent separately, not in this file. A consultant fills in a form, and opens the sidebar page in a new browser tab - it shows the customer's logo and either a persona or a
scenario flow. It replaces a hand-made PowerPoint slide that was slow to update.

Names start with the app scope: `x_` marks a custom scoped app, `2342387` is
the instance's company code, and `sidebar` is the app name. The table is
therefore `x_2342387_sidebar_demo`.

https://github.com/user-attachments/assets/d382eda0-1763-44b7-bbdb-b0687eb4c823

## How to use

1. Open **All > Demo Sidebar > Demo Sidebars** and click **New**.
2. Fill in the Customer section, then either the Persona card or the Scenario
   flow section. Set **Active**.
3. Save/Update, then click **Open sidebar**. It opens
   `/x_2342387_sidebar?demo=<sys_id>` in a new tab.
4. Put the two tabs side by side with the browser's split view.

Flow steps, one per line: `Step name | Actor | Role note | Icon`.

The icon is one of `document`, `user`, `check`, `cart`, `ticket`, `truck`. A
blank line or a line with no step name is skipped. An unknown icon shows
`document`.

## What is built

```text
src/
├── fluent/                  the app, written as code (ServiceNow SDK, Fluent)
│   ├── generated/keys.ts    SDK-written ids. Committed. Do not edit.
│   ├── names.ts             the table name, written once
│   ├── table.now.ts         the Demo Sidebar table and its 10 fields
│   ├── form.now.ts          the form and its three sections
│   ├── security.now.ts      the two roles and the table's access rules
│   ├── portal.now.ts        the widget, page, theme and portal
│   ├── privilege.now.ts     a cross-scope permission the widget needs
│   ├── ui_action.now.ts     the Open sidebar button
│   ├── ui_policy.now.ts     shows only the tab of the chosen layout
│   └── menu.now.ts          the Demo Sidebar entry in the All menu
├── widget/                  the sidebar page itself
│   ├── server.js            reads the record, checks it, parses the steps
│   ├── template.html        the markup for both layouts
│   ├── style.css            the look at 280-480 px
│   └── client.js            an empty controller. The server does the work.
└── jsconfig*.json           editor settings
samples/                     the two sample demos (XML) and their images
update_set/                  the app exported as an update set
```

## Design

- One table. The Layout dropdown decides which layout the page shows.
- `server.js` loads the record with `GlideRecordSecure`, so the viewer's access
  rules apply. It parses the steps and gives the template clean data.
- A demo that is missing, inactive or not allowed shows "This demo is not
  available." The page does not say which.
- `demo_user` reads and opens. `demo_maintainer` includes `demo_user` and
  edits. The widget and the page both require `demo_user`.
- The theme sets no header or footer. The button opens a new tab because inside
  the platform frame the page got a ServiceNow header and a 310 px minimum
  width.
- `server.js` keeps its own copy of the table name. The SDK copies the script
  as text into the widget (checked in `dist/`), so it cannot import `names.ts`.

## Why Service Portal, not UI Builder

ServiceNow's community article says to choose by audience, requester or
fulfiller. This app does not fit that model: nobody asks for work or fulfils
it. The article says to use its comparison table in that case. I chose Service
Portal on the rows that matter for a narrow read-only page: it is responsive
and pixel-perfect there, while UI Builder is described as partly responsive and
not pixel-perfect. The article is from 2022 and says UI Builder has gained
features since, so this gap may have closed.

I also used it for what I could check on this instance:

- The SDK documents Service Portal and writes it as code, so the page is four
  plain files in this repository. My search of its docs found no UI Builder
  support.
- A portal theme with no header or footer gives the bare page the brief asks
  for.

I did not build a UI Builder version, so this is not a measured comparison. It
is listed under Next steps.

source: <https://www.servicenow.com/community/next-experience-articles/ui-builder-and-service-portal/ta-p/2370515>

## Setup

The app is installed on the PDI. Use the logins sent separately.

To install on another instance, either import
`update_set/demo_sidebar_update_set.xml` (the app, without the demos), or build
it from this repository (needs Node). Run these in Bash. The password prompt
uses `read -rsp`, which is Bash syntax.

```text
npm ci
npm run build -- --frozenKeys
read -rsp 'Admin password: ' admin_password && echo
printf '%s' "$admin_password" | npx @servicenow/sdk auth \
  --add <your instance URL> \
  --type basic \
  --alias pdi_admin \
  --username admin \
  --password-stdin
unset admin_password
npx @servicenow/sdk auth --use pdi_admin
npm run deploy
```

Then:

1. Assign `x_2342387_sidebar.demo_user` (read, open) or `demo_maintainer`
   (edit) to your users. The roles come with the app. Who holds them does not.
2. Import the two XML files in `samples/` with Import XML on the demo list's
   header menu. The images are in `samples/images/` if you need to upload them
   again.

## Sample demos

- **Persona card:** Penguin, role Baby, with a logo and a photo.
- **Scenario flow:** "Purchase requisition approval", 9 lines, 8 shown. Line 4
  is blank and one icon is unknown, on purpose, to show the page copes.

## Known gaps

- The scope name uses this PDI's company code. How that behaves on an instance
  with a different code is untested.
- The sample demos are not in the update set. They are XML exports in
  `samples/`, and importing them into another instance is untested.
- The update set was previewed on the PDI only, so importing the app into
  another instance is untested.
- Role assignments and test users are instance data, not code.
- The icon is typed in the step line, so there is no dropdown. A dropdown needs
  a table with one record per step.
- Unsaved edits do not show on the sidebar.
- Why the button needed `showFormButtonV2`, and why `window` is null in its
  script, is not explained.
- The steps column holds 4000 characters. The page allows 30 steps.
- On Linux the SDK may report "Stored credentials could not be read". The SDK
  docs list `SN_SDK_KEY_SOURCE=env` as the fix.

## Next steps

- A step table, so an admin picks each icon from a list.
- The persona photo beside the matching actor.
- Sample data in the update set. The SDK's Record docs say nothing about
  attachments.
- A UI Builder version, to compare.
- Editing from the sidebar itself.
- An Open sidebar button on the records list.
- A specific message for each failure case, which is hidden on purpose now.
- A group that carries `demo_user`, so an admin adds people to the group.
