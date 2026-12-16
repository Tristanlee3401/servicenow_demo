// Greys out the fields of the layout that is not chosen on the Demo Sidebar form.
// Docs: npx @servicenow/sdk explain uipolicy-api
import '@servicenow/sdk/global'
import { UiPolicy } from '@servicenow/sdk/core'
import { TABLE_NAME } from './names'

// The page shows one layout, so filling in both would be wasted work.
// A saved demo opens already greyed out, and changing the layout undoes it.

UiPolicy({
	$id: Now.ID['grey_out_scenario_flow_policy'],
	table: TABLE_NAME,
	shortDescription: 'Grey out the flow fields for a persona card',
	conditions: 'layout=persona_card',
	actions: [
		{
			field: 'scenario_title',
			readOnly: true
		},
		{
			field: 'scenario_subtitle',
			readOnly: true
		},
		{
			field: 'flow_steps',
			readOnly: true
		}
	],
	global: true,
	onLoad: true,
	reverseIfFalse: true
})

UiPolicy({
	$id: Now.ID['grey_out_persona_card_policy'],
	table: TABLE_NAME,
	shortDescription: 'Grey out the persona fields for a scenario flow',
	conditions: 'layout=scenario_flow',
	actions: [
		{
			field: 'persona_name',
			readOnly: true
		},
		{
			field: 'persona_role',
			readOnly: true
		},
		{
			field: 'persona_photo',
			readOnly: true
		}
	],
	global: true,
	onLoad: true,
	reverseIfFalse: true
})
