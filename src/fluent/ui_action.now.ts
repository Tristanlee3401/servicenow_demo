// The buttons on the Demo Sidebar form: opens the sidebar page for the saved record.
// Docs: https://servicenow.github.io/sdk/api/uiaction-api
import '@servicenow/sdk/global'
import { UiAction } from '@servicenow/sdk/core'
import { demo_user } from './security.now'
import { TABLE_NAME } from './names'

// The address in the script is the portal suffix in portal.now.ts plus the demo parameter in server.js.
// A client action (window.open) never showed on this form; this server redirect does.
UiAction({
	$id: Now.ID['open_sidebar'],
	table: TABLE_NAME,
	name: 'Open sidebar',
	actionName: 'open_sidebar',
	showInsert: false,
	showUpdate: true,
	form: {
		showButton: true,
		style: 'primary'
	},
	roles: [demo_user],
	order: 100,
	script: `action.setRedirectURL('/x_2342387_sidebar?demo=' + current.getUniqueValue())`,
})
