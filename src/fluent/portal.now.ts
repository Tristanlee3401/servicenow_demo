/*
 * The sidebar portal: widget, page, theme and portal record. Widget files are
 * in src/widget.
 *
 * Docs: npx @servicenow/sdk explain spwidget-api
 * (also sppage-api, sptheme-api, serviceportal-api)
 */
import '@servicenow/sdk/global'

import {
	SPWidget,
	SPPage,
	SPTheme,
	ServicePortal
} from '@servicenow/sdk/core'

import type {
	SPInstance,
	SPColumn,
	SPRow,
	SPContainer
} from '@servicenow/sdk/core'

import { demo_user } from './security.now'

/*
 * Identifiers start with the app scope, as the SDK guide requires.
 * The widget and the page both demand demo_user, so a missing role fails
 * at either gate.
 */
export const sidebar_widget = SPWidget({
	$id: Now.ID['sidebar_widget'],
	name: 'Demo Sidebar',
	id: 'x_2342387_sidebar_widget',
	controllerAs: 'widget_controller',
	/*
	 * client.js is intentionally empty:
	 * the server script prepares everything the template needs.
	 */
	clientScript: Now.include('../widget/client.js'),
	serverScript: Now.include('../widget/server.js'),
	htmlTemplate: Now.include('../widget/template.html'),
	customCss: Now.include('../widget/style.css'),
	roles: [demo_user]
})

// The page is built from the inside out, one level per constant, to stay flat.
const sidebar_instance: SPInstance = {
	$id: Now.ID['sidebar_instance'],
	widget: sidebar_widget,
	order: 1
}

const sidebar_column: SPColumn = {
	$id: Now.ID['sidebar_column'],
	size: 12,
	order: 1,
	instances: [sidebar_instance]
}

const sidebar_row: SPRow = {
	$id: Now.ID['sidebar_row'],
	order: 1,
	columns: [sidebar_column]
}

const sidebar_container: SPContainer = {
	$id: Now.ID['sidebar_container'],
	order: 1,
	rows: [sidebar_row]
}

export const sidebar_page = SPPage({
	pageId: 'x_2342387_sidebar_home',
	title: 'Demo Sidebar',
	public: false,
	roles: [demo_user],
	containers: [sidebar_container]
})

export const sidebar_theme = SPTheme({
	$id: Now.ID['sidebar_theme'],
	name: 'Demo Sidebar Theme'
})

export const sidebar_portal = ServicePortal({
	$id: Now.ID['sidebar_portal'],
	title: 'Demo Sidebar',
	urlSuffix: 'x_2342387_sidebar',
	theme: sidebar_theme,
	homePage: sidebar_page
})
