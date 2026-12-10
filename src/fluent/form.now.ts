// Form layout for the Demo Sidebar table: three sections in a fixed order.
// Docs: npx @servicenow/sdk explain form-api (also form-layout-guide)
import '@servicenow/sdk/global'
import { Form, default_view } from '@servicenow/sdk/core'
import { TABLE_NAME } from './names'

// The field hint is not shown on the form, so this note is where the step format is taught.
// The icon names must match the parser's icon list.
const FLOW_STEPS_NOTE =
	'One step per line: Step name | Actor | Role note | Icon. Icons: document, user, check, cart, ticket, truck.'

// The SDK shapes forces the depth here: form, sections, blocks, elements.
export const demo_form = Form({
	table: TABLE_NAME,
	view: default_view,
	sections: [
		{
			caption: 'Customer',
			content: [
				{
					layout: 'one-column',
					elements: [
						{
							field: 'customer_name',
							type: 'table_field'
						},
						{
							field: 'customer_logo',
							type: 'table_field'
						},
						{
							field: 'layout',
							type: 'table_field'
						},
						{
							field: 'active',
							type: 'table_field'
						},
					],
				},
			],
		},
		{
			caption: 'Persona card',
			content: [
				{
					layout: 'one-column',
					elements: [
						{
							field: 'persona_name',
							type: 'table_field'
						},
						{
							field: 'persona_role',
							type: 'table_field'
						},
						{
							field: 'persona_photo',
							type: 'table_field'
						},
					],
				},
			],
		},
		{
			caption: 'Scenario flow',
			content: [
				{
					layout: 'one-column',
					elements: [
						{
							field: 'scenario_title',
							type: 'table_field'
						},
						{
							field: 'scenario_subtitle',
							type: 'table_field'
						},
						{
							type: 'annotation',
							annotationId: Now.ID['flow_steps_note'],
							text: FLOW_STEPS_NOTE,
							annotationType: 'Plain_Text',
						},
						{
							field: 'flow_steps',
							type: 'table_field'
						},
					],
				},
			],
		},
	],
})
