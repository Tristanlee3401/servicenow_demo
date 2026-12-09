// Demo Sidebar table: one record per demo. Docs: npx @servicenow/sdk explain table-api
// The table name is repeated in security.now.ts and widget/server.js. The build does not check it.
import { Table, StringColumn, MultiLineTextColumn, BooleanColumn, BasicImageColumn } from '@servicenow/sdk/core'

const FLOW_STEPS_HINT =
	'One per line: Step name | Actor | Role note | Icon (document, user, check, cart, ticket, truck).'

const LAYOUT_CHOICES = {
	persona_card: {
		label: 'Persona card'
	},

	scenario_flow: {
		label: 'Scenario flow'
	},
}

// Private: no other app needs this table, and the platform default is public.
// Web service access is on only so read-only checks with now-sdk query can run.
// Access is still decided by the ACLs in security.now.ts
export const x_snc_demo_sidebar_demo = Table({
	name: 'x_snc_demo_sidebar_demo',
	label: 'Demo Sidebar',
	display: 'customer_name',
	accessibleFrom: 'package_private',
	allowWebServiceAccess: true,
	schema: {
		customer_name: StringColumn({
			label: 'Customer name',
			mandatory: true,
			maxLength: 80
		}),

		customer_logo: BasicImageColumn({
			label: 'Customer logo'
		}),

		layout: StringColumn({
			label: 'Layout',
			mandatory: true,
			default: 'scenario_flow',
			choices: LAYOUT_CHOICES
		}),

		persona_name: StringColumn({
			label: 'Persona name',
			maxLength: 80
		}),

		persona_role: StringColumn({
			label: 'Persona role',
			maxLength: 80
		}),

		persona_photo: BasicImageColumn({
			label: 'Persona photo'
		}),

		scenario_title: StringColumn({
			label: 'Scenario title',
			maxLength: 80
		}),

		scenario_subtitle: StringColumn({
			label: 'Scenario subtitle',
			maxLength: 120
		}),

		flow_steps: MultiLineTextColumn({
			label: 'Flow steps',
			maxLength: 4000,
			hint: FLOW_STEPS_HINT
		}),

		active: BooleanColumn({
			label: 'Active',
			default: true
		}),
	},
})
