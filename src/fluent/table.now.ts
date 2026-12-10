// Demo Sidebar table: one record per demo. Docs: npx @servicenow/sdk explain table-api
// The table name comes from names.ts. widget/server.js keeps its own copy, because widget scripts cannot import.
import { Table, StringColumn, ChoiceColumn, MultiLineTextColumn, BooleanColumn, GenericColumn } from '@servicenow/sdk/core'
import { TABLE_NAME } from './names'

const FLOW_STEPS_HINT =
	'One per line: Step name | Actor | Role note | Icon (document, user, check, cart, ticket, truck).'

// These two values are matched by name in widget/template.html. Rename them in both places.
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
export const x_2342387_sidebar_demo = Table({
	name: TABLE_NAME,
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

		// UserImageColumn is rejected inside a table by SDK 4.14.4, so GenericColumn is used.
		// user_image stores an uploaded attachment. The Image type only picks from the platform library.
		customer_logo: GenericColumn({
			columnType: 'user_image',
			label: 'Customer logo'
		}),

		layout: ChoiceColumn({
			label: 'Layout',
			mandatory: true,
			default: 'scenario_flow',
			dropdown: 'dropdown_without_none',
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

		persona_photo: GenericColumn({
			columnType: 'user_image',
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
