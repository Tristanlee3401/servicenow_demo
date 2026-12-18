/*
 * The Demo Sidebar entry in the All menu: opens the list of demos.
 * Consultants create a demo with the New button on that list.
 */
import '@servicenow/sdk/global'
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { demo_user } from './security.now'
import { TABLE_NAME } from './names'

const demo_sidebar_menu = ApplicationMenu({
	$id: Now.ID['demo_sidebar_menu'],
	title: 'Demo Sidebar',
	hint: 'Customer demos for the sidebar page',
	roles: [demo_user],
	active: true,
	order: 100
})

Record({
	$id: Now.ID['demo_sidebar_list_module'],
	table: 'sys_app_module',
	data: {
		title: 'Demo Sidebars',
		application: demo_sidebar_menu,
		link_type: 'LIST',
		name: TABLE_NAME,
		active: true,
		order: 100
	}
})
