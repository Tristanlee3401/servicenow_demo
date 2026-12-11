# Demo Sidebar

A small scoped ServiceNow app (`x_2342387_sidebar`) on a PDI (`https://dev509982.service-now.com/`, release Brazil). The admin and viewer logins are sent separately, not in this file. A consultant fills in a form, and a narrow page beside it shows the customer's logo and either a persona or a scenario flow. It replaces a hand-made PowerPoint slide that was slow to update.

### How to use

1. Open **All > Demo Sidebar > Demo Sidebars** and click **New**.
2. Fill in the Customer section, then either the Persona card or the Scenario flow section. Set **Active**.

    > [!NOTE]
    >
    > Supported image file types: .jpg, .png, .bmp, .gif, .jpeg, .ico, .svg

3. Save/Update, then click **Open sidebar**. It opens `/x_2342387_sidebar?demo=<sys_id>` in a new tab.
4. Put the two tabs side by side with the browser's split view.

Flow steps, one per line: `Step name | Actor | Role note | Icon`.

A blank line or a line with no step name is skipped. An unknown icon falls back to `document`.

### What is built

```text
src/
├── fluent/                  the app, written as code (ServiceNow SDK, Fluent)
│   ├── generated/keys.ts    SDK-written ids. Committed. Do not edit.
│   ├── names.ts             the table name, written once
│   ├── table.now.ts         the Demo Sidebar table and its 10 fields
│   ├── form.now.ts          the form: Customer, Persona card, Scenario flow sections
│   ├── security.now.ts      the two roles and the table's access rules
│   ├── portal.now.ts        the widget, page, theme and portal
│   ├── privilege.now.ts     a cross-scope permission the widget needs
│   ├── ui_action.now.ts     the Open sidebar button
│   └── menu.now.ts          the Demo Sidebar entry in the All menu
├── widget/                  the sidebar page itself
│   ├── server.js            reads the record, checks it, parses the steps
│   ├── template.html        the markup for both layouts
│   ├── style.css            the look at 280-480 px
│   └── client.js            an empty controller. The server does the work.
└── jsconfig*.json           editor settings
samples/                     the two sample demos (demos.json) and their images
LOG.md                       dated working log
```

#### Design

- One table. The Layout dropdown decides which layout the page shows.
- `server.js` loads the record with `GlideRecordSecure`, so the viewer's access rules apply. It parses the steps and gives the template clean data.
- A demo that is missing, inactive or not allowed shows "This demo is not available." The page does not say which.
- `demo_user` reads and opens. `demo_maintainer` includes `demo_user` and edits. The widget and the page both require `demo_user`.
- The theme sets no header or footer. The button opens a new tab because inside the platform frame the page got a ServiceNow header and a 310 px minimum width.
- Icons are text labels, such as `[cart]`.

## Why Service Portal, not UI Builder

Built with the ServiceNow SDK, which writes the Portal records as code. The page is four plain files, and it reads the record id from the URL with `$sp.getParameter`. A portal theme with no header gives the bare page the brief asks for. I did not build a UI Builder version, so there is no comparison.

## Setup

The app is installed on the PDI. Use the logins sent separately.

To install on another instance (needs Node):

```text
npm ci
npm run build -- --frozenKeys
npx @servicenow/sdk auth --add <your instance URL> --type basic --alias pdi_admin --username admin --password-stdin
npx @servicenow/sdk auth --use pdi_admin
npm run deploy
```

Roles come with the app. Who holds them does not: assign `x_2342387_sidebar.demo_user` (read, open) or `demo_maintainer` (edit) to your users.

## Sample demos

- **Persona card:** Penguin, role Baby, with a logo and a photo.
- **Scenario flow:** "Purchase requisition approval", 9 lines, 8 shown. Line 4 is blank and one icon is unknown, on purpose, to show the page copes.

## Known gaps

- Sample records and images are not in the update set. They are in `samples/` for testing purposes.
- Role assignments and test users are instance data, not code.
- Importing the update set into another instance is unverified.
- Unsaved edits do not show on the sidebar.
- Why the button needed `showFormButtonV2`, and why `window` is null in its script, is not explained.
- The steps column holds 4000 characters. The page allows 30 steps.

## Next steps

- Include the sample data in the update set.
- A UI Builder version, to compare.
- Drawn icons instead of text labels.
- Editing from the sidebar itself.
- Open sidebar button from records list.
- Show a specific message for each failure case, which is currently hidden on purpose.
- Ship a group that carries demo_user, and the admin adds people to the group.
