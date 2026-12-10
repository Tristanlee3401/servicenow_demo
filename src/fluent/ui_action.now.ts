// The buttons on the Demo Sidebar form: opens the sidebar page for the saved record.
// Docs: https://servicenow.github.io/sdk/api/uiaction-api
import '@servicenow/sdk/global'
import { UiAction } from '@servicenow/sdk/core'
import { demo_user } from './security.now'
import { TABLE_NAME } from './names'

// The address in the script is the portal suffix in portal.now.ts plus the demo parameter in server.js.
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
	client: {
		isClient: true,
		isUi16Compatible: true,
		onClick: 'open_sidebar()'
	},
	roles: [demo_user],
	order: 100,
	script: `function open_sidebar() {
		window.open('/x_2342387_sidebar?demo=' + g_form.getUniqueValue(), '_blank')
}`,
})
